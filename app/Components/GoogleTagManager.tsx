// Google Tag Manager, installed once in the root layout (app/layout.tsx), following Google's
// installation instructions: the script goes in <head> and the noscript iframe is the first
// child of <body>. Config: app/lib/analytics.ts.
//
// A plain inline <script> in the root layout's <head> is used rather than next/script: with
// inline code, next/script's beforeInteractive strategy is queued from <body>, not <head>.
// The root layout is not re-rendered on client-side navigation, so the script runs once per
// full page load; GTM itself loads asynchronously and does not block rendering.
import { GTM_BOOTSTRAP, GTM_ENABLED, GTM_ID } from "../lib/analytics";

export function GoogleTagManagerScript() {
  if (!GTM_ENABLED) return null;
  return <script id="gtm-bootstrap" dangerouslySetInnerHTML={{ __html: GTM_BOOTSTRAP }} />;
}

export function GoogleTagManagerNoscript() {
  if (!GTM_ENABLED) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
