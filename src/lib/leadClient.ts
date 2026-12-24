export interface LeadSubmitPayload {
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
  website_hp?: string;
}

export interface LeadSubmitResult {
  ok: boolean;
  status: number;
  error?: string;
  whatsappUrl?: string;
  timedOut?: boolean;
}

const DEFAULT_TIMEOUT_MS = 12_000;

export function createIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `lead-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

async function parseJsonSafely(res: Response): Promise<Record<string, unknown> | null> {
  const contentType = res.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return null;
  }
  try {
    const data: unknown = await res.json();
    return isRecord(data) ? data : null;
  } catch {
    return null;
  }
}

export async function submitLead(
  payload: LeadSubmitPayload,
  idempotencyKey: string,
  timeoutMs = DEFAULT_TIMEOUT_MS
): Promise<LeadSubmitResult> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = await parseJsonSafely(res);
    const whatsappUrl =
      data && typeof data.whatsappUrl === "string" && data.whatsappUrl.startsWith("https://")
        ? data.whatsappUrl
        : undefined;
    const error =
      data && typeof data.error === "string" ? data.error : undefined;

    if (!res.ok || !data || data.ok !== true) {
      return {
        ok: false,
        status: res.status,
        error,
        whatsappUrl,
      };
    }

    return {
      ok: true,
      status: res.status,
      whatsappUrl,
    };
  } catch (err) {
    const timedOut = err instanceof DOMException && err.name === "AbortError";
    return {
      ok: false,
      status: 0,
      timedOut,
    };
  } finally {
    window.clearTimeout(timer);
  }
}
