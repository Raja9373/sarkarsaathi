/**
 * Privacy-safe, opt-in Google Analytics 4 (GA4) helper for SarkarSaathi.org.
 * Completely inert unless VITE_GA4_MEASUREMENT_ID is explicitly configured at build time.
 * Never hardcodes measurement IDs, never transmits Aadhaar/PAN/bank data, and never
 * breaks rendering when analytics is blocked by ad-blockers or unset.
 */

const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
const GA4_ID = (metaEnv?.VITE_GA4_MEASUREMENT_ID || '').trim();
let initialized = false;

export function isAnalyticsConfigured(): boolean {
  return /^G-[A-Z0-9]+$/i.test(GA4_ID);
}

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined' || !isAnalyticsConfigured()) return;
  initialized = true;

  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag(...args: unknown[]) {
    w.dataLayer?.push(args);
  };
  w.gtag('js', new Date());
  w.gtag('config', GA4_ID, {
    send_page_view: false,
    anonymize_ip: true,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
  document.head.appendChild(script);
}

export function trackPageView(path: string, title?: string): void {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== 'function') return;
  w.gtag('event', 'page_view', {
    page_path: path,
    page_title: title || document.title,
    page_location: window.location.href,
  });
}

export function trackOfficialPortalClick(portalUrl: string, schemeTitle: string): void {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== 'function') return;
  w.gtag('event', 'official_portal_click', {
    link_url: portalUrl,
    scheme_title: schemeTitle,
  });
}

export function trackCalculatorUse(calculatorName: string): void {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== 'function') return;
  w.gtag('event', 'calculator_interaction', {
    calculator_name: calculatorName,
  });
}
