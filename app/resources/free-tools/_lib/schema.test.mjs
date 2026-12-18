// Tests for the Schema Markup Generator (the schema section of ./hub-logic.ts). Run: npm run test:tools
import { test } from "node:test";
import assert from "node:assert/strict";
import * as H from "./hub-logic.ts";

const ok = (r) => { assert.equal(r.ok, true, JSON.stringify(r.errors)); return r; };
const bad = (r) => { assert.equal(r.ok, false, "expected validation errors"); return r.errors; };
const build = (type, fields = {}, pairs = [], today = "2026-12-17") => H.buildSchema({ type, fields: { ...(H.SCHEMA_DEFAULTS[type] ?? {}), ...fields }, pairs, today });
/** Round trip: the generated object must survive JSON.stringify → JSON.parse unchanged and pass the shape check. */
const roundTrip = (obj) => {
  const json = JSON.stringify(obj, null, 2);
  assert.deepEqual(JSON.parse(json), obj);
  assert.equal(H.validateJsonLd(json).valid, true);
  return json;
};
const noEmpty = (v, path = "$") => {
  if (Array.isArray(v)) { assert.ok(v.length, `${path} is an empty array`); v.forEach((x, i) => noEmpty(x, `${path}[${i}]`)); }
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) noEmpty(x, `${path}.${k}`);
  else assert.ok(v !== "" && v !== null && v !== undefined, `${path} is empty`);
};

const ORG = { name: "Example Ltd", url: "https://www.example.co.uk", logo: "https://www.example.co.uk/logo.png", description: "Bookkeeping for small firms in Leeds." };
const LB = { name: "Example Plumbing", businessType: "Plumber", url: "https://example.co.uk", telephone: "+44 113 496 0000", streetAddress: "1 High Street", addressLocality: "Leeds", postalCode: "ls1 1aa", addressCountry: "gb" };
const SVC = { name: "Bookkeeping", description: "Monthly bookkeeping.", providerName: "Example Ltd", providerUrl: "https://example.co.uk", url: "https://example.co.uk/bookkeeping" };
const ART = { headline: "How to file a VAT return", description: "A step-by-step guide.", authorName: "Jo Bloggs", publisherName: "Example Ltd", publisherLogo: "https://example.co.uk/logo.png", url: "https://example.co.uk/blog/vat", datePublished: "2026-03-02" };

test("types and labels: six types, British labels, schema.org type names", () => {
  assert.deepEqual(H.SCHEMA_TYPES.map((t) => t.type), ["Organization", "LocalBusiness", "Service", "Article", "FAQPage", "BreadcrumbList"]);
  assert.match(H.SCHEMA_TYPES[0].label, /^Organisation/);
});

