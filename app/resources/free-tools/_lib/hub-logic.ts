/*
 * Free Tools Hub (/resources/free-tools): calculation and generation logic for the eight
 * in-page tools. Pure functions with no imports, so they run in the browser, on the server
 * and directly under Node's test runner (npm run test:tools → hub-logic.test.mjs).
 *
 * Rules kept throughout:
 *   • Nothing here calls a network service, an AI model or a search API. Every output is
 *     calculated or assembled from fixed templates and the user's own input.
 *   • Invalid, empty, zero and negative inputs return validation errors, never NaN/Infinity.
 *   • Outputs are labelled as estimates or drafts by the UI; nothing is a quote or guarantee.
 */

// ═════════════════════════════════════════════════════════════════════════════
// Shared helpers
// ═════════════════════════════════════════════════════════════════════════════

export type FieldErrors = Record<string, string>;
export type Validated<T> = { ok: true; result: T; warnings: string[] } | { ok: false; errors: FieldErrors };

/** Parses a user-entered number ("1,250", " 12.5 ", "£20", "50%"). Returns null for blank or invalid input. */
export function parseNumber(raw: unknown): number | null {
  if (typeof raw === "number") return Number.isFinite(raw) ? raw : null;
  if (typeof raw !== "string") return null;
  const s = raw.replace(/[,£\s]/g, "").replace(/%$/, "");
  if (s === "") return null;
  if (!/^-?\d*\.?\d+$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

type NumberRule = { label: string; min?: number; max?: number; integer?: boolean; optional?: boolean; minExclusive?: boolean };

/** Reads a number field, recording a readable error when it fails a rule. */
export function readNumber(raw: unknown, rule: NumberRule, key: string, errors: FieldErrors): number | null {
  const n = parseNumber(raw);
  if (n === null) {
    if (rule.optional && (raw === "" || raw === undefined || raw === null)) return null;
    errors[key] = rule.optional ? `${rule.label} must be a number, or leave it blank.` : `Enter ${rule.label.toLowerCase()} as a number.`;
    return null;
  }
  if (rule.integer && !Number.isInteger(n)) { errors[key] = `${rule.label} must be a whole number.`; return null; }
  if (rule.min !== undefined && (rule.minExclusive ? n <= rule.min : n < rule.min)) {
    errors[key] = rule.minExclusive ? `${rule.label} must be more than ${rule.min}.` : `${rule.label} cannot be less than ${rule.min}.`;
    return null;
  }
  if (rule.max !== undefined && n > rule.max) { errors[key] = `${rule.label} cannot be more than ${rule.max.toLocaleString("en-GB")}.`; return null; }
  return n;
}


/** Splits a textarea into trimmed, non-empty lines (or comma-separated items when `commas`). */
export function listItems(raw: string | undefined, commas = false): string[] {
  if (!raw) return [];
  return raw
    .split(commas ? /[\n,]/ : /\n/)
    .map((s) => s.trim().replace(/^[-*•]\s*/, ""))
    .filter(Boolean);
}

/** True for an absolute http(s) URL with a plausible host. */
export function isHttpUrl(raw: string): boolean {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "http:" && u.protocol !== "https:") return false;
    return u.hostname === "localhost" || /^[^.\s]+(\.[^.\s]+)+$/.test(u.hostname);
  } catch {
    return false;
  }
}

const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const SMALL_WORDS = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "in", "of", "on", "or", "the", "to", "vs", "with"]);
/** Title Case that leaves acronyms ("AI", "UK", "CRM") alone. */
export function titleCase(s: string): string {
  return s
    .trim()
    .split(/\s+/)
    .map((w, i) => (w === w.toUpperCase() && /[A-Z]/.test(w) ? w : i > 0 && SMALL_WORDS.has(w.toLowerCase()) ? w.toLowerCase() : cap(w.toLowerCase())))
    .join(" ");
}

// TOOL 1, the AI Readiness Assessment, has its own module: ./readiness.ts.

// ═════════════════════════════════════════════════════════════════════════════
// TOOL 2: AI Automation ROI Calculator
// ═════════════════════════════════════════════════════════════════════════════

/*
 * AI Automation ROI Calculator: validation and formulas.
 * Used by ../_components/hub/AiRoiTool.tsx on /resources/free-tools/ai-automation-roi-calculator.
 * Pure functions, no browser APIs. Tests: ./roi.test.mjs (kept in this file because Node's
 * type stripping cannot resolve extensionless imports between .ts modules).
 *
 * FORMULAS (published on the page; keep ROI_FORMULAS in step):
 *   Total weekly hours        = employees × hours per employee per week
 *   Weekly hours saved        = total weekly hours × automation % ÷ 100
 *   Annual hours saved        = weekly hours saved × working weeks per year
 *   Monthly hours saved       = annual hours saved ÷ 12   (= weekly hours saved × working weeks ÷ 12)
 *   Annual gross labour value = annual hours saved × hourly labour cost
 *   Monthly gross value       = annual gross labour value ÷ 12
 *   Annual operating cost     = monthly operating cost × 12
 *   Monthly net saving        = monthly gross value − monthly operating cost
 *   Annual net saving         = annual gross value − annual operating cost
 *   First-year net benefit    = annual gross value − annual operating cost − one-time implementation cost
 *   First-year ROI            = first-year net benefit ÷ implementation cost × 100 (not shown when that cost is £0 or blank)
 *
 * Monthly figures use the working weeks entered, so monthly × 12 always equals the annual figure.
 * With 52 working weeks this is exactly weekly × 52 ÷ 12. Each saving is counted once: monthly
 * figures are the annual figures divided by 12, never added to them.
 * Blank optional costs are treated as £0 and reported as "not entered".
 */

export type RoiInput = {
  employees: string;
  hoursPerWeek: string;
  hourlyCost: string;
  weeksPerYear: string;
  automationPct: string;
  monthlyCost: string;
  implementationCost: string;
};
export type RoiField = keyof RoiInput;

export const ROI_LABELS: Record<RoiField, string> = {
  employees: "Number of employees performing the task",
  hoursPerWeek: "Hours per employee per week",
  hourlyCost: "Average hourly labour cost",
  weeksPerYear: "Working weeks per year",
  automationPct: "Estimated automation percentage",
  monthlyCost: "Monthly automation operating cost",
  implementationCost: "One-time implementation cost",
};

/** Example starting values (shown as such on the page). */
export const ROI_DEFAULTS: RoiInput = {
  employees: "5", hoursPerWeek: "6", hourlyCost: "22", weeksPerYear: "46", automationPct: "40", monthlyCost: "", implementationCost: "",
};
export const ROI_EMPTY: RoiInput = { employees: "", hoursPerWeek: "", hourlyCost: "", weeksPerYear: "", automationPct: "", monthlyCost: "", implementationCost: "" };

export type RoiResult = {
  /** Inputs as read (numbers). Optional costs are null when left blank. */
  input: { employees: number; hoursPerWeek: number; hourlyCost: number; weeksPerYear: number; automationPct: number; monthlyCost: number | null; implementationCost: number | null };
  weeklyHours: number;
  weeklyHoursSaved: number;
  monthlyHoursSaved: number;
  annualHoursSaved: number;
  monthlyGross: number;
  annualGross: number;
  monthlyOperating: number;
  annualOperating: number;
  monthlyNet: number;
  annualNet: number;
  implementation: number;
  firstYearNet: number;
  /** null when the implementation cost is £0 or blank (division by zero). */
  firstYearRoiPct: number | null;
};
export type RoiValidated = Validated<RoiResult>;

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function calculateAutomationRoi(v: RoiInput): RoiValidated {
  const errors: FieldErrors = {};
  const employees = readNumber(v.employees, { label: ROI_LABELS.employees, min: 0, max: 100_000, integer: true }, "employees", errors);
  const hoursPerWeek = readNumber(v.hoursPerWeek, { label: ROI_LABELS.hoursPerWeek, min: 0, max: 80 }, "hoursPerWeek", errors);
  const hourlyCost = readNumber(v.hourlyCost, { label: ROI_LABELS.hourlyCost, min: 0, max: 1000 }, "hourlyCost", errors);
  const weeksPerYear = readNumber(v.weeksPerYear, { label: ROI_LABELS.weeksPerYear, min: 1, max: 52 }, "weeksPerYear", errors);
  const automationPct = readNumber(v.automationPct, { label: ROI_LABELS.automationPct, min: 0, max: 100 }, "automationPct", errors);
  const monthlyCost = readNumber(v.monthlyCost, { label: ROI_LABELS.monthlyCost, min: 0, max: 10_000_000, optional: true }, "monthlyCost", errors);
  const implementationCost = readNumber(v.implementationCost, { label: ROI_LABELS.implementationCost, min: 0, max: 100_000_000, optional: true }, "implementationCost", errors);
  if (Object.keys(errors).length) return { ok: false, errors };

  const E = employees!, H = hoursPerWeek!, C = hourlyCost!, W = weeksPerYear!, A = automationPct!;
  const weeklyHours = E * H;
  const weeklyHoursSaved = (weeklyHours * A) / 100;
  const annualHoursSaved = weeklyHoursSaved * W;
  const monthlyHoursSaved = annualHoursSaved / 12;
  const annualGross = annualHoursSaved * C;
  const monthlyGross = annualGross / 12;
  const monthlyOperating = monthlyCost ?? 0;
  const annualOperating = monthlyOperating * 12;
  const implementation = implementationCost ?? 0;
  const firstYearNet = annualGross - annualOperating - implementation;
  const firstYearRoiPct = implementation > 0 ? (firstYearNet / implementation) * 100 : null;

  const warnings: string[] = [];
  if (weeklyHours === 0) warnings.push("With no employees or no hours on the task, there is no time to save, so every saving is £0.");
  else if (A === 0) warnings.push("With 0% automation there is nothing to save. Try a cautious figure based on a pilot or a similar process.");
  if (C === 0 && weeklyHours > 0 && A > 0) warnings.push("With an hourly cost of £0, the hours saved have no labour value in this calculation.");
  if (A > 80) warnings.push("Automating more than 80% of a task is unusual: exceptions and checks normally still need people.");
  if (H > 40) warnings.push("More than 40 hours per employee per week on one task is unusual. Check the figure.");
  if (monthlyOperating > monthlyGross && monthlyOperating > 0) warnings.push("The monthly operating cost is higher than the labour value saved, so the monthly net saving is negative.");
  if (implementation === 0) warnings.push(implementationCost === null ? "First-year ROI is not shown because no implementation cost was entered." : "First-year ROI is not shown because the implementation cost is £0 (a return cannot be divided by zero).");
  else if (firstYearNet < 0) warnings.push("The first-year net benefit is negative: on these figures, the first year's savings would not cover the costs.");

  return {
    ok: true,
    warnings,
    result: {
      input: { employees: E, hoursPerWeek: H, hourlyCost: C, weeksPerYear: W, automationPct: A, monthlyCost, implementationCost },
      weeklyHours: round2(weeklyHours),
      weeklyHoursSaved: round2(weeklyHoursSaved),
      monthlyHoursSaved: round2(monthlyHoursSaved),
      annualHoursSaved: round2(annualHoursSaved),
      monthlyGross: round2(monthlyGross),
      annualGross: round2(annualGross),
      monthlyOperating: round2(monthlyOperating),
      annualOperating: round2(annualOperating),
      monthlyNet: round2(monthlyGross - monthlyOperating),
      annualNet: round2(annualGross - annualOperating),
      implementation: round2(implementation),
      firstYearNet: round2(firstYearNet),
      firstYearRoiPct: firstYearRoiPct === null ? null : Math.round(firstYearRoiPct * 10) / 10,
    },
  };
}

