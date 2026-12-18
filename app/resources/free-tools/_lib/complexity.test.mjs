// Tests for the AI Project Complexity Estimator (./complexity.ts). Run: npm run test:tools
import { test } from "node:test";
import assert from "node:assert/strict";
import * as C from "./complexity.ts";

const ok = (r) => { assert.equal(r.ok, true, JSON.stringify(r.errors)); return r.result; };
const BASE = {
  projectName: "", projectType: "chatbot", objective: "Answer customer questions about orders", targetUsers: "Customers", userRoles: "1",
  features: ["auth"], ai: ["existingModel"], data: ["public"], integrations: ["none"], security: ["standardAuth"],
};
const run = (o = {}) => ok(C.assessComplexity({ ...BASE, ...o }));
const cat = (r, id) => r.categories.find((c) => c.id === id);
const exact = (v) => C.CATEGORIES.reduce((t, c) => {
  const raw = (c.id === "features" ? C.rolePoints(Number(v.userRoles)) : 0)
    + (C.PROJECT_TYPES.find((p) => p.id === v.projectType).category === c.id ? C.PROJECT_TYPES.find((p) => p.id === v.projectType).points : 0)
    + [...C.FEATURES, ...C.AI_REQUIREMENTS, ...C.DATA_REQUIREMENTS, ...C.INTEGRATIONS, ...C.SECURITY]
      .filter((o) => o.category === c.id && [...v.features, ...v.ai, ...v.data, ...v.integrations, ...v.security].includes(o.id)
        && (C.FEATURES.includes(o) ? v.features : C.AI_REQUIREMENTS.includes(o) ? v.ai : C.DATA_REQUIREMENTS.includes(o) ? v.data : C.INTEGRATIONS.includes(o) ? v.integrations : v.security).includes(o.id))
      .reduce((s, o) => s + o.points, 0);
  return t + Math.round((Math.min(raw, c.cap) / c.cap) * c.weight * 10) / 10;
}, 0);

test("weights total 100 and every option has a documented, non-negative point value", () => {
  assert.equal(C.CATEGORIES.reduce((t, c) => t + c.weight, 0), 100);
  for (const o of [...C.PROJECT_TYPES, ...C.FEATURES, ...C.AI_REQUIREMENTS, ...C.DATA_REQUIREMENTS, ...C.INTEGRATIONS, ...C.SECURITY]) {
    assert.ok(Number.isInteger(o.points) && o.points >= 0, o.id);
    assert.ok(C.CATEGORIES.some((c) => c.id === o.category), o.id);
  }
  // Brief lists: 8 project types, 11 features, 8 AI, 7 data, 8 integrations, 8 security
  assert.deepEqual([C.PROJECT_TYPES.length, C.FEATURES.length, C.AI_REQUIREMENTS.length, C.DATA_REQUIREMENTS.length, C.INTEGRATIONS.length, C.SECURITY.length], [8, 11, 8, 7, 8, 8]);
});

test("level bands: 0–29 Low, 30–59 Moderate, 60–79 High, 80–100 Very High", () => {
  for (const [s, name] of [[0, "Low"], [29, "Low"], [30, "Moderate"], [59, "Moderate"], [60, "High"], [79, "High"], [80, "Very High"], [100, "Very High"]]) {
    assert.equal(C.levelFor(s).name, `${name} Complexity`, String(s));
  }
});

