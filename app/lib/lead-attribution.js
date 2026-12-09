// First-touch lead attribution: where a visitor came from (landing page, referrer, UTM tags).
// Captured once per browser tab session on the first page they open, so an enquiry sent later
// from /contact still credits the ad, email or search that brought them in.
const KEY = "cm_lead_attribution";
const UTM = ["utm_source", "utm_medium", "utm_campaign"];

const clip = (v, max = 500) => String(v || "").slice(0, max);

export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search);
    const stored = JSON.parse(sessionStorage.getItem(KEY) || "null");
    const hasUtm = UTM.some((k) => params.get(k));
    // Keep the first touch, unless a new tagged campaign link is opened in the same tab.
    if (stored && !hasUtm) return;
    const external = document.referrer && !document.referrer.startsWith(window.location.origin);
    const data = {
      landingPage: clip(window.location.href),
      referrer: clip(external ? document.referrer : stored?.referrer || ""),
      ...Object.fromEntries(UTM.map((k) => [k, clip(params.get(k), 150)])),
    };
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Storage blocked (private mode, strict settings): getAttribution falls back to this page.
  }
}

export function getAttribution() {
  let stored = null;
  try {
    stored = JSON.parse(sessionStorage.getItem(KEY) || "null");
  } catch {}
  const params = new URLSearchParams(window.location.search);
  return {
    landingPage: clip(stored?.landingPage || window.location.href),
    referrer: clip(stored?.referrer ?? document.referrer),
    ...Object.fromEntries(UTM.map((k) => [k, clip(stored?.[k] || params.get(k), 150)])),
    submittedFrom: clip(window.location.href),
  };
}