// ─────────────────────────────── Formatting and exports ───────────────────────────────

export const fmtGbp = (n: number) => `${n < 0 ? "−" : ""}£${Math.abs(n).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const fmtNum = (n: number, dp = 2) => `${n < 0 ? "−" : ""}${Math.abs(n).toLocaleString("en-GB", { maximumFractionDigits: dp })}`;
export const fmtPct = (n: number | null) => (n === null ? "Not available" : `${fmtNum(n, 1)}%`);

/** The worked formulas with the user's own numbers. */
export function roiWorkings(r: RoiResult): { label: string; formula: string; value: string }[] {
  const i = r.input;
  const mc = i.monthlyCost === null ? "£0.00 (not entered)" : fmtGbp(i.monthlyCost);
  const ic = i.implementationCost === null ? "£0.00 (not entered)" : fmtGbp(i.implementationCost);
  return [
    { label: "Total weekly hours", formula: `${fmtNum(i.employees)} employees × ${fmtNum(i.hoursPerWeek)} hours`, value: `${fmtNum(r.weeklyHours)} hours` },
    { label: "Weekly hours saved", formula: `${fmtNum(r.weeklyHours)} × ${fmtNum(i.automationPct)}% ÷ 100`, value: `${fmtNum(r.weeklyHoursSaved)} hours` },
    { label: "Annual hours saved", formula: `${fmtNum(r.weeklyHoursSaved)} × ${fmtNum(i.weeksPerYear)} working weeks`, value: `${fmtNum(r.annualHoursSaved)} hours` },
    { label: "Monthly hours saved", formula: `${fmtNum(r.annualHoursSaved)} ÷ 12`, value: `${fmtNum(r.monthlyHoursSaved)} hours` },
    { label: "Annual gross labour value", formula: `${fmtNum(r.annualHoursSaved)} hours × ${fmtGbp(i.hourlyCost)}`, value: fmtGbp(r.annualGross) },
    { label: "Monthly gross labour value", formula: `${fmtGbp(r.annualGross)} ÷ 12`, value: fmtGbp(r.monthlyGross) },
    { label: "Monthly net saving", formula: `${fmtGbp(r.monthlyGross)} − ${mc}`, value: fmtGbp(r.monthlyNet) },
    { label: "Annual net saving", formula: `${fmtGbp(r.annualGross)} − ${fmtGbp(r.annualOperating)} (${mc} × 12)`, value: fmtGbp(r.annualNet) },
    { label: "First-year net benefit", formula: `${fmtGbp(r.annualGross)} − ${fmtGbp(r.annualOperating)} − ${ic}`, value: fmtGbp(r.firstYearNet) },
    {
      label: "First-year ROI",
      formula: r.firstYearRoiPct === null ? "Needs an implementation cost above £0" : `${fmtGbp(r.firstYearNet)} ÷ ${fmtGbp(r.implementation)} × 100`,
      value: fmtPct(r.firstYearRoiPct),
    },
  ];
}

const DISCLAIMER = "These are estimates based on the figures entered, not guaranteed savings or actual project costs. Time saved becomes a cash saving only if it is redeployed or costs fall.";

/** Plain-text report for copying and printing. */
export function roiReport(r: RoiResult): string {
  const i = r.input;
  return [
    "AI AUTOMATION ROI ESTIMATE",
    "ClickMasters free tool: /resources/free-tools/ai-automation-roi-calculator",
    "",
    "INPUTS",
    `- ${ROI_LABELS.employees}: ${fmtNum(i.employees)}`,
    `- ${ROI_LABELS.hoursPerWeek}: ${fmtNum(i.hoursPerWeek)}`,
    `- ${ROI_LABELS.hourlyCost}: ${fmtGbp(i.hourlyCost)}`,
    `- ${ROI_LABELS.weeksPerYear}: ${fmtNum(i.weeksPerYear)}`,
    `- ${ROI_LABELS.automationPct}: ${fmtNum(i.automationPct)}%`,
    `- ${ROI_LABELS.monthlyCost}: ${i.monthlyCost === null ? "not entered (£0 used)" : fmtGbp(i.monthlyCost)}`,
    `- ${ROI_LABELS.implementationCost}: ${i.implementationCost === null ? "not entered (£0 used)" : fmtGbp(i.implementationCost)}`,
    "",
    "HOURS SAVED",
    `- Total weekly hours on the task: ${fmtNum(r.weeklyHours)}`,
    `- Weekly hours saved: ${fmtNum(r.weeklyHoursSaved)}`,
    `- Monthly hours saved: ${fmtNum(r.monthlyHoursSaved)}`,
    `- Annual hours saved: ${fmtNum(r.annualHoursSaved)}`,
    "",
    "MONTHLY",
    `- Gross labour value saved: ${fmtGbp(r.monthlyGross)}`,
    `- Operating cost: ${fmtGbp(r.monthlyOperating)}`,
    `- Net estimated saving: ${fmtGbp(r.monthlyNet)}`,
    "",
    "ANNUAL AND FIRST YEAR",
    `- Gross labour value saved: ${fmtGbp(r.annualGross)}`,
    `- Operating cost: ${fmtGbp(r.annualOperating)}`,
    `- Net estimated saving: ${fmtGbp(r.annualNet)}`,
    `- One-time implementation cost: ${fmtGbp(r.implementation)}`,
    `- First-year net benefit: ${fmtGbp(r.firstYearNet)}`,
    `- First-year ROI: ${fmtPct(r.firstYearRoiPct)}`,
    "",
    "WORKINGS",
    ...roiWorkings(r).map((w) => `- ${w.label} = ${w.formula} = ${w.value}`),
    "",
    DISCLAIMER,
  ].join("\n");
}

const csvCell = (s: string | number) => {
  const t = String(s);
  return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
};

/** CSV with plain numbers (no £ or thousands separators) so spreadsheets can calculate with them. */
export function roiCsv(r: RoiResult): string {
  const i = r.input;
  const f = (n: number) => n.toFixed(2);
  const rows: (string | number)[][] = [
    ["Section", "Item", "Value", "Unit"],
    ["Input", ROI_LABELS.employees, i.employees, "people"],
    ["Input", ROI_LABELS.hoursPerWeek, i.hoursPerWeek, "hours"],
    ["Input", ROI_LABELS.hourlyCost, f(i.hourlyCost), "GBP"],
    ["Input", ROI_LABELS.weeksPerYear, i.weeksPerYear, "weeks"],
    ["Input", ROI_LABELS.automationPct, i.automationPct, "%"],
    ["Input", ROI_LABELS.monthlyCost, i.monthlyCost === null ? "" : f(i.monthlyCost), i.monthlyCost === null ? "GBP (not entered)" : "GBP"],
    ["Input", ROI_LABELS.implementationCost, i.implementationCost === null ? "" : f(i.implementationCost), i.implementationCost === null ? "GBP (not entered)" : "GBP"],
    ["Hours", "Total weekly hours", f(r.weeklyHours), "hours"],
    ["Hours", "Weekly hours saved", f(r.weeklyHoursSaved), "hours"],
    ["Hours", "Monthly hours saved", f(r.monthlyHoursSaved), "hours"],
    ["Hours", "Annual hours saved", f(r.annualHoursSaved), "hours"],
    ["Monthly", "Gross labour value saved", f(r.monthlyGross), "GBP"],
    ["Monthly", "Operating cost", f(r.monthlyOperating), "GBP"],
    ["Monthly", "Net estimated saving", f(r.monthlyNet), "GBP"],
    ["Annual", "Gross labour value saved", f(r.annualGross), "GBP"],
    ["Annual", "Operating cost", f(r.annualOperating), "GBP"],
    ["Annual", "Net estimated saving", f(r.annualNet), "GBP"],
    ["First year", "One-time implementation cost", f(r.implementation), "GBP"],
    ["First year", "Net benefit", f(r.firstYearNet), "GBP"],
    ["First year", "ROI", r.firstYearRoiPct === null ? "" : r.firstYearRoiPct.toFixed(1), r.firstYearRoiPct === null ? "% (not available: no implementation cost)" : "%"],
    ["Note", DISCLAIMER, "", ""],
  ];
  return rows.map((row) => row.map(csvCell).join(",")).join("\r\n") + "\r\n";
}

// ═════════════════════════════════════════════════════════════════════════════
// TOOL 3: SEO Meta Tag & SERP Preview
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Default editorial guidance (characters). These are working ranges, not limits published by
 * Google: results are truncated by pixel width and device, and titles or descriptions may be
 * rewritten. The user can change them in the tool.
 */
export type SerpGuidance = { titleMin: number; titleMax: number; descMin: number; descMax: number };
export const SERP_GUIDANCE: SerpGuidance = { titleMin: 50, titleMax: 60, descMin: 140, descMax: 160 };
export const SERP_GUIDANCE_LABELS: Record<keyof SerpGuidance, string> = {
  titleMin: "Title minimum", titleMax: "Title maximum", descMin: "Description minimum", descMax: "Description maximum",
};

/** Approximate preview widths in pixels (used only to shorten the illustrative preview). */
export const SERP_LIMITS = {
  title: { desktopPx: 600, mobilePx: 520 },
  description: { mobileMax: 120, desktopPx: 920, mobilePx: 680 },
};

/** Reads the four guidance fields; invalid values are reported and the defaults are used instead. */
export function readGuidance(raw: Record<keyof SerpGuidance, string>): { guidance: SerpGuidance; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const g = { ...SERP_GUIDANCE };
  for (const key of Object.keys(SERP_GUIDANCE) as (keyof SerpGuidance)[]) {
    const n = readNumber(raw[key], { label: SERP_GUIDANCE_LABELS[key], min: 1, max: key.startsWith("title") ? 200 : 400, integer: true }, key, errors);
    if (n !== null) g[key] = n;
  }
  if (!errors.titleMin && !errors.titleMax && g.titleMin > g.titleMax) errors.titleMax = "Title maximum must be at least the title minimum.";
  if (!errors.descMin && !errors.descMax && g.descMin > g.descMax) errors.descMax = "Description maximum must be at least the description minimum.";
  if (errors.titleMin || errors.titleMax) { g.titleMin = SERP_GUIDANCE.titleMin; g.titleMax = SERP_GUIDANCE.titleMax; }
  if (errors.descMin || errors.descMax) { g.descMin = SERP_GUIDANCE.descMin; g.descMax = SERP_GUIDANCE.descMax; }
  return { guidance: g, errors };
}

export type LengthStatus = "empty" | "short" | "good" | "long";
export function lengthStatus(len: number, min: number, max: number): LengthStatus {
  if (len === 0) return "empty";
  if (len < min) return "short";
  if (len > max) return "long";
  return "good";
}

/** Characters as people count them (emoji and accents count once). */
export const charCount = (s: string) => Array.from(s).length;

/**
 * Cuts text to fit `maxPx` using a width function, adding an ellipsis like a results page.
 * `measure` is a canvas measurement in the browser; tests pass a fixed-width stub.
 */
export function truncateToWidth(text: string, maxPx: number, measure: (s: string) => number): { text: string; truncated: boolean } {
  const t = text.trim().replace(/\s+/g, " ");
  if (measure(t) <= maxPx) return { text: t, truncated: false };
  const chars = Array.from(t);
  let lo = 0;
  let hi = chars.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (measure(chars.slice(0, mid).join("") + " …") <= maxPx) lo = mid;
    else hi = mid - 1;
  }
  let cut = chars.slice(0, lo).join("");
  // Prefer breaking at a word boundary if one is reasonably close.
  const space = cut.lastIndexOf(" ");
  if (space > cut.length * 0.7) cut = cut.slice(0, space);
  return { text: `${cut.replace(/[\s,;:–-]+$/, "")} …`, truncated: true };
}

/** Rough width estimate when no canvas is available (average Arial glyph ≈ 0.55em). */
export const approxWidth = (fontPx: number) => (s: string) => Array.from(s).length * fontPx * 0.55;

/** "https://www.example.co.uk/services/ai/?q=1" → "example.co.uk › services › ai". */
export function serpBreadcrumb(raw: string): string {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "http:" && u.protocol !== "https:") return "";
    const host = u.hostname.replace(/^www\./, "");
    const parts = u.pathname.split("/").filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch { return p; } });
    return [host, ...parts].join(" › ");
  } catch {
    return "";
  }
}

export const PAGE_TYPES = [
  ["home", "Home page"],
  ["service", "Service page"],
  ["product", "Product page"],
  ["category", "Category or collection page"],
  ["article", "Blog post or article"],
  ["guide", "Guide or how-to"],
  ["landing", "Landing page"],
  ["local", "Local business or location page"],
  ["tool", "Online tool or calculator"],
  ["other", "Other"],
] as const;
export type PageType = (typeof PAGE_TYPES)[number][0];
export const pageTypeLabel = (v: string) => PAGE_TYPES.find(([k]) => k === v)?.[1] ?? "";

export type SerpInput = { url: string; title: string; description: string; keyword: string; audience: string; pageType: string };
export const SERP_EMPTY: SerpInput = { url: "", title: "", description: "", keyword: "", audience: "", pageType: "" };

export type SerpCheckTone = "ok" | "warn" | "info";
export type SerpCheck = { area: "title" | "description" | "url" | "keyword" | "clarity"; tone: SerpCheckTone; text: string };
export type FieldLength = { length: number; remaining: number; status: LengthStatus; min: number; max: number };
export type SerpAnalysis = {
  errors: FieldErrors;
  title: FieldLength;
  description: FieldLength;
  keyword: { text: string; inTitle: boolean; inDescription: boolean; inUrl: boolean; titleIndex: number } | null;
  checks: SerpCheck[];
};

const SERP_STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "for", "from", "has", "have", "how", "in", "is", "it", "its", "of",
  "on", "or", "our", "that", "the", "their", "this", "to", "we", "what", "with", "you", "your",
]);
const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const wordsOf = (s: string) => norm(s).split(" ").filter(Boolean);
/** Counts whole-phrase matches of `needle` in `hay` (both normalised). */
function phraseCount(hay: string, needle: string): number {
  if (!needle) return 0;
  const h = ` ${norm(hay)} `;
  const n = ` ${needle} `;
  let count = 0;
  for (let i = h.indexOf(n); i !== -1; i = h.indexOf(n, i + n.length - 1)) count++;
  return count;
}
/** Words used more than `limit` times, ignoring short and common words. */
function repeatedWords(s: string, limit: number, minLen: number): [string, number][] {
  const counts = new Map<string, number>();
  for (const w of wordsOf(s)) if (w.length >= minLen && !SERP_STOP_WORDS.has(w)) counts.set(w, (counts.get(w) ?? 0) + 1);
  return [...counts].filter(([, n]) => n > limit);
}
const times = (n: number) => (n === 2 ? "twice" : `${n} times`);

function fieldLength(text: string, min: number, max: number): FieldLength {
  const length = charCount(text);
  return { length, remaining: max - length, status: lengthStatus(length, min, max), min, max };
}

/** Live analysis of a title and description against editorial guidance. Indicative only. */
export function serpAnalyse(input: SerpInput, guidance: SerpGuidance = SERP_GUIDANCE): SerpAnalysis {
  const errors: FieldErrors = {};
  const url = input.url.trim();
  const title = input.title.trim().replace(/\s+/g, " ");
  const description = input.description.trim().replace(/\s+/g, " ");
  const keyword = norm(input.keyword);
  const audience = input.audience.trim();
  if (url && !isHttpUrl(url)) errors.url = "Enter a full URL starting with https:// (for example https://www.example.co.uk/page).";

  const t = fieldLength(title, guidance.titleMin, guidance.titleMax);
  const d = fieldLength(description, guidance.descMin, guidance.descMax);
  const checks: SerpCheck[] = [];
  const add = (area: SerpCheck["area"], tone: SerpCheckTone, text: string) => checks.push({ area, tone, text });
  const range = (g: FieldLength) => `${g.min}–${g.max}`;

  // Title
  if (t.status === "empty") add("title", "warn", "The page title is empty. Every page needs a unique, descriptive title.");
  else if (t.status === "short") add("title", "warn", `The title is ${t.length} characters, below your guidance of ${range(t)}. Consider adding a qualifier, the audience or your brand so it fully describes the page.`);
  else if (t.status === "long") add("title", "warn", `The title is ${t.length} characters, ${-t.remaining} over your guidance of ${range(t)}. It may be shortened in results, so put the most important words first.`);
  else add("title", "ok", `The title is ${t.length} characters, within your guidance of ${range(t)}.`);
  for (const [w, n] of repeatedWords(title, 1, 3)) add("title", "warn", `“${w}” appears ${times(n)} in the title. Repeating words uses space without adding meaning.`);

  // Description
  if (d.status === "empty") add("description", "warn", "The meta description is empty. Without one, search engines choose text from the page.");
  else if (d.status === "short") add("description", "warn", `The description is ${d.length} characters, below your guidance of ${range(d)}. Summarise what the page offers and why it is useful.`);
  else if (d.status === "long") add("description", "warn", `The description is ${d.length} characters, ${-d.remaining} over your guidance of ${range(d)}. It may be cut off, so keep the key message near the start.`);
  else add("description", "ok", `The description is ${d.length} characters, within your guidance of ${range(d)}.`);
  if (d.length > SERP_LIMITS.description.mobileMax && d.status !== "long") add("description", "info", `On mobile, descriptions are often shortened sooner, so make sure the first ${SERP_LIMITS.description.mobileMax} characters or so make sense on their own.`);
  for (const [w, n] of repeatedWords(description, 2, 4)) add("description", "warn", `“${w}” appears ${times(n)} in the description. Vary the wording so it reads naturally.`);

  // URL
  if (!url) add("url", "info", "Add the page URL to show the breadcrumb in the preview and include a canonical tag in the HTML.");
  else if (!errors.url) add("url", "ok", "The URL is valid and is shown as a breadcrumb in the preview.");

  // Keyword
  let kw: SerpAnalysis["keyword"] = null;
  if (keyword) {
    const inTitle = phraseCount(title, keyword) > 0;
    const inDescription = phraseCount(description, keyword) > 0;
    let path = "";
    try { path = url && !errors.url ? new URL(url).pathname : ""; } catch { path = ""; }
    const inUrl = phraseCount(path, keyword) > 0;
    const titleIndex = inTitle ? ` ${norm(title)} `.indexOf(` ${keyword} `) : -1;
    kw = { text: input.keyword.trim(), inTitle, inDescription, inUrl, titleIndex };
    // An empty title already has its own warning.
    if (!title) { /* nothing to add */ } else if (!inTitle) add("keyword", "warn", `The primary keyword “${kw.text}” is not in the title. Include it, or a close variation, if it describes the page.`);
    else if (titleIndex > 30) add("keyword", "info", "The primary keyword appears late in the title. Moving it nearer the start keeps it visible if the title is shortened.");
    else add("keyword", "ok", "The primary keyword appears in the title, near the start.");
    if (description) add("keyword", inDescription ? "ok" : "info", inDescription ? "The primary keyword appears in the description." : "The primary keyword is not in the description. Including it naturally can make the snippet more clearly relevant to the search.");
    if (path && path !== "/") add("keyword", inUrl ? "ok" : "info", inUrl ? "The primary keyword appears in the URL." : "The primary keyword is not in the URL path. That is fine for existing pages: do not change a live URL just for this.");
    const total = phraseCount(title, keyword) + phraseCount(description, keyword);
    if (total >= 3) add("keyword", "warn", `The primary keyword appears ${total} times across the title and description. Repetition can read as keyword stuffing; once in each is usually enough.`);
  } else {
    add("keyword", "info", "Add a primary keyword to check whether your title and description include it.");
  }

  // Clarity and readability
  const shouty = (s: string) => s.length > 10 && s === s.toUpperCase() && /\p{Lu}/u.test(s);
  if (shouty(title)) add("clarity", "warn", "The title is written entirely in capitals, which is harder to read. Use title case or sentence case.");
  if (shouty(description)) add("clarity", "warn", "The description is written entirely in capitals, which is harder to read.");
  if (title && description && norm(title) === norm(description)) add("clarity", "warn", "The title and description are the same. Use the description to add detail the title cannot.");
  else if (title && description && norm(description).startsWith(norm(title))) add("clarity", "info", "The description starts by repeating the title. Use the opening words to add new information.");
  if (/[!?]{2,}/.test(title + " " + description) || (title.match(/!/g)?.length ?? 0) > 1) add("clarity", "warn", "Repeated exclamation or question marks can look like spam. One is plenty.");
  const separators = (title.match(/\s[|–—-]\s|\s?\|\s?/g) ?? []).length;
  if (separators >= 3) add("clarity", "info", `The title uses ${separators} separators. Fewer, clearer phrases are easier to scan.`);
  if (/^(home|homepage|home page|untitled|new page|page( \d+)?|welcome)$/i.test(title)) add("clarity", "warn", "The title is generic. Describe what the page is about instead.");
  if (/lorem ipsum|\[[^\]]*\]|\{[^}]*\}|\bTODO\b|\bTBC\b/i.test(title + " " + description)) add("clarity", "warn", "Placeholder text was found (for example [square brackets], lorem ipsum or TBC). Replace it before publishing.");
  const longSentence = description.split(/(?<=[.!?])\s+/).find((s) => wordsOf(s).length > 25);
  if (longSentence) add("clarity", "info", "The description contains a sentence of more than 25 words. Shorter sentences are easier to scan in results.");
  if (description && !/[.!?…]$/.test(description) && d.status !== "long") add("clarity", "info", "The description does not end with punctuation. A complete sentence usually reads better.");
  if (audience && title && description && !norm(`${title} ${description}`).includes(norm(audience))) add("clarity", "info", `Your target audience (“${audience}”) is not mentioned. If it fits naturally, saying who the page is for can help the right people choose it.`);

  return { errors, title: t, description: d, keyword: kw, checks };
}

// ─────────── Template-based suggestions (no AI service, no keyword data) ───────────

// "it" is left out on purpose: "how it works" must not become "how IT works" (type "IT" to keep it).
const ACRONYMS = new Set(["ai", "api", "b2b", "b2c", "cms", "crm", "erp", "faq", "faqs", "hr", "llm", "nhs", "ppc", "seo", "serp", "sme", "smes", "uk", "ui", "ux", "url", "utm", "vat"]);
const acronym = (w: string) => {
  const k = w.toLowerCase();
  if (!ACRONYMS.has(k)) return w;
  return k.endsWith("s") && ACRONYMS.has(k.slice(0, -1)) ? `${k.slice(0, -1).toUpperCase()}s` : k.toUpperCase();
};
/** Keeps acronyms such as SEO, AI and UK in capitals, leaving other words as typed. */
export const fixAcronyms = (s: string) => s.split(" ").map(acronym).join(" ");
/** Headline case that keeps acronyms such as SEO, AI and UK in capitals. */
export function headline(s: string): string {
  return fixAcronyms(titleCase(s.replace(/\s+/g, " ")));
}

export type SuggestInput = { keyword: string; topic: string; audience: string; pageType: string; brand: string };
export type Suggestions = { titles: string[]; descriptions: string[] };

const tidy = (s: string) => s.replace(/\s+/g, " ").replace(/\s+([,.:?!])/g, "$1").replace(/\.\./g, ".").trim();
const sentence = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

/**
 * Builds title and description alternatives from fixed templates and the user's own words.
 * Deterministic: the same input always gives the same suggestions. Nothing is looked up.
 */
export function metaSuggestions(input: SuggestInput): Validated<Suggestions> {
  const errors: FieldErrors = {};
  const keyword = input.keyword.trim().replace(/\s+/g, " ");
  const topicRaw = input.topic.trim().replace(/\s+/g, " ");
  const audience = input.audience.trim().replace(/\s+/g, " ");
  const brand = input.brand.trim().replace(/\s+/g, " ");
  if (!keyword && !topicRaw) errors.topic = "Enter a primary keyword or a page topic to generate suggestions.";
  if (keyword.length > 80) errors.keyword = "Keep the primary keyword under 80 characters.";
  if (topicRaw.length > 120) errors.topic = "Keep the page topic under 120 characters.";
  if (audience.length > 80) errors.audience = "Keep the target audience under 80 characters.";
  if (brand.length > 60) errors.brand = "Keep the brand name under 60 characters.";
  if (Object.keys(errors).length) return { ok: false, errors };

  const K = headline(keyword || topicRaw); // headline subject
  const topic = fixAcronyms((topicRaw || keyword).replace(/[.!?]+$/, "")); // as typed, for sentences
  const lower = /^\p{Lu}\p{Ll}/u.test(topic) && !/^\p{Lu}{2}/u.test(topic) ? topic.charAt(0).toLowerCase() + topic.slice(1) : topic;
  const A = audience ? ` for ${headline(audience)}` : "";
  const a = audience ? ` for ${fixAcronyms(audience)}` : "";
  const ends = (w: string) => K.toLowerCase().endsWith(w);
  const B = brand ? ` | ${brand}` : "";

  const T: Record<string, string[]> = {
    home: [brand ? `${brand}: ${K}${A}` : `${K}${A}`, `${K}${A}${B}`, `${K}: What We Do and How We Help${B}`],
    service: [`${K}${ends("services") ? "" : " Services"}${A}${B}`, `${K}: How It Works and What's Included${B}`, `Professional ${K}${A}${B}`],
    product: [`${K}${A}${B}`, `${K}: Features and Specifications${B}`, `Buy ${K} Online${B}`],
    category: [`${K}${A}${B}`, `Shop ${K}: Compare the Range${B}`, `Browse ${K}${B}`],
    article: [`What Is ${K}? A Clear Explanation${B}`, `${K}: What You Need to Know${B}`, `${K}${A}: Key Points Explained${B}`],
    guide: [`${K}: A Practical Guide${A}${B}`, `How to Get Started with ${K}${B}`, `${K} Guide: Step by Step${B}`],
    landing: [`${K}${A}${B}`, `Get Started with ${K}${B}`, `${K} Made Simple${B}`],
    local: [`${K} in [Location]${B}`, `${K} Near [Location]${A}${B}`, `[Location] ${K}${B}`],
    tool: [`${K}${ends("tool") || ends("calculator") || ends("generator") || ends("checker") ? "" : " Tool"}${A}${B}`, `Online ${K}${B}`, `${K}: Enter Your Details and See the Results${B}`],
  };
  const D: Record<string, string[]> = {
    home: [
      `${brand ? `${brand} provides` : "We provide"} ${lower}${a}. Find out what we do, how we work and how to get in touch.`,
      `Looking for ${lower}? See what we offer${a}, how we can help and what to do next.`,
      `Welcome to ${brand || "our website"}. Explore ${lower}${a} and find the information you need.`,
    ],
    service: [
      `Find out how our ${lower} service works${a}, what it includes and how to get started.`,
      `Looking for help with ${lower}? Read about our approach, what is included and the next steps.`,
      `${sentence(lower)}${a}: see what we offer, how the process works and how to get in touch.`,
    ],
    product: [
      `Explore ${lower}: key features, specifications and what is included. See whether it suits your needs.`,
      `Discover ${lower}${a}. Compare features and details, then choose the option that fits.`,
      `${sentence(lower)}: find out what it does, who it is for and how to order.`,
    ],
    category: [
      `Browse our range of ${lower}${a}. Compare options and find the right one for your needs.`,
      `Shop ${lower}${a}. Filter by type and features to find what suits you.`,
      `Explore ${lower} in one place, with details to help you compare and choose.`,
    ],
    article: [
      `What is ${lower}? This article explains the basics${a}, the key points to consider and what to do next.`,
      `Read our article on ${lower}: what it means, why it matters and how it affects you.`,
      `${sentence(lower)} explained${a}, in plain English, with the main points you need to know.`,
    ],
    guide: [
      `A practical guide to ${lower}${a}. Follow clear steps, avoid common mistakes and get started.`,
      `Learn how ${lower} works with this step-by-step guide, including tips and common mistakes to avoid.`,
      `Everything you need to get started with ${lower}${a}, explained step by step.`,
    ],
    landing: [
      `${sentence(lower)}${a}. See how it works, what you get and how to get started today.`,
      `Discover ${lower}${a}: the benefits, how it works and the next step.`,
      `Find out how ${lower} can help${a}, and get started in a few simple steps.`,
    ],
    local: [
      `${sentence(lower)} in [Location]${a}. Find out what we offer, our opening hours and how to contact us.`,
      `Looking for ${lower} near [Location]? See our services, opening hours and how to get in touch.`,
      `Local ${lower} in [Location]: what we do, where to find us and how to book.`,
    ],
    tool: [
      `Use our online ${lower}${a}. Enter your details, see the results and copy them in a few clicks.`,
      `Try this ${lower}${a}: fill in a short form and get results you can use straight away.`,
      `${sentence(lower)}${a}, online. Enter your information and review the results in your browser.`,
    ],
  };
  const genericTitles = [`${K}${A}${B}`, `${K}: What You Need to Know${B}`, `A Guide to ${K}${B}`];
  const genericDesc = [
    `Learn about ${lower}${a}: what it is, why it matters and what to do next.`,
    `Find clear information on ${lower}${a}, including the key points to consider.`,
  ];
  const type = input.pageType in T ? input.pageType : "";
  const uniq = (list: string[]) => [...new Set(list.map(tidy))].filter(Boolean);
  const titles = uniq([...(type ? T[type] : []), ...genericTitles]).slice(0, 4);
  const descriptions = uniq([...(type ? D[type] : []), ...genericDesc]).slice(0, 4);
  const warnings: string[] = [];
  if (type === "local") warnings.push("Replace [Location] with your town or area before using these suggestions.");
  return { ok: true, result: { titles, descriptions }, warnings };
}

