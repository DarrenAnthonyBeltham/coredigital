import { NextResponse } from "next/server";
import { getWhatsAppHref, site } from "@/data/site";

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

const MAX_BODY_BYTES = 16_000;
const ALLOWED_SOURCES = new Set(["contact_form", "audit_form", "scope_builder"]);
const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const UPSTREAM_TIMEOUT_MS = 6_000;

const globalStore = globalThis as typeof globalThis & {
  __cdLeadRateLimit?: Map<string, number[]>;
};
const rateLimitStore: Map<string, number[]> =
  globalStore.__cdLeadRateLimit ??
  (globalStore.__cdLeadRateLimit = new Map<string, number[]>());

function jsonResponse(
  body: unknown,
  status = 200,
  headers: Record<string, string> = {}
) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

function clean(val: unknown, max = 1000, multiline = false): string {
  if (typeof val !== "string") return "";
  const normalized = val
    .normalize("NFKC")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
  const text = multiline ? normalized : normalized.replace(/[\r\n\t]+/g, " ");
  return text.trim().slice(0, max);
}

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim().slice(0, 64) || "unknown";
  return req.headers.get("x-real-ip")?.trim().slice(0, 64) || "unknown";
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

function checkRateLimit(ip: string): { ok: boolean; retryAfter?: number } {
  const now = Date.now();
  const hits = (rateLimitStore.get(ip) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (hits.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, hits);
    const retryAfter = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - hits[0])) / 1000)
    );
    return { ok: false, retryAfter };
  }

  hits.push(now);
  rateLimitStore.set(ip, hits);

  if (rateLimitStore.size > 5000) {
    for (const [key, timestamps] of rateLimitStore) {
      if (!timestamps.some((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS)) {
        rateLimitStore.delete(key);
      }
    }
  }

  return { ok: true };
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = UPSTREAM_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return jsonResponse({ ok: false, error: "Invalid request origin." }, 403);
  }

  const contentType = req.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse({ ok: false, error: "Unsupported content type." }, 415);
  }

  const contentLength = Number(req.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "Payload too large." }, 413);
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  if (!rate.ok) {
    return jsonResponse(
      {
        ok: false,
        error: "Too many requests. Please try again later or message us on WhatsApp.",
      },
      429,
      { "Retry-After": String(rate.retryAfter ?? 600) }
    );
  }

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return jsonResponse({ ok: false, error: "Unable to read request body." }, 400);
  }

  if (raw.length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "Payload too large." }, 413);
  }

  let body: Partial<LeadPayload>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid body");
    }
    body = parsed as Partial<LeadPayload>;
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  // Silently accept spam honeypot hits
  if (clean(body.website_hp, 100)) {
    return jsonResponse({ ok: true, whatsappUrl: getWhatsAppHref() });
  }

  const requestedSource = clean(body.source, 40);
  const source = ALLOWED_SOURCES.has(requestedSource)
    ? (requestedSource as LeadPayload["source"])
    : "contact_form";
  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const whatsapp = clean(body.whatsapp, 40);
  const company = clean(body.company, 120);
  const service = clean(body.service, 120);
  const websiteUrl = clean(body.websiteUrl, 240);
  const message = clean(body.message, 2000, true);
  const features = Array.isArray(body.features)
    ? body.features.map((feature) => clean(feature, 80)).filter(Boolean).slice(0, 12)
    : [];
  const utmEntries =
    body.utm && typeof body.utm === "object" && !Array.isArray(body.utm)
      ? Object.entries(body.utm)
          .slice(0, 6)
          .map(([key, value]) => {
            const safeKey = clean(key, 40).replace(/[^a-zA-Z0-9_-]/g, "");
            const safeValue = clean(value, 120);
            return safeKey && safeValue ? `${safeKey}=${safeValue}` : "";
          })
          .filter(Boolean)
      : [];

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!name || !emailPattern.test(email)) {
    return jsonResponse(
      { ok: false, error: "A valid name and work email are required." },
      400
    );
  }

  const summaryLines = [
    `Hi CoreDigital, I'm sending a brief from the website (${source}):`,
    `• Name: ${name}`,
    `• Email: ${email}`,
    whatsapp ? `• WhatsApp: ${whatsapp}` : "",
    company ? `• Company: ${company}` : "",
    service ? `• Requirement: ${service}` : "",
    websiteUrl ? `• Website: ${websiteUrl}` : "",
    features.length ? `• Features: ${features.join(", ")}` : "",
    utmEntries.length ? `• Attribution: ${utmEntries.join(", ")}` : "",
    message ? `• Notes: ${message}` : "",
  ].filter(Boolean);

  const summaryText = summaryLines.join("\n");
  const whatsappUrl = getWhatsAppHref(summaryText);

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.LEAD_NOTIFY_EMAIL || site.email;
  const notifyFrom =
    process.env.RESEND_FROM_EMAIL || "CoreDigital Leads <onboarding@resend.dev>";

  const deliveryResults: string[] = [];

  if (webhookUrl) {
    try {
      const res = await fetchWithTimeout(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source,
          name,
          email,
          whatsapp,
          company,
          service,
          websiteUrl,
          features,
          message,
          utm: utmEntries,
          text: summaryText,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (res.ok) deliveryResults.push("webhook");
      else console.error(`[lead] Webhook responded with ${res.status}`);
    } catch {
      console.error("[lead] Webhook delivery failed");
    }
  }

  if (resendKey) {
    try {
      const res = await fetchWithTimeout("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: notifyFrom,
          to: [notifyTo],
          reply_to: email,
          subject: `[CoreDigital Lead] ${service || source} — ${name}`,
          text: summaryText,
        }),
      });
      if (res.ok) deliveryResults.push("email");
      else console.error(`[lead] Resend responded with ${res.status}`);
    } catch {
      console.error("[lead] Resend email delivery failed");
    }
  }

  // Always log structured summary server-side if no provider configured yet
  if (deliveryResults.length === 0) {
    console.info(
      "[lead] No delivery provider configured (set RESEND_API_KEY or LEAD_WEBHOOK_URL): " +
        JSON.stringify({
          source,
          name,
          email,
          whatsapp,
          company,
          service,
          websiteUrl,
          features,
          utm: utmEntries,
          message,
        })
    );
  }

  return jsonResponse({
    ok: true,
    delivered: deliveryResults,
    whatsappUrl,
  });
}
