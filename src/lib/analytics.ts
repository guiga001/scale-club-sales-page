// Analytics preparado para integração: eventos vão para window.dataLayer (GTM/GA4/Meta via GTM)
// somente depois que o visitante aceita cookies de medição.
export const CONSENT_KEY = "scale-consent";
type Consent = "granted" | "denied";

declare global {
  interface Window { dataLayer?: Record<string, unknown>[] }
}

export function getConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(CONSENT_KEY);
  return v === "granted" || v === "denied" ? v : null;
}

export function setConsent(v: Consent) {
  window.localStorage.setItem(CONSENT_KEY, v);
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: "consent_update", analytics_storage: v, ad_storage: v });
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (getConsent() !== "granted") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
}