// ─────────── Output formats ───────────

const escapeAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const clean = (s: string) => s.trim().replace(/\s+/g, " ");

/** Title, description and (for a valid URL) canonical tags, ready to paste. */
export function metaTagsHtml({ title, description, url }: Pick<SerpInput, "title" | "description" | "url">): string {
  const lines = [`<title>${escapeAttr(clean(title))}</title>`, `<meta name="description" content="${escapeAttr(clean(description))}">`];
  if (isHttpUrl(url)) lines.push(`<link rel="canonical" href="${escapeAttr(url.trim())}">`);
  return lines.join("\n");
}

/** "Copy both": the title and description as labelled plain text. */
export function metaPlainText({ title, description }: Pick<SerpInput, "title" | "description">): string {
  return `Title: ${clean(title)}\nMeta description: ${clean(description)}`;
}

export function metaTxt(v: SerpInput): string {
  const t = clean(v.title);
  const d = clean(v.description);
  const row = (label: string, value: string) => `${label}: ${value || "(not entered)"}`;
  return [
    "SEO METADATA",
    "Created with the ClickMasters SEO Meta Tag Generator. Check it before publishing.",
    "",
    row("Page URL", v.url.trim()),
    row("Page type", pageTypeLabel(v.pageType)),
    row("Primary keyword", clean(v.keyword)),
    row("Target audience", clean(v.audience)),
    "",
    `Title (${charCount(t)} characters):`,
    t || "(not entered)",
    "",
    `Meta description (${charCount(d)} characters):`,
    d || "(not entered)",
    "",
    "HTML:",
    metaTagsHtml(v),
    "",
  ].join("\n");
}

