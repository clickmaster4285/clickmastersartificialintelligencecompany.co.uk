// Tests for the AI Automation ROI Calculator (the ROI section of ./hub-logic.ts). Run: npm run test:tools
import { test } from "node:test";
import assert from "node:assert/strict";
import * as R from "./hub-logic.ts";

const ok = (r) => { assert.equal(r.ok, true, JSON.stringify(r.errors)); return r; };
const bad = (r) => { assert.equal(r.ok, false); return r.errors; };
const BRIEF = { employees: "5", hoursPerWeek: "10", hourlyCost: "20", weeksPerYear: "52", automationPct: "50", monthlyCost: "100", implementationCost: "5000" };

test("brief test case: 5 staff, 10 h, £20, 50%, 52 weeks, £100/month, £5,000 implementation", () => {
  const { result: r } = ok(R.calculateAutomationRoi(BRIEF));
  assert.equal(r.weeklyHours, 50);
  assert.equal(r.weeklyHoursSaved, 25);
  assert.equal(r.monthlyHoursSaved, 108.33);
  assert.equal(r.annualHoursSaved, 1300);
  assert.equal(r.monthlyGross, 2166.67);
  assert.equal(r.annualGross, 26000);
  assert.equal(r.monthlyOperating, 100);
  assert.equal(r.annualOperating, 1200);
  assert.equal(r.monthlyNet, 2066.67);
  assert.equal(r.annualNet, 24800);
  assert.equal(r.implementation, 5000);
  assert.equal(r.firstYearNet, 19800);
  assert.equal(r.firstYearRoiPct, 396);
});

test("formatted input is accepted (£, commas, % sign)", () => {
  const { result: r } = ok(R.calculateAutomationRoi({ ...BRIEF, hourlyCost: "£20", automationPct: "50%", monthlyCost: "£100", implementationCost: "£5,000" }));
  assert.equal(r.firstYearNet, 19800);
  assert.equal(r.firstYearRoiPct, 396);
});

test("example values with 46 working weeks: monthly figures follow the weeks entered", () => {
  // 5 × 6 = 30; 40% → 12 h/wk; × 46 = 552 h/yr; ÷ 12 = 46 h/month; × £22 = £12,144/yr, £1,012/month
  const { result: r } = ok(R.calculateAutomationRoi(R.ROI_DEFAULTS));
  assert.deepEqual([r.weeklyHours, r.weeklyHoursSaved, r.annualHoursSaved, r.monthlyHoursSaved, r.annualGross, r.monthlyGross], [30, 12, 552, 46, 12144, 1012]);
  assert.equal(r.monthlyHoursSaved * 12, r.annualHoursSaved);
});

test("empty optional costs: treated as £0, net = gross, ROI not available, no crash", () => {
  const res = ok(R.calculateAutomationRoi({ ...BRIEF, monthlyCost: "", implementationCost: "" }));
  const r = res.result;
  assert.equal(r.input.monthlyCost, null);
  assert.equal(r.input.implementationCost, null);
  assert.equal(r.monthlyOperating, 0);
  assert.equal(r.monthlyNet, r.monthlyGross);
  assert.equal(r.annualNet, 26000);
  assert.equal(r.firstYearNet, 26000);
  assert.equal(r.firstYearRoiPct, null);
  assert.ok(res.warnings.some((w) => /no implementation cost was entered/.test(w)));
  assert.match(R.roiReport(r), /not entered \(£0 used\)/);
});

test("implementation cost of £0: ROI unavailable, not divided by zero", () => {
  const res = ok(R.calculateAutomationRoi({ ...BRIEF, implementationCost: "0" }));
  assert.equal(res.result.firstYearRoiPct, null);
  assert.ok(res.warnings.some((w) => /£0/.test(w)));
  assert.equal(R.fmtPct(res.result.firstYearRoiPct), "Not available");
});

test("zero employees and zero hours are valid and give zero savings", () => {
  for (const z of [{ employees: "0" }, { hoursPerWeek: "0" }]) {
    const res = ok(R.calculateAutomationRoi({ ...BRIEF, ...z }));
    const r = res.result;
    assert.equal(r.weeklyHours, 0);
    assert.equal(r.annualGross, 0);
    assert.equal(r.monthlyNet, -100);
    assert.equal(r.firstYearNet, -6200);
    assert.equal(r.firstYearRoiPct, -124);
    assert.ok(res.warnings.some((w) => /no time to save/.test(w)));
    for (const v of Object.values(r)) if (typeof v === "number") assert.ok(Number.isFinite(v));
  }
});

test("0% automation is valid; 100% is the maximum", () => {
  assert.equal(ok(R.calculateAutomationRoi({ ...BRIEF, automationPct: "0" })).result.annualGross, 0);
  assert.equal(ok(R.calculateAutomationRoi({ ...BRIEF, automationPct: "100" })).result.weeklyHoursSaved, 50);
});

test("invalid percentages are rejected", () => {
  for (const p of ["120", "100.5", "-5", "abc", "", "5%0"]) assert.ok(bad(R.calculateAutomationRoi({ ...BRIEF, automationPct: p })).automationPct, p);
});

test("negative inputs are rejected with clear messages", () => {
  const e = bad(R.calculateAutomationRoi({ employees: "-1", hoursPerWeek: "-2", hourlyCost: "-20", weeksPerYear: "-3", automationPct: "-1", monthlyCost: "-5", implementationCost: "-100" }));
  assert.deepEqual(Object.keys(e).sort(), Object.keys(R.ROI_LABELS).sort());
  assert.equal(e.hourlyCost, "Average hourly labour cost cannot be less than 0.");
  assert.equal(e.implementationCost, "One-time implementation cost cannot be less than 0.");
});

