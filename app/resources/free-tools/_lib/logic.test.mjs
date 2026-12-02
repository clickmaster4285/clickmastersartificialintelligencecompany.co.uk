// Run: node --test test/
import { test } from "node:test";
import assert from "node:assert/strict";
import * as L from "./logic.mjs";

// Recursively assert no NaN / Infinity anywhere in a result object.
function finite(obj, path = "result") {
  if (typeof obj === "number") assert.ok(Number.isFinite(obj), `${path} is ${obj}`);
  else if (Array.isArray(obj)) obj.forEach((v, i) => finite(v, `${path}[${i}]`));
  else if (obj && typeof obj === "object") for (const [k, v] of Object.entries(obj)) finite(v, `${path}.${k}`);
}
const okRes = (r) => { assert.equal(r.ok, true, JSON.stringify(r.errors)); finite(r.result); return r.result; };
const close = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} ≉ ${b}`);

// ---------------- AI ROI
const roiBase = { tasksPerMonth: 1000, minutesPerTask: 6, hourlyCost: 25, automationPct: 60, reviewMinutesPerTask: 1, implementationCost: 15000, annualRunningCost: 3000, years: 3 };
test("AI ROI: worked example matches hand calculation", () => {
  const r = okRes(L.aiRoi(roiBase));
  // hours/yr = 1000*12*6/60 = 1200; automated = 7200 tasks; net 5 min → 600 h; benefit 15,000/yr
  close(r.hoursPerYear, 1200); close(r.hoursSavedPerYear, 600); close(r.annualBenefit, 15000);
  close(r.totalBenefit, 45000); close(r.totalCost, 24000); close(r.net, 21000);
  close(r.roiPct, 87.5); // 21000/24000
  close(r.paybackMonths, 15); // 15000 / ((15000-3000)/12)
});
test("AI ROI: zero automation gives zero benefit and negative ROI", () => {
  const r = okRes(L.aiRoi({ ...roiBase, automationPct: 0 }));
  assert.equal(r.annualBenefit, 0); close(r.roiPct, -100); assert.equal(r.paybackMonths, null); assert.match(r.paybackNote, /Not reached/);
});
test("AI ROI: zero costs → ROI not applicable, no Infinity", () => {
  const r = okRes(L.aiRoi({ ...roiBase, implementationCost: 0, annualRunningCost: 0 }));
  assert.equal(r.roiPct, null); assert.equal(r.paybackMonths, 0); assert.ok(r.warnings.length);
});
test("AI ROI: review longer than task gives negative saving warning", () => {
  const r = okRes(L.aiRoi({ ...roiBase, reviewMinutesPerTask: 10 }));
  assert.ok(r.annualBenefit < 0); assert.match(r.warnings.join(), /adds time/);
});
test("AI ROI: decimals, strings and commas accepted", () => {
  const r = okRes(L.aiRoi({ ...roiBase, tasksPerMonth: "1,000", hourlyCost: "£25.50", minutesPerTask: "6.5" }));
  assert.ok(r.annualBenefit > 0);
});
test("AI ROI: empty, invalid and out-of-range inputs rejected", () => {
  assert.equal(L.aiRoi({}).ok, false);
  const r = L.aiRoi({ ...roiBase, automationPct: 120, years: 2.5, hourlyCost: "abc", tasksPerMonth: -1 });
  assert.equal(r.ok, false); assert.ok(r.errors.automationPct && r.errors.years && r.errors.hourlyCost && r.errors.tasksPerMonth);
});
test("AI ROI: maximum values stay finite", () => {
  okRes(L.aiRoi({ ...roiBase, tasksPerMonth: 10_000_000, minutesPerTask: 100_000, hourlyCost: 100_000, implementationCost: 1e10, annualRunningCost: 1e10, years: 10 }));
});

// ---------------- AI readiness
const all = (n) => Object.fromEntries(L.READINESS_DIMENSIONS.map((d) => [d.id, n]));
test("AI readiness: score boundaries and bands", () => {
  assert.equal(okRes(L.aiReadiness(all(0))).score, 0);
  assert.equal(okRes(L.aiReadiness(all(3))).score, 100);
  const mid = okRes(L.aiReadiness(all(2))); assert.equal(mid.score, 67); assert.equal(mid.band, "Ready for a focused pilot");
  const low = okRes(L.aiReadiness(all(1))); assert.equal(low.score, 33); assert.equal(low.band, "Early stage"); assert.equal(low.gaps.length, 8);
});
test("AI readiness: every score maps to exactly one band", () => {
  for (let s = 0; s <= 100; s++) assert.equal(L.READINESS_BANDS.filter((b) => s >= b.min && s <= b.max).length, 1, `score ${s}`);
});
test("AI readiness: missing and invalid answers rejected", () => {
  assert.equal(L.aiReadiness({}).ok, false);
  const r = L.aiReadiness({ ...all(2), skills: 4, governance: "x" }); assert.equal(r.ok, false); assert.ok(r.errors.skills && r.errors.governance);
});
test("AI readiness: mixed answers list gaps and strengths", () => {
  const r = okRes(L.aiReadiness({ ...all(2), dataQuality: 0, objectives: 3 }));
  assert.deepEqual(r.gaps.map((g) => g.id), ["dataQuality"]); assert.deepEqual(r.strengths, ["Business objectives"]);
  assert.equal(r.score, Math.round(((2 * 6 + 0 + 3) / 24) * 100));
});

// ---------------- MRR / ARR
test("MRR/ARR: worked example", () => {
  const r = okRes(L.mrrArr({ customers: 200, averageMonthlyRevenue: 50, newCustomers: 20, lostCustomers: 10, expansionMRR: 500, projectionMonths: 12 }));
  close(r.startMRR, 10000); close(r.startARR, 120000); close(r.newMRR, 1000); close(r.churnedMRR, 500);
  close(r.netNewMRR, 1000); close(r.endMRR, 11000); close(r.endARR, 132000); close(r.customerChurnRatePct, 5);
  close(r.projection[0].customers, 210); close(r.projection[0].mrr, 210 * 50 * 1.05); assert.equal(r.projection.length, 12);
});
test("MRR/ARR: zero customers handled without division errors", () => {
  const r = okRes(L.mrrArr({ customers: 0, averageMonthlyRevenue: 30, newCustomers: 5 }));
  assert.equal(r.customerChurnRatePct, 0); close(r.projection[0].customers, 5); assert.ok(r.notes.length);
});
test("MRR/ARR: lost > customers rejected; empty rejected; defaults applied", () => {
  assert.equal(L.mrrArr({ customers: 5, averageMonthlyRevenue: 10, lostCustomers: 6 }).ok, false);
  assert.equal(L.mrrArr({}).ok, false);
  assert.equal(okRes(L.mrrArr({ customers: 10, averageMonthlyRevenue: 10 })).projection.length, 12);
});
test("MRR/ARR: projection months bounds", () => {
  assert.equal(L.mrrArr({ customers: 10, averageMonthlyRevenue: 10, projectionMonths: 0 }).ok, false);
  assert.equal(L.mrrArr({ customers: 10, averageMonthlyRevenue: 10, projectionMonths: 37 }).ok, false);
  assert.equal(okRes(L.mrrArr({ customers: 10, averageMonthlyRevenue: 9.99, projectionMonths: 36 })).projection.length, 36);
});

// ---------------- SaaS pricing
test("SaaS pricing: worked example and break-even", () => {
  const r = okRes(L.saasPricing({ price: 49, customers: 120, paymentFeePct: 1.5, paymentFeeFixed: 0.2, costPerCustomer: 4, fixedMonthlyCosts: 3000 }));
  close(r.revenue, 5880); close(r.paymentFees, 120 * (0.735 + 0.2)); close(r.variableCosts, 480);
  close(r.contribution, 5880 - 112.2 - 480); close(r.afterFixedCosts, 5287.8 - 3000);
  close(r.unitContribution, 49 - 0.935 - 4); assert.equal(r.breakEvenCustomers, Math.ceil(3000 / 44.065));
});
test("SaaS pricing: no break-even when unit contribution ≤ 0; zero revenue margin null", () => {
  const r = okRes(L.saasPricing({ price: 5, customers: 0, costPerCustomer: 6, fixedMonthlyCosts: 100 }));
  assert.equal(r.breakEvenCustomers, null); assert.equal(r.contributionMarginPct, null); assert.ok(r.breakEvenNote);
});
test("SaaS pricing: invalid inputs rejected", () => {
  assert.equal(L.saasPricing({ price: -1, customers: 10 }).ok, false);
  assert.equal(L.saasPricing({ price: 10, customers: 10, paymentFeePct: 101 }).ok, false);
});

// ---------------- Software cost
const sw = { projectType: "web-app", features: 8, featureComplexity: "standard", userRoles: 3, integrations: 2, integrationComplexity: "standard", auth: "standard", admin: "basic", design: "custom", testing: "standard" };
test("Software cost: effort matches documented formula", () => {
  const r = okRes(L.softwareCost(sw));
  const build = 15 + 8 * 6 + 2 * 2 + 2 * 5 + 3 + 8 + 15; // 103
  const adj = build * 1.2 * 1.15;
  close(r.effortDays, Math.round(adj * 10) / 10, 0.05);
  assert.deepEqual(r.effortRange, [Math.round(adj * 0.8), Math.round(adj * 1.4)]);
  assert.equal(r.costRange, undefined); assert.equal(r.mainDrivers[0], "8 standard features");
});
test("Software cost: day rate produces cost range", () => {
  const r = okRes(L.softwareCost({ ...sw, dayRate: 500 }));
  const adj = 103 * 1.2 * 1.15; // 142.14 days
  assert.deepEqual(r.costRange, [Math.round(adj * 0.8 * 500), Math.round(adj * 1.4 * 500)]); // [56856, 99498]
  assert.equal(r.dayRate, 500);
  assert.equal(okRes(L.softwareCost({ ...sw, dayRate: "" })).costRange, undefined);
});
test("Software cost: overridden assumptions are applied; invalid overrides ignored", () => {
  const a = okRes(L.softwareCost(sw)); const b = okRes(L.softwareCost(sw, { perFeature: { standard: 10 }, management: -5, bogus: 1 }));
  assert.ok(b.effortDays > a.effortDays);
  close(b.effortDays, (15 + 80 + 4 + 10 + 3 + 8 + 15) * 1.2 * 1.15, 0.05);
});
test("Software cost: minimal and invalid inputs", () => {
  okRes(L.softwareCost({ ...sw, features: 1, userRoles: 1, integrations: 0, auth: "none", admin: "none", design: "existing", testing: "basic" }));
  const r = L.softwareCost({ ...sw, features: 0, projectType: "rocket", userRoles: 1.5 });
  assert.equal(r.ok, false); assert.ok(r.errors.features && r.errors.projectType && r.errors.userRoles);
  assert.equal(L.softwareCost({}).ok, false);
});

// ---------------- Mobile cost
const mob = { platform: "cross-platform", screens: 12, screenComplexity: "standard", auth: "standard", backend: "existing", admin: "none", testing: "standard", payments: true, push: true, offline: false };
test("Mobile cost: formula and platform multiplier", () => {
  const r = okRes(L.mobileAppCost(mob));
  const build = 10 + 12 * 3 * 1.0 + 4 + 5 + 6 + 4 + 0 + 0 + 2 * 3; // 71
  close(r.effortDays, build * 1.2 * 1.15, 0.05);
  const both = okRes(L.mobileAppCost({ ...mob, platform: "both-native" }));
  close(both.effortDays, (build + 12 * 3 * 0.8) * 1.2 * 1.15, 0.05);
  const single = okRes(L.mobileAppCost({ ...mob, platform: "single-native" }));
  close(single.effortDays, (build - 3) * 1.2 * 1.15, 0.05);
});
test("Mobile cost: invalid inputs rejected; decimals accepted for rate", () => {
  assert.equal(L.mobileAppCost({ ...mob, screens: 0 }).ok, false);
  assert.equal(okRes(L.mobileAppCost({ ...mob, dayRate: "450.50" })).costRange.length, 2);
});

// ---------------- DB storage
test("DB storage: worked example", () => {
  const r = okRes(L.dbStorage({ records: 1_000_000, avgRecordBytes: 1000, growthPct: 50, years: 2, indexPct: 30, overheadPct: 20, backupCopies: 7, backupCompressionPct: 0 }));
  assert.equal(r.projectedRecords, 2_250_000); assert.equal(r.dataBytes, 2_250_000_000);
  assert.equal(r.liveBytes, Math.round(2.25e9 * 1.3 * 1.2)); assert.equal(r.backupBytes, Math.round(2.25e9 * 1.3 * 1.2 * 7));
  assert.equal(r.yearly.length, 3);
});
test("DB storage: zero records, defaults, invalid", () => {
  const r = okRes(L.dbStorage({ records: 0, avgRecordBytes: 500 })); assert.equal(r.totalBytes, 0);
  assert.equal(L.dbStorage({ records: 10, avgRecordBytes: 0 }).ok, false);
  assert.equal(L.dbStorage({ records: 10, avgRecordBytes: 100, backupCompressionPct: 99 }).ok, false);
  assert.equal(L.formatBytes(1536), "1.5 KiB"); assert.equal(L.formatBytes(0), "0 bytes");
});
test("DB storage: large values stay finite", () => { okRes(L.dbStorage({ records: 1e13, avgRecordBytes: 1e9, growthPct: 1000, years: 20 })); });

// ---------------- Cloud cost
test("Cloud cost: worked example with non-production environments", () => {
  const r = okRes(L.cloudCost({ instances: 2, instanceHourlyRate: 0.05, hoursPerMonth: 730, storageGB: 100, storageRate: 0.08, databaseMonthly: 60, egressGB: 200, egressRate: 0.07, backupGB: 150, backupRate: 0.02, monitoringMonthly: 15, nonProdEnvs: 1, nonProdPct: 50 }));
  const prod = 2 * 0.05 * 730 + 100 * 0.08 + 60 + 200 * 0.07 + 150 * 0.02 + 15; // 173
  close(r.production, prod); close(r.nonProduction, prod * 0.5); close(r.monthly, prod * 1.5); close(r.annual, prod * 1.5 * 12);
});
test("Cloud cost: all empty gives zero; invalid hours rejected", () => {
  assert.equal(okRes(L.cloudCost({})).monthly, 0);
  assert.equal(L.cloudCost({ hoursPerMonth: 800 }).ok, false);
  assert.equal(L.cloudCost({ instances: 1.5 }).ok, false);
});

// ---------------- API complexity
const apiAll = (i) => Object.fromEntries(L.API_QUESTIONS.map((q) => [q.id, Math.min(i, q.options.length - 1)]));
test("API complexity: min and max scores and bands", () => {
  const lo = okRes(L.apiComplexity(apiAll(0))); assert.equal(lo.score, 0); assert.equal(lo.band, "Low"); assert.equal(lo.checklist.length, 4);
  const hi = okRes(L.apiComplexity(apiAll(9))); assert.equal(hi.score, hi.max); assert.equal(hi.max, 19); assert.equal(hi.band, "Very high");
  assert.ok(hi.checklist.length > lo.checklist.length);
});
test("API complexity: band thresholds", () => {
  const withScore = (target) => { const a = apiAll(0); let left = target; for (const q of L.API_QUESTIONS) { const best = q.options.reduce((bi, o, i) => (o[1] <= left && o[1] > q.options[bi][1] ? i : bi), 0); a[q.id] = best; left -= q.options[best][1]; } return okRes(L.apiComplexity(a)); };
  assert.equal(withScore(4).band, "Low"); assert.equal(withScore(5).band, "Moderate"); assert.equal(withScore(9).band, "Moderate");
  assert.equal(withScore(10).band, "High"); assert.equal(withScore(14).band, "High"); assert.equal(withScore(15).band, "Very high");
});
test("API complexity: missing and invalid answers", () => {
  assert.equal(L.apiComplexity({}).ok, false);
  assert.equal(L.apiComplexity({ ...apiAll(0), direction: 2 }).ok, false);
});

// ---------------- Requirements generator
test("Requirements: draft structure, numbering and open questions", () => {
  const r = okRes(L.requirementsDraft({ projectName: "Field Jobs", objective: "Replace paper job sheets.", features: "- Create jobs\n- Assign engineers\n3. Capture photos", platform: "Web and mobile", integrations: "Xero" }));
  assert.match(r.markdown, /^# Field Jobs: Draft Software Requirements/);
  assert.match(r.markdown, /FR-03: Capture photos/); assert.match(r.markdown, /IR-01: Integrate with Xero/);
  assert.match(r.markdown, /Draft for discussion/); assert.match(r.markdown, /Which user roles are needed/);
  assert.equal(r.counts.features, 3);
});
test("Requirements: required fields validated", () => {
  const r = L.requirementsDraft({ projectName: " ", objective: "", features: "\n\n" });
  assert.equal(r.ok, false); assert.ok(r.errors.projectName && r.errors.objective && r.errors.features);
  assert.equal(L.requirementsDraft({ projectName: "x".repeat(121), objective: "a", features: "b" }).ok, false);
});