test("Organisation: required fields only, optional blanks omitted", () => {
  const { result: r } = ok(build("Organization", { ...ORG, email: "", telephone: " ", sameAs: "" }));
  assert.deepEqual(r, { "@context": "https://schema.org", "@type": "Organization", ...ORG });
  roundTrip(r); noEmpty(r);
});
test("Organisation: optional fields included when supplied", () => {
  const { result: r } = ok(build("Organization", { ...ORG, email: "hello@example.co.uk", telephone: "+44 20 7946 0000", sameAs: "https://www.linkedin.com/company/example\n\n https://x.com/example " }));
  assert.equal(r.email, "hello@example.co.uk");
  assert.deepEqual(r.sameAs, ["https://www.linkedin.com/company/example", "https://x.com/example"]);
  roundTrip(r);
});
test("Organisation: validation", () => {
  const e = bad(build("Organization", { name: "", url: "example.co.uk", logo: "", description: "", email: "bad@", telephone: "call us", sameAs: "https://ok.com\nnot a url" }));
  assert.deepEqual(Object.keys(e).sort(), ["description", "email", "logo", "name", "sameAs", "telephone", "url"]);
  assert.match(e.url, /https:\/\//); assert.match(e.sameAs, /not a url/);
});

test("LocalBusiness: business type becomes @type; address normalised; no invented details", () => {
  const { result: r, warnings } = ok(build("LocalBusiness", { ...LB, openingHours: "Mo-Fr 09:00-17:30\nSa 10:00-14:00" }));
  assert.equal(r["@type"], "Plumber");
  assert.deepEqual(r.address, { "@type": "PostalAddress", streetAddress: "1 High Street", addressLocality: "Leeds", postalCode: "LS1 1AA", addressCountry: "GB" });
  assert.deepEqual(r.openingHours, ["Mo-Fr 09:00-17:30", "Sa 10:00-14:00"]);
  for (const k of ["geo", "aggregateRating", "review", "image", "priceRange", "addressRegion"]) assert.ok(!(k in r) && !(k in r.address), k);
  assert.ok(warnings.some((w) => /does not guess/.test(w)));
  roundTrip(r); noEmpty(r);
  const { result: noHours } = ok(build("LocalBusiness", LB));
  assert.ok(!("openingHours" in noHours));
});
test("LocalBusiness: validation", () => {
  const e = bad(build("LocalBusiness", { businessType: "" }));
  assert.deepEqual(Object.keys(e).sort(), ["addressLocality", "businessType", "name", "postalCode", "streetAddress", "telephone", "url"]);
  assert.match(bad(build("LocalBusiness", { ...LB, addressCountry: "UK" })).addressCountry, /GB/);
  assert.ok(bad(build("LocalBusiness", { ...LB, addressCountry: "GBR" })).addressCountry);
  assert.ok(bad(build("LocalBusiness", { ...LB, businessType: "Spaceport" })).businessType);
  assert.ok(bad(build("LocalBusiness", { ...LB, openingHours: "Monday 9-5" })).openingHours);
  assert.ok(bad(build("LocalBusiness", { ...LB, openingHours: "Mo-Fr 25:00-17:00" })).openingHours);
});

test("Service: provider nested; area served optional", () => {
  const { result: r } = ok(build("Service", SVC));
  assert.deepEqual(r, { "@context": "https://schema.org", "@type": "Service", name: "Bookkeeping", description: "Monthly bookkeeping.", url: "https://example.co.uk/bookkeeping", provider: { "@type": "Organization", name: "Example Ltd", url: "https://example.co.uk" } });
  assert.equal(ok(build("Service", { ...SVC, areaServed: "Greater Manchester" })).result.areaServed, "Greater Manchester");
  const e = bad(build("Service", { ...SVC, providerUrl: "nope", url: "" }));
  assert.ok(e.providerUrl && e.url);
  roundTrip(r);
});

test("Article: structure, dates and author type", () => {
  const { result: r, warnings } = ok(build("Article", ART));
  assert.deepEqual(r.author, { "@type": "Person", name: "Jo Bloggs" });
  assert.deepEqual(r.publisher, { "@type": "Organization", name: "Example Ltd", logo: { "@type": "ImageObject", url: "https://example.co.uk/logo.png" } });
  assert.deepEqual(r.mainEntityOfPage, { "@type": "WebPage", "@id": "https://example.co.uk/blog/vat" });
  assert.equal(r.datePublished, "2026-03-02"); assert.ok(!("dateModified" in r)); assert.ok(!("image" in r));
  assert.ok(warnings.some((w) => /image/.test(w)));
  assert.equal(ok(build("Article", { ...ART, authorType: "Organization" })).result.author["@type"], "Organization");
  roundTrip(r); noEmpty(r);
});
test("Article: date validation", () => {
  assert.ok(bad(build("Article", { ...ART, datePublished: "2026-02-30" })).datePublished);
  assert.ok(bad(build("Article", { ...ART, datePublished: "02/03/2026" })).datePublished);
  assert.ok(bad(build("Article", { ...ART, datePublished: "" })).datePublished);
  assert.ok(bad(build("Article", { ...ART, dateModified: "2026-03-01" })).dateModified);
  assert.equal(ok(build("Article", { ...ART, dateModified: "2026-04-01" })).result.dateModified, "2026-04-01");
  assert.ok(ok(build("Article", { ...ART, datePublished: "2027-01-01" })).warnings.some((w) => /future/.test(w)));
});

test("FAQPage: only supplied pairs; blank rows ignored; missing halves and duplicates rejected", () => {
  const res = ok(build("FAQPage", {}, [{ a: "Q1?", b: "A1." }, { a: "", b: "" }, { a: "Q2?", b: "A2." }]));
  assert.equal(res.result.mainEntity.length, 2);
  assert.deepEqual(res.result.mainEntity[1], { "@type": "Question", name: "Q2?", acceptedAnswer: { "@type": "Answer", text: "A2." } });
  assert.ok(res.warnings.some((w) => /does not guarantee/.test(w)));
  roundTrip(res.result);
  assert.ok(bad(build("FAQPage", {}, [{ a: "", b: "" }])).pairs);
  assert.ok(bad(build("FAQPage", {}, [{ a: "Q", b: "" }]))["pair-0-b"]);
  assert.ok(bad(build("FAQPage", {}, [{ a: "", b: "A" }]))["pair-0-a"]);
  assert.match(bad(build("FAQPage", {}, [{ a: "Same?", b: "1" }, { a: "same?", b: "2" }]))["pair-1-a"], /repeats question 1/);
});

test("BreadcrumbList: positions follow order; URL, minimum and duplicate checks", () => {
  const pairs = [{ a: "Home", b: "https://a.co/" }, { a: "", b: "" }, { a: "Blog", b: "https://a.co/blog" }, { a: "Post", b: "https://a.co/blog/post" }];
  const { result: r, warnings } = ok(build("BreadcrumbList", {}, pairs));
  assert.deepEqual(r.itemListElement.map((x) => [x.position, x.name, x.item]), [[1, "Home", "https://a.co/"], [2, "Blog", "https://a.co/blog"], [3, "Post", "https://a.co/blog/post"]]);
  assert.deepEqual(warnings, []);
  roundTrip(r);
  assert.ok(bad(build("BreadcrumbList", {}, [{ a: "Home", b: "https://a.co/" }])).pairs);
  assert.ok(bad(build("BreadcrumbList", {}, [{ a: "Home", b: "/" }, { a: "B", b: "https://a.co/b" }]))["pair-0-b"]);
  assert.match(bad(build("BreadcrumbList", {}, [{ a: "Home", b: "https://a.co/" }, { a: "Again", b: "https://a.co" }]))["pair-1-b"], /already used by item 1/);
  const w = ok(build("BreadcrumbList", {}, [{ a: "Blog", b: "https://a.co/blog" }, { a: "Other", b: "https://b.co/x" }])).warnings;
  assert.ok(w.some((x) => /different websites/.test(x)) && w.some((x) => /home page/.test(x)));
});

test("schemaMissing lists empty required fields", () => {
  assert.deepEqual(H.schemaMissing("Service", { name: "x" }, []), ["description", "provider name", "provider website", "service url"]);
  assert.deepEqual(H.schemaMissing("FAQPage", {}, [{ a: "Q", b: "" }]), ["at least one question and answer"]);
  assert.deepEqual(H.schemaMissing("BreadcrumbList", {}, [{ a: "H", b: "u" }, { a: "B", b: "v" }]), []);
});

test("injection: quotes, backslashes, HTML and script text stay inert", () => {
  const evil = `</script><script>alert("x")</script> \\ "quoted" & <!-- \u2028`;
  const { result: r } = ok(build("FAQPage", {}, [{ a: evil, b: `<img src=x onerror=alert(1)>` }]));
  const json = roundTrip(r);
  assert.equal(JSON.parse(json).mainEntity[0].name, evil.trim());
  const tag = H.jsonLdScript(r);
  const body = tag.slice(tag.indexOf("\n") + 1, tag.lastIndexOf("\n"));
  assert.ok(!/[<>&]/.test(body), "no raw < > & inside the script tag");
  assert.equal(tag.match(/<\/script>/g).length, 1);
  assert.deepEqual(JSON.parse(body), r, "escaped JSON still decodes to the same values");
  // control characters are stripped from input
  assert.equal(ok(build("Organization", { ...ORG, name: "A\u0000B\u0007C" })).result.name, "ABC");
});

test("length limits", () => {
  assert.ok(bad(build("Organization", { ...ORG, name: "x".repeat(201) })).name);
  assert.ok(bad(build("FAQPage", {}, [{ a: "Q", b: "x".repeat(5001) }]))["pair-0-b"]);
});

test("validateJsonLd and tokenizer", () => {
  assert.equal(H.validateJsonLd('{"@context":"https://schema.org","@type":"Thing"}').valid, true);
  assert.equal(H.validateJsonLd("{bad").valid, false);
  assert.equal(H.validateJsonLd("[]").valid, false);
  assert.equal(H.validateJsonLd('{"@context":"http://schema.org","@type":"Thing"}').valid, false);
  const json = JSON.stringify({ "@type": "X", n: 2, ok: true, s: 'a "b" \\ c', l: [null] }, null, 2);
  const toks = H.tokenizeJson(json);
  assert.equal(toks.map((t) => t.t).join(""), json, "tokens reassemble to the original text");
  assert.ok(toks.some((t) => t.k === "key" && t.t === '"@type"'));
  assert.ok(toks.some((t) => t.k === "string" && t.t === '"a \\"b\\" \\\\ c"'));
  assert.ok(toks.some((t) => t.k === "number" && t.t === "2"));
  assert.ok(toks.some((t) => t.k === "literal" && t.t === "null"));
});