export function metaJson(v: SerpInput): string {
  const t = clean(v.title);
  const d = clean(v.description);
  const opt = (s: string) => clean(s) || null;
  return JSON.stringify({
    url: v.url.trim() || null,
    title: t,
    titleLength: charCount(t),
    metaDescription: d,
    metaDescriptionLength: charCount(d),
    primaryKeyword: opt(v.keyword),
    targetAudience: opt(v.audience),
    pageType: v.pageType ? pageTypeLabel(v.pageType) || null : null,
    html: metaTagsHtml(v),
  }, null, 2) + "\n";
}

// ═════════════════════════════════════════════════════════════════════════════
// TOOL 4: Schema Markup Generator
// ═════════════════════════════════════════════════════════════════════════════

export type SchemaType = "Organization" | "LocalBusiness" | "Service" | "Article" | "FAQPage" | "BreadcrumbList";
export type SchemaFieldKind = "text" | "url" | "email" | "tel" | "date" | "textarea" | "lines" | "select";
export type SchemaField = {
  name: string; label: string; kind: SchemaFieldKind; required?: boolean; help?: string;
  options?: [string, string][]; placeholder?: string; maxLength?: number; wide?: boolean;
};

/** Labels use British spelling; the schema.org type names themselves are fixed (Organization). */
export const SCHEMA_TYPES: { type: SchemaType; label: string; text: string }[] = [
  { type: "Organization", label: "Organisation (Organization)", text: "Your organisation's name, website, logo and official contact details. Usually added to the home page or an about page." },
  { type: "LocalBusiness", label: "Local business (LocalBusiness)", text: "A business with a physical location that customers visit, such as a shop, surgery or office." },
  { type: "Service", label: "Service", text: "A specific service you provide, linked to the organisation that provides it. Add it to that service's page." },
  { type: "Article", label: "Article", text: "A blog post, guide or news article, with its author, publisher and dates." },
  { type: "FAQPage", label: "FAQ page (FAQPage)", text: "Questions and answers that are visible on the same page." },
  { type: "BreadcrumbList", label: "Breadcrumb trail (BreadcrumbList)", text: "The trail of pages from your home page to the current page, in order." },
];

