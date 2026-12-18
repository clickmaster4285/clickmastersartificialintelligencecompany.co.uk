"use client";
// One document-level listener, mounted once in the root layout, that pushes phone_click and
// email_click to the GTM dataLayer for every tel: and mailto: link on every page, including
// pages reached by client-side navigation. Only the event name and the page area are sent,
// never the number or address. Renders nothing.
import { useEffect } from "react";
import { ANALYTICS_EVENTS, trackEvent } from "../lib/analytics";

function linkArea(a) {
  if (a.closest("footer")) return "footer";
  if (a.closest("header, nav")) return "header";
  return "content";
}

export default function ContactClickTracking() {
  useEffect(() => {
    function onClick(e) {
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!a) return;
      const href = (a.getAttribute("href") || "").trim().toLowerCase();
      const event = href.startsWith("tel:")
        ? ANALYTICS_EVENTS.phoneClick
        : href.startsWith("mailto:")
          ? ANALYTICS_EVENTS.emailClick
          : null;
      if (event) trackEvent(event, { link_area: linkArea(a) });
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
