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
  message: string;
  website_hp?: string; // honeypot
}

function clean(val: unknown, max = 1000): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, max);
}

export async function POST(req: Request) {
  let body: Partial<LeadPayload>;
  try {
    body = (await req.json()) as Partial<LeadPayload>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  // Silently accept spam honeypot hits
  if (clean(body.website_hp)) {
    return NextResponse.json({ ok: true, whatsappUrl: getWhatsAppHref() });
  }

  const source = clean(body.source, 40) || "contact_form";
  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const whatsapp = clean(body.whatsapp, 40);
  const company = clean(body.company, 120);
  const service = clean(body.service, 120);
  const websiteUrl = clean(body.websiteUrl, 240);
  const message = clean(body.message, 2000);
  const features = Array.isArray(body.features)
    ? body.features.map((f) => clean(f, 80)).filter(Boolean).slice(0, 12)
    : [];

  if (!name || !email || !email.includes("@")) {
    return NextResponse.json(
      { ok: false, error: "Nama dan email kerja yang valid wajib diisi." },
      { status: 400 }
    );
  }

  const summaryLines = [
    `Halo CoreDigital, saya mengirim brief dari website (${source}):`,
    `• Nama: ${name}`,
    `• Email: ${email}`,
    whatsapp ? `• WhatsApp: ${whatsapp}` : "",
    company ? `• Perusahaan: ${company}` : "",
    service ? `• Kebutuhan: ${service}` : "",
    websiteUrl ? `• Website: ${websiteUrl}` : "",
    features.length ? `• Fitur: ${features.join(", ")}` : "",
    message ? `• Catatan: ${message}` : "",
  ].filter(Boolean);

  const summaryText = summaryLines.join("\n");
  const whatsappUrl = getWhatsAppHref(summaryText);

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.LEAD_NOTIFY_EMAIL || site.email;
  const notifyFrom = process.env.RESEND_FROM_EMAIL || "CoreDigital Leads <onboarding@resend.dev>";

  const deliveryResults: string[] = [];

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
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
          text: summaryText,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (res.ok) deliveryResults.push("webhook");
    } catch {
      console.error("[lead] Webhook delivery failed");
    }
  }

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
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
    } catch {
      console.error("[lead] Resend email delivery failed");
    }
  }

  // Always log structured summary server-side if no provider configured yet
  if (deliveryResults.length === 0) {
    console.info("[lead] Received (configure RESEND_API_KEY or LEAD_WEBHOOK_URL for auto-delivery):\n" + summaryText);
  }

  return NextResponse.json({
    ok: true,
    delivered: deliveryResults,
    whatsappUrl,
  });
}