/** schema.org subtypes of LocalBusiness offered in the form (all are valid schema.org types). */
export const BUSINESS_TYPES: [string, string][] = [
  ["LocalBusiness", "Local business (general)"],
  ["AccountingService", "Accountant or bookkeeper (AccountingService)"],
  ["AutoRepair", "Car repair garage (AutoRepair)"],
  ["BeautySalon", "Beauty salon (BeautySalon)"],
  ["CafeOrCoffeeShop", "Café or coffee shop (CafeOrCoffeeShop)"],
  ["ChildCare", "Nursery or childcare (ChildCare)"],
  ["Dentist", "Dentist (Dentist)"],
  ["Electrician", "Electrician (Electrician)"],
  ["FinancialService", "Financial adviser (FinancialService)"],
  ["HairSalon", "Hairdresser (HairSalon)"],
  ["HomeAndConstructionBusiness", "Builder or trades (HomeAndConstructionBusiness)"],
  ["Hotel", "Hotel (Hotel)"],
  ["InsuranceAgency", "Insurance broker (InsuranceAgency)"],
  ["LegalService", "Solicitor or legal service (LegalService)"],
  ["MedicalClinic", "Medical clinic (MedicalClinic)"],
  ["Plumber", "Plumber (Plumber)"],
  ["RealEstateAgent", "Estate agent (RealEstateAgent)"],
  ["Restaurant", "Restaurant (Restaurant)"],
  ["Store", "Shop (Store)"],
];

