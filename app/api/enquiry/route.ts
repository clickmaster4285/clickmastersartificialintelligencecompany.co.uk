/*
 * POST /api/enquiry: website enquiry forms (home page and /contact) → email to the
 * address published in the footer (CONTACT.email), without SMTP.
 *
 * How delivery works: this route validates the submission on the server, filters spam
 * (honeypot, minimum fill time, per-IP rate limit) and forwards it to FormSubmit
 * (https://formsubmit.co), a free form-to-email relay that needs no account or API key.
 * The browser only ever talks to this site, so the strict Content-Security-Policy
 * (connect-src 'self') in next.config.ts stays unchanged.
 *
 * One-time activation: the first enquiry FormSubmit receives for an address triggers an
 * "Activate Form" email to that inbox. Until someone clicks it, FormSubmit holds the
 * enquiry and this route returns 503 so visitors are offered the email fallback.
 *
 * Optional environment variable:
 *   ENQUIRY_FORWARD_TO  FormSubmit's random alias for the inbox (shown in the activation
 *                       email). Use it to keep the real address out of requests.
 *                       Defaults to CONTACT.email.
 */
import { CONTACT, SITE } from "../../lib/site";

const FORWARD_TO = process.env.ENQUIRY_FORWARD_TO || CONTACT.email;
const ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(FORWARD_TO)}`;

/** Submissions faster than this after the form was shown are treated as bots. */
const MIN_FILL_MS = 3000;
/** Best-effort per-IP limit (per server instance). */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Field = { key: string; label: string; max: number; required?: boolean; multiline?: boolean };
const FIELDS: Field[] = [
  { key: "name", label: "Name", max: 100, required: true },
  { key: "email", label: "Email", max: 254, required: true },
  { key: "phone", label: "Phone", max: 40 },
  { key: "company", label: "Company", max: 120 },
  { key: "service", label: "Service", max: 120 },
  { key: "budget", label: "Budget", max: 60 },
  { key: "message", label: "Message", max: 5000, required: true, multiline: true },
];

const json = (body: object, status = 200) => Response.json(body, { status });

function clean(value: unknown, f: Field): string {
  if (typeof value !== "string") return "";
  const v = f.multiline ? value.replace(/\r\n?/g, "\n") : value.replace(/[\r\n\t]+/g, " ");
  return v.trim().slice(0, f.max);
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_MAX;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Spam traps: a hidden field people never fill in, and an impossibly fast submission.
  // Bots get a normal-looking success so they do not retry.
  const startedAt = Number(body.startedAt);
  if (body.website || (Number.isFinite(startedAt) && Date.now() - startedAt < MIN_FILL_MS)) {
    return json({ ok: true });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (rateLimited(ip)) {
    return json({ ok: false, error: "Too many messages in a short time. Please try again in a few minutes or email us." }, 429);
  }

  const data = Object.fromEntries(FIELDS.map((f) => [f.key, clean(body[f.key], f)]));
  const missing = FIELDS.filter((f) => f.required && !data[f.key]).map((f) => f.label);
  if (missing.length) return json({ ok: false, error: `Please complete: ${missing.join(", ")}.` }, 400);
  if (!EMAIL_RE.test(data.email)) return json({ ok: false, error: "Please enter a valid email address." }, 400);
  if (data.message.length < 10) return json({ ok: false, error: "Please tell us a little more in your message." }, 400);

  const source = typeof body.source === "string" ? body.source.slice(0, 40) : "website";
  const page = typeof body.page === "string" && body.page.startsWith("/") ? body.page.slice(0, 200) : "/";

  const payload: Record<string, string> = {
    _subject: `New website enquiry: ${data.service || "General"} (${data.name})`,
    _replyto: data.email,
    _template: "table",
    _captcha: "false",
    Name: data.name,
    Email: data.email,
    ...(data.phone && { Phone: data.phone }),
    ...(data.company && { Company: data.company }),
    ...(data.service && { "Interested in": data.service }),
    ...(data.budget && { Budget: data.budget }),
    Message: data.message,
    "Sent from": `${SITE.url}${page} (${source} form)`,
  };

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        // FormSubmit ties the form to the website it is used on.
        Origin: SITE.url,
        Referer: `${SITE.url}${page}`,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });
    const result = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
    if (res.ok && String(result.success) === "true") return json({ ok: true });

    console.error("[enquiry] FormSubmit did not accept the enquiry:", res.status, result.message);
    const needsActivation = /activat/i.test(result.message ?? "");
    return json(
      {
        ok: false,
        error: needsActivation
          ? "Our enquiry form is being set up. Please email us directly for now."
          : "We could not send your message just now. Please try again or email us directly.",
      },
      503,
    );
  } catch (err) {
    console.error("[enquiry] Delivery failed:", err);
    return json({ ok: false, error: "We could not send your message just now. Please try again or email us directly." }, 502);
  }
}