test("sample calculation: internal knowledge assistant = 45, Moderate", () => {
  const r = run({
    projectType: "rag", userRoles: "2", features: ["auth", "adminDash", "conversation", "reporting"], ai: ["existingModel", "rag", "humanApproval"],
    data: ["internalDocs", "largeDocs"], integrations: ["comms", "apis"], security: ["standardAuth", "rbac", "audit"],
  });
  // features: roles 2 + 2+3+3+3 = 13 → 13/20×20 = 13
  // ai: type 4 + 2+5+3 = 14 → 14/26×25 = 13.46
  // data: 3+5 = 8 → 8/16×20 = 10
  // integrations: 2+2 = 4 → 4/16×15 = 3.75
  // security: 1+3+3 = 7 → 7/14×10 = 5
  // deployment: 0 → 0           total 13 + 13.5 + 10 + 3.8 + 5 + 0 = 45.3 → 45
  assert.deepEqual(r.categories.map((c) => [c.id, c.raw, c.score]), [["features", 13, 13], ["ai", 14, 13.5], ["data", 8, 10], ["integrations", 4, 3.8], ["security", 7, 5], ["deployment", 0, 0]]);
  assert.equal(r.score, 45); assert.equal(r.level, "Moderate Complexity");
  assert.match(r.explanation[0], /45\.3 out of 100.*Moderate Complexity band \(30–59\)/);
});

test("minimal project is Low; everything selected reaches 100", () => {
  const lo = run();
  assert.equal(lo.score, 8); assert.equal(lo.level, "Low Complexity");
  const hi = run({
    projectType: "agent", userRoles: "12", features: C.FEATURES.map((o) => o.id), ai: C.AI_REQUIREMENTS.filter((o) => !o.exclusive).map((o) => o.id),
    data: C.DATA_REQUIREMENTS.map((o) => o.id), integrations: C.INTEGRATIONS.filter((o) => !o.exclusive).map((o) => o.id), security: C.SECURITY.map((o) => o.id),
  });
  assert.equal(hi.score, 100); assert.equal(hi.level, "Very High Complexity");
  assert.ok(hi.categories.every((c) => c.capped && c.score === c.weight));
  assert.ok(hi.explanation.some((e) => /reached its cap/.test(e)));
});

test("every project type is accepted and scored under AI architecture", () => {
  for (const t of C.PROJECT_TYPES) {
    const r = run({ projectType: t.id });
    assert.equal(r.profile.type, t.label);
    assert.ok(cat(r, "ai").items.some((i) => i.label === `Project type: ${t.label}` && i.points === t.points));
  }
  assert.ok(run({ projectType: "agent" }).score > run({ projectType: "chatbot" }).score);
});

test("user roles add points to features: 1→0, 2–3→2, 4–6→4, 7+→6", () => {
  assert.deepEqual([1, 2, 3, 4, 6, 7, 50].map(C.rolePoints), [0, 2, 2, 4, 4, 6, 6]);
  assert.ok(run({ userRoles: "7" }).score > run({ userRoles: "1" }).score);
});

test("each answer lands in exactly one category (mobile, multi-tenant → deployment; custom integrations → integrations)", () => {
  const r = run({ features: ["auth", "mobile", "multiTenant", "customIntegrations"] });
  assert.deepEqual(cat(r, "deployment").items.map((i) => i.label), ["Mobile application", "Multi-tenant architecture"]);
  assert.deepEqual(cat(r, "integrations").items.map((i) => [i.label, i.points]), [["Custom integrations", 3], ["No external integrations", 0]]);
  assert.ok(r.questions.some((q) => /which systems will the custom integrations connect to/.test(q)));
  assert.deepEqual(cat(r, "features").items.map((i) => i.label), ["1 user role", "User authentication"]);
  const s = run({ security: ["standardAuth", "privateCloud", "ha", "compliance"] });
  assert.deepEqual(cat(s, "deployment").items.map((i) => i.label), ["Private cloud or on-premise deployment", "High availability requirements"]);
  assert.deepEqual(cat(s, "security").items.map((i) => i.label), ["Standard authentication", "Compliance review requirements"]);
});

