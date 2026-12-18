// Unit tests for ./utm.ts (run with: npm run test:tools).
import test from "node:test";
import assert from "node:assert/strict";
import * as U from "./utm.ts";

const base = { ...U.UTM_EMPTY, url: "https://www.example.co.uk/offer", source: "newsletter", medium: "email", campaign: "spring-offer-2027" };
const ok = (r) => { assert.equal(r.ok, true, JSON.stringify(r.errors)); return r.result; };
const bad = (r) => { assert.equal(r.ok, false, "expected errors"); return r.errors; };

test("1. standard URL without parameters", () => {
  assert.equal(ok(U.buildUtmUrl(base)).url, "https://www.example.co.uk/offer?utm_source=newsletter&utm_medium=email&utm_campaign=spring-offer-2027");
  assert.equal(ok(U.buildUtmUrl({ ...base, url: "https://Example.co.uk" })).url, "https://example.co.uk/?utm_source=newsletter&utm_medium=email&utm_campaign=spring-offer-2027");
});

test("2. existing query parameters are kept verbatim and in order", () => {
  const r = ok(U.buildUtmUrl({ ...base, url: "https://example.co.uk/p?ref=a%2Fb&q=x+y&flag&id=7" }));
  assert.equal(r.url, "https://example.co.uk/p?ref=a%2Fb&q=x+y&flag&id=7&utm_source=newsletter&utm_medium=email&utm_campaign=spring-offer-2027");
  assert.equal(r.keptOther, 4);
});

test("3. fragment stays at the end", () => {
  const r = ok(U.buildUtmUrl({ ...base, url: "https://example.co.uk/pricing?plan=pro#compare" }));
  assert.equal(r.url, "https://example.co.uk/pricing?plan=pro&utm_source=newsletter&utm_medium=email&utm_campaign=spring-offer-2027#compare");
  assert.equal(r.hash, "#compare");
  assert.equal(ok(U.buildUtmUrl({ ...base, url: "https://example.co.uk/#top" })).url.endsWith("utm_campaign=spring-offer-2027#top"), true);
});

test("4. existing UTM parameters need a replace-or-keep decision", () => {
  const url = "https://example.co.uk/?utm_source=old&id=7&utm_term=legacy#x";
  assert.match(bad(U.buildUtmUrl({ ...base, url })).existing, /already contains utm_source and utm_term/);

  const rep = ok(U.buildUtmUrl({ ...base, url, existing: "replace" }));
  assert.equal(rep.url, "https://example.co.uk/?id=7&utm_source=newsletter&utm_medium=email&utm_campaign=spring-offer-2027#x");
  assert.ok(rep.warnings.some((w) => /replaced: utm_source=old, utm_term=legacy/.test(w)));

  const keep = ok(U.buildUtmUrl({ ...base, url, existing: "keep" }));
  assert.equal(keep.url, "https://example.co.uk/?utm_source=old&id=7&utm_term=legacy&utm_medium=email&utm_campaign=spring-offer-2027#x");
  assert.deepEqual(keep.rows.map((r) => `${r.param}:${r.status}`), ["utm_source:kept", "utm_medium:added", "utm_campaign:added", "utm_term:kept"]);
  assert.ok(keep.warnings.some((w) => /not used: utm_source=newsletter/.test(w)));
});

test("4b. never produces duplicate UTM parameters (including duplicates and case variants already in the URL)", () => {
  const url = "https://example.co.uk/?utm_source=a&UTM_SOURCE=b&utm_source=c";
  for (const existing of ["replace", "keep"]) {
    const r = ok(U.buildUtmUrl({ ...base, url, existing }));
    const keys = [...new URL(r.url).searchParams.keys()].map((k) => k.toLowerCase());
    assert.equal(new Set(keys).size, keys.length, `${existing}: ${r.url}`);
  }
  const keep = ok(U.buildUtmUrl({ ...base, url, existing: "keep" }));
  assert.ok(keep.url.startsWith("https://example.co.uk/?utm_source=a&utm_medium"));
  assert.ok(keep.warnings.some((w) => /Duplicate UTM parameters were removed/.test(w)));
});

test("4c. keep mode: a required value the URL already has may be left empty", () => {
  const r = ok(U.buildUtmUrl({ ...base, source: "", url: "https://example.co.uk/?utm_source=old", existing: "keep" }));
  assert.equal(r.url, "https://example.co.uk/?utm_source=old&utm_medium=email&utm_campaign=spring-offer-2027");
  assert.ok(bad(U.buildUtmUrl({ ...base, source: "", url: "https://example.co.uk/?utm_source=old", existing: "replace" })).source);
});

test("5. empty optional fields are not added; filled ones are", () => {
  const r = ok(U.buildUtmUrl({ ...base, term: "  ", content: "" }));
  assert.ok(!/utm_term|utm_content/.test(r.url));
  const r2 = ok(U.buildUtmUrl({ ...base, term: "ai automation", content: "header-button" }));
  assert.ok(r2.url.endsWith("&utm_term=ai%20automation&utm_content=header-button"));
  assert.equal(r2.rows.length, 5);
});

