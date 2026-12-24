import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getWhatsAppHref, site } from "@/data/site";
import { parseHttpUrl } from "@/lib/env";
import { logEvent } from "@/lib/logger";

export interface LeadPayload {
  source: "contact_form" | "audit_form" | "scope_builder";
  name: string;
  email: string;
  whatsapp?: string;
  company?: string;
  service?: string;
  websiteUrl?: string;
  features?: string[];
  utm?: Record<string, string>;
  message: string;
  website_hp?: string; // honeypot
}

interface ParsedLead {
  source: LeadPayload["source"];
  name: string;
  email: string;
  whatsapp: string;
  company: string;
  service: string;
  websiteUrl: string;
  features: string[];
  utmEntries: string[];
  message: string;
  honeypot: string;
}

interface RateLimitResult {
  ok: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  retryAfter?: number;
}

interface CachedResponse {
  status: number;
  body: Record<string, unknown>;
  expiresAt: number;
}

interface DeliveryOutcome {
  provider: "webhook" | "email";
  ok: boolean;
  attempts: number;
  status?: number;
  latencyMs: number;
}

const MAX_BODY_BYTES = 16_000;
const ALLOWED_SOURCES = new Set(["contact_form", "audit_form", "scope_builder"]);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const IDEMPOTENCY_KEY_RE = /^[A-Za-z0-9._-]{8,128}$/;
const REQUEST_ID_RE = /^[A-Za-z0-9._-]{8,128}$/;
const SCHEME_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;

const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_KEYS = 5_000;

const IDEMPOTENCY_TTL_MS = 10 * 60 * 1000;
const IDEMPOTENCY_MAX_KEYS = 2_000;

const UPSTREAM_TIMEOUT_MS = 6_000;
const UPSTREAM_MAX_RETRIES = 2;
const UPSTREAM_BASE_DELAY_MS = 250;

const globalStore = globalThis as typeof globalThis & {
  __cdLeadRateLimit?: Map<string, number[]>;
  __cdLeadIdempotency?: Map<string, CachedResponse>;
};

const rateLimitStore: Map<string, number[]> =
  globalStore.__cdLeadRateLimit ??
  (globalStore.__cdLeadRateLimit = new Map<string, number[]>());

const idempotencyStore: Map<string, CachedResponse> =
  globalStore.__cdLeadIdempotency ??
  (globalStore.__cdLeadIdempotency = new Map<string, CachedResponse>());

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function getRequestId(req: Request): string {
  const incoming = req.headers.get("x-request-id")?.trim();
  if (incoming && REQUEST_ID_RE.test(incoming)) return incoming;
  return randomUUID();
}

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  headers: Record<string, string> = {}
) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0", ...headers },
  });
}

function rateLimitHeaders(rate: RateLimitResult): Record<string, string> {
  return {
    "X-RateLimit-Limit": String(rate.limit),
    "X-RateLimit-Remaining": String(rate.remaining),
    "X-RateLimit-Reset": String(Math.ceil(rate.resetAt / 1000)),
  };
}

function clean(val: unknown, max = 1000, multiline = false): string {
  if (typeof val !== "string") return "";
  const normalized = val
    .normalize("NFKC")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
  const text = multiline ? normalized : normalized.replace(/[\r\n\t]+/g, " ");
  return text.trim().slice(0, max);
}

