// Tests for the AI Readiness Assessment (./readiness.ts). Run: npm run test:tools
import { test } from "node:test";
import assert from "node:assert/strict";
import * as R from "./readiness.ts";

const ok = (r) => { assert.equal(r.ok, true, JSON.stringify(r.errors)); return r.result; };
const profile = { size: "small", industry: "retail", objective: "time" };
const all = (n) => ({ ...profile, ...Object.fromEntries(R.SCORED_QUESTIONS.map((q) => [q.id, String(n)])) });

test("structure: 20 questions in 5 steps, 17 scored, 4 per scored area step, weights total 100", () => {
  assert.equal(R.STEPS.length, 5);
  assert.equal(R.ALL_QUESTIONS.length, 20);
  assert.equal(R.SCORED_QUESTIONS.length, 17);
  for (const s of R.STEPS) assert.equal(s.questions.length, 4, s.id);
  assert.equal(Object.values(R.AREAS).reduce((t, a) => t + a.weight, 0), 100);
  assert.equal(new Set(R.ALL_QUESTIONS.map((q) => q.id)).size, 20);
  for (const q of R.SCORED_QUESTIONS) assert.equal(q.options.length, 4, q.id);
});

test("all top answers: 100, Ready to Scale, no gaps or recommendations", () => {
  const r = ok(R.assessReadiness(all(3)));
  assert.equal(r.score, 100);
  assert.equal(r.level, "Ready to Scale");
  assert.equal(r.strengths.length, 5);
  assert.equal(r.improvements.length, 0);
  assert.equal(r.recommendations.length, 0);
  assert.match(r.nextSteps[0], /^Shortlist/);
  assert.match(r.nextSteps[2], /^Decide how you will measure/);
  assert.equal(r.nextSteps[1], R.OBJECTIVES.find((o) => o.id === "time").pilot[2]);
});

test("all lowest answers: 0, Getting Started, a recommendation for every scored question", () => {
  const r = ok(R.assessReadiness(all(0)));
  assert.equal(r.score, 0);
  assert.equal(r.level, "Getting Started");
  assert.equal(r.strengths.length, 0);
  assert.equal(r.recommendations.length, 17);
  // Heaviest areas first (Data and Strategy & governance, 25 points each)
  assert.deepEqual(r.improvements.map((i) => i.area), ["Data", "Strategy & governance", "Technology", "People & processes", "Digital foundations"]);
  assert.equal(r.nextSteps[0], R.AREAS.data.firstStep);
  assert.equal(r.nextSteps[2], R.AREAS.governance.firstStep);
  assert.equal(new Set(r.nextSteps).size, 3);
});

test("worked example matches the documented formula (hand-calculated)", () => {
  const a = {
    ...profile, objective: "customers", industry: "professional",
    digital: "2",
    dataAvailability: "1", dataQuality: "1", dataOrganisation: "0", dataAccess: "2",
    software: "3", integration: "2", cloud: "2", automation: "1",
    repetitive: "1", familiarity: "2", skills: "2", willingness: "2",
    objectives: "0", dataProtection: "1", oversight: "1", policies: "2",
  };
  const r = ok(R.assessReadiness(a));
  // 10×2/3 + 25×4/12 + 20×8/12 + 20×7/12 + 25×4/12 = 6.667 + 8.333 + 13.333 + 11.667 + 8.333 = 48.33
  assert.equal(r.score, 48);
  assert.equal(r.level, "Developing");
  assert.deepEqual(r.areas.map((x) => [x.id, x.points, x.pct, x.status]), [
    ["foundations", 6.7, 67, "strong"],
    ["data", 8.3, 33, "gap"],
    ["technology", 13.3, 67, "strong"],
    ["people", 11.7, 58, "developing"],
    ["governance", 8.3, 33, "gap"],
  ]);
  assert.deepEqual(r.strengths.map((s) => s.area), ["Digital foundations", "Technology"]);
  assert.deepEqual(r.improvements.map((s) => s.area), ["Data", "Strategy & governance", "People & processes"]);
  assert.deepEqual(r.recommendations.map((x) => x.question), [
    "Data organisation", "Data availability", "Data quality",
    "Defined AI objectives", "Data protection awareness", "Human oversight",
    "Repetitive manual tasks", "Current automation",
  ]);
  assert.deepEqual(r.nextSteps, [R.AREAS.data.firstStep, R.OBJECTIVES.find((o) => o.id === "customers").pilot[1], R.AREAS.governance.firstStep]);
  assert.deepEqual(r.ideas, R.INDUSTRY_IDEAS.professional);
  assert.equal(r.profile.industry, "Professional services (legal, accounting, consulting)");
});

