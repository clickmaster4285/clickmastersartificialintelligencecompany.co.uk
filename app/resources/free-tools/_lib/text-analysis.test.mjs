// Unit tests for ./text-analysis.ts (run with: npm run test:tools).
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "./text-analysis.ts";

const A = (t, wpm) => T.analyseText(t, wpm);
const finite = (s) => { for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), k); };

test("1. empty and whitespace-only input", () => {
  for (const t of ["", "   ", "\n\n\t \n"]) {
    const s = A(t);
    assert.equal(s.words, 0); assert.equal(s.sentences, 0); assert.equal(s.paragraphs, 0); assert.equal(s.lines, 0);
    assert.equal(s.readingMinutes, 0); assert.equal(s.band.id, "empty"); assert.deepEqual(s.topWords, []);
    finite(s);
  }
  assert.equal(A("   ").characters, 3); assert.equal(A("   ").charactersNoSpaces, 0);
});

test("2. one word", () => {
  const s = A("Hello");
  assert.deepEqual([s.words, s.characters, s.charactersNoSpaces, s.sentences, s.paragraphs, s.lines, s.readingMinutes], [1, 5, 5, 1, 1, 1, 1]);
});

test("3/4. words separated by single and multiple spaces, tabs and line breaks", () => {
  assert.equal(A("one two three").words, 3);
  const s = A("  one    two \t three\n\n\nfour  ");
  assert.equal(s.words, 4);
  assert.equal(s.characters, "  one    two \t three\n\n\nfour  ".length);
  assert.equal(s.charactersNoSpaces, 15);
  assert.equal(A("a\u00A0b\u200Bc").words, 3, "non-breaking and zero-width spaces separate words");
});

test("5. multiple paragraphs and lines", () => {
  const t = "First paragraph line one.\nLine two of the same paragraph.\n\n\n\nSecond paragraph.\n\n   \n\nThird.\n\n\n";
  const s = A(t);
  assert.equal(s.paragraphs, 3);
  assert.equal(s.lines, 10, "blank lines between paragraphs count; trailing blank lines do not");
  assert.equal(A("a\r\nb\r\n\r\nc").lines, 4, "Windows line breaks");
  assert.equal(A("a\r\nb").characters, 3, "CR LF counts as one character");
});

test("6. punctuation and full stops", () => {
  const s = A("Hello, world! Is this working? Yes. It is… Really.");
  assert.equal(s.words, 9);
  assert.equal(s.sentences, 5);
  assert.equal(A("No final punctuation here").sentences, 1);
  assert.equal(A("“Quoted sentence.” Another one!").sentences, 2);
  assert.equal(A("Wait... then it continued.").sentences, 1, "ellipsis followed by lower case");
  assert.equal(A("— , ; : !").words, 0, "punctuation alone is not a word");
});

test("7. contractions and possessives", () => {
  const s = A("Don't worry: the businesses' accounts and the company’s results aren't late.");
  assert.equal(s.words, 11);
  assert.equal(A("rock 'n' roll").words, 3);
});

test("8. hyphenated words and dashes", () => {
  assert.equal(A("A well-known, up-to-date, state-of-the-art e-mail.").words, 5);
  assert.equal(A("cost—benefit and cost – benefit and cost--benefit").words, 8, "em/en dashes and double hyphens separate words");
});

test("9. decimal numbers and figures", () => {
  const s = A("Prices rose 3.5% to £1,250.75 in 2026. Version 2.0 shipped.");
  assert.equal(s.words, 10);
  assert.equal(s.sentences, 2);
});

test("10. common abbreviations do not end sentences", () => {
  assert.equal(A("Dr. Smith met Mr. Jones at St. Paul's. They spoke.").sentences, 2);
  assert.equal(A("Use tools, e.g. a counter, i.e. this one. Then stop.").sentences, 2);
  assert.equal(A("J. R. Hartley wrote it. The end.").sentences, 2);
  assert.equal(A("Bring pens, paper, etc. and arrive early.").sentences, 1);
  assert.equal(A("We sell pens, paper, etc. Then we close.").sentences, 2);
  assert.equal(A("Based in the U.K. today.").sentences, 1);
  assert.equal(A("e.g. and i.e.").words, 3);
});

test("11. Unicode and emoji", () => {
  const s = A("Café naïve façade 😀 👨‍👩‍👧 🇬🇧 Привет мир 東京");
  assert.equal(s.words, 6, "emoji alone are not words");
  assert.equal(s.characters, 37, "4+5+6 letters, 3 emoji, 6+3+2 letters, 8 spaces");
  assert.equal(A("👨‍👩‍👧").characters, 1, "a family emoji is one character");
  assert.equal(A("e\u0301").characters, 1, "combining accent counts with its letter");
  assert.equal(A("🚀🚀 launch").words, 1);
  assert.doesNotThrow(() => A("\uD800 lone surrogate \uDFFF"));
  finite(A("😀".repeat(1000)));
});

