// UTM Link Builder: logic for /resources/free-tools/utm-link-builder.
// Self-contained (no imports) so the unit tests can load it directly with Node's type stripping.
//
// HOW A LINK IS BUILT
// 1. The website URL is trimmed and parsed with the native URL API. Only absolute http:// and https://
//    addresses with a real host are accepted; URLs containing a username or password are refused.
// 2. The existing query string is split into its original "key=value" pairs. Each pair's key is decoded
//    with URLSearchParams to find utm_source, utm_medium, utm_campaign, utm_term and utm_content
//    (matched case-insensitively). Every other parameter is kept exactly as written, in its original order.
// 3. If the URL already has UTM parameters, the user must choose:
//      replace: every existing UTM parameter is removed and the new values are added;
//      keep:    the first existing value of each UTM parameter is kept (later duplicates are removed),
//               and new values are added only for UTM parameters the URL does not already have.
//    Either way, the finished URL never contains the same UTM parameter twice.
// 4. Values are trimmed, control characters are removed and runs of whitespace become one space. They are
//    then encoded with URLSearchParams, with "+" swapped for "%20" so spaces read the same everywhere.
//    Empty optional values (term, content) are not added.
// 5. The URL is reassembled as protocol//host + path + "?" + kept parameters + UTM parameters + #fragment.

export const UTM_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
export type UtmParam = (typeof UTM_PARAMS)[number];
export type UtmField = "source" | "medium" | "campaign" | "term" | "content";
export type ExistingChoice = "" | "replace" | "keep";

export type UtmInput = { url: string; source: string; medium: string; campaign: string; term: string; content: string; existing: ExistingChoice };
export const UTM_EMPTY: UtmInput = { url: "", source: "", medium: "", campaign: "", term: "", content: "", existing: "" };

export const MAX_VALUE_LENGTH = 150;
export const LONG_URL = 2000;

export const UTM_FIELDS: { key: UtmField; param: UtmParam; label: string; required: boolean; help: string; example: string }[] = [
  { key: "source", param: "utm_source", label: "Campaign source", required: true, help: "Where the traffic comes from: the website, platform, publication or partner.", example: "newsletter" },
  { key: "medium", param: "utm_medium", label: "Campaign medium", required: true, help: "The type of channel the link is used in.", example: "email" },
  { key: "campaign", param: "utm_campaign", label: "Campaign name", required: true, help: "The promotion, launch or campaign this link belongs to.", example: "spring-offer-2027" },
  { key: "term", param: "utm_term", label: "Campaign term", required: false, help: "Usually the paid search keyword. Leave empty if you do not need it.", example: "ai-automation" },
  { key: "content", param: "utm_content", label: "Campaign content", required: false, help: "Tells apart links in the same campaign, such as two buttons in one email.", example: "header-button" },
];
export const UTM_LABELS: Record<string, string> = { url: "Website URL", existing: "Existing UTM parameters", ...Object.fromEntries(UTM_FIELDS.map((f) => [f.key, f.label])) };

/** Suggestions only: any value can be typed. */
export const SOURCE_SUGGESTIONS = ["google", "newsletter", "linkedin", "facebook", "partner"];
export const MEDIUM_SUGGESTIONS = ["organic", "cpc", "email", "social", "referral"];

/** Trims, removes control characters and collapses runs of whitespace to a single space. */
export const cleanValue = (s: string) => s.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
/** The usual convention: lower case, with hyphens instead of spaces. */
export const tidyValue = (s: string) => cleanValue(s).toLowerCase().replace(/ /g, "-").replace(/-{2,}/g, "-");

/** Encodes one key=value pair with URLSearchParams, using %20 for spaces rather than "+". */
export const encodePair = (key: string, value: string) => new URLSearchParams([[key, value]]).toString().replace(/\+/g, "%20");

type RawPair = { raw: string; key: string; value: string };
export type ParsedUrl = { base: string; pairs: RawPair[]; hash: string; protocol: string; utm: RawPair[] };

