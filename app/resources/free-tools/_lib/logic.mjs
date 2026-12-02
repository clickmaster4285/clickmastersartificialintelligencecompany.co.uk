// ClickMasters Free Tools: calculation and assessment logic.
// Pure functions, no dependencies, no network access. Every function validates its
// input and returns { ok: true, result } or { ok: false, errors: { field: message } }.
// Copied unchanged from the Free Tools pack (src/logic.mjs). Tests: ./logic.test.mjs (npm run test:tools).

// ---------------------------------------------------------------- helpers
const isBlank = (v) => v === undefined || v === null || (typeof v === "string" && v.trim() === "");
function num(errors, input, field, label, { min = -Infinity, max = Infinity, integer = false, optional = false, dflt } = {}) {
  const raw = input[field];
  if (isBlank(raw)) {
    if (optional) return dflt ?? 0;
    errors[field] = `Enter ${label}.`; return NaN;
  }
  const v = typeof raw === "number" ? raw : Number(String(raw).replace(/[,£\s]/g, ""));
  if (!Number.isFinite(v)) { errors[field] = `${cap(label)} must be a number.`; return NaN; }
  if (integer && !Number.isInteger(v)) { errors[field] = `${cap(label)} must be a whole number.`; return NaN; }
  if (v < min) { errors[field] = `${cap(label)} must be at least ${min}.`; return NaN; }
  if (v > max) { errors[field] = `${cap(label)} must be no more than ${max.toLocaleString("en-GB")}.`; return NaN; }
  return v;
}
function pick(errors, input, field, label, options) {
  const v = input[field];
  if (isBlank(v)) { errors[field] = `Choose ${label}.`; return undefined; }
  if (!(v in options)) { errors[field] = `Choose a valid option for ${label}.`; return undefined; }
  return v;
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const round = (v, dp = 2) => (Number.isFinite(v) ? Math.round(v * 10 ** dp) / 10 ** dp : v);
const done = (errors, fn) => (Object.keys(errors).length ? { ok: false, errors } : { ok: true, result: fn() });

// ---------------------------------------------------------------- 1. AI ROI calculator
// Period: everything is converted to a 12-month year; totals cover `years`.
// hoursPerYear       = tasksPerMonth × 12 × minutesPerTask ÷ 60
// automatedTasks/yr  = tasksPerMonth × 12 × automationPct ÷ 100
// netMinutesSaved    = minutesPerTask − reviewMinutesPerTask   (per automated task)
// hoursSaved/yr      = automatedTasks/yr × netMinutesSaved ÷ 60
// annualBenefit      = hoursSaved/yr × hourlyCost
// totalBenefit       = annualBenefit × years
// totalCost          = implementationCost + annualRunningCost × years
// net                = totalBenefit − totalCost
// ROI %              = net ÷ totalCost × 100            (only when totalCost > 0)
// payback (months)   = implementationCost ÷ ((annualBenefit − annualRunningCost) ÷ 12)
//                      (only when annual benefit exceeds annual running cost)
export function aiRoi(input) {
  const e = {};
  const tasks = num(e, input, "tasksPerMonth", "tasks per month", { min: 0, max: 10_000_000 });
  const mins = num(e, input, "minutesPerTask", "minutes per task", { min: 0, max: 100_000 });
  const rate = num(e, input, "hourlyCost", "the hourly cost", { min: 0, max: 100_000 });
  const pct = num(e, input, "automationPct", "the automation percentage", { min: 0, max: 100 });
  const review = num(e, input, "reviewMinutesPerTask", "review minutes per task", { min: 0, max: 100_000, optional: true, dflt: 0 });
  const impl = num(e, input, "implementationCost", "the implementation cost", { min: 0, max: 1e10 });
  const run = num(e, input, "annualRunningCost", "the annual running cost", { min: 0, max: 1e10 });
  const years = num(e, input, "years", "the analysis period", { min: 1, max: 10, integer: true });
  return done(e, () => {
    const hoursPerYear = (tasks * 12 * mins) / 60;
    const automatedTasks = (tasks * 12 * pct) / 100;
    const netMinutes = mins - review;
    const hoursSaved = (automatedTasks * netMinutes) / 60;
    const annualBenefit = hoursSaved * rate;
    const totalBenefit = annualBenefit * years;
    const totalCost = impl + run * years;
    const net = totalBenefit - totalCost;
    const roiPct = totalCost > 0 ? (net / totalCost) * 100 : null;
    const monthlyNet = (annualBenefit - run) / 12;
    let paybackMonths = null, paybackNote;
    if (monthlyNet > 0) { paybackMonths = impl / monthlyNet; paybackNote = impl === 0 ? "No implementation cost entered, so there is nothing to pay back." : undefined; }
    else paybackNote = "Not reached: the estimated annual benefit does not exceed the annual running cost.";
    const warnings = [];
    if (netMinutes < 0) warnings.push("Review time per task is longer than the task itself, so automation adds time in this scenario.");
    if (totalCost === 0) warnings.push("No costs entered, so ROI cannot be calculated.");
    return {
      hoursPerYear: round(hoursPerYear, 1), hoursSavedPerYear: round(hoursSaved, 1), annualBenefit: round(annualBenefit),
      totalBenefit: round(totalBenefit), totalCost: round(totalCost), net: round(net),
      roiPct: roiPct === null ? null : round(roiPct, 1), paybackMonths: paybackMonths === null ? null : round(paybackMonths, 1),
      paybackNote, years, warnings,
    };
  });
}

// ---------------------------------------------------------------- 2. AI readiness assessment
export const READINESS_DIMENSIONS = [
  { id: "objectives", label: "Business objectives", question: "How clearly defined is the business problem you want AI to help with?",
    options: ["No specific problem identified yet", "General interest in a few areas", "One or two problems described, not yet measured", "A specific problem with a measured baseline and an owner"],
    action: "Pick one business problem, describe it in the words of the people affected, and record today's baseline (time, cost or error rate)." },
  { id: "dataAvailability", label: "Data availability", question: "Can the data or documents needed for that problem be accessed?",
    options: ["We do not know where the data is", "It exists but is scattered or hard to extract", "Mostly accessible through exports or reports", "Accessible through APIs or a central data store"],
    action: "List the data sources involved, who owns each and how it can be accessed (API, export, database)." },
  { id: "dataQuality", label: "Data quality", question: "How reliable is that data?",
    options: ["Unknown or known to be poor", "Inconsistent, with duplicates or gaps", "Generally reliable with some clean-up needed", "Well maintained, with clear definitions and owners"],
    action: "Profile a sample of the data for gaps, duplicates and outdated records before committing to a project." },
  { id: "systems", label: "Existing systems", question: "How well connected are your core business systems?",
    options: ["Mainly paper or spreadsheets", "Several systems with little integration", "Main systems in place with some integration", "Integrated systems with documented APIs"],
    action: "Document your core systems and whether they offer APIs; integration effort often outweighs the AI work itself." },
  { id: "processes", label: "Business processes", question: "How well documented is the process you want to improve?",
    options: ["Not documented; varies by person", "Partly documented", "Documented, with known exceptions", "Documented, measured and stable"],
    action: "Map the current process step by step, including exceptions and who approves what." },
  { id: "skills", label: "Technical resources", question: "What technical capability can you draw on?",
    options: ["None in-house and no partner yet", "Limited IT support only", "In-house developers or an existing partner", "Developers with data or AI experience"],
    action: "Identify who will build, integrate and maintain the solution, in-house or with a partner." },
  { id: "governance", label: "Security and governance", question: "Do you have rules for using AI and personal data safely?",
    options: ["No policies yet", "General IT and data protection policies only", "An AI usage policy or DPIA process exists", "AI policy, DPIA process and supplier review in place"],
    action: "Agree an AI use policy, check whether a Data Protection Impact Assessment is needed, and review supplier data terms." },
  { id: "sponsorship", label: "Ownership and sponsorship", question: "Who would own an AI project and its results?",
    options: ["No one identified", "Interest from individuals, no sponsor", "A sponsor, but no day-to-day owner", "A sponsor and a business owner with time allocated"],
    action: "Name an executive sponsor and a business owner who will be responsible for adoption and results." },
];
export const READINESS_BANDS = [
  { min: 0, max: 39, label: "Early stage", summary: "Focus on foundations: a clear problem, accessible data and ownership. A small discovery exercise is a better first step than building." },
  { min: 40, max: 59, label: "Developing", summary: "Some foundations are in place. Close the main gaps below before committing to a build; a limited proof of concept may help clarify them." },
  { min: 60, max: 79, label: "Ready for a focused pilot", summary: "You could run a time-boxed pilot on one well-defined use case, with success measures agreed up front." },
  { min: 80, max: 100, label: "Well prepared", summary: "Strong foundations. Prioritise use cases by value and risk, and plan how successful pilots will be scaled and supported." },
];
// Each answer scores 0–3. Score = round(sum ÷ (3 × 8) × 100). Gaps = dimensions scored 0 or 1.
export function aiReadiness(input) {
  const e = {};
  const scores = {};
  for (const d of READINESS_DIMENSIONS) {
    const v = input[d.id];
    if (isBlank(v)) { e[d.id] = `Answer: ${d.label}.`; continue; }
    const n = Number(v);
    if (!Number.isInteger(n) || n < 0 || n > 3) { e[d.id] = `Choose a valid answer for ${d.label}.`; continue; }
    scores[d.id] = n;
  }
  return done(e, () => {
    const total = Object.values(scores).reduce((a, b) => a + b, 0);
    const score = Math.round((total / (3 * READINESS_DIMENSIONS.length)) * 100);
    const band = READINESS_BANDS.find((b) => score >= b.min && score <= b.max);
    const gaps = READINESS_DIMENSIONS.filter((d) => scores[d.id] <= 1).map((d) => ({ id: d.id, label: d.label, action: d.action }));
    const strengths = READINESS_DIMENSIONS.filter((d) => scores[d.id] === 3).map((d) => d.label);
    return { score, rawTotal: total, maxTotal: 24, band: band.label, summary: band.summary, gaps, strengths };
  });
}

// ---------------------------------------------------------------- 3. SaaS MRR & ARR calculator
// startMRR            = customers × averageMonthlyRevenue
// churnRate %         = lostCustomers ÷ customers × 100
// newMRR              = newCustomers × averageMonthlyRevenue
// churnedMRR          = lostCustomers × averageMonthlyRevenue
// netNewMRR           = newMRR − churnedMRR + expansionMRR
// endMRR              = startMRR + netNewMRR
// ARR                 = MRR × 12 (annualised run rate, not booked or recognised revenue)
// Projection (months 1..N): customers(t) = customers(t−1) × (1 − churnRate) + newCustomers;
//                     MRR(t) = customers(t) × ARPA × (1 + expansionRate)^t, expansionRate = expansionMRR ÷ startMRR
export function mrrArr(input) {
  const e = {};
  const customers = num(e, input, "customers", "the number of paying customers", { min: 0, max: 10_000_000 });
  const arpa = num(e, input, "averageMonthlyRevenue", "the average monthly revenue per customer", { min: 0, max: 10_000_000 });
  const newC = num(e, input, "newCustomers", "new customers this month", { min: 0, max: 10_000_000, optional: true });
  const lost = num(e, input, "lostCustomers", "lost customers this month", { min: 0, max: 10_000_000, optional: true });
  const exp = num(e, input, "expansionMRR", "expansion revenue", { min: 0, max: 1e10, optional: true });
  const months = num(e, input, "projectionMonths", "the projection period", { min: 1, max: 36, integer: true, optional: true, dflt: 12 });
  if (!e.lostCustomers && !e.customers && lost > customers) e.lostCustomers = "Lost customers cannot exceed the number of paying customers at the start of the month.";
  return done(e, () => {
    const startMRR = customers * arpa;
    const churnRate = customers > 0 ? lost / customers : 0;
    const newMRR = newC * arpa, churnedMRR = lost * arpa;
    const netNewMRR = newMRR - churnedMRR + exp;
    const endMRR = startMRR + netNewMRR;
    const expansionRate = startMRR > 0 ? exp / startMRR : 0;
    const projection = [];
    let c = customers;
    for (let t = 1; t <= months; t++) {
      c = c * (1 - churnRate) + newC;
      const mrr = c * arpa * (1 + expansionRate) ** t;
      projection.push({ month: t, customers: round(c, 1), mrr: round(mrr) });
    }
    const notes = [];
    if (customers === 0) notes.push("With no starting customers, churn rate and expansion rate cannot be calculated and are treated as zero.");
    return {
      startMRR: round(startMRR), startARR: round(startMRR * 12), newMRR: round(newMRR), churnedMRR: round(churnedMRR), expansionMRR: round(exp),
      netNewMRR: round(netNewMRR), endMRR: round(endMRR), endARR: round(endMRR * 12),
      customerChurnRatePct: round(churnRate * 100, 2), projection, notes,
    };
  });
}

// ---------------------------------------------------------------- 4. SaaS pricing calculator
// All amounts per month, excluding VAT.
// revenue             = price × customers
// paymentFees         = customers × (price × feePct ÷ 100 + feeFixed)
// variableCosts       = customers × costPerCustomer
// contribution        = revenue − paymentFees − variableCosts
// result after fixed  = contribution − fixedMonthlyCosts   (NOT profit: excludes anything not entered, and tax)
// unitContribution    = price − (price × feePct ÷ 100 + feeFixed) − costPerCustomer
// breakEvenCustomers  = ceil(fixedMonthlyCosts ÷ unitContribution)   (only when unitContribution > 0)
export function saasPricing(input) {
  const e = {};
  const price = num(e, input, "price", "the monthly price", { min: 0, max: 1_000_000 });
  const customers = num(e, input, "customers", "the number of customers", { min: 0, max: 10_000_000 });
  const feePct = num(e, input, "paymentFeePct", "the payment fee percentage", { min: 0, max: 100, optional: true });
  const feeFixed = num(e, input, "paymentFeeFixed", "the fixed payment fee", { min: 0, max: 1000, optional: true });
  const cpc = num(e, input, "costPerCustomer", "the cost per customer", { min: 0, max: 1_000_000, optional: true });
  const fixed = num(e, input, "fixedMonthlyCosts", "fixed monthly costs", { min: 0, max: 1e10, optional: true });
  return done(e, () => {
    const revenue = price * customers;
    const feePer = price * feePct / 100 + feeFixed;
    const fees = customers * feePer;
    const variable = customers * cpc;
    const contribution = revenue - fees - variable;
    const afterFixed = contribution - fixed;
    const unit = price - feePer - cpc;
    const breakEven = unit > 0 ? Math.ceil(fixed / unit) : null;
    return {
      revenue: round(revenue), annualRevenue: round(revenue * 12), paymentFees: round(fees), variableCosts: round(variable),
      contribution: round(contribution), contributionMarginPct: revenue > 0 ? round((contribution / revenue) * 100, 1) : null,
      afterFixedCosts: round(afterFixed), unitContribution: round(unit), breakEvenCustomers: breakEven,
      breakEvenNote: unit > 0 ? undefined : "Each customer costs at least as much as they pay under these assumptions, so there is no break-even point.",
    };
  });
}

// ---------------------------------------------------------------- 5 & 6. effort-based cost estimators
// effortDays = base + Σ components; adjusted = effortDays × (1 + testing%) × (1 + management%)
// range      = adjusted × (1 − rangeLow%) … adjusted × (1 + rangeHigh%)
// cost       = range × dayRate (only when the user enters a day rate)
// All weights are editable starting assumptions (ASSUMPTIONS below), not ClickMasters rates or quotes.
export const SOFTWARE_ASSUMPTIONS = {
  base: { label: "Project set-up, architecture and deployment (days)", values: { "internal-tool": 10, "web-app": 15, "customer-portal": 18, "saas": 25, "marketplace": 30 } },
  perFeature: { label: "Days per major feature", values: { simple: 3, standard: 6, complex: 12 } },
  extraRole: { label: "Days per additional user role", value: 2 },
  integration: { label: "Days per third-party integration", values: { standard: 5, complex: 12 } },
  auth: { label: "Authentication (days)", values: { none: 0, standard: 3, sso: 8 } },
  admin: { label: "Admin dashboard (days)", values: { none: 0, basic: 8, advanced: 18 } },
  design: { label: "Design (days)", values: { existing: 0, template: 5, custom: 15 } },
  testing: { label: "Testing allowance (% of build)", values: { basic: 10, standard: 20, extensive: 35 } },
  management: { label: "Project management and communication (% )", value: 15 },
  rangeLow: { label: "Range below estimate (%)", value: 20 },
  rangeHigh: { label: "Range above estimate (%)", value: 40 },
};
export const PROJECT_TYPES = { "internal-tool": "Internal business tool", "web-app": "Web application", "customer-portal": "Customer portal", "saas": "SaaS product", "marketplace": "Two-sided marketplace" };
const EXCLUSIONS_COMMON = ["Third-party licences, subscriptions and usage fees", "Hosting and infrastructure running costs", "Content creation and data migration (unless entered)", "Ongoing support and maintenance after launch", "VAT"];

function finishEstimate(items, A, testingKey, rate) {
  const build = items.reduce((s, i) => s + i.days, 0);
  const testingPct = A.testing.values[testingKey];
  const withTesting = build * (1 + testingPct / 100);
  const adjusted = withTesting * (1 + A.management.value / 100);
  const low = adjusted * (1 - A.rangeLow.value / 100), high = adjusted * (1 + A.rangeHigh.value / 100);
  const drivers = [...items].filter((i) => i.days > 0).sort((a, b) => b.days - a.days).slice(0, 3).map((i) => i.label);
  const res = {
    breakdown: [...items.map((i) => ({ label: i.label, days: round(i.days, 1) })),
      { label: `Testing allowance (${testingPct}%)`, days: round(withTesting - build, 1) },
      { label: `Project management (${A.management.value}%)`, days: round(adjusted - withTesting, 1) }],
    effortDays: round(adjusted, 1), effortRange: [Math.round(low), Math.round(high)], mainDrivers: drivers,
  };
  if (rate !== null) res.costRange = [Math.round(low * rate), Math.round(high * rate)], res.dayRate = rate;
  return res;
}
function mergeAssumptions(defaults, overrides) {
  const A = JSON.parse(JSON.stringify(defaults));
  for (const [k, v] of Object.entries(overrides || {})) {
    if (!(k in A)) continue;
    if (typeof v === "number" && "value" in A[k] && Number.isFinite(v) && v >= 0) A[k].value = v;
    else if (v && typeof v === "object" && "values" in A[k]) for (const [kk, vv] of Object.entries(v)) if (kk in A[k].values && Number.isFinite(vv) && vv >= 0) A[k].values[kk] = vv;
  }
  return A;
}
export function softwareCost(input, overrides) {
  const A = mergeAssumptions(SOFTWARE_ASSUMPTIONS, overrides);
  const e = {};
  const type = pick(e, input, "projectType", "a project type", A.base.values);
  const features = num(e, input, "features", "the number of major features", { min: 1, max: 200, integer: true });
  const cx = pick(e, input, "featureComplexity", "typical feature complexity", A.perFeature.values);
  const roles = num(e, input, "userRoles", "the number of user roles", { min: 1, max: 50, integer: true });
  const ints = num(e, input, "integrations", "the number of integrations", { min: 0, max: 50, integer: true, optional: true });
  const intCx = ints > 0 ? pick(e, input, "integrationComplexity", "integration complexity", A.integration.values) : "standard";
  const auth = pick(e, input, "auth", "an authentication option", A.auth.values);
  const admin = pick(e, input, "admin", "an admin dashboard option", A.admin.values);
  const design = pick(e, input, "design", "a design option", A.design.values);
  const testing = pick(e, input, "testing", "a testing level", A.testing.values);
  const rate = num(e, input, "dayRate", "a day rate", { min: 0, max: 100_000, optional: true, dflt: null });
  return done(e, () => {
    const items = [
      { label: `Set-up and architecture (${PROJECT_TYPES[type]})`, days: A.base.values[type] },
      { label: `${features} ${cx} feature${features === 1 ? "" : "s"}`, days: features * A.perFeature.values[cx] },
      { label: `${roles - 1} additional user role${roles - 1 === 1 ? "" : "s"}`, days: (roles - 1) * A.extraRole.value },
      { label: `${ints} integration${ints === 1 ? "" : "s"}`, days: ints * A.integration.values[intCx] },
      { label: "Authentication", days: A.auth.values[auth] },
      { label: "Admin dashboard", days: A.admin.values[admin] },
      { label: "Design", days: A.design.values[design] },
    ];
    return { ...finishEstimate(items, A, testing, rate === null || isBlank(input.dayRate) ? null : rate), exclusions: EXCLUSIONS_COMMON };
  });
}

export const MOBILE_ASSUMPTIONS = {
  base: { label: "Project set-up, architecture and release pipeline (days)", value: 10 },
  perScreen: { label: "Days per screen", values: { simple: 1.5, standard: 3, complex: 6 } },
  platform: { label: "Platform multiplier on screen effort", values: { "cross-platform": 1.0, "single-native": 1.0, "both-native": 1.8 } },
  auth: { label: "Authentication (days)", values: { none: 0, standard: 4, sso: 9 } },
  backend: { label: "Backend (days)", values: { existing: 5, new: 25 } },
  payments: { label: "In-app or card payments (days)", value: 6 },
  push: { label: "Push notifications (days)", value: 4 },
  offline: { label: "Offline data and sync (days)", value: 12 },
  admin: { label: "Admin dashboard (days)", values: { none: 0, basic: 8, advanced: 18 } },
  storeRelease: { label: "Store set-up and release per platform (days)", value: 3 },
  testing: { label: "Testing allowance (% of build)", values: { basic: 10, standard: 20, extensive: 35 } },
  management: { label: "Project management and communication (%)", value: 15 },
  rangeLow: { label: "Range below estimate (%)", value: 20 },
  rangeHigh: { label: "Range above estimate (%)", value: 40 },
};
export const PLATFORMS = { "cross-platform": "Cross-platform (iOS and Android, e.g. Flutter)", "single-native": "One platform only (native)", "both-native": "iOS and Android, separate native apps" };
export function mobileAppCost(input, overrides) {
  const A = mergeAssumptions(MOBILE_ASSUMPTIONS, overrides);
  const e = {};
  const platform = pick(e, input, "platform", "a platform", A.platform.values);
  const screens = num(e, input, "screens", "the number of screens", { min: 1, max: 300, integer: true });
  const cx = pick(e, input, "screenComplexity", "typical screen complexity", A.perScreen.values);
  const auth = pick(e, input, "auth", "an authentication option", A.auth.values);
  const backend = pick(e, input, "backend", "a backend option", A.backend.values);
  const admin = pick(e, input, "admin", "an admin dashboard option", A.admin.values);
  const testing = pick(e, input, "testing", "a testing level", A.testing.values);
  const rate = num(e, input, "dayRate", "a day rate", { min: 0, max: 100_000, optional: true, dflt: null });
  return done(e, () => {
    const stores = platform === "single-native" ? 1 : 2;
    const items = [
      { label: "Set-up, architecture and release pipeline", days: A.base.value },
      { label: `${screens} ${cx} screen${screens === 1 ? "" : "s"} (${PLATFORMS[platform]})`, days: screens * A.perScreen.values[cx] * A.platform.values[platform] },
      { label: "Authentication", days: A.auth.values[auth] },
      { label: backend === "new" ? "New backend and API" : "Integration with existing API", days: A.backend.values[backend] },
      { label: "Payments", days: input.payments ? A.payments.value : 0 },
      { label: "Push notifications", days: input.push ? A.push.value : 0 },
      { label: "Offline data and sync", days: input.offline ? A.offline.value : 0 },
      { label: "Admin dashboard", days: A.admin.values[admin] },
      { label: `Store set-up and release (${stores} store${stores === 1 ? "" : "s"})`, days: stores * A.storeRelease.value },
    ];
    return { ...finishEstimate(items, A, testing, rate === null || isBlank(input.dayRate) ? null : rate),
      exclusions: [...EXCLUSIONS_COMMON, "Apple and Google developer account fees", "Device purchases for testing"] };
  });
}

// ---------------------------------------------------------------- 7. database storage estimator
// projectedRecords = records × (1 + growth%)^years
// dataBytes        = projectedRecords × avgRecordBytes
// liveSize         = dataBytes × (1 + index%) × (1 + overhead%)
// backupSize       = liveSize × backupCopies × (1 − compression%)
// Sizes reported in binary units (1 GiB = 1024³ bytes).
export function dbStorage(input) {
  const e = {};
  const records = num(e, input, "records", "the current number of records", { min: 0, max: 1e13 });
  const bytes = num(e, input, "avgRecordBytes", "the average record size in bytes", { min: 1, max: 1e9 });
  const growth = num(e, input, "growthPct", "annual growth", { min: 0, max: 1000, optional: true });
  const years = num(e, input, "years", "the planning period", { min: 0, max: 20, optional: true, dflt: 3 });
  const idx = num(e, input, "indexPct", "the index allowance", { min: 0, max: 500, optional: true, dflt: 30 });
  const ovh = num(e, input, "overheadPct", "the storage overhead allowance", { min: 0, max: 500, optional: true, dflt: 20 });
  const copies = num(e, input, "backupCopies", "the number of retained backup copies", { min: 0, max: 1000, integer: true, optional: true, dflt: 7 });
  const comp = num(e, input, "backupCompressionPct", "backup compression", { min: 0, max: 95, optional: true, dflt: 0 });
  return done(e, () => {
    const projected = records * (1 + growth / 100) ** years;
    const data = projected * bytes;
    const live = data * (1 + idx / 100) * (1 + ovh / 100);
    const backup = live * copies * (1 - comp / 100);
    const yearly = [];
    for (let y = 0; y <= Math.min(Math.floor(years), 20); y++) {
      const r = records * (1 + growth / 100) ** y;
      yearly.push({ year: y, records: Math.round(r), liveBytes: Math.round(r * bytes * (1 + idx / 100) * (1 + ovh / 100)) });
    }
    return { projectedRecords: Math.round(projected), dataBytes: Math.round(data), liveBytes: Math.round(live), backupBytes: Math.round(backup),
      totalBytes: Math.round(live + backup), yearly };
  });
}
export function formatBytes(b) {
  if (!Number.isFinite(b) || b < 0) return "—";
  const u = ["bytes", "KiB", "MiB", "GiB", "TiB", "PiB"]; let i = 0, v = b;
  while (v >= 1024 && i < u.length - 1) { v /= 1024; i++; }
  return `${i === 0 ? Math.round(v) : v.toLocaleString("en-GB", { maximumFractionDigits: 2 })} ${u[i]}`;
}

// ---------------------------------------------------------------- 8. cloud hosting cost planner
// Users enter their own unit prices (no live or invented provider prices).
// compute   = instances × hourlyRate × hoursPerMonth
// storage   = storageGB × storageRate;  database = databaseMonthly;  bandwidth = egressGB × egressRate
// backups   = backupGB × backupRate;    monitoring = monitoringMonthly
// production = Σ above;  nonProduction = production × nonProdEnvs × nonProdPct ÷ 100
// monthly  = production + nonProduction;  annual = monthly × 12
export function cloudCost(input) {
  const e = {};
  const n = (f, l, o) => num(e, input, f, l, { min: 0, max: 1e9, optional: true, ...o });
  const inst = n("instances", "the number of compute instances", { integer: true });
  const hr = n("instanceHourlyRate", "the hourly instance rate");
  const hours = n("hoursPerMonth", "hours per month", { max: 744, dflt: 730 });
  const sGB = n("storageGB", "storage (GB)"), sRate = n("storageRate", "the storage rate");
  const db = n("databaseMonthly", "the database monthly cost");
  const eGB = n("egressGB", "outbound data (GB)"), eRate = n("egressRate", "the outbound data rate");
  const bGB = n("backupGB", "backup storage (GB)"), bRate = n("backupRate", "the backup storage rate");
  const mon = n("monitoringMonthly", "monitoring and logging");
  const envs = n("nonProdEnvs", "the number of non-production environments", { integer: true, max: 20 });
  const pct = n("nonProdPct", "the non-production size", { max: 200, dflt: 50 });
  return done(e, () => {
    const lines = [
      { label: "Compute", monthly: inst * hr * hours },
      { label: "Storage", monthly: sGB * sRate },
      { label: "Database", monthly: db },
      { label: "Outbound data transfer", monthly: eGB * eRate },
      { label: "Backups", monthly: bGB * bRate },
      { label: "Monitoring and logging", monthly: mon },
    ];
    const production = lines.reduce((s, l) => s + l.monthly, 0);
    const nonProd = production * envs * pct / 100;
    const monthly = production + nonProd;
    return { lines: lines.map((l) => ({ ...l, monthly: round(l.monthly) })), production: round(production), nonProduction: round(nonProd),
      monthly: round(monthly), annual: round(monthly * 12) };
  });
}

// ---------------------------------------------------------------- 9. API integration complexity checker
export const API_QUESTIONS = [
  { id: "apiCount", label: "Number of APIs or systems to connect", options: [["1", 0], ["2–3", 1], ["4–6", 2], ["7 or more", 3]] },
  { id: "auth", label: "Authentication method", options: [["API key", 0], ["OAuth 2.0 / OpenID Connect", 1], ["Certificates, custom or legacy (e.g. SOAP WS-Security)", 2]] },
  { id: "format", label: "Data formats", options: [["JSON", 0], ["XML or mixed formats", 1], ["Files (CSV, EDI) or proprietary formats", 2]] },
  { id: "docs", label: "Documentation and test environment", options: [["Good documentation and a sandbox", 0], ["Partial documentation or no sandbox", 1], ["Poor or no documentation", 2]] },
  { id: "rateLimits", label: "Rate limits", options: [["None or generous", 0], ["Moderate, needs batching", 1], ["Strict, needs queuing and back-off", 2]] },
  { id: "direction", label: "Data direction", options: [["One-way", 0], ["Two-way synchronisation", 2]] },
  { id: "timing", label: "Timing", options: [["Scheduled (e.g. daily)", 0], ["Frequent (e.g. hourly)", 1], ["Near real-time", 2]] },
  { id: "events", label: "Change notifications", options: [["Webhooks available", 0], ["Polling needed", 1], ["Real-time needed but no webhooks", 2]] },
  { id: "sensitivity", label: "Data sensitivity", options: [["No personal data", 0], ["Personal data", 1], ["Special category, financial or payment data", 2]] },
];
// Score = Σ option scores (max 19). Bands: 0–4 Low, 5–9 Moderate, 10–14 High, 15–19 Very high.
export function apiComplexity(input) {
  const e = {}; const answers = {};
  for (const q of API_QUESTIONS) {
    const v = input[q.id];
    if (isBlank(v)) { e[q.id] = `Answer: ${q.label}.`; continue; }
    const i = Number(v);
    if (!Number.isInteger(i) || i < 0 || i >= q.options.length) { e[q.id] = `Choose a valid answer for ${q.label}.`; continue; }
    answers[q.id] = i;
  }
  return done(e, () => {
    const score = API_QUESTIONS.reduce((s, q) => s + q.options[answers[q.id]][1], 0);
    const max = API_QUESTIONS.reduce((s, q) => s + Math.max(...q.options.map((o) => o[1])), 0);
    const band = score <= 4 ? "Low" : score <= 9 ? "Moderate" : score <= 14 ? "High" : "Very high";
    const s = (id) => API_QUESTIONS.find((q) => q.id === id).options[answers[id]][1];
    const checklist = [
      "Confirm API access, credentials and a test environment for each system",
      "Agree which system owns each data field (source of truth)",
      "Define error handling: retries with back-off, alerts and a dead-letter process",
      "Log integration activity without logging secrets or unnecessary personal data",
    ];
    if (s("auth") >= 1) checklist.push("Plan token refresh, secret rotation and certificate expiry monitoring");
    if (s("format") >= 1) checklist.push("Define data mappings and validation for non-JSON formats");
    if (s("docs") >= 1) checklist.push("Allow time for discovery and testing against undocumented behaviour");
    if (s("rateLimits") >= 1) checklist.push("Use batching, queues and back-off to stay within rate limits");
    if (s("direction") >= 1) checklist.push("Design conflict rules for two-way sync and make updates idempotent");
    if (s("timing") >= 1 || s("events") >= 1) checklist.push("Choose between webhooks and polling and plan for missed or duplicate events");
    if (s("sensitivity") >= 1) checklist.push("Assess data protection obligations, encryption and access controls for transferred data");
    if (s("apiCount") >= 2) checklist.push("Consider an integration layer or middleware rather than point-to-point connections");
    return { score, max, band, checklist };
  });
}

// ---------------------------------------------------------------- 10. software requirements generator
// Template-based (no AI, no network). Lines in multi-line fields become list items.
export function requirementsDraft(input) {
  const e = {};
  const text = (f) => (isBlank(input[f]) ? "" : String(input[f]).trim());
  const lines = (f) => text(f).split(/\r?\n|;/).map((s) => s.replace(/^[-*•\d.)\s]+/, "").trim()).filter(Boolean);
  const name = text("projectName"), objective = text("objective");
  if (!name) e.projectName = "Enter a project name.";
  if (!objective) e.objective = "Describe the business objective.";
  const features = lines("features");
  if (!features.length) e.features = "List at least one main feature.";
  if (name.length > 120) e.projectName = "Keep the project name under 120 characters.";
  return done(e, () => {
    const users = lines("users"), roles = lines("roles"), ints = lines("integrations"), cons = lines("constraints");
    const platform = text("platform") || "To be confirmed";
    const nfr = [
      "Security: users authenticate before accessing non-public data; permissions are enforced on the server for every request.",
      "Data protection: personal data is identified, minimised and handled in line with UK GDPR; retention periods are defined.",
      "Accessibility: user interfaces aim to meet WCAG 2.2 level AA.",
      "Performance: target response times for key actions to be agreed (for example, pages and searches responding within 2 seconds under expected load).",
      "Availability and recovery: acceptable downtime, backup frequency and recovery objectives to be agreed.",
      "Compatibility: supported browsers, devices and operating systems to be listed.",
      "Maintainability: source code in version control, automated tests for critical journeys, and technical documentation.",
    ];
    const qs = [];
    if (!users.length) qs.push("Who are the target users, and roughly how many are expected at launch and in a year?");
    if (!roles.length) qs.push("Which user roles are needed, and what may each role see and do?");
    if (!ints.length) qs.push("Does the system need to connect to any existing software (finance, CRM, email, payments)?");
    qs.push("What does success look like six months after launch, and how will it be measured?");
    qs.push("Which features are essential for the first release, and which can follow later?");
    qs.push("What personal or sensitive data will be stored, and for how long?");
    if (platform === "To be confirmed") qs.push("Is this a web application, mobile app, or both?");
    const fr = features.map((f, i) => `FR-${String(i + 1).padStart(2, "0")}: ${f}`);
    const ir = ints.map((f, i) => `IR-${String(i + 1).padStart(2, "0")}: Integrate with ${f}. Direction of data, frequency and error handling to be defined.`);
    const md = [
      `# ${name}: Draft Software Requirements`,
      "",
      "> **Draft for discussion.** Generated from the information entered. It must be reviewed and completed by the people who will use, build and test the system.",
      "",
      "## 1. Project overview", "", objective, "",
      `**Platform:** ${platform}`, "",
      "## 2. Target users", "", ...(users.length ? users.map((u) => `- ${u}`) : ["- To be confirmed"]), "",
      "## 3. User roles", "", ...(roles.length ? roles.map((r) => `- ${r}: permissions to be defined`) : ["- To be confirmed"]), "",
      "## 4. Functional requirements", "", ...fr.map((f) => `- ${f} (acceptance criteria to be written)`), "",
      "## 5. Integration requirements", "", ...(ir.length ? ir.map((r) => `- ${r}`) : ["- None identified yet"]), "",
      "## 6. Non-functional requirements (starting points to confirm)", "", ...nfr.map((n) => `- ${n}`), "",
      "## 7. Constraints", "", ...(cons.length ? cons.map((c) => `- ${c}`) : ["- None entered (consider budget, deadlines, regulation and technology constraints)"]), "",
      "## 8. Initial scope", "", `- In scope (to be prioritised, for example with MoSCoW): ${features.length} feature${features.length === 1 ? "" : "s"} listed in section 4`, "- Out of scope: to be agreed", "",
      "## 9. Open questions", "", ...qs.map((q) => `- ${q}`), "",
    ].join("\n");
    return { markdown: md, counts: { features: features.length, integrations: ints.length, openQuestions: qs.length } };
  });
}