function normalizeWebsiteUrl(raw: string): { ok: true; value: string } | { ok: false } {
  if (!raw) return { ok: true, value: "" };
  const candidate = SCHEME_RE.test(raw) ? raw : `https://${raw}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return { ok: false };
    }
    return { ok: true, value: parsed.toString().slice(0, 240) };
  } catch {
    return { ok: false };
  }
}

function getClientIp(req: Request): string {
  const vercelForwarded = req.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    return vercelForwarded.split(",")[0].trim().slice(0, 64) || "unknown";
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim().slice(0, 64) || "unknown";
  return "unknown";
}

function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const requestHost = (
      req.headers.get("x-forwarded-host") ||
      req.headers.get("host") ||
      ""
    )
      .split(",")[0]
      .trim()
      .toLowerCase();
    return new URL(origin).host.toLowerCase() === requestHost;
  } catch {
    return false;
  }
}

function pruneRateLimitStore(now: number): void {
  if (rateLimitStore.size < RATE_LIMIT_MAX_KEYS) return;

  for (const [key, timestamps] of rateLimitStore) {
    if (!timestamps.some((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS)) {
      rateLimitStore.delete(key);
    }
  }

  // Strictly cap memory even when > RATE_LIMIT_MAX_KEYS unique IPs arrive in-window
  while (rateLimitStore.size >= RATE_LIMIT_MAX_KEYS) {
    const oldestKey = rateLimitStore.keys().next().value;
    if (oldestKey === undefined) break;
    rateLimitStore.delete(oldestKey);
  }
}

function checkRateLimit(ip: string): RateLimitResult {
  const now = Date.now();
  const existing = rateLimitStore.get(ip);
  const hits = (existing || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (hits.length >= RATE_LIMIT_MAX) {
    rateLimitStore.delete(ip);
    rateLimitStore.set(ip, hits);
    const resetAt = hits[0] + RATE_LIMIT_WINDOW_MS;
    const retryAfter = Math.max(1, Math.ceil((resetAt - now) / 1000));
    return {
      ok: false,
      limit: RATE_LIMIT_MAX,
      remaining: 0,
      resetAt,
      retryAfter,
    };
  }

  if (!existing) {
    pruneRateLimitStore(now);
  } else {
    rateLimitStore.delete(ip);
  }

  hits.push(now);
  rateLimitStore.set(ip, hits);

  return {
    ok: true,
    limit: RATE_LIMIT_MAX,
    remaining: Math.max(0, RATE_LIMIT_MAX - hits.length),
    resetAt: hits[0] + RATE_LIMIT_WINDOW_MS,
  };
}

function getIdempotencyEntry(key: string): CachedResponse | undefined {
  const entry = idempotencyStore.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    idempotencyStore.delete(key);
    return undefined;
  }
  return entry;
}

function setIdempotencyEntry(
  key: string,
  status: number,
  body: Record<string, unknown>
): void {
  const now = Date.now();
  if (idempotencyStore.size >= IDEMPOTENCY_MAX_KEYS) {
    for (const [existingKey, entry] of idempotencyStore) {
      if (entry.expiresAt <= now) {
        idempotencyStore.delete(existingKey);
      }
    }
    while (idempotencyStore.size >= IDEMPOTENCY_MAX_KEYS) {
      const oldestKey = idempotencyStore.keys().next().value;
      if (oldestKey === undefined) break;
      idempotencyStore.delete(oldestKey);
    }
  }

  idempotencyStore.delete(key);
  idempotencyStore.set(key, {
    status,
    body,
    expiresAt: now + IDEMPOTENCY_TTL_MS,
  });
}

async function readBodyWithLimit(
  req: Request,
  maxBytes: number
): Promise<{ ok: true; text: string } | { ok: false; reason: "too_large" | "read_error" }> {
  if (!req.body) {
    return { ok: true, text: "" };
  }

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;

      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel().catch(() => {});
        return { ok: false, reason: "too_large" };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, reason: "read_error" };
  } finally {
    reader.releaseLock();
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { ok: true, text: new TextDecoder("utf-8").decode(combined) };
}

function parseLeadPayload(
  parsed: unknown
): { ok: true; data: ParsedLead } | { ok: false; error: string } {
  if (!isRecord(parsed)) {
    return { ok: false, error: "Invalid JSON payload." };
  }

  const honeypot = clean(parsed.website_hp, 100);
  const requestedSource = clean(parsed.source, 40);
  const source: LeadPayload["source"] = ALLOWED_SOURCES.has(requestedSource)
    ? (requestedSource as LeadPayload["source"])
    : "contact_form";

  const name = clean(parsed.name, 120);
  const email = clean(parsed.email, 160);
  const whatsapp = clean(parsed.whatsapp, 40);
  const company = clean(parsed.company, 120);
  const service = clean(parsed.service, 120);
  const rawWebsiteUrl = clean(parsed.websiteUrl, 240);
  const websiteCheck = normalizeWebsiteUrl(rawWebsiteUrl);
  const message = clean(parsed.message, 2000, true);

  const features = Array.isArray(parsed.features)
    ? parsed.features
        .filter((feature): feature is string => typeof feature === "string")
        .map((feature) => clean(feature, 80))
        .filter(Boolean)
        .slice(0, 12)
    : [];

  const utmEntries = isRecord(parsed.utm)
    ? Object.entries(parsed.utm)
        .slice(0, 6)
        .map(([key, value]) => {
          const safeKey = clean(key, 40).replace(/[^a-zA-Z0-9_-]/g, "");
          const safeValue = clean(value, 120);
          return safeKey && safeValue ? `${safeKey}=${safeValue}` : "";
        })
        .filter(Boolean)
    : [];

  if (!honeypot) {
    if (!name || !EMAIL_PATTERN.test(email)) {
      return { ok: false, error: "A valid name and work email are required." };
    }
    if (!websiteCheck.ok) {
      return { ok: false, error: "Please enter a valid http(s) website URL." };
    }
  }

  return {
    ok: true,
    data: {
      source,
      name,
      email,
      whatsapp,
      company,
      service,
      websiteUrl: websiteCheck.ok ? websiteCheck.value : "",
      features,
      utmEntries,
      message,
      honeypot,
    },
  };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function shouldRetryStatus(status: number): boolean {
  return status === 429 || status >= 500;
}

async function fetchWithRetry(
  url: string,
  init: RequestInit,
  options: { timeoutMs?: number; maxRetries?: number; baseDelayMs?: number } = {}
): Promise<{ res: Response | null; attempts: number; status?: number; latencyMs: number }> {
  const timeoutMs = options.timeoutMs ?? UPSTREAM_TIMEOUT_MS;
  const maxRetries = options.maxRetries ?? UPSTREAM_MAX_RETRIES;
  const baseDelayMs = options.baseDelayMs ?? UPSTREAM_BASE_DELAY_MS;
  const startedAt = Date.now();

  let lastRes: Response | null = null;
  let attempts = 0;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    attempts = attempt + 1;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const res = await fetch(url, { ...init, signal: controller.signal });
      lastRes = res;
      if (res.ok || !shouldRetryStatus(res.status) || attempt === maxRetries) {
        return {
          res,
          attempts,
          status: res.status,
          latencyMs: Date.now() - startedAt,
        };
      }
      await res.body?.cancel().catch(() => {});
    } catch {
      if (attempt === maxRetries) {
        return { res: null, attempts, latencyMs: Date.now() - startedAt };
      }
    } finally {
      clearTimeout(timer);
    }

    const backoff = baseDelayMs * 2 ** attempt;
    const jitter = Math.floor(Math.random() * Math.max(50, backoff * 0.3));
    await sleep(backoff + jitter);
  }

  return {
    res: lastRes,
    attempts,
    status: lastRes?.status,
    latencyMs: Date.now() - startedAt,
  };
}

export async function POST(req: Request) {
  const requestId = getRequestId(req);
  const baseHeaders: Record<string, string> = { "X-Request-Id": requestId };

  if (!isSameOrigin(req)) {
    logEvent("warn", "lead.rejected_origin", { requestId });
    return jsonResponse(
      { ok: false, error: "Invalid request origin." },
      403,
      baseHeaders
    );
  }

  const contentType = req.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse(
      { ok: false, error: "Unsupported content type." },
      415,
      baseHeaders
    );
  }

  const contentLength = Number(req.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "Payload too large." }, 413, baseHeaders);
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  const responseHeaders = { ...baseHeaders, ...rateLimitHeaders(rate) };

  if (!rate.ok) {
    logEvent("warn", "lead.rate_limited", { requestId });
    return jsonResponse(
      {
        ok: false,
        error: "Too many requests. Please try again later or message us on WhatsApp.",
      },
      429,
      { ...responseHeaders, "Retry-After": String(rate.retryAfter ?? 600) }
    );
  }

  const rawIdempotencyKey = req.headers.get("idempotency-key")?.trim();
  const validIdempotencyKey =
    rawIdempotencyKey && IDEMPOTENCY_KEY_RE.test(rawIdempotencyKey)
      ? rawIdempotencyKey
      : undefined;
  const scopedIdempotencyKey = validIdempotencyKey
    ? `${ip}:${validIdempotencyKey}`
    : undefined;

  if (scopedIdempotencyKey) {
    const cached = getIdempotencyEntry(scopedIdempotencyKey);
    if (cached) {
      logEvent("info", "lead.idempotent_replay", {
        requestId,
        cachedStatus: cached.status,
      });
      return jsonResponse(cached.body, cached.status, {
        ...responseHeaders,
        "X-Idempotent-Replay": "true",
      });
    }
  }

  const bodyRead = await readBodyWithLimit(req, MAX_BODY_BYTES);
  if (!bodyRead.ok) {
    if (bodyRead.reason === "too_large") {
      return jsonResponse(
        { ok: false, error: "Payload too large." },
        413,
        responseHeaders
      );
    }
    return jsonResponse(
      { ok: false, error: "Unable to read request body." },
      400,
      responseHeaders
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(bodyRead.text);
  } catch {
    return jsonResponse(
      { ok: false, error: "Invalid JSON payload." },
      400,
      responseHeaders
    );
  }

  const validated = parseLeadPayload(parsed);
  if (!validated.ok) {
    return jsonResponse(
      { ok: false, error: validated.error },
      400,
      responseHeaders
    );
  }

  const lead = validated.data;

  // Silently accept spam honeypot hits
  if (lead.honeypot) {
    logEvent("info", "lead.honeypot_blocked", { requestId, source: lead.source });
    return jsonResponse(
      { ok: true, whatsappUrl: getWhatsAppHref() },
      200,
      responseHeaders
    );
  }

  const summaryLines = [
    `Hi CoreDigital, I'm sending a brief from the website (${lead.source}):`,
    `• Name: ${lead.name}`,
    `• Email: ${lead.email}`,
    lead.whatsapp ? `• WhatsApp: ${lead.whatsapp}` : "",
    lead.company ? `• Company: ${lead.company}` : "",
    lead.service ? `• Requirement: ${lead.service}` : "",
    lead.websiteUrl ? `• Website: ${lead.websiteUrl}` : "",
    lead.features.length ? `• Features: ${lead.features.join(", ")}` : "",
    lead.utmEntries.length ? `• Attribution: ${lead.utmEntries.join(", ")}` : "",
    lead.message ? `• Notes: ${lead.message}` : "",
  ].filter(Boolean);

  const summaryText = summaryLines.join("\n");
  const whatsappUrl = getWhatsAppHref(summaryText);

  const rawWebhookUrl = process.env.LEAD_WEBHOOK_URL;
  const webhookUrl = parseHttpUrl(rawWebhookUrl);
  if (rawWebhookUrl?.trim() && !webhookUrl) {
    logEvent("error", "lead.invalid_webhook_env", { requestId });
  }

  const resendKey = process.env.RESEND_API_KEY?.trim() || undefined;
  const notifyTo = process.env.LEAD_NOTIFY_EMAIL?.trim() || site.email;
  const notifyFrom =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "CoreDigital Leads <onboarding@resend.dev>";

  const tasks: Promise<DeliveryOutcome>[] = [];

  if (webhookUrl) {
    tasks.push(
      fetchWithRetry(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Request-Id": requestId,
          ...(validIdempotencyKey ? { "Idempotency-Key": validIdempotencyKey } : {}),
        },
        body: JSON.stringify({
          source: lead.source,
          name: lead.name,
          email: lead.email,
          whatsapp: lead.whatsapp,
          company: lead.company,
          service: lead.service,
          websiteUrl: lead.websiteUrl,
          features: lead.features,
          message: lead.message,
          utm: lead.utmEntries,
          text: summaryText,
          submittedAt: new Date().toISOString(),
        }),
      }).then((outcome) => ({
        provider: "webhook",
        ok: Boolean(outcome.res?.ok),
        attempts: outcome.attempts,
        status: outcome.status,
        latencyMs: outcome.latencyMs,
      }))
    );
  }

  if (resendKey) {
    tasks.push(
      fetchWithRetry("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
          "Idempotency-Key": validIdempotencyKey || requestId,
        },
        body: JSON.stringify({
          from: notifyFrom,
          to: [notifyTo],
          reply_to: lead.email,
          subject: `[CoreDigital Lead] ${lead.service || lead.source}: ${lead.name}`,
          text: summaryText,
        }),
      }).then((outcome) => ({
        provider: "email",
        ok: Boolean(outcome.res?.ok),
        attempts: outcome.attempts,
        status: outcome.status,
        latencyMs: outcome.latencyMs,
      }))
    );
  }

  if (tasks.length === 0) {
    logEvent("warn", "lead.unconfigured", {
      requestId,
      source: lead.source,
      hasWebsiteUrl: Boolean(lead.websiteUrl),
      featureCount: lead.features.length,
      utmCount: lead.utmEntries.length,
    });

    const responseBody = { ok: true, delivered: [], whatsappUrl };
    if (scopedIdempotencyKey) {
      setIdempotencyEntry(scopedIdempotencyKey, 200, responseBody);
    }
    return jsonResponse(responseBody, 200, responseHeaders);
  }

  const settled = await Promise.allSettled(tasks);
  const outcomes: DeliveryOutcome[] = settled.map((item) =>
    item.status === "fulfilled"
      ? item.value
      : { provider: "webhook", ok: false, attempts: 1, latencyMs: 0 }
  );

  const deliveryResults = outcomes
    .filter((item) => item.ok)
    .map((item) => item.provider);

  if (deliveryResults.length === 0) {
    logEvent("error", "lead.delivery_failed", {
      requestId,
      source: lead.source,
      providers: outcomes.map((o) => ({
        provider: o.provider,
        status: o.status ?? null,
        attempts: o.attempts,
        latencyMs: o.latencyMs,
      })),
    });

    const failureBody = {
      ok: false,
      error:
        "We could not deliver your brief right now. Please send it directly via WhatsApp below.",
      whatsappUrl,
    };
    return jsonResponse(failureBody, 502, responseHeaders);
  }

  logEvent("info", "lead.delivered", {
    requestId,
    source: lead.source,
    delivered: deliveryResults,
    providers: outcomes.map((o) => ({
      provider: o.provider,
      ok: o.ok,
      status: o.status ?? null,
      attempts: o.attempts,
      latencyMs: o.latencyMs,
    })),
  });

  const successBody = {
    ok: true,
    delivered: deliveryResults,
    whatsappUrl,
  };
  if (scopedIdempotencyKey) {
    setIdempotencyEntry(scopedIdempotencyKey, 200, successBody);
  }
  return jsonResponse(successBody, 200, responseHeaders);
}
