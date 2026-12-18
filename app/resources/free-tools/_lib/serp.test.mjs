// Tests for the SEO Meta Tag & SERP Preview Generator (the SERP section of ./hub-logic.ts). Run: npm run test:tools
import { test } from "node:test";
import assert from "node:assert/strict";
import * as H from "./hub-logic.ts";

const input = (o = {}) => ({ ...H.SERP_EMPTY, ...o });
const has = (a, area, tone, re) => a.checks.some((c) => c.area === area && c.tone === tone && re.test(c.text));
const GOOD_TITLE = "Free SEO Meta Tag Generator & SERP Preview | ClickMasters"; // 57
const GOOD_DESC = "Create SEO titles and meta descriptions with our free generator. Preview Google-style search snippets and improve your page metadata."; // 133

test("default guidance is 50–60 (title) and 140–160 (description)", () => {
  assert.deepEqual(H.SERP_GUIDANCE, { titleMin: 50, titleMax: 60, descMin: 140, descMax: 160 });
  assert.equal(H.charCount(GOOD_TITLE), 57);
});

test("character counts, remaining characters and status", () => {
  const a = H.serpAnalyse(input({ title: GOOD_TITLE, description: "x ".repeat(75).trim() }));
  assert.equal(a.title.length, 57); assert.equal(a.title.remaining, 3); assert.equal(a.title.status, "good");
  assert.equal(a.description.length, 149); assert.equal(a.description.remaining, 11); assert.equal(a.description.status, "good");
  const long = H.serpAnalyse(input({ title: "x".repeat(70) }));
  assert.equal(long.title.status, "long"); assert.equal(long.title.remaining, -10);
  assert.ok(has(long, "title", "warn", /10 over your guidance of 50–60/));
  assert.equal(H.serpAnalyse(input({ title: "Short" })).title.status, "short");
  // whitespace is collapsed before counting; emoji and accents count once
  assert.equal(H.serpAnalyse(input({ title: "  café   🚀  " })).title.length, 6);
});

test("empty-field warnings, and no URL error when the URL is blank", () => {
  const a = H.serpAnalyse(input());
  assert.equal(a.title.status, "empty"); assert.equal(a.description.status, "empty");
  assert.ok(has(a, "title", "warn", /title is empty/)); assert.ok(has(a, "description", "warn", /description is empty/));
  assert.ok(has(a, "url", "info", /Add the page URL/));
  assert.ok(has(a, "keyword", "info", /Add a primary keyword/));
  assert.deepEqual(a.errors, {});
});