test("6. spaces and special characters are trimmed and encoded", () => {
  const r = ok(U.buildUtmUrl({ ...base, source: "  News\tletter  ", campaign: "Spring & Summer 50%/off #1 +more", content: "café" }));
  const sp = new URL(r.url).searchParams;
  assert.equal(sp.get("utm_source"), "News letter");
  assert.equal(sp.get("utm_campaign"), "Spring & Summer 50%/off #1 +more");
  assert.equal(sp.get("utm_content"), "café");
  assert.ok(r.url.includes("utm_campaign=Spring%20%26%20Summer%2050%25%2Foff%20%231%20%2Bmore"));
  assert.ok(!r.url.includes("+"), "spaces use %20, never +");
  assert.equal(r.url.split("#").length, 1, "an encoded # does not create a fragment");
  assert.ok(r.warnings.some((w) => /capital letters/.test(w)) && r.warnings.some((w) => /%20/.test(w)) && r.warnings.some((w) => /percent-encoded/.test(w)));
});

test("7. invalid URLs are rejected with specific messages", () => {
  const err = (url) => bad(U.buildUtmUrl({ ...base, url })).url;
  assert.match(err(""), /Enter the website URL/);
  assert.match(err("www.example.co.uk/offer"), /including https:\/\/ \(for example https:\/\/www\.example\.co\.uk\/\)/);
  assert.match(err("/offer"), /including https:\/\//);
  assert.match(err("ftp://example.co.uk/file"), /Only web addresses/);
  assert.match(err("javascript:alert(1)"), /Only web addresses/);
  assert.match(err("https://exa mple.co.uk"), /not a valid web address/);
  assert.match(err("https://example"), /full domain name/);
  assert.match(err("https://user:pw@example.co.uk/"), /username and password/);
  assert.equal(U.buildUtmUrl({ ...base, url: "http://localhost:3000/x" }).ok, true);
  assert.equal(U.buildUtmUrl({ ...base, url: "https://bücher.example.de/" }).ok, true, "international domain (punycode)");
});

test("8. missing required fields", () => {
  const e = bad(U.buildUtmUrl({ ...U.UTM_EMPTY }));
  assert.deepEqual(Object.keys(e).sort(), ["campaign", "medium", "source", "url"]);
  assert.match(e.source, /utm_source/);
  const long = bad(U.buildUtmUrl({ ...base, campaign: "x".repeat(151) }));
  assert.match(long.campaign, /150 characters/);
});

test("9. http and https", () => {
  const h = ok(U.buildUtmUrl({ ...base, url: "http://example.co.uk/a" }));
  assert.ok(h.url.startsWith("http://example.co.uk/a?") && h.warnings.some((w) => /http:\/\//.test(w)));
  const s = ok(U.buildUtmUrl({ ...base, url: "https://example.co.uk:8443/a" }));
  assert.ok(s.url.startsWith("https://example.co.uk:8443/a?") && !s.warnings.some((w) => /http:\/\//.test(w)));
});

test("generated URLs always parse and round-trip every value", () => {
  const values = ["a b", "a+b", "a&b=c", "100%", "x#y", "£50 off", "ünïcödé", "a/b?c", "'quoted'", "<tag>"];
  for (const v of values) {
    const r = ok(U.buildUtmUrl({ ...base, url: "https://example.co.uk/p?keep=1#frag", campaign: v, term: v, content: v }));
    const u = new URL(r.url);
    assert.equal(u.searchParams.get("utm_campaign"), v);
    assert.equal(u.searchParams.get("utm_term"), v);
    assert.equal(u.searchParams.get("keep"), "1");
    assert.equal(u.hash, "#frag");
  }
});

test("warnings: same source and medium; very long URL", () => {
  assert.ok(ok(U.buildUtmUrl({ ...base, source: "email" })).warnings.some((w) => /Source and medium are the same/.test(w)));
  const r = ok(U.buildUtmUrl({ ...base, url: `https://example.co.uk/?q=${"a".repeat(2000)}` }));
  assert.ok(r.warnings.some((w) => /characters long/.test(w)));
  assert.equal(ok(U.buildUtmUrl(base)).warnings.length, 0);
});

test("tidyValue and cleanValue", () => {
  assert.equal(U.cleanValue("  a \n\t b  "), "a b");
  assert.equal(U.tidyValue("  Spring  Offer 2027 "), "spring-offer-2027");
});

test("outputs: TXT and CSV", () => {
  const r = ok(U.buildUtmUrl({ ...base, url: "https://example.co.uk/?id=7#x", term: "=SUM(A1)", content: "a, \"b\"" }));
  const txt = U.utmTxt(r, "17 December 2026");
  assert.ok(txt.startsWith(`Campaign URL\n${r.url}\n`) && txt.includes("utm_term: =SUM(A1)") && txt.includes("Other query parameters kept: 1") && txt.includes("Fragment kept: #x") && txt.includes("on 17 December 2026"));
  const csv = U.utmCsv(r);
  const lines = csv.trim().split("\r\n");
  assert.equal(lines[0], "parameter,value,encoded,status");
  assert.equal(lines[1], "utm_source,newsletter,utm_source=newsletter,added");
  assert.ok(lines.includes("utm_term,'=SUM(A1),utm_term=%3DSUM%28A1%29,added"), "formula neutralised");
  assert.ok(lines.includes('utm_content,"a, ""b""",utm_content=a%2C%20%22b%22,added'), "quoted");
  assert.equal(lines.at(-1), `campaign_url,${r.url},,`);
});

test("campaign naming helper", () => {
  assert.equal(U.campaignName({ channel: "Email", objective: "Lead Gen", campaign: "Spring Offer!", date: "2027-03" }), "email_lead-gen_spring-offer_2027-03");
  assert.equal(U.campaignName({ ...U.NAME_EMPTY, channel: "LinkedIn", campaign: "Café_launch" }), "linkedin_cafe-launch");
  assert.equal(U.campaignName(U.NAME_EMPTY), "");
});
