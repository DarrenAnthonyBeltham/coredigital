export interface ValidatedAnalyticsIds {
  gtmId?: string;
  gaId?: string;
  clarityId?: string;
  linkedinId?: string;
}

const GTM_ID_RE = /^GTM-[A-Z0-9]+$/;
const GA_ID_RE = /^G-[A-Z0-9]+$/;
const CLARITY_ID_RE = /^[a-zA-Z0-9]{6,20}$/;
const LINKEDIN_ID_RE = /^\d{4,12}$/;

export function parseHttpUrl(raw: string | undefined): string | undefined {
  const trimmed = raw?.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return undefined;
    }
    return parsed.toString();
  } catch {
    return undefined;
  }
}

export function getValidatedAnalyticsIds(): ValidatedAnalyticsIds {
  const gtmRaw = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  const gaRaw = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const clarityRaw = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();
  const linkedinRaw = process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID?.trim();

  return {
    gtmId: gtmRaw && GTM_ID_RE.test(gtmRaw) ? gtmRaw : undefined,
    gaId: gaRaw && GA_ID_RE.test(gaRaw) ? gaRaw : undefined,
    clarityId: clarityRaw && CLARITY_ID_RE.test(clarityRaw) ? clarityRaw : undefined,
    linkedinId: linkedinRaw && LINKEDIN_ID_RE.test(linkedinRaw) ? linkedinRaw : undefined,
  };
}
