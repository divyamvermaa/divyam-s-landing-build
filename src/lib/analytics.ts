// PASTE ID HERE
const GA4_MEASUREMENT_ID = "";
// PASTE ID HERE
const META_PIXEL_ID = "";

/** /privacy reads this. Setting an ID above also needs the Content-Security-Policy in public/_headers updated. */
export const ANALYTICS_ENABLED = Boolean(GA4_MEASUREMENT_ID || META_PIXEL_ID);

type ClickType = "whatsapp_click" | "call_click" | "directions_click";

type DataLayerEntry = Record<string, unknown>;
type FbqFunction = ((...args: unknown[]) => void) & {
  queue: unknown[][];
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    dataLayer: DataLayerEntry[];
    gtag?: (...args: unknown[]) => void;
    fbq?: FbqFunction;
  }
}

let ga4Loaded = false;
let pixelLoaded = false;
let initialized = false;

function afterPageLoad(callback: () => void) {
  const schedule = () => {
    if (window.requestIdleCallback) window.requestIdleCallback(callback);
    else window.setTimeout(callback, 1);
  };

  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
}

export function initializeAnalytics() {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;
  window.dataLayer = window.dataLayer || [];

  afterPageLoad(() => {
    if (GA4_MEASUREMENT_ID) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
      document.head.appendChild(script);
      window.gtag = (...args: unknown[]) => window.dataLayer.push({ gtag: args });
      window.gtag("js", new Date());
      window.gtag("config", GA4_MEASUREMENT_ID);
      ga4Loaded = true;
    }

    if (META_PIXEL_ID) {
      const queue: unknown[][] = [];
      const fbq = ((...args: unknown[]) => {
        queue.push(args);
      }) as FbqFunction;
      fbq.queue = queue;
      fbq.loaded = true;
      fbq.version = "2.0";
      window.fbq = fbq;
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
      window.fbq("init", META_PIXEL_ID);
      pixelLoaded = true;
    }
  });
}

export function trackClick(type: ClickType, section: string, label: string) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: type, section, label });

  if (ga4Loaded) window.gtag?.("event", type, { section, label });
  if (pixelLoaded) window.fbq?.("track", "Contact", { section, label });
}
