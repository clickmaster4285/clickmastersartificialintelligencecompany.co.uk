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
 * CRM: every valid enquiry is also posted to the Clickmasters ERP web-leads API, together
 * with the visitor's first landing page, referrer and UTM tags (captured client-side by
 * app/Components/LeadAttribution.jsx). The CRM call and the email run in parallel; the
 * visitor sees success if either one accepts the lead, so one outage never loses it.
 *
 * Optional environment variables:
 *   ENQUIRY_FORWARD_TO  FormSubmit's random alias for the inbox (shown in the activation
 *                       email). Use it to keep the real address out of requests.
 *                       Defaults to CONTACT.email.
 *   WEB_LEADS_URL       CRM endpoint. Defaults to the Clickmasters ERP public web-leads URL.
 *   WEB_LEADS_KEY       X-Website-Key for this site. Defaults to the key issued for it.
 *   WEB_LEADS_DISABLED  Set to "1" to stop sending leads to the CRM (e.g. local testing).
 */
import { CONTACT, SITE } from "../../lib/site";

const FORWARD_TO = process.env.ENQUIRY_FORWARD_TO || CONTACT.email;
const ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(FORWARD_TO)}`;

const LEADS_URL = process.env.WEB_LEADS_URL || "https://apierp.clickmasters.pk/public/web-leads";
const LEADS_KEY = process.env.WEB_LEADS_KEY || "wl_16e5475c80c13d27d3a2b63332a03edd1da921fd260401be";
const LEADS_ON = process.env.WEB_LEADS_DISABLED !== "1" && Boolean(LEADS_KEY);
const SITE_HOST = new URL(SITE.url).hostname;

/**
 * The CRM only accepts these service values (anything else is rejected with 400
 * "Validation failed"). Form choices and ?service= values from service pages are mapped
 * by keyword; the visitor's exact wording still goes into the message.
 */
const CRM_SERVICES = [
  "Software Development", "Web Development", "Mobile App Development",
  "Artificial Intelligence", "Blockchain", "Digital Marketing", "Automation",
] as const;
const CRM_SERVICE_RULES: [RegExp, (typeof CRM_SERVICES)[number]][] = [
  [/blockchain|web3|crypto|smart contract|nft/i, "Blockchain"],
  [/marketing|seo|ppc|social media|advertis/i, "Digital Marketing"],
  [/\bai\b|artificial|machine learning|\bml\b|llm|gpt|chatbot|agent|computer vision|nlp|generative/i, "Artificial Intelligence"],
  [/automat|rpa|workflow|integration/i, "Automation"],
  [/mobile|\bapp\b|ios|android|flutter|react native/i, "Mobile App Development"],
  [/web|website|e-?commerce|shopify|wordpress|next\.?js|frontend|landing/i, "Web Development"],
];
function toCrmService(service: string): (typeof CRM_SERVICES)[number] {
  const exact = CRM_SERVICES.find((s) => s.toLowerCase() === service.toLowerCase());
  if (exact) return exact;
  return CRM_SERVICE_RULES.find(([re]) => re.test(service))?.[1] ?? "Software Development";
}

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

  const attribution = readAttribution(body.attribution, `${SITE.url}${page}`);

  const [crm, mail] = await Promise.all([
    LEADS_ON ? sendToCrm(data, source, attribution) : Promise.resolve<Delivery>({ ok: false, skipped: true }),
    sendEmail(payload, page),
  ]);

  if (crm.ok || mail.ok) return json({ ok: true });

  const needsActivation = !mail.ok && /activat/i.test(mail.message ?? "");
  return json(
    {
      ok: false,
      error: needsActivation && crm.skipped
        ? "Our enquiry form is being set up. Please email us directly for now."
        : "We could not send your message just now. Please try again or email us directly.",
    },
    503,
  );
}

type Delivery = { ok: boolean; message?: string; skipped?: boolean };
type Attribution = {
  landingPage: string;
  referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  submittedFrom: string;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\r\n\t]+/g, " ").trim().slice(0, max) : "");
const httpUrl = (v: unknown) => {
  const s = str(v, 500);
  return /^https?:\/\//i.test(s) ? s : "";
};

function readAttribution(raw: unknown, fallbackPage: string): Attribution {
  const a = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    landingPage: httpUrl(a.landingPage) || fallbackPage,
    referrer: httpUrl(a.referrer),
    utm_source: str(a.utm_source, 150),
    utm_medium: str(a.utm_medium, 150),
    utm_campaign: str(a.utm_campaign, 150),
    submittedFrom: httpUrl(a.submittedFrom) || fallbackPage,
  };
}

/** Records the lead in the Clickmasters ERP (public web-leads API). */
async function sendToCrm(data: Record<string, string>, source: string, a: Attribution): Promise<Delivery> {
  // The CRM has no budget/source fields, so they travel at the end of the message.
  const extras = [
    data.service && `Service chosen: ${data.service}`,
    data.budget && `Budget: ${data.budget}`,
    `Form: ${source}`,
    a.submittedFrom !== a.landingPage && `Submitted from: ${a.submittedFrom}`,
  ].filter(Boolean);

  try {
    const res = await fetch(LEADS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", "X-Website-Key": LEADS_KEY },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        message: `${data.message}\n\n---\n${extras.join("\n")}`,
        website: SITE_HOST,
        service: toCrmService(data.service),
        landingPage: a.landingPage,
        referrer: a.referrer,
        utm_source: a.utm_source,
        utm_medium: a.utm_medium,
        utm_campaign: a.utm_campaign,
      }),
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });
    const result = (await res.json().catch(() => ({}))) as { success?: boolean | string; message?: string };
    if (res.ok && String(result.success) !== "false") return { ok: true };
    console.error("[enquiry] CRM did not accept the lead:", res.status, result.message);
    return { ok: false, message: result.message };
  } catch (err) {
    console.error("[enquiry] CRM delivery failed:", err);
    return { ok: false };
  }
}

/** Emails the enquiry to the inbox via FormSubmit. */
async function sendEmail(payload: Record<string, string>, page: string): Promise<Delivery> {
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
    if (res.ok && String(result.success) === "true") return { ok: true };
    console.error("[enquiry] FormSubmit did not accept the enquiry:", res.status, result.message);
    return { ok: false, message: result.message };
  } catch (err) {
    console.error("[enquiry] Email delivery failed:", err);
    return { ok: false };
  }
}