export const SCHEMA_FIELDS: Record<Exclude<SchemaType, "FAQPage" | "BreadcrumbList">, SchemaField[]> = {
  Organization: [
    { name: "name", label: "Organisation name", kind: "text", required: true, maxLength: 200 },
    { name: "url", label: "Website URL", kind: "url", required: true, placeholder: "https://www.example.co.uk" },
    { name: "logo", label: "Logo URL", kind: "url", required: true, placeholder: "https://www.example.co.uk/logo.png", help: "A full URL to your logo image file." },
    { name: "description", label: "Description", kind: "textarea", required: true, maxLength: 1000, wide: true, help: "One or two sentences describing the organisation, matching what your site says." },
    { name: "email", label: "Email", kind: "email", placeholder: "hello@example.co.uk" },
    { name: "telephone", label: "Telephone", kind: "tel", placeholder: "+44 20 7946 0000", help: "International format (+44) is clearest." },
    { name: "sameAs", label: "Social profile URLs (one per line)", kind: "lines", wide: true, placeholder: "https://www.linkedin.com/company/example", help: "Only profiles your organisation owns, such as its LinkedIn company page." },
  ],
  LocalBusiness: [
    { name: "name", label: "Business name", kind: "text", required: true, maxLength: 200 },
    { name: "businessType", label: "Business type", kind: "select", required: true, options: BUSINESS_TYPES, help: "Choose the most specific type that fits. If none does, use the general type." },
    { name: "url", label: "Website", kind: "url", required: true, placeholder: "https://www.example.co.uk" },
    { name: "telephone", label: "Telephone", kind: "tel", required: true, placeholder: "+44 113 496 0000" },
    { name: "streetAddress", label: "Street address", kind: "text", required: true, placeholder: "1 High Street" },
    { name: "addressLocality", label: "Town or city", kind: "text", required: true },
    { name: "addressRegion", label: "County or region", kind: "text" },
    { name: "postalCode", label: "Postcode", kind: "text", required: true, placeholder: "LS1 1AA" },
    { name: "addressCountry", label: "Country code", kind: "text", required: true, help: "Two-letter ISO code: GB for the United Kingdom." },
    { name: "openingHours", label: "Opening hours (one per line)", kind: "lines", wide: true, placeholder: "Mo-Fr 09:00-17:30", help: "Days then times, e.g. Mo-Fr 09:00-17:30 or Sa 10:00-14:00. Leave blank if you do not have fixed hours." },
  ],
  Service: [
    { name: "name", label: "Service name", kind: "text", required: true, maxLength: 200 },
    { name: "description", label: "Description", kind: "textarea", required: true, maxLength: 1000, wide: true },
    { name: "providerName", label: "Provider name", kind: "text", required: true, help: "The organisation that provides the service." },
    { name: "providerUrl", label: "Provider website", kind: "url", required: true, placeholder: "https://www.example.co.uk" },
    { name: "url", label: "Service URL", kind: "url", required: true, placeholder: "https://www.example.co.uk/services/bookkeeping", help: "The page that describes this service." },
    { name: "areaServed", label: "Area served", kind: "text", help: "e.g. United Kingdom, or Greater Manchester." },
  ],
  Article: [
    { name: "headline", label: "Headline", kind: "text", required: true, maxLength: 300 },
    { name: "description", label: "Description", kind: "textarea", required: true, maxLength: 1000, wide: true },
    { name: "authorName", label: "Author name", kind: "text", required: true, help: "The real author shown on the article." },
    { name: "authorType", label: "Author type", kind: "select", options: [["Person", "Person"], ["Organization", "Organisation"]] },
    { name: "publisherName", label: "Publisher name", kind: "text", required: true },
    { name: "publisherLogo", label: "Publisher logo URL", kind: "url", required: true, placeholder: "https://www.example.co.uk/logo.png" },
    { name: "url", label: "Article URL", kind: "url", required: true, placeholder: "https://www.example.co.uk/blog/article" },
    { name: "image", label: "Article image URL", kind: "url", help: "Optional, but recommended by Google for Article markup." },
    { name: "datePublished", label: "Published date", kind: "date", required: true },
    { name: "dateModified", label: "Modified date", kind: "date" },
  ],
};

export const SCHEMA_DEFAULTS: Partial<Record<SchemaType, Record<string, string>>> = {
  LocalBusiness: { addressCountry: "GB", businessType: "LocalBusiness" },
  Article: { authorType: "Person" },
};

export type SchemaPair = { a: string; b: string };
export type SchemaInput = { type: SchemaType; fields: Record<string, string>; pairs: SchemaPair[]; today?: string };

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
const TEL = /^\+?[\d\s()-]{6,20}$/;
const COUNTRY = /^[A-Za-z]{2}$/;
const DAY = "(Mo|Tu|We|Th|Fr|Sa|Su)";
const HOURS = new RegExp(`^${DAY}(-${DAY})?(,${DAY}(-${DAY})?)* ([01]\\d|2[0-3]):[0-5]\\d-([01]\\d|2[0-4]):[0-5]\\d$`);
export const SCHEMA_MAX_PAIRS = 30;
const MAX_TEXT = 5000;

export function validDate(s: string) {
  if (!ISO_DATE.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/** Text the user typed, trimmed, with control characters (other than line breaks) removed. */
const cleanText = (s: string) => (s ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim();

/**
 * Builds JSON-LD from user input only. Empty optional fields are left out, never invented,
 * and nothing is looked up. Values are plain strings; JSON.stringify does all escaping.
 */
export function buildSchema(input: SchemaInput): Validated<Record<string, unknown>> {
  const errors: FieldErrors = {};
  const f = Object.fromEntries(Object.entries(input.fields).map(([k, v]) => [k, cleanText(v)]));
  const out: Record<string, unknown> = { "@context": "https://schema.org", "@type": input.type };
  const warnings: string[] = [];
  const today = input.today ?? new Date().toISOString().slice(0, 10);

  if (input.type === "FAQPage" || input.type === "BreadcrumbList") {
    const isFaq = input.type === "FAQPage";
    const rows = input.pairs.slice(0, SCHEMA_MAX_PAIRS).map((p) => ({ a: cleanText(p.a), b: cleanText(p.b) }));
    rows.forEach((r, i) => {
      if (!r.a && !r.b) return;
      if (!r.a) errors[`pair-${i}-a`] = isFaq ? "Enter the question, or remove this pair." : "Enter the page name, or remove this item.";
      else if (r.a.length > (isFaq ? 500 : 200)) errors[`pair-${i}-a`] = isFaq ? "Keep the question under 500 characters." : "Keep the page name under 200 characters.";
      if (!r.b) errors[`pair-${i}-b`] = isFaq ? "Enter the answer, or remove this pair." : "Enter the page URL, or remove this item.";
      else if (isFaq && r.b.length > MAX_TEXT) errors[`pair-${i}-b`] = `Keep the answer under ${MAX_TEXT.toLocaleString("en-GB")} characters.`;
      else if (!isFaq && !isHttpUrl(r.b)) errors[`pair-${i}-b`] = "Enter a full URL starting with https://.";
    });
    // Duplicates: the same question twice, or the same page twice in one trail.
    const seen = new Map<string, number>();
    rows.forEach((r, i) => {
      const key = isFaq ? r.a.toLowerCase() : r.b.replace(/\/+$/, "").toLowerCase();
      if (!key || errors[`pair-${i}-${isFaq ? "a" : "b"}`]) return;
      if (seen.has(key)) errors[`pair-${i}-${isFaq ? "a" : "b"}`] = isFaq ? `This repeats question ${seen.get(key)! + 1}.` : `This URL is already used by item ${seen.get(key)! + 1}. Each page should appear once.`;
      else seen.set(key, i);
    });
    const filled = rows.filter((r) => r.a && r.b);
    const minimum = isFaq ? 1 : 2;
    if (filled.length < minimum && !Object.keys(errors).length) {
      errors.pairs = isFaq ? "Add at least one question with its answer." : "Add at least two breadcrumb items (for example Home and the current page).";
    }
    if (Object.keys(errors).length) return { ok: false, errors };
    if (isFaq) {
      out.mainEntity = filled.map((r) => ({ "@type": "Question", name: r.a, acceptedAnswer: { "@type": "Answer", text: r.b } }));
      warnings.push("Only use FAQPage markup when the same questions and answers are visible on the page. Google shows FAQ rich results only for a limited set of sites, so the markup does not guarantee a rich result.");
    } else {
      // Positions always follow the order shown, starting at 1, so they cannot be out of sequence.
      out.itemListElement = filled.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.a, item: r.b }));
      const hosts = new Set(filled.map((r) => new URL(r.b).hostname.replace(/^www\./, "")));
      if (hosts.size > 1) warnings.push("The breadcrumb URLs are on different websites. A breadcrumb trail should normally stay within one site.");
      const first = new URL(filled[0].b);
      if (first.pathname !== "/" && first.pathname !== "") warnings.push("The first item is not a home page. Breadcrumb trails usually start at the home page.");
    }
    return { ok: true, result: out, warnings };
  }

  const defs = SCHEMA_FIELDS[input.type];
  for (const d of defs) {
    const v = f[d.name] ?? "";
    if (d.required && !v) { errors[d.name] = d.kind === "select" ? `Choose the ${d.label.toLowerCase()}.` : `Enter the ${d.label.toLowerCase()}.`; continue; }
    if (!v) continue;
    const max = d.maxLength ?? (d.kind === "textarea" || d.kind === "lines" ? MAX_TEXT : 500);
    if (v.length > max) { errors[d.name] = `Keep this under ${max.toLocaleString("en-GB")} characters.`; continue; }
    if (d.kind === "url" && !isHttpUrl(v)) errors[d.name] = "Enter a full URL starting with https://.";
    if (d.kind === "email" && !EMAIL.test(v)) errors[d.name] = "Enter a valid email address, such as hello@example.co.uk.";
    if (d.kind === "tel" && !TEL.test(v)) errors[d.name] = "Enter a telephone number using digits, spaces and an optional leading +.";
    if (d.kind === "date" && !validDate(v)) errors[d.name] = "Enter a real date in the format YYYY-MM-DD.";
    if (d.kind === "select" && d.options && !d.options.some(([o]) => o === v)) errors[d.name] = `Choose a ${d.label.toLowerCase()} from the list.`;
    if (d.kind === "lines" && d.name === "sameAs") {
      const bad = listItems(v).find((u) => !isHttpUrl(u));
      if (bad) errors[d.name] = `"${bad}" is not a full URL. Put one https:// address on each line.`;
    }
    if (d.kind === "lines" && d.name === "openingHours") {
      const bad = listItems(v).find((h) => !HOURS.test(h));
      if (bad) errors[d.name] = `"${bad}" is not in the expected format, e.g. Mo-Fr 09:00-17:30.`;
    }
  }
  if (input.type === "LocalBusiness" && f.addressCountry && !errors.addressCountry) {
    // "UK" is two letters but is not the ISO 3166 code for the United Kingdom (GB is).
    if (/^(uk|united kingdom|england|scotland|wales|northern ireland|great britain|britain)$/i.test(f.addressCountry)) errors.addressCountry = "Use the ISO code GB for anywhere in the United Kingdom.";
    else if (!COUNTRY.test(f.addressCountry)) errors.addressCountry = "Use a two-letter country code, e.g. GB.";
  }
  if (input.type === "Article" && validDate(f.datePublished ?? "") && validDate(f.dateModified ?? "") && f.dateModified < f.datePublished) {
    errors.dateModified = "The modified date cannot be before the published date.";
  }
  if (Object.keys(errors).length) return { ok: false, errors };

  const put = (key: string, val: unknown) => { if (val !== "" && val !== undefined && !(Array.isArray(val) && !val.length)) out[key] = val; };
  const compact = (o: Record<string, string | undefined>) => Object.fromEntries(Object.entries(o).filter(([, v]) => v));

  switch (input.type) {
    case "Organization":
      put("name", f.name); put("url", f.url); put("logo", f.logo); put("description", f.description);
      put("email", f.email); put("telephone", f.telephone); put("sameAs", listItems(f.sameAs));
      break;
    case "LocalBusiness":
      out["@type"] = f.businessType;
      put("name", f.name); put("url", f.url); put("telephone", f.telephone);
      out.address = compact({
        "@type": "PostalAddress", streetAddress: f.streetAddress, addressLocality: f.addressLocality,
        addressRegion: f.addressRegion, postalCode: f.postalCode.toUpperCase(), addressCountry: f.addressCountry.toUpperCase(),
      });
      put("openingHours", listItems(f.openingHours));
      warnings.push("Google also recommends an image of the business, and geo-coordinates if you know them. Add them only with real values; this generator does not guess them.");
      break;
    case "Service":
      put("name", f.name); put("description", f.description); put("url", f.url);
      out.provider = compact({ "@type": "Organization", name: f.providerName, url: f.providerUrl });
      put("areaServed", f.areaServed);
      break;
    case "Article":
      put("headline", f.headline); put("description", f.description); put("image", f.image);
      out.mainEntityOfPage = { "@type": "WebPage", "@id": f.url };
      out.author = compact({ "@type": f.authorType === "Organization" ? "Organization" : "Person", name: f.authorName });
      out.publisher = { "@type": "Organization", name: f.publisherName, logo: { "@type": "ImageObject", url: f.publisherLogo } };
      put("datePublished", f.datePublished); put("dateModified", f.dateModified);
      if (charCount(f.headline) > 110) warnings.push("Long headlines may be cut off in some search features. Consider a shorter headline.");
      if (!f.image) warnings.push("Google recommends at least one image for Article markup.");
      if (f.datePublished > today) warnings.push("The published date is in the future. Use the date the article was actually published.");
      break;
  }
  return { ok: true, result: out, warnings };
}