test("monotonic: adding any option never lowers the score, and each scored option with points raises the exact total", () => {
  const groups = { features: C.FEATURES, ai: C.AI_REQUIREMENTS, data: C.DATA_REQUIREMENTS, integrations: C.INTEGRATIONS, security: C.SECURITY };
  for (const [g, opts] of Object.entries(groups)) {
    for (const o of opts) {
      if (o.exclusive || BASE[g].includes(o.id)) continue;
      const base = { ...BASE, [g]: BASE[g].filter((id) => !opts.find((x) => x.id === id)?.exclusive) };
      if (!base[g].length) base[g] = [opts.find((x) => !x.exclusive && x.id !== o.id).id];
      const before = exact(base);
      const after = exact({ ...base, [g]: [...base[g], o.id] });
      assert.ok(after >= before, `${g}.${o.id}`);
      if (o.points > 0) assert.ok(after > before, `${g}.${o.id} should raise the score below the cap`);
      assert.ok(Math.abs(C.assessComplexity({ ...base, [g]: [...base[g], o.id] }).result.score - Math.round(after)) === 0, `${g}.${o.id} total`);
    }
  }
});

test("higher-complexity choices score higher within each area", () => {
  assert.ok(run({ ai: ["customModel"] }).score > run({ ai: ["existingModel"] }).score);
  assert.ok(run({ data: ["sensitive"] }).score > run({ data: ["public"] }).score);
  assert.ok(run({ integrations: ["legacy"] }).score > run({ integrations: ["apis"] }).score);
  assert.ok(run({ integrations: ["apis"] }).score > run({ integrations: ["none"] }).score);
  assert.ok(run({ security: ["advancedAccess"] }).score > run({ security: ["standardAuth"] }).score);
  assert.ok(run({ security: ["standardAuth", "privateCloud"] }).score > run({ security: ["standardAuth"] }).score);
});

test("all AI options, data, integration and security combinations produce valid results", () => {
  for (const o of C.AI_REQUIREMENTS) assert.equal(C.assessComplexity({ ...BASE, ai: [o.id] }).ok, true, o.id);
  for (const o of C.DATA_REQUIREMENTS) assert.equal(C.assessComplexity({ ...BASE, data: [o.id] }).ok, true, o.id);
  for (const o of C.INTEGRATIONS) assert.equal(C.assessComplexity({ ...BASE, integrations: [o.id] }).ok, true, o.id);
  for (const o of C.SECURITY) assert.equal(C.assessComplexity({ ...BASE, security: [o.id] }).ok, true, o.id);
  // a sample of feature combinations
  const ids = C.FEATURES.map((o) => o.id);
  for (let mask = 1; mask < 2 ** ids.length; mask += 97) {
    const features = ids.filter((_, i) => mask & (1 << i));
    const r = run({ features });
    assert.ok(r.score >= 0 && r.score <= 100 && Number.isInteger(r.score));
    assert.equal(Math.round(r.categories.reduce((t, c) => t + c.score, 0)), r.score, "displayed category scores add up to the total");
  }
});

test("validation: step by step, empty and invalid inputs", () => {
  const empty = C.validateStep(0, C.EMPTY_INPUT);
  assert.deepEqual(Object.keys(empty).sort(), ["objective", "projectType", "targetUsers", "userRoles"]);
  assert.ok(!("projectName" in empty), "project name is optional");
  for (const [roles, re] of [["0", /at least 1/], ["2.5", /whole number/], ["-1", /whole number/], ["abc", /whole number/], ["51", /50 or fewer/], ["", /Enter the number/]]) {
    assert.match(C.validateStep(0, { ...BASE, userRoles: roles }).userRoles, re, roles);
  }
  assert.match(C.validateStep(0, { ...BASE, objective: "short" }).objective, /at least 10/);
  assert.ok(C.validateStep(0, { ...BASE, projectName: "x".repeat(121) }).projectName);
  assert.ok(C.validateStep(0, { ...BASE, projectType: "spaceship" }).projectType);
  for (const [i, g] of [[1, "features"], [2, "ai"], [3, "data"], [4, "integrations"], [5, "security"]]) {
    assert.ok(C.validateStep(i, { ...BASE, [g]: [] })[g], `${g} empty`);
    assert.ok(C.validateStep(i, { ...BASE, [g]: ["bogus"] })[g], `${g} unknown`);
  }
  assert.match(C.validateStep(2, { ...BASE, ai: ["none", "rag"] }).ai, /cannot be combined/);
  assert.match(C.validateStep(4, { ...BASE, integrations: ["none", "crm"] }).integrations, /cannot be combined/);
  const all = C.assessComplexity(C.EMPTY_INPUT);
  assert.equal(all.ok, false); assert.equal(Object.keys(all.errors).length, 9);
});

