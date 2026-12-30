const CONSENT_KEY = "artiq-consent";
const UTM_KEY = "artiq-utm";

export type ConsentValue = "granted" | "denied";

type UtmParams = Record<string, string>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { load: (id: string) => void; page: () => void; track: (name: string, data?: object) => void };
  }
}

const gaId = () => (import.meta.env.VITE_GA_ID as string | undefined)?.trim() ?? "";
const metaPixelId = () => (import.meta.env.VITE_META_PIXEL_ID as string | undefined)?.trim() ?? "";
const tiktokPixelId = () => (import.meta.env.VITE_TIKTOK_PIXEL_ID as string | undefined)?.trim() ?? "";

export const hasAnalyticsIds = (): boolean =>
  Boolean(gaId() || metaPixelId() || tiktokPixelId());

export const readConsent = (): ConsentValue | null => {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
};

export const writeConsent = (value: ConsentValue) => {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* ignore quota / private mode */
  }
};

export const captureUtmParams = () => {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const utm: UtmParams = {};
  params.forEach((value, key) => {
    if (key.startsWith("utm_") && value) utm[key] = value;
  });
  if (Object.keys(utm).length === 0) return;
  try {
    sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
  } catch {
    /* ignore */
  }
};

export const readUtmParams = (): UtmParams => {
  try {
    const raw = sessionStorage.getItem(UTM_KEY);
    return raw ? (JSON.parse(raw) as UtmParams) : {};
  } catch {
    return {};
  }
};

const loadScript = (src: string) => {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  document.head.appendChild(script);
};

const loadGa = () => {
  const id = gaId();
  if (!id || window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { send_page_view: true });
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
};

const loadMeta = () => {
  const id = metaPixelId();
  if (!id || window.fbq) return;
  const fbq = function (...args: unknown[]) {
    (fbq as unknown as { queue: unknown[] }).queue.push(args);
  } as Window["fbq"] & { queue: unknown[]; loaded: boolean; version: string };
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  loadScript("https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", id);
  window.fbq("track", "PageView");
};

const loadTikTok = () => {
  const id = tiktokPixelId();
  if (!id || window.ttq) return;
  loadScript("https://analytics.tiktok.com/i18n/pixel/events.js");
  const started = Date.now();
  const wait = () => {
    if (window.ttq) {
      window.ttq.load(id);
      window.ttq.page();
      return;
    }
    if (Date.now() - started < 4000) window.setTimeout(wait, 50);
  };
  wait();
};

export const loadAnalytics = () => {
  if (typeof window === "undefined") return;
  if (readConsent() !== "granted") return;
  loadGa();
  loadMeta();
  loadTikTok();
};

export const trackAppStoreClick = (page: string, button: string) => {
  const payload = { page, button, ...readUtmParams() };
  window.gtag?.("event", "app_store_click", payload);
  window.fbq?.("trackCustom", "app_store_click", payload);
  window.ttq?.track("app_store_click", payload);
};