/** Labels of required fields that are still empty (for the live preview's "still needed" note). */
export function schemaMissing(type: SchemaType, fields: Record<string, string>, pairs: SchemaPair[]): string[] {
  if (type === "FAQPage") return pairs.some((p) => p.a.trim() && p.b.trim()) ? [] : ["at least one question and answer"];
  if (type === "BreadcrumbList") return pairs.filter((p) => p.a.trim() && p.b.trim()).length >= 2 ? [] : ["at least two breadcrumb items"];
  return SCHEMA_FIELDS[type].filter((d) => d.required && !(fields[d.name] ?? "").trim()).map((d) => d.label.toLowerCase());
}

/** Confirms the generated text parses as JSON and has the basic JSON-LD shape. */
export function validateJsonLd(text: string): { valid: boolean; message: string } {
  try {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return { valid: false, message: "JSON-LD must be a single object." };
    if (parsed["@context"] !== "https://schema.org") return { valid: false, message: "Missing @context of https://schema.org." };
    if (typeof parsed["@type"] !== "string") return { valid: false, message: "Missing @type." };
    return { valid: true, message: "Valid JSON with a schema.org @context and @type." };
  } catch (e) {
    return { valid: false, message: `Invalid JSON: ${(e as Error).message}` };
  }
}

/**
 * JSON-LD inside a script tag. "<", ">" and "&" are written as Unicode escapes (still the same
 * JSON values), so text such as "</script>" or "<!--" cannot end the tag or open a comment.
 */
export function jsonLdScript(obj: Record<string, unknown>): string {
  const json = JSON.stringify(obj, null, 2)
    .replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `<script type="application/ld+json">\n${json}\n</script>`;
}

export type JsonToken = { t: string; k: "key" | "string" | "number" | "literal" | "punct" | "space" };
/** Splits formatted JSON into tokens for highlighting. Rendered as text, never as HTML. */
export function tokenizeJson(json: string): JsonToken[] {
  const re = /("(?:\\.|[^"\\])*")(\s*:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false|null)\b|([{}[\],:])|(\s+)/g;
  const out: JsonToken[] = [];
  let last = 0;
  for (let m = re.exec(json); m; m = re.exec(json)) {
    if (m.index > last) out.push({ t: json.slice(last, m.index), k: "punct" });
    if (m[1]) { out.push({ t: m[1], k: m[2] ? "key" : "string" }); if (m[2]) out.push({ t: m[2], k: "punct" }); }
    else if (m[3]) out.push({ t: m[3], k: "number" });
    else if (m[4]) out.push({ t: m[4], k: "literal" });
    else if (m[5]) out.push({ t: m[5], k: "punct" });
    else out.push({ t: m[6], k: "space" });
    last = re.lastIndex;
  }
  if (last < json.length) out.push({ t: json.slice(last), k: "punct" });
  return out;
}

// ═════════════════════════════════════════════════════════════════════════════
// TOOL 5: AI Project Complexity Estimator
// ═════════════════════════════════════════════════════════════════════════════

// TOOL 5, the AI Project Complexity Estimator, has its own module: ./complexity.ts.

// ═════════════════════════════════════════════════════════════════════════════
// TOOL 6: UTM Link Builder
// ═════════════════════════════════════════════════════════════════════════════

// TOOL 6, the UTM Link Builder, has its own module: ./utm.ts.

// ═════════════════════════════════════════════════════════════════════════════
// TOOL 7: Word Counter & Content Analyser
// ═════════════════════════════════════════════════════════════════════════════

// TOOL 7, the Word Counter & Content Analyser, has its own module: ./text-analysis.ts.

// ═════════════════════════════════════════════════════════════════════════════
// TOOL 8: SEO Content Brief Generator
// ═════════════════════════════════════════════════════════════════════════════

export const SEARCH_INTENTS = [
  { id: "informational", label: "Informational (learn or understand)" },
  { id: "commercial", label: "Commercial investigation (compare options)" },
  { id: "transactional", label: "Transactional (buy, book or enquire)" },
  { id: "navigational", label: "Navigational (find a specific brand or page)" },
] as const;

export const CONTENT_TYPES = [
  { id: "guide", label: "Guide or long-form article" },
  { id: "howto", label: "How-to tutorial" },
  { id: "blog", label: "Blog post" },
  { id: "comparison", label: "Comparison or alternatives article" },
  { id: "listicle", label: "List article" },
  { id: "service", label: "Service page" },
  { id: "landing", label: "Landing page" },
] as const;

export type BriefInput = {
  topic: string; primaryKeyword: string; supportingKeywords: string; audience: string; country: string;
  intent: string; contentType: string; minWords: string; maxWords: string;
};

type Outline = { h2: string; h3?: string[] }[];

function outlineFor(type: string, kw: string, topic: string, country: string, supporting: string[]): Outline {
  const K = titleCase(kw);
  const T = titleCase(topic);
  const s = (i: number, fallback: string) => (supporting[i] ? titleCase(supporting[i]) : fallback);
  switch (type) {
    case "howto":
      return [
        { h2: `What You Need Before You Start` },
        { h2: `How to ${T}: Step by Step`, h3: ["Step 1: …", "Step 2: …", "Step 3: …"] },
        { h2: `Common Mistakes with ${K}` },
        { h2: s(0, `Tips for Better Results`) },
        { h2: `How Long It Takes and What It Costs` },
        { h2: "Frequently Asked Questions" },
      ];
    case "comparison":
      return [
        { h2: `${K}: The Options at a Glance`, h3: ["Comparison table"] },
        { h2: "How We Compared Them", h3: ["Criteria and weighting"] },
        { h2: "Option-by-Option Review", h3: ["Option A: strengths, limits, best for", "Option B: strengths, limits, best for"] },
        { h2: `Which ${K} Option Is Right for You?` },
        { h2: s(0, `Costs and Pricing in ${country}`) },
        { h2: "Frequently Asked Questions" },
      ];
    case "listicle":
      return [
        { h2: `${K}: Quick Summary` },
        { h2: `The List`, h3: ["1. …", "2. …", "3. …", "4. …", "5. …"] },
        { h2: "How to Choose", h3: [s(0, "Key criteria")] },
        { h2: "Frequently Asked Questions" },
      ];
    case "service":
      return [
        { h2: `Our ${K} Services`, h3: [s(0, "Service area one"), s(1, "Service area two")] },
        { h2: "Who It Is For and Problems We Solve" },
        { h2: "How We Work", h3: ["Process steps", "What you receive"] },
        { h2: "Results and Examples", h3: ["Case studies or evidence you can verify"] },
        { h2: `Pricing Factors in ${country}` },
        { h2: "Frequently Asked Questions" },
      ];
    case "landing":
      return [
        { h2: "The Problem You Solve" },
        { h2: `What You Get`, h3: ["Benefit one", "Benefit two", "Benefit three"] },
        { h2: "How It Works" },
        { h2: "Proof", h3: ["Verifiable evidence only"] },
        { h2: "Common Objections Answered" },
      ];
    case "blog":
      return [
        { h2: `Why ${T} Matters Now` },
        { h2: `What Is ${K}?` },
        { h2: s(0, "Key Points to Understand"), h3: supporting.slice(1, 3).map(titleCase) },
        { h2: "What This Means for You" },
        { h2: "Next Steps" },
      ];
    default: // guide
      return [
        { h2: `What Is ${K}?`, h3: ["Definition in plain English", "Why it matters"] },
        { h2: `How ${K} Works`, h3: supporting.slice(0, 2).map(titleCase) },
        { h2: `Benefits and Limitations` },
        { h2: `How to Get Started with ${K}`, h3: ["Step-by-step approach", "What you need"] },
        { h2: `Costs and Considerations in ${country}` },
        { h2: `Common Mistakes to Avoid` },
        { h2: "Frequently Asked Questions" },
      ];
  }
}

