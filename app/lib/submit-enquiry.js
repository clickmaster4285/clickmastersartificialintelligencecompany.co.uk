// Client helper shared by every enquiry form (home page, /contact).
// Sends the form to this site's own /api/enquiry route, which records the lead in the
// Clickmasters CRM and emails it to the address in the footer (CONTACT.email).
// Returns { ok: true } or { ok: false, error }.
import { getAttribution } from "./lead-attribution";

export async function submitEnquiry(fields, { source = "website", startedAt } = {}) {
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...fields,
        source,
        startedAt,
        page: window.location.pathname,
        attribution: getAttribution(),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) return { ok: true };
    return { ok: false, error: data.error || "We could not send your message just now. Please try again or email us directly." };
  } catch {
    return { ok: false, error: "We could not reach the server. Please check your connection and try again, or email us directly." };
  }
}