test("other invalid values: required blanks, fractional employees, weeks outside 1–52, too many hours", () => {
  const e = bad(R.calculateAutomationRoi(R.ROI_EMPTY));
  assert.deepEqual(Object.keys(e).sort(), ["automationPct", "employees", "hourlyCost", "hoursPerWeek", "weeksPerYear"]);
  assert.match(bad(R.calculateAutomationRoi({ ...BRIEF, employees: "2.5" })).employees, /whole number/);
  assert.ok(bad(R.calculateAutomationRoi({ ...BRIEF, weeksPerYear: "0" })).weeksPerYear);
  assert.ok(bad(R.calculateAutomationRoi({ ...BRIEF, weeksPerYear: "53" })).weeksPerYear);
  assert.ok(bad(R.calculateAutomationRoi({ ...BRIEF, hoursPerWeek: "81" })).hoursPerWeek);
  assert.match(bad(R.calculateAutomationRoi({ ...BRIEF, monthlyCost: "lots" })).monthlyCost, /or leave it blank/);
});

test("costs higher than savings: negative net and ROI, with warnings", () => {
  const res = ok(R.calculateAutomationRoi({ ...BRIEF, automationPct: "5", monthlyCost: "500", implementationCost: "10000" }));
  const r = res.result;
  // 2.5 h/wk × 52 × £20 = £2,600/yr; − £6,000 − £10,000 = −£13,400; ÷ £10,000 = −134%
  assert.equal(r.annualGross, 2600);
  assert.equal(r.firstYearNet, -13400);
  assert.equal(r.firstYearRoiPct, -134);
  assert.ok(res.warnings.some((w) => /monthly net saving is negative/.test(w)));
  assert.ok(res.warnings.some((w) => /first-year net benefit is negative/.test(w)));
  assert.equal(R.fmtGbp(r.firstYearNet), "−£13,400.00");
});

test("1,000 random inputs: no double counting, figures reconcile", () => {
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let i = 0; i < 1000; i++) {
    const v = {
      employees: String(Math.floor(rnd() * 50)), hoursPerWeek: (rnd() * 40).toFixed(1), hourlyCost: (rnd() * 80).toFixed(2),
      weeksPerYear: String(1 + Math.floor(rnd() * 52)), automationPct: (rnd() * 100).toFixed(0),
      monthlyCost: rnd() < 0.3 ? "" : (rnd() * 2000).toFixed(2), implementationCost: rnd() < 0.3 ? "" : (rnd() * 50000).toFixed(0),
    };
    const { result: r } = ok(R.calculateAutomationRoi(v));
    // Each figure is rounded to 2 dp, so ×12 comparisons can differ by up to 12 × 0.005 = 0.06
    const near = (a, b, msg) => assert.ok(Math.abs(a - b) <= 0.0601, `${msg}: ${a} vs ${b}`);
    near(r.monthlyHoursSaved * 12, r.annualHoursSaved, "monthly hours × 12");
    near(r.monthlyGross * 12, r.annualGross, "monthly gross × 12");
    near(r.monthlyNet * 12, r.annualNet, "monthly net × 12");
    near(r.annualNet - r.implementation, r.firstYearNet, "first year = annual net − implementation");
    const i = r.input;
    near(r.annualGross, ((i.employees * i.hoursPerWeek * i.automationPct) / 100) * i.weeksPerYear * i.hourlyCost, "annual gross = unrounded hours × rate");
    if (r.implementation > 0) near(r.firstYearRoiPct, (r.firstYearNet / r.implementation) * 100, "ROI");
    else assert.equal(r.firstYearRoiPct, null);
  }
});

test("CSV export: header, plain numbers, ROI and quoted note", () => {
  const csv = R.roiCsv(ok(R.calculateAutomationRoi(BRIEF)).result);
  const lines = csv.trim().split("\r\n");
  assert.equal(lines[0], "Section,Item,Value,Unit");
  assert.ok(lines.includes("Monthly,Gross labour value saved,2166.67,GBP"));
  assert.ok(lines.includes("Annual,Net estimated saving,24800.00,GBP"));
  assert.ok(lines.includes("First year,Net benefit,19800.00,GBP"));
  assert.ok(lines.includes("First year,ROI,396.0,%"));
  assert.ok(lines.at(-1).startsWith('Note,"These are estimates'));
  const empty = R.roiCsv(ok(R.calculateAutomationRoi({ ...BRIEF, monthlyCost: "", implementationCost: "" })).result);
  assert.match(empty, /First year,ROI,,% \(not available: no implementation cost\)/);
});

test("report and workings show each figure once with the user's numbers", () => {
  const r = ok(R.calculateAutomationRoi(BRIEF)).result;
  const t = R.roiReport(r);
  for (const s of ["Weekly hours saved: 25", "Monthly hours saved: 108.33", "Annual hours saved: 1,300", "Gross labour value saved: £2,166.67", "Net estimated saving: £2,066.67", "Net estimated saving: £24,800.00", "First-year net benefit: £19,800.00", "First-year ROI: 396%"]) assert.ok(t.includes(s), s);
  assert.match(t, /not guaranteed savings or actual project costs/);
  const w = R.roiWorkings(r);
  assert.equal(w.length, 10);
  assert.equal(w.at(-1).formula, "£19,800.00 ÷ £5,000.00 × 100");
});