test("URL validation", () => {
  assert.match(H.serpAnalyse(input({ url: "not a url" })).errors.url, /https:\/\//);
  assert.match(H.serpAnalyse(input({ url: "ftp://example.co.uk/a" })).errors.url, /https:\/\//);
  const ok = H.serpAnalyse(input({ url: "https://www.example.co.uk/a" }));
  assert.deepEqual(ok.errors, {}); assert.ok(has(ok, "url", "ok", /valid/));
});

test("configurable guidance changes the status and remaining count", () => {
  const g = { titleMin: 30, titleMax: 65, descMin: 70, descMax: 155 };
  const a = H.serpAnalyse(input({ title: "x".repeat(62), description: "y".repeat(158) }), g);
  assert.equal(a.title.status, "good"); assert.equal(a.title.remaining, 3);
  assert.equal(a.description.status, "long"); assert.equal(a.description.remaining, -3);
});

test("readGuidance: valid, invalid and min > max fall back to defaults with errors", () => {
  assert.deepEqual(H.readGuidance({ titleMin: "30", titleMax: "65", descMin: "70", descMax: "155" }), { guidance: { titleMin: 30, titleMax: 65, descMin: 70, descMax: 155 }, errors: {} });
  const bad = H.readGuidance({ titleMin: "-1", titleMax: "abc", descMin: "200", descMax: "150" });
  assert.ok(bad.errors.titleMin && bad.errors.titleMax && bad.errors.descMax);
  assert.deepEqual(bad.guidance, H.SERP_GUIDANCE);
  assert.ok(H.readGuidance({ titleMin: "50.5", titleMax: "60", descMin: "140", descMax: "160" }).errors.titleMin);
  assert.ok(H.readGuidance({ titleMin: "", titleMax: "60", descMin: "140", descMax: "160" }).errors.titleMin);
});

test("duplicate-word warnings", () => {
  const a = H.serpAnalyse(input({ title: "SEO Tools: Free SEO Tools for SEO", description: "Plumbing services. Plumbing repairs. Plumbing installs. Call us." }));
  assert.ok(has(a, "title", "warn", /“seo” appears 3 times in the title/));
  assert.ok(has(a, "title", "warn", /“tools” appears twice in the title/));
  assert.ok(has(a, "description", "warn", /“plumbing” appears 3 times/));
  // stop words and short words are ignored
  assert.ok(!H.serpAnalyse(input({ title: "The Best of the Best and the Rest" })).checks.some((c) => /“the”/.test(c.text)));
});

test("primary keyword presence in title, description and URL", () => {
  const a = H.serpAnalyse(input({ title: GOOD_TITLE, description: GOOD_DESC, keyword: "SEO meta tag generator", url: "https://example.co.uk/seo-meta-tag-generator" }));
  assert.deepEqual({ ...a.keyword, titleIndex: undefined }, { text: "SEO meta tag generator", inTitle: true, inDescription: false, inUrl: true, titleIndex: undefined });
  assert.ok(has(a, "keyword", "ok", /in the title, near the start/));
  assert.ok(has(a, "keyword", "info", /not in the description/));
  assert.ok(has(a, "keyword", "ok", /in the URL/));
  const missing = H.serpAnalyse(input({ title: "Our Services | Example Ltd", description: GOOD_DESC, keyword: "boiler repair" }));
  assert.ok(has(missing, "keyword", "warn", /not in the title/));
  const late = H.serpAnalyse(input({ title: "Everything You Need to Know Before Choosing Boiler Repair", keyword: "boiler repair" }));
  assert.ok(has(late, "keyword", "info", /late in the title/));
  // whole-phrase match only: "repairs" is not "repair"
  assert.equal(H.serpAnalyse(input({ title: "Boiler repairs", keyword: "boiler repair" })).keyword.inTitle, false);
  const stuffed = H.serpAnalyse(input({ title: "Boiler Repair | Boiler Repair Experts", description: "Boiler repair near you.", keyword: "boiler repair" }));
  assert.ok(has(stuffed, "keyword", "warn", /appears 3 times/));
});

test("clarity and readability suggestions", () => {
  const a = H.serpAnalyse(input({ title: "BEST PRICES ON EVERYTHING!!", description: "BEST PRICES ON EVERYTHING!!" }));
  assert.ok(has(a, "clarity", "warn", /entirely in capitals/));
  assert.ok(has(a, "clarity", "warn", /are the same/));
  assert.ok(has(a, "clarity", "warn", /exclamation/));
  assert.ok(has(H.serpAnalyse(input({ title: "Home" })), "clarity", "warn", /generic/));
  assert.ok(has(H.serpAnalyse(input({ title: "Plumber in [Location]" })), "clarity", "warn", /Placeholder/));
  assert.ok(has(H.serpAnalyse(input({ title: "A | B | C | D" })), "clarity", "info", /3 separators/));
  assert.ok(has(H.serpAnalyse(input({ description: "No full stop here" })), "clarity", "info", /punctuation/));
  assert.ok(has(H.serpAnalyse(input({ description: ("word ".repeat(30)).trim() + "." })), "clarity", "info", /more than 25 words/));
  assert.ok(has(H.serpAnalyse(input({ title: "Boiler Repair", description: "Boiler repair in Leeds.", audience: "landlords" })), "clarity", "info", /landlords/));
});

test("suggestions: validation", () => {
  const r = H.metaSuggestions({ keyword: "", topic: "", audience: "", pageType: "", brand: "" });
  assert.equal(r.ok, false); assert.match(r.errors.topic, /primary keyword or a page topic/);
  assert.equal(H.metaSuggestions({ keyword: "x".repeat(81), topic: "", audience: "", pageType: "", brand: "" }).ok, false);
});

test("suggestions: deterministic, page-type specific, acronyms kept, audience and brand used", () => {
  const args = { keyword: "seo meta tag generator", topic: "", audience: "small businesses", pageType: "tool", brand: "ClickMasters" };
  const a = H.metaSuggestions(args);
  const b = H.metaSuggestions(args);
  assert.equal(a.ok, true); assert.deepEqual(a, b);
  assert.equal(a.result.titles[0], "SEO Meta Tag Generator for Small Businesses | ClickMasters");
  assert.ok(a.result.titles.length >= 3 && a.result.titles.length <= 4);
  assert.ok(a.result.descriptions.length >= 3 && a.result.descriptions.length <= 4);
  assert.ok(a.result.descriptions.every((d) => /SEO meta tag generator/.test(d) && /[.]$/.test(d)));
  assert.equal(new Set(a.result.titles).size, a.result.titles.length);
  const g = H.metaSuggestions({ ...args, pageType: "guide", brand: "" });
  assert.match(g.result.titles[0], /^SEO Meta Tag Generator: A Practical Guide for Small Businesses$/);
  assert.match(a.result.descriptions[2], /^SEO meta tag generator for small businesses, online\./);
  assert.equal(H.headline("how it works for smes"), "How It Works for SMEs");
  // no double "Services"
  const s = H.metaSuggestions({ keyword: "IT support services", topic: "", audience: "", pageType: "service", brand: "" });
  assert.equal(s.result.titles[0], "IT Support Services");
  // topic is used in descriptions, keyword in titles; local pages warn about the placeholder
  const l = H.metaSuggestions({ keyword: "emergency plumber", topic: "Emergency plumbing repairs", audience: "", pageType: "local", brand: "" });
  assert.match(l.result.titles[0], /^Emergency Plumber in \[Location\]$/);
  assert.match(l.result.descriptions[0], /^Emergency plumbing repairs in \[Location\]/);
  assert.match(l.warnings[0], /\[Location\]/);
  // unknown or empty page type falls back to generic templates
  assert.equal(H.metaSuggestions({ keyword: "x", topic: "", audience: "", pageType: "nope", brand: "" }).ok, true);
});

test("suggestions never contain doubled spaces or stray punctuation", () => {
  for (const [type] of H.PAGE_TYPES) {
    const r = H.metaSuggestions({ keyword: "  data   cleaning ", topic: "Data cleaning.", audience: "", pageType: type, brand: "" });
    for (const s of [...r.result.titles, ...r.result.descriptions]) assert.ok(!/ {2}| [,.:?!]|\.\./.test(s), `${type}: ${s}`);
  }
});

test("truncation adds an ellipsis and respects width", () => {
  const measure = (s) => Array.from(s).length * 10;
  assert.deepEqual(H.truncateToWidth("short title", 600, measure), { text: "short title", truncated: false });
  const t = H.truncateToWidth("word ".repeat(30), 200, measure);
  assert.ok(t.truncated); assert.ok(t.text.endsWith(" …")); assert.ok(measure(t.text) <= 200);
});

test("breadcrumb", () => {
  assert.equal(H.serpBreadcrumb("https://www.example.co.uk/services/ai/?q=1"), "example.co.uk › services › ai");
  assert.equal(H.serpBreadcrumb("bad"), "");
  assert.equal(H.serpBreadcrumb("javascript:alert(1)"), "");
  assert.equal(H.serpBreadcrumb("https://example.co.uk/caf%C3%A9/%E0%A4%A"), "example.co.uk › café › %E0%A4%A");
});

test("outputs: HTML escaping, copy-both text, TXT and JSON", () => {
  const v = input({ title: ' A "quoted" <title> ', description: "D & E", url: "https://a.co/x", keyword: "kw", pageType: "service" });
  const html = H.metaTagsHtml(v);
  assert.match(html, /<title>A &quot;quoted&quot; &lt;title&gt;<\/title>/); assert.match(html, /D &amp; E/); assert.match(html, /canonical" href="https:\/\/a.co\/x"/);
  assert.ok(!/canonical/.test(H.metaTagsHtml({ ...v, url: "nope" })));
  assert.equal(H.metaPlainText(v), 'Title: A "quoted" <title>\nMeta description: D & E');
  const txt = H.metaTxt(v);
  assert.match(txt, /Page type: Service page/); assert.match(txt, /Target audience: \(not entered\)/); assert.match(txt, /Title \(18 characters\):/);
  const j = JSON.parse(H.metaJson(v));
  assert.deepEqual({ ...j, html: undefined }, { url: "https://a.co/x", title: 'A "quoted" <title>', titleLength: 18, metaDescription: "D & E", metaDescriptionLength: 5, primaryKeyword: "kw", targetAudience: null, pageType: "Service page", html: undefined });
  assert.equal(JSON.parse(H.metaJson(H.SERP_EMPTY)).url, null);
});
