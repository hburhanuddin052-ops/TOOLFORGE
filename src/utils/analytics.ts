declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = (
  import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined
)?.trim();

const VALID_GA4_ID = /^G-[A-Z0-9]+$/i;
let gaInitialized = false;

export function isAnalyticsEnabled(): boolean {
  if (!GA_MEASUREMENT_ID) return false;
  if (/^G-X+$/i.test(GA_MEASUREMENT_ID)) return false;
  return VALID_GA4_ID.test(GA_MEASUREMENT_ID);
}

export function initAnalytics(): void {
  if (gaInitialized || typeof window === 'undefined' || !isAnalyticsEnabled()) {
    return;
  }
  const id = GA_MEASUREMENT_ID!;
  gaInitialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  window.gtag('js', new Date());
  window.gtag('config', id, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined' || !isAnalyticsEnabled() || !window.gtag) {
    return;
  }
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title,
    page_location: window.location.href,
  });
}