test("different answers give different recommendations (none are fixed text)", () => {
  const onlyPeopleWeak = { ...all(3), repetitive: "0", familiarity: "1" };
  const r = ok(R.assessReadiness(onlyPeopleWeak));
  assert.deepEqual(r.recommendations.map((x) => x.question), ["Repetitive manual tasks", "Team familiarity with AI"]);
  assert.equal(r.nextSteps[0], R.AREAS.people.firstStep);
  // People is already step 1 and governance is strong, so step 3 is measurement
  assert.match(r.nextSteps[2], /^Decide how you will measure/);
});

// Deterministic pseudo-random answer sets
function rng(seed) { return () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648); }
const randomAnswers = (next) => ({
  size: R.BUSINESS_SIZES[Math.floor(next() * 4)][0],
  industry: R.INDUSTRIES[Math.floor(next() * R.INDUSTRIES.length)][0],
  objective: R.OBJECTIVES[Math.floor(next() * R.OBJECTIVES.length)].id,
  ...Object.fromEntries(R.SCORED_QUESTIONS.map((q) => [q.id, String(Math.floor(next() * 4))])),
});

test("500 random answer sets: score = sum of area points, levels follow 39/40 and 69/70, three distinct next steps", () => {
  const next = rng(42);
  const seen = new Set();
  for (let i = 0; i < 500; i++) {
    const a = randomAnswers(next);
    const r = ok(R.assessReadiness(a));
    const exact = Object.entries(R.AREAS).reduce((t, [id, area]) => {
      const qs = R.SCORED_QUESTIONS.filter((q) => q.area === id);
      return t + area.weight * qs.reduce((s, q) => s + Number(a[q.id]), 0) / (qs.length * 3);
    }, 0);
    assert.equal(r.score, Math.round(exact));
    assert.ok(r.score >= 0 && r.score <= 100);
    assert.equal(r.level, r.score >= 70 ? "Ready to Scale" : r.score >= 40 ? "Developing" : "Getting Started");
    assert.equal(r.nextSteps.length, 3);
    assert.equal(new Set(r.nextSteps).size, 3);
    assert.equal(r.recommendations.length, R.SCORED_QUESTIONS.filter((q) => Number(a[q.id]) <= 1).length);
    assert.equal(r.strengths.length + r.improvements.length, 5);
    seen.add(r.score);
  }
  // The boundaries are reachable and classified correctly
  for (const [s, level] of [[39, "Getting Started"], [40, "Developing"], [69, "Developing"], [70, "Ready to Scale"]]) {
    if (seen.has(s)) continue;
    // search for a combination that hits the boundary exactly
    let found = false;
    for (let i = 0; i < 20000 && !found; i++) { const r = ok(R.assessReadiness(randomAnswers(next))); if (r.score === s) { assert.equal(r.level, level); found = true; } }
    assert.ok(found, `no answer set scored ${s}`);
  }
});

test("validation: every question is required; invalid values are rejected", () => {
  const e = R.assessReadiness({});
  assert.equal(e.ok, false);
  assert.equal(Object.keys(e.errors).length, 20);
  assert.deepEqual(Object.keys(R.validateStep(0, { size: "small", objective: "time", digital: "1" })), ["industry"]);
  assert.match(R.validateStep(0, { size: "small", objective: "time", digital: "1" }).industry, /Choose an option/);
  assert.deepEqual(R.validateStep(1, { dataAvailability: "4", dataQuality: "x", dataOrganisation: "-1", dataAccess: "3" }), {
    dataAvailability: "Choose an answer.", dataQuality: "Choose an answer.", dataOrganisation: "Choose an answer.",
  });
  assert.equal(R.assessReadiness({ ...all(2), industry: "made-up" }).ok, false);
  assert.equal(R.assessReadiness({ ...all(2), objective: "" }).ok, false);
  assert.deepEqual(R.validateStep(4, all(1)), {});
});

test("report includes profile, score, areas, three steps and the disclaimer", () => {
  const t = R.readinessReport(ok(R.assessReadiness(all(2))));
  assert.match(t, /Overall score: 67 \/ 100/);
  assert.match(t, /Readiness level: Developing/);
  assert.match(t, /Industry: Retail and e-commerce/);
  assert.match(t, /- Data: 16\.7 \/ 25 points \(67%, strong\)/);
  assert.match(t, /\n1\. .*\n2\. .*\n3\. /);
  assert.match(t, /not a certified technical, security or compliance audit/);
});