/** Parses and checks the website URL. Returns an error message or the parsed parts. */
export function parseUrl(input: string): { ok: true; url: ParsedUrl } | { ok: false; error: string } {
  const raw = input.trim();
  if (!raw) return { ok: false, error: "Enter the website URL." };
  if (!/^[a-z][a-z\d+.-]*:/i.test(raw)) {
    return { ok: false, error: `Enter the full URL, including https:// (for example https://${raw.replace(/^\/+/, "").split(/[/?#\s]/)[0] || "www.example.co.uk"}/).` };
  }
  let u: URL;
  try { u = new URL(raw); } catch { return { ok: false, error: "This is not a valid web address. Check for typing errors, such as spaces in the domain." }; }
  if (u.protocol !== "http:" && u.protocol !== "https:") return { ok: false, error: "Only web addresses starting with https:// or http:// can be tagged." };
  // Some browsers accept and percent-encode characters such as spaces in the domain, which no real domain
  // contains, so the parsed host is checked as well. (International domains arrive here as xn-- punycode.)
  if (!/^(\[[0-9a-f:.]+\]|[a-z0-9_-]+(\.[a-z0-9_-]+)*\.?)$/i.test(u.hostname)) {
    return { ok: false, error: "This is not a valid web address. Check for typing errors, such as spaces in the domain." };
  }
  if (!u.hostname || (!u.hostname.includes(".") && u.hostname !== "localhost") || u.hostname.endsWith(".")) {
    return { ok: false, error: "Enter a full domain name, such as www.example.co.uk." };
  }
  if (u.username || u.password) return { ok: false, error: "Remove the username and password from the URL before sharing it." };
  const pairs = u.search.slice(1).split("&").filter(Boolean).map((p) => {
    const [[key, value] = ["", ""]] = [...new URLSearchParams(p)];
    return { raw: p, key, value };
  });
  return {
    ok: true,
    url: {
      base: `${u.protocol}//${u.host}${u.pathname}`,
      pairs,
      hash: u.hash,
      protocol: u.protocol,
      utm: pairs.filter((p) => (UTM_PARAMS as readonly string[]).includes(p.key.toLowerCase())),
    },
  };
}

export type UtmRow = { param: string; value: string; pair: string; status: "added" | "kept" };
export type UtmResult = {
  url: string;
  rows: UtmRow[];
  keptOther: number;
  hash: string;
  replaced: { param: string; value: string }[];
  ignored: { param: string; value: string }[];
  warnings: string[];
};
export type UtmOutcome = { ok: true; result: UtmResult } | { ok: false; errors: Record<string, string> };

const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

