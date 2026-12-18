/*
 * Google Tag Manager and conversion events (audit ticket CAU-02, Dec 2026).
 *
 * GTM is the only analytics script in the code. GA4 and Microsoft Clarity are added as tags
 * inside the GTM container, not here, so neither can be installed twice.
 *
 * Consent: there is no consent banner yet. GTM loads with Google Consent Mode v2 defaults set
 * to "denied" (see GTM_BOOTSTRAP), so tags that need consent cannot set cookies. In the
 * container, set GA4 and Clarity to require analytics_storage consent so they do not fire
 * until a consent banner grants it.
 *
 * Override the container with NEXT_PUBLIC_GTM_ID. Set it to an empty string to turn GTM off.
 */

export const GTM_ID = (process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-N3RGR5B2").trim();

/** GTM is only rendered for a well-formed container ID. */
export const GTM_ENABLED = /^GTM-[A-Z0-9]{4,12}$/.test(GTM_ID);

/**
 * dataLayer event names. Each event carries only non-personal parameters:
 * no names, email addresses, phone numbers or form contents.
 */
export const ANALYTICS_EVENTS = {
  /** Enquiry (quote) form, pushed only after /api/enquiry confirms success. Param: form_source. */
  quoteFormSubmit: "quote_form_submit",
  /** Click on a tel: link. Param: link_area (header | footer | content). */
  phoneClick: "phone_click",
  /** Click on a mailto: link. Param: link_area (header | footer | content). */
  emailClick: "email_click",
  /** Reserved for a chat widget. The site has none yet, so nothing pushes this event. */
  chatInteraction: "chat_interaction",
} as const;

type EventName = (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];
type EventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Push one event to the GTM dataLayer. Safe to call before GTM has loaded. */
export function trackEvent(event: EventName, params: EventParams = {}) {
  if (typeof window === "undefined" || !GTM_ENABLED) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

/**
 * Inline bootstrap, run in <head> before any other code: Consent Mode v2 defaults
 * (everything that can identify or advertise is denied until a consent banner updates it),
 * then Google's official GTM loader.
 */
export const GTM_BOOTSTRAP = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;
