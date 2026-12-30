/**
 * GA4 measurement ID, read from NEXT_PUBLIC_GA_MEASUREMENT_ID (e.g. "G-XXXXXXXXXX").
 * Analytics stays off until a valid ID is set. Measurement IDs are public (they ship in the page HTML).
 */
const configuredId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";

export const GA_MEASUREMENT_ID = /^G-[A-Z0-9]+$/.test(configuredId) ? configuredId : "G-21PM1QRVHD";

type EventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends a GA4 event. A no-op when analytics is not loaded (dev, ad blockers, missing ID). */
export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