const OBJECTIVES: Record<string, string> = {
  informational: "Explain the topic clearly and completely so the reader understands it and knows what to do next.",
  commercial: "Help the reader compare options fairly and choose the right one for their situation.",
  transactional: "Give the reader the information and confidence to take action, such as buying, booking or enquiring.",
  navigational: "Help the reader reach the specific brand, product or page they are looking for quickly.",
};
const CTAS: Record<string, string> = {
  informational: "A soft next step: a related guide, a free resource or a checklist download. Avoid a hard sales pitch for readers who are still learning.",
  commercial: "Invite the reader to see how your option compares: a consultation, demo, case study or comparison checklist.",
  transactional: "One clear primary action (buy, book, request a quote or contact) repeated near the top and the end, with reassurance about what happens next.",
  navigational: "Point straight to the destination page, with clear links to the most-used sections.",
};

export function contentBrief(input: BriefInput): Validated<string> {
  const errors: FieldErrors = {};
  const topic = input.topic.trim();
  const kw = input.primaryKeyword.trim().replace(/\s+/g, " ");
  const audience = input.audience.trim();
  const country = input.country.trim() || "United Kingdom";
  if (!topic) errors.topic = "Enter the topic.";
  if (!kw) errors.primaryKeyword = "Enter the primary keyword.";
  else if (kw.length > 100) errors.primaryKeyword = "Keep the primary keyword under 100 characters.";
  if (!audience) errors.audience = "Describe the target audience.";
  const intent = SEARCH_INTENTS.find((i) => i.id === input.intent);
  if (!intent) errors.intent = "Choose the search intent.";
  const type = CONTENT_TYPES.find((t) => t.id === input.contentType);
  if (!type) errors.contentType = "Choose the content type.";
  const min = readNumber(input.minWords, { label: "Minimum word count", min: 100, max: 20000, integer: true }, "minWords", errors);
  const max = readNumber(input.maxWords, { label: "Maximum word count", min: 100, max: 20000, integer: true }, "maxWords", errors);
  if (min !== null && max !== null && min > max) errors.maxWords = "The maximum must be at least the minimum.";
  if (Object.keys(errors).length) return { ok: false, errors };

  const supporting = [...new Set(listItems(input.supportingKeywords, true).map((k) => k.toLowerCase()))].filter((k) => k !== kw.toLowerCase()).slice(0, 15);
  const K = titleCase(kw);
  const uk = /^(uk|united kingdom|great britain|britain|england|scotland|wales|northern ireland)$/i.test(country);
  const year = new Date().getFullYear();

  const titleIdeas: Record<string, string> = {
    guide: `${K}: A Practical Guide${uk ? " for UK Businesses" : ""}`,
    howto: `How to ${titleCase(topic)}: Step-by-Step Guide`,
    blog: `${K}: What You Need to Know in ${year}`,
    comparison: `${K}: Options Compared${uk ? " (UK)" : ""}`,
    listicle: `${K}: Key Options to Consider`,
    service: `${K}${uk ? " UK" : ` in ${country}`} | [Your Brand]`,
    landing: `${K} | [Your Brand]`,
  };
  const title = titleIdeas[type!.id];
  const outline = outlineFor(type!.id, kw, topic, uk ? "the UK" : country, supporting);
  const middle = Math.max(1, Math.round((min! + max!) / 2 / 100) * 100);

  const questions = [
    `What is ${kw}, in plain terms?`,
    `Who is ${kw} for, and when is it not the right choice?`,
    `How does ${kw} work in practice?`,
    `What does ${kw} cost${uk ? " in the UK" : ` in ${country}`}, and what affects the price?`,
    `How long does it take to see results?`,
    `What are the most common mistakes with ${kw}?`,
    intent!.id === "commercial" ? `How do the main ${kw} options compare?` : `What should I do first?`,
    ...supporting.slice(0, 3).map((s) => `How does ${s} relate to ${kw}?`),
  ];

  const placement = supporting.length
    ? supporting.map((s, i) => {
      const where = i === 0 ? "an H2 heading and the introduction"
        : i < 3 ? "an H2 or H3 heading and the body copy under it"
          : i < 6 ? "the body copy or an FAQ answer, where it reads naturally"
            : "body copy or image alt text only if genuinely relevant";
      return `- "${s}": ${where}.`;
    })
    : ["- No supporting keywords supplied. Add related terms and synonyms your audience uses."];

  const lines = [
    `# Content Brief: ${titleCase(topic)}`,
    "",
    "_Template-based draft from the ClickMasters free content brief generator. No live search data, keyword volumes or AI were used. Edit before use._",
    "",
    "## Overview",
    `- Primary keyword: ${kw}`,
    `- Supporting keywords: ${supporting.length ? supporting.join(", ") : "none supplied"}`,
    `- Target audience: ${audience}`,
    `- Country / market: ${country}`,
    `- Search intent: ${intent!.label}`,
    `- Content type: ${type!.label}`,
    `- Target length: ${min!.toLocaleString("en-GB")}–${max!.toLocaleString("en-GB")} words (aim for around ${middle.toLocaleString("en-GB")}, but let the topic decide)`,
    "",
    "## Proposed SEO Title",
    title,
    `(${charCount(title)} characters. Keep the primary keyword near the start; search engines may rewrite titles.)`,
    "",
    "## Suggested H1",
    type!.id === "howto" ? `How to ${titleCase(topic)}` : type!.id === "service" || type!.id === "landing" ? `${K}${uk ? " for UK Businesses" : ""}` : `${titleCase(topic)}: ${K} Explained`,
    "",
    "## Suggested Meta Description",
    `[Summarise in 120–155 characters what ${audience.toLowerCase()} will learn or get, include "${kw}" naturally, and end with a reason to click.]`,
    "",
    "## Article Objective",
    `${OBJECTIVES[intent!.id]} The reader is ${audience.toLowerCase()}${uk ? " in the UK" : ` in ${country}`}.`,
    "",
    "## Search Intent",
    `${intent!.label}. Before writing, search for "${kw}" yourself and note what the top results have in common (format, depth, angle). Match the format searchers expect, then add something they lack.`,
    "",
    "## Suggested Outline (H2 / H3)",
    "Introduction: state the problem, who the piece is for and what they will get. Use the primary keyword in the first 100 words.",
    ...outline.flatMap((sec) => [`### H2: ${sec.h2}`, ...(sec.h3?.length ? sec.h3.map((h) => `- H3: ${h}`) : [])]),
    "Conclusion: summarise the key points and give one clear next step.",
    "",
    "## Questions to Answer",
    ...questions.map((q) => `- ${q}`),
    "",
    "## Supporting Keyword Placement",
    `- "${kw}": title, H1, first paragraph, one H2, meta description and URL slug (e.g. /${kw.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}).`,
    ...placement,
    "- Use keywords where they read naturally. Do not repeat them to reach a density target.",
    "",
    "## Internal-Link Opportunities",
    `- Link to your main ${type!.id === "service" ? "case studies or examples" : `service or product page related to ${kw}`}, using descriptive anchor text rather than "click here".`,
    "- Link to 2–3 related articles or guides that answer the next question a reader is likely to have.",
    "- Link from existing pages that already rank or receive traffic for related topics back to this new page.",
    `- Link to a relevant tool, template or resource if you have one that helps ${audience.toLowerCase()} act on the advice.`,
    "- Check every link points to a live, indexable page.",
    "",
    "## Content Quality Checklist",
    "- Answers the main question early and directly.",
    "- Includes first-hand experience, examples or original insight, not just a summary of other pages.",
    "- Facts, figures and claims are accurate, current and sourced where needed.",
    "- No invented statistics, testimonials or guarantees.",
    `- Written for ${audience.toLowerCase()}: terms explained, jargon kept to a minimum.`,
    uk ? "- British English spelling and UK context (£, UK regulations, UK examples)." : `- Spelling, currency and examples suit readers in ${country}.`,
    "- Short paragraphs, descriptive headings, and lists or tables where they help.",
    "- Images have meaningful alt text; the page works well on mobile.",
    "- Clear author or organisation information, and a visible date if the topic changes over time.",
    "",
    "## CTA Recommendation",
    CTAS[intent!.id],
  ];
  const warnings: string[] = [];
  if (min! < 300 && ["guide", "comparison"].includes(type!.id)) warnings.push("Guides and comparison articles usually need more than 300 words to cover the topic properly.");
  if (charCount(title) > 60) warnings.push("The proposed title is over 60 characters and may be shortened in search results. Edit it to put the key words first.");
  return { ok: true, result: lines.join("\n"), warnings };
}
