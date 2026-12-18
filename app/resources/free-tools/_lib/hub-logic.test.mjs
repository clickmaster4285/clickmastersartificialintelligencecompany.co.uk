// Tests for the Free Tools Hub logic (./hub-logic.ts). Run: npm run test:tools
// Node 24 runs the TypeScript module directly (type stripping).
import { test } from "node:test";
import assert from "node:assert/strict";
import * as H from "./hub-logic.ts";

function finite(obj, path = "result") {
  if (typeof obj === "number") assert.ok(Number.isFinite(obj), `${path} is ${obj}`);
  else if (Array.isArray(obj)) obj.forEach((v, i) => finite(v, `${path}[${i}]`));
  else if (obj && typeof obj === "object") for (const [k, v] of Object.entries(obj)) finite(v, `${path}.${k}`);
}
const ok = (r) => { assert.equal(r.ok, true, JSON.stringify(r.errors)); finite(r.result); return r.result; };
const bad = (r) => { assert.equal(r.ok, false, "expected validation errors"); return r.errors; };

// ───────────────────────────── shared
test("parseNumber accepts formatted numbers and rejects junk", () => {
  assert.equal(H.parseNumber("1,250"), 1250);
  assert.equal(H.parseNumber(" £22.50 "), 22.5);
  assert.equal(H.parseNumber("50%"), 50);
  assert.equal(H.parseNumber("5%0"), null);
  assert.equal(H.parseNumber("%"), null);
  assert.equal(H.parseNumber(""), null);
  assert.equal(H.parseNumber("abc"), null);
  assert.equal(H.parseNumber("1e9"), null);
  assert.equal(H.parseNumber("-3"), -3);
});
test("isHttpUrl", () => {
  assert.ok(H.isHttpUrl("https://www.example.co.uk/a?b=1"));
  assert.ok(H.isHttpUrl("http://localhost:3000/x"));
  assert.ok(!H.isHttpUrl("example.co.uk"));
  assert.ok(!H.isHttpUrl("ftp://example.com"));
  assert.ok(!H.isHttpUrl("javascript:alert(1)"));
  assert.ok(!H.isHttpUrl("https://nodot"));
});

// 1. AI readiness: see ./readiness.test.mjs

// 2. ROI: see ./roi.test.mjs

// 3. SEO meta tags and SERP preview: see ./serp.test.mjs

// 4. Schema markup: see ./schema.test.mjs

// 5. Complexity: see ./complexity.test.mjs

// 6. UTM: see ./utm.test.mjs

// 7. Word counter: see ./text-analysis.test.mjs

// ───────────────────────────── 8. Content brief
const brief = { topic: "AI chatbots for customer service", primaryKeyword: "AI chatbot", supportingKeywords: "customer support automation, chatbot cost, AI chatbot", audience: "UK small business owners", country: "United Kingdom", intent: "commercial", contentType: "guide", minWords: "1500", maxWords: "2200" };
test("Brief: generates all required sections", () => {
  const t = ok(H.contentBrief(brief));
  for (const h of ["Proposed SEO Title", "Suggested H1", "Article Objective", "Search Intent", "Suggested Outline", "Questions to Answer", "Supporting Keyword Placement", "Internal-Link Opportunities", "Content Quality Checklist", "CTA Recommendation"]) {
    assert.ok(t.includes(`## ${h}`), h);
  }
  assert.match(t, /British English/);
  assert.match(t, /No live search data/);
  // The primary keyword is removed from the supporting list (deduplicated).
  assert.match(t, /Supporting keywords: customer support automation, chatbot cost\n/);
});
test("Brief: every content type and intent works", () => {
  for (const c of H.CONTENT_TYPES) for (const i of H.SEARCH_INTENTS) ok(H.contentBrief({ ...brief, contentType: c.id, intent: i.id, country: "Ireland" }));
});
test("Brief: validation", () => {
  const e = bad(H.contentBrief({ ...brief, topic: "", primaryKeyword: " ", audience: "", intent: "x", contentType: "", minWords: "2000", maxWords: "1000" }));
  for (const k of ["topic", "primaryKeyword", "audience", "intent", "contentType", "maxWords"]) assert.ok(e[k], k);
  assert.ok(bad(H.contentBrief({ ...brief, minWords: "abc" })).minWords);
});