test("12. long pasted content is fast and correct", () => {
  const para = "The quick brown fox jumps over the lazy dog. Automation saves time for busy teams!\n\n";
  const t = para.repeat(2200); // ~200,000 characters
  const start = performance.now();
  const s = A(t);
  const ms = performance.now() - start;
  assert.equal(s.words, 2200 * 15);
  assert.equal(s.sentences, 4400);
  assert.equal(s.paragraphs, 2200);
  assert.ok(ms < 1000, `analysis took ${ms.toFixed(0)} ms`);
  const u = A("Café 😀 ".repeat(20000));
  assert.equal(u.words, 20000);
});

test("13. Markdown headings", () => {
  const t = [
    "# Main title", "", "Intro paragraph.", "", "## Section one ##", "Text straight after a heading.", "",
    "Setext heading", "==============", "", "Body.", "", "Another setext", "---", "", "#hashtag is not a heading",
    "", "```", "# not a heading inside code", "```", "", "    ####### too many hashes",
  ].join("\n");
  const s = A(t);
  assert.deepEqual(s.headings.map((h) => `H${h.level} ${h.text}`), ["H1 Main title", "H2 Section one", "H1 Setext heading", "H2 Another setext"]);
  assert.equal(s.paragraphs, 6, "intro, text after heading, body, hashtag line, code block, last line");
  const notSetext = A("A paragraph line\nwith two lines\n---");
  assert.equal(notSetext.headings.length, 0, "only a single line can be underlined");
  assert.equal(A("- item one\n- item two\n---").headings.length, 0);
});

test("13b. list items are separate sentences", () => {
  const s = A("Benefits:\n- faster replies\n- fewer errors\n1. step one\n2) step two");
  assert.equal(s.paragraphs, 1);
  assert.equal(s.sentences, 5);
});

test("14. reading time: rounded up, minimum 1 minute, configurable speed", () => {
  const w = (n) => "word ".repeat(n);
  assert.equal(A(w(1)).readingMinutes, 1);
  assert.equal(A(w(200)).readingMinutes, 1);
  assert.equal(A(w(201)).readingMinutes, 2);
  assert.equal(A(w(1000)).readingMinutes, 5);
  assert.equal(A(w(1000), 250).readingMinutes, 4);
  assert.equal(A(w(1000), 150).readingMinutes, 7);
  assert.equal(A(w(1000), 999).wpm, 200, "unsupported speeds fall back to the default");
  assert.equal(A(w(131)).speakingMinutes, 2);
  assert.equal(T.minutes(0), "0 min");
});

test("frequency: normalised case and punctuation, stop words ignored, phrases within sentences", () => {
  const s = A("AI automation helps. Automation, AI and automation’s benefits! The AI automation tool; automation tools.\n\n# AI Automation");
  assert.deepEqual(s.topWords.slice(0, 2).map((w) => `${w.term}:${w.count}`), ["automation:6", "ai:4"]);
  assert.ok(!s.topWords.some((w) => w.term === "the" || w.term === "and"));
  assert.equal(s.topPhrases[0].term, "ai automation");
  assert.equal(s.topPhrases[0].count, 2, "heading phrase not counted; 'automation, ai' crosses a comma");
  assert.equal(T.frequencyKey("Businesses'"), "businesses");
  assert.equal(T.frequencyKey("don't"), "");
  assert.equal(T.frequencyKey("2026"), "");
  assert.equal(T.frequencyKey("well-known"), "well-known");
  assert.equal(s.topWords[0].share, Math.round((6 / s.words) * 1000) / 10);
});

test("sentence statistics and length bands", () => {
  const long = `Word ${"word ".repeat(29)}end.`;
  const s = A(`Short one. ${long} Another short.`);
  assert.equal(s.sentences, 3); assert.equal(s.longSentences, 1); assert.equal(s.longestSentenceWords, 31);
  assert.equal(s.avgSentenceWords, 11.7);
  assert.deepEqual([0, 1, 299, 300, 999, 1000, 1999, 2000].map((n) => T.lengthBand(n).id), ["empty", "short", "short", "medium", "medium", "long", "long", "veryLong"]);
});

test("summary text", () => {
  const s = A("# Title\n\nHello world. Hello again world.");
  const t = T.analysisSummary(s);
  for (const x of ["Words: 6", "Characters (with spaces): 40", "Sentences: 2", "Paragraphs: 1", "Lines: 3", "Estimated reading time: 1 min (at 200 words per minute, rounded up)", "Markdown headings: H1 Title", "Most frequent words: hello (2), world (2)"]) {
    assert.ok(t.includes(x), x);
  }
});