export function buildUtmUrl(input: UtmInput): UtmOutcome {
  const errors: Record<string, string> = {};
  const parsed = parseUrl(input.url);
  if (!parsed.ok) errors.url = parsed.error;
  const p = parsed.ok ? parsed.url : null;
  const existingKeys = new Set((p?.utm ?? []).map((x) => x.key.toLowerCase()));
  const keep = Boolean(p?.utm.length) && input.existing === "keep";

  if (p?.utm.length && input.existing !== "replace" && input.existing !== "keep") {
    errors.existing = `This URL already contains ${list([...existingKeys])}. Choose whether to replace or keep the existing values.`;
  }
  const values = {} as Record<UtmField, string>;
  for (const f of UTM_FIELDS) {
    const v = cleanValue(input[f.key] ?? "");
    values[f.key] = v;
    // In "keep" mode a required value the URL already has is satisfied by the URL.
    if (f.required && !v && !(keep && existingKeys.has(f.param))) errors[f.key] = `Enter the ${f.label.toLowerCase()} (${f.param}), for example ${f.example}.`;
    else if (v.length > MAX_VALUE_LENGTH) errors[f.key] = `Keep the ${f.label.toLowerCase()} to ${MAX_VALUE_LENGTH} characters or fewer.`;
  }
  if (Object.keys(errors).length || !p) return { ok: false, errors };

  const rows: UtmRow[] = [];
  const replaced: UtmResult["replaced"] = [];
  const ignored: UtmResult["ignored"] = [];
  const kept: string[] = [];
  const seen = new Set<string>();
  let keptOther = 0;
  for (const pair of p.pairs) {
    const lower = pair.key.toLowerCase();
    if (!(UTM_PARAMS as readonly string[]).includes(lower)) { kept.push(pair.raw); keptOther++; continue; }
    if (keep && !seen.has(lower)) {
      seen.add(lower);
      kept.push(pair.raw);
      rows.push({ param: pair.key, value: pair.value, pair: pair.raw, status: "kept" });
    } else {
      replaced.push({ param: pair.key, value: pair.value });
    }
  }
  for (const f of UTM_FIELDS) {
    const v = values[f.key];
    if (!v) continue;
    if (keep && seen.has(f.param)) { ignored.push({ param: f.param, value: v }); continue; }
    const pair = encodePair(f.param, v);
    kept.push(pair);
    rows.push({ param: f.param, value: v, pair, status: "added" });
  }
  rows.sort((a, b) => UTM_PARAMS.indexOf(a.param.toLowerCase() as UtmParam) - UTM_PARAMS.indexOf(b.param.toLowerCase() as UtmParam));
  const url = `${p.base}?${kept.join("&")}${p.hash}`;

  const warnings: string[] = [];
  if (replaced.length) {
    warnings.push(keep
      ? `Duplicate UTM parameters were removed from the URL: ${replaced.map((r) => `${r.param}=${r.value}`).join(", ")}. The first value of each was kept.`
      : `Existing UTM parameters were replaced: ${replaced.map((r) => `${r.param}=${r.value || "(empty)"}`).join(", ")}.`);
  }
  if (ignored.length) warnings.push(`The URL's existing values were kept, so these were not used: ${ignored.map((r) => `${r.param}=${r.value}`).join(", ")}.`);
  const added = rows.filter((r) => r.status === "added").map((r) => r.value);
  if (added.some((v) => /[A-Z]/.test(v))) warnings.push("Values include capital letters. Most analytics tools are case-sensitive, so “Email” and “email” are reported separately; lower case is the usual convention.");
  if (added.some((v) => / /.test(v))) warnings.push("Spaces are encoded as %20. Hyphens or underscores are easier to read in reports and when the link is shared.");
  if (added.some((v) => /[^A-Za-z0-9 ._~-]/.test(v))) warnings.push("Special characters are percent-encoded (for example & becomes %26). Letters, numbers, hyphens and underscores are the easiest to read in reports.");
  if (values.source && values.medium && values.source.toLowerCase() === values.medium.toLowerCase()) warnings.push("Source and medium are the same. The source is usually the site or platform (such as linkedin) and the medium the type of channel (such as social).");
  if (rows.some((r) => r.status === "kept" && r.param !== r.param.toLowerCase())) warnings.push("Some existing UTM parameter names contain capital letters. Analytics tools expect them in lower case, such as utm_source.");
  if (p.protocol === "http:") warnings.push("The URL uses http://. If the page is available on https://, use that instead.");
  if (url.length > LONG_URL) warnings.push(`The URL is ${url.length.toLocaleString("en-GB")} characters long. Some platforms truncate very long links; consider shorter values.`);
  return { ok: true, result: { url, rows, keptOther, hash: p.hash, replaced, ignored, warnings } };
}

// ───────── Outputs

export function utmTxt(r: UtmResult, date?: string): string {
  return [
    "Campaign URL",
    r.url,
    "",
    "UTM parameters",
    ...r.rows.map((x) => `${x.param}: ${x.value}${x.status === "kept" ? " (kept from the original URL)" : ""}`),
    ...(r.keptOther ? ["", `Other query parameters kept: ${r.keptOther}`] : []),
    ...(r.hash ? [`Fragment kept: ${r.hash}`] : []),
    "",
    `Created with the free UTM Link Builder by ClickMasters${date ? ` on ${date}` : ""}. Test the link before sharing it.`,
  ].join("\n") + "\n";
}

/** Quotes cells when needed and neutralises spreadsheet formulas (cells starting with = + - @). */
export const csvCell = (s: string) => {
  const t = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
};

export function utmCsv(r: UtmResult): string {
  const rows = [["parameter", "value", "encoded", "status"], ...r.rows.map((x) => [x.param, x.value, x.pair, x.status === "kept" ? "kept from original URL" : "added"]), ["campaign_url", r.url, "", ""]];
  return rows.map((row) => row.map(csvCell).join(",")).join("\r\n") + "\r\n";
}

// ───────── Campaign naming helper (convention: channel_objective_campaign_date)

export type NameParts = { channel: string; objective: string; campaign: string; date: string };
export const NAME_EMPTY: NameParts = { channel: "", objective: "", campaign: "", date: "" };

/** Lower case, hyphens inside each part, underscores between parts; characters other than a–z, 0–9 and hyphens are removed. */
export const namePart = (s: string) =>
  tidyValue(s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")).replace(/[_\s]+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-{2,}/g, "-").replace(/^-|-$/g, "");

export function campaignName(p: NameParts): string {
  return [p.channel, p.objective, p.campaign, p.date].map(namePart).filter(Boolean).join("_");
}