test("toggleOption keeps 'none' exclusive", () => {
  assert.deepEqual(C.toggleOption("ai", ["rag", "agents"], ["rag", "agents", "none"]), ["none"]);
  assert.deepEqual(C.toggleOption("ai", ["none"], ["none", "rag"]), ["rag"]);
  assert.deepEqual(C.toggleOption("integrations", ["crm"], []), []);
  assert.deepEqual(C.toggleOption("features", ["auth"], ["auth", "mobile"]), ["auth", "mobile"]);
});

test("results content: challenges, components, phases, questions and next steps follow the answers", () => {
  const noAi = run({ ai: ["none"] });
  assert.ok(noAi.flags.noAi);
  assert.ok(noAi.phases.some((p) => p.name === "AI use-case definition") && !noAi.phases.some((p) => p.name === "Proof of concept"));
  assert.ok(noAi.questions.some((q) => /Which task should AI perform first/.test(q)));
  assert.ok(noAi.nextSteps.some((s) => /readiness assessment/.test(s)));

  const r = run({
    projectType: "agent", ai: ["agents", "existingModel"], data: ["sensitive", "migration"], features: ["auth", "mobile"],
    integrations: ["legacy"], security: ["standardAuth", "compliance", "ha"],
  });
  const names = r.phases.map((p) => p.name);
  for (const n of ["Discovery", "Data assessment", "Compliance and risk review", "Proof of concept", "Data migration", "App store release", "Pilot"]) assert.ok(names.includes(n), n);
  assert.match(r.phases.find((p) => p.name === "Proof of concept").text, /ai agents/);
  assert.ok(r.challenges.some((c) => /without human approval/.test(c)));
  assert.ok(r.challenges.some((c) => /data processing terms/.test(c)));
  assert.ok(r.challenges.some((c) => /Legacy systems/.test(c)));
  assert.ok(r.components.some((c) => /Agent tools/.test(c)) && r.components.some((c) => /Redundant hosting/.test(c)));
  assert.ok(r.questions.some((q) => /DPIA/.test(q)) && r.questions.some((q) => /legacy system/.test(q)));
  assert.ok(r.nextSteps.length <= 4 && r.nextSteps.some((s) => /compliance leads/.test(s)));
  assert.equal(new Set(r.components).size, r.components.length);
});

test("report and summary: content, no prices or timelines", () => {
  const r = run({ projectName: "Policy assistant" });
  const rep = C.complexityReport(r, "17 December 2026");
  for (const h of ["WHY THIS SCORE", "SCORE BY CATEGORY", "MAIN TECHNICAL CHALLENGES", "LIKELY COMPONENTS", "SUGGESTED DEVELOPMENT PHASES", "QUESTIONS TO CLARIFY", "RECOMMENDED NEXT STEPS"]) assert.ok(rep.includes(h), h);
  assert.match(rep, /Name: Policy assistant/); assert.match(rep, /Created: 17 December 2026/);
  assert.match(rep, /not a quotation, a fixed price or a delivery timeline/);
  assert.ok(!/£|\$|€|\bweeks?\b|\bmonths?\b/.test(rep.replace(/not a quotation, a fixed price or a delivery timeline/, "")), "no prices or durations");
  const sum = C.complexitySummary(r);
  assert.match(sum, /^AI project complexity: 8\/100 \(Low Complexity\) for Policy assistant/);
  assert.equal(sum.split("\n").filter((l) => l.startsWith("- ") && / of \d+$/.test(l)).length, 6);
});

test("explanation keeps 'AI' in capitals mid-sentence", () => {
  const r = ok(C.assessComplexity({ ...BASE, data: ["sensitive", "largeDocs"] }));
  assert.ok(r.explanation.some((e) => /AI architecture/.test(e)) && !r.explanation.some((e) => /ai architecture/.test(e)), r.explanation.join(" | "));
});
