// Word Counter & Content Analyser: logic for /resources/free-tools/word-counter.
// Self-contained (no imports) so the unit tests can load it directly with Node's type stripping.
// Every rule below is deterministic and is also explained on the page ("How the tool works").
//
// COUNTING RULES
// Words       Text is split on whitespace (including non-breaking and zero-width spaces), em and en dashes,
//             and double hyphens. A piece counts as a word if it contains at least one letter or digit in any
//             script, so punctuation and emoji on their own are not words. Apostrophes, single hyphens, full
//             stops and slashes inside a piece keep it as one word: don't, businesses', well-known, 3.5, e.g.,
//             and/or each count once. Languages written without spaces between words are counted per run.
// Characters  User-perceived characters (grapheme clusters): an emoji such as 👨‍👩‍👧 or an accented letter
//             typed as two code points counts once. Line breaks count as characters "with spaces"; a Windows
//             line break (CR LF) counts once. "Without spaces" excludes every whitespace character.
// Lines       Lines of text, including blank lines between paragraphs; blank lines at the very end are ignored.
// Paragraphs  Blocks of text separated by one or more blank lines that contain at least one word. Markdown
//             heading lines are not paragraphs. A list without blank lines between items is one block.
// Sentences   Punctuation-based and approximate. Within each paragraph (and each list item), a sentence ends at
//             a word ending in . ! ? or … (optionally followed by closing quotes or brackets) unless the next word
//             starts with a lower-case letter, or the word is a common abbreviation (Mr., Dr., e.g., U.K.) or an
//             initial (J.). Text after the last end mark counts as a sentence. Headings are not sentences.
// Headings    Markdown only: "# Heading" to "###### Heading", or a single line of text underlined with === or ---.
//             Lines inside fenced code blocks (``` or ~~~) are ignored.
// Reading     words ÷ words-per-minute, rounded up to a whole minute, with a minimum of 1 minute when there are
//             words. Default 200 words per minute; speaking time uses 130.
// Frequency   Words are lower-cased, curly apostrophes straightened, surrounding punctuation removed and a final
//             's removed. Stop words, single letters and numbers are ignored. Words and two-word phrases that
//             appear at least twice are listed. Phrases never cross sentence punctuation.

export const DEFAULT_WPM = 200;
export const WPM_OPTIONS = [150, 175, 200, 225, 250, 300] as const;
export const SPEAKING_WPM = 130;
export const MAX_CHARS = 200_000;
export const LONG_SENTENCE = 25;

const HAS_WORD = /[\p{L}\p{N}]/u;
const WORD_SPLIT = /[\s\u200B\u2013\u2014\u2015]+|-{2,}/u;

const STOP_WORDS = new Set(
  ("a about above after again against all also am an and any are aren't as at be because been before being below between both but by can can't cannot could couldn't did didn't do does doesn't doing don't down during each etc few for from further had hadn't has hasn't have haven't having he he'd he'll her here hers herself him himself his how i i'd i'll i'm i've if in into is isn't it it'll its itself just let's may me might more most must mustn't my myself no nor not now of off on once only or other our ours ourselves out over own per same shall shan't she she'd she'll should shouldn't so some such than that that'll the their theirs them themselves then there these they they'd they'll they're they've this those through to too under until up us very via was wasn't we we'd we'll we're we've were weren't what when where which while who whom why will with won't would wouldn't you you'd you'll you're you've your yours yourself yourselves")
    .split(" "),
);
const ABBREVIATIONS = new Set("mr mrs ms mx dr prof rev st sr jr vs v fig figs approx dept est cf viz ca".split(" "));

export type Heading = { level: number; text: string; line: number };
export type Frequency = { term: string; count: number; share: number };
export type LengthBand = { id: "empty" | "short" | "medium" | "long" | "veryLong"; label: string; text: string };
export type TextStats = {
  words: number; characters: number; charactersNoSpaces: number; lines: number; paragraphs: number; sentences: number;
  readingMinutes: number; speakingMinutes: number; wpm: number;
  avgSentenceWords: number; longestSentenceWords: number; longSentences: number;
  uniqueWords: number; headings: Heading[]; topWords: Frequency[]; topPhrases: Frequency[]; band: LengthBand;
};

// ───────── Helpers

export const wordsIn = (s: string) => s.split(WORD_SPLIT).filter((t) => HAS_WORD.test(t));

const segmenter = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter("en", { granularity: "grapheme" }) : null;
/** Counts user-perceived characters. Plain ASCII takes a fast path (one character per code unit). */
export function graphemes(s: string): number {
  if (/^[\x00-\x7F]*$/.test(s)) return s.length;
  if (!segmenter) return Array.from(s).length;
  let n = 0;
  for (const _ of segmenter.segment(s)) n++; // eslint-disable-line @typescript-eslint/no-unused-vars
  return n;
}

export const readingMinutes = (words: number, wpm: number) => (words > 0 ? Math.max(1, Math.ceil(words / wpm)) : 0);
const round1 = (n: number) => Math.round(n * 10) / 10;

/** Lower case, straight apostrophes, no surrounding punctuation, no trailing 's. Returns "" for ignored words. */
export function frequencyKey(token: string): string {
  const k = token.toLowerCase().replace(/[‘’ʼ]/g, "'").replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "").replace(/'s$/, "");
  if (k.length < 2 || !/\p{L}/u.test(k) || STOP_WORDS.has(k)) return "";
  return k;
}

// ───────── Markdown structure

const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const ATX = /^ {0,3}(#{1,6})[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$/;
const SETEXT = /^ {0,3}(=+|-+)[ \t]*$/;
const LIST_ITEM = /^\s*(?:[-*+•]|\d{1,3}[.)])\s+/;

/** Finds Markdown headings and marks which lines are headings (or their underlines), ignoring fenced code. */
function markdownStructure(lines: string[]) {
  const headings: Heading[] = [];
  const skip = new Set<number>();
  let fence: string | null = null;
  lines.forEach((line, i) => {
    const f = FENCE.exec(line);
    if (f) { if (!fence) fence = f[1][0]; else if (f[1][0] === fence) fence = null; return; }
    if (fence) return;
    const atx = ATX.exec(line);
    if (atx) { headings.push({ level: atx[1].length, text: atx[2].trim(), line: i + 1 }); skip.add(i); return; }
    const st = SETEXT.exec(line);
    const prev = lines[i - 1];
    if (st && i > 0 && !skip.has(i - 1) && prev.trim() && !LIST_ITEM.test(prev) && !ATX.test(prev) && HAS_WORD.test(prev) && (i === 1 || !lines[i - 2].trim())) {
      headings.push({ level: st[1][0] === "=" ? 1 : 2, text: prev.trim(), line: i });
      skip.add(i - 1); skip.add(i);
    }
  });
  return { headings, skip };
}

// ───────── Sentences

const END = /[.!?…]+["'”’)\]]*$/;
const isAbbreviation = (token: string) => {
  const t = token.replace(/["'”’)\]]+$/, "").replace(/^[^\p{L}\p{N}]+/u, "");
  if (!t.endsWith(".")) return false;
  const core = t.slice(0, -1).toLowerCase();
  return ABBREVIATIONS.has(core) || /^\p{Lu}$/u.test(t.slice(0, -1)) || /^(?:\p{L}\.)+\p{L}$/u.test(t.slice(0, -1));
};
const startsLower = (token: string | undefined) => !!token && /^[^\p{L}\p{N}]*\p{Ll}/u.test(token);

/** Splits one block of text (a paragraph or list item) into sentences, returning each sentence's word count. */
export function sentenceLengths(block: string): number[] {
  const tokens = block.split(/\s+/).filter(Boolean);
  const out: number[] = [];
  let words = 0;
  tokens.forEach((tok, i) => {
    words += wordsIn(tok).length;
    const next = tokens[i + 1];
    const ends = END.test(tok) && (next === undefined || (!startsLower(next) && !isAbbreviation(tok)));
    if (ends && words > 0) { out.push(words); words = 0; }
  });
  if (words > 0) out.push(words);
  return out;
}

// ───────── Length indicator (descriptive only: not a quality or ranking measure)

export function lengthBand(words: number): LengthBand {
  if (!words) return { id: "empty", label: "No text yet", text: "Paste or type text to see its length." };
  if (words < 300) return { id: "short", label: "Short (under 300 words)", text: "Typical of product descriptions, short updates, social posts and email copy." };
  if (words < 1000) return { id: "medium", label: "Medium (300–999 words)", text: "Typical of service pages, news articles and focused blog posts." };
  if (words < 2000) return { id: "long", label: "Long (1,000–1,999 words)", text: "Typical of detailed blog posts, guides and comparisons." };
  return { id: "veryLong", label: "Very long (2,000 words or more)", text: "Typical of in-depth guides and reports. Clear headings and a summary help readers find what they need." };
}

// ───────── Analysis

export function analyseText(input: string, wpm: number = DEFAULT_WPM): TextStats {
  const text = input.replace(/\r\n?/g, "\n");
  const speed = (WPM_OPTIONS as readonly number[]).includes(wpm) ? wpm : DEFAULT_WPM;
  const allWords = wordsIn(text);
  const lines = text.split("\n");
  const { headings, skip } = markdownStructure(lines);

  // Blocks: heading lines act as separators, like blank lines.
  const body = lines.map((l, i) => (skip.has(i) ? "" : l));
  const blocks = body.join("\n").split(/\n[ \t]*\n/).filter((b) => HAS_WORD.test(b));

  const lengths: number[] = [];
  const freq = new Map<string, number>();
  const phrases = new Map<string, number>();
  for (const block of blocks) {
    // Each list item is treated as its own block for sentences.
    const items = block.split(/\n(?=\s*(?:[-*+•]|\d{1,3}[.)])\s+)/).map((s) => s.replace(LIST_ITEM, ""));
    for (const item of items) {
      lengths.push(...sentenceLengths(item));
      let prev = "";
      for (const tok of item.split(WORD_SPLIT)) {
        if (!HAS_WORD.test(tok)) { prev = ""; continue; }
        const k = frequencyKey(tok);
        if (k) freq.set(k, (freq.get(k) ?? 0) + 1);
        if (k && prev) phrases.set(`${prev} ${k}`, (phrases.get(`${prev} ${k}`) ?? 0) + 1);
        // A phrase never continues across punctuation such as , ; : . ! ? or a closing bracket.
        prev = k && !/[,;:.!?…)\]"”]$/.test(tok) ? k : "";
      }
    }
  }
  // Heading words count towards word frequency too.
  for (const h of headings) for (const tok of wordsIn(h.text)) { const k = frequencyKey(tok); if (k) freq.set(k, (freq.get(k) ?? 0) + 1); }

  const total = allWords.length;
  const top = (m: Map<string, number>, n: number) => [...m.entries()]
    .filter(([, c]) => c > 1)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n)
    .map(([term, count]) => ({ term, count, share: round1((count / Math.max(total, 1)) * 100) }));

  const trimmed = text.replace(/\s+$/, "");
  return {
    words: total,
    characters: graphemes(text),
    charactersNoSpaces: graphemes(text.replace(/\s+/g, "")),
    lines: trimmed ? trimmed.split("\n").length : 0,
    paragraphs: blocks.length,
    sentences: lengths.length,
    readingMinutes: readingMinutes(total, speed),
    speakingMinutes: readingMinutes(total, SPEAKING_WPM),
    wpm: speed,
    avgSentenceWords: lengths.length ? round1(lengths.reduce((a, b) => a + b, 0) / lengths.length) : 0,
    longestSentenceWords: lengths.length ? Math.max(...lengths) : 0,
    longSentences: lengths.filter((n) => n > LONG_SENTENCE).length,
    uniqueWords: new Set(allWords.map((w) => w.toLowerCase().replace(/[‘’ʼ]/g, "'").replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""))).size,
    headings,
    topWords: top(freq, 10),
    topPhrases: top(phrases, 5),
    band: lengthBand(total),
  };
}

const n = (v: number) => v.toLocaleString("en-GB");
export const minutes = (m: number) => (m === 0 ? "0 min" : `${n(m)} min`);

export function analysisSummary(s: TextStats): string {
  return [
    "CONTENT ANALYSIS",
    "",
    `Words: ${n(s.words)}`,
    `Characters (with spaces): ${n(s.characters)}`,
    `Characters (without spaces): ${n(s.charactersNoSpaces)}`,
    `Sentences: ${n(s.sentences)}`,
    `Paragraphs: ${n(s.paragraphs)}`,
    `Lines: ${n(s.lines)}`,
    `Estimated reading time: ${minutes(s.readingMinutes)} (at ${s.wpm} words per minute, rounded up)`,
    `Estimated speaking time: ${minutes(s.speakingMinutes)} (at ${SPEAKING_WPM} words per minute, rounded up)`,
    `Length: ${s.band.label}`,
    "",
    `Average sentence length: ${s.sentences ? `${n(s.avgSentenceWords)} words` : "n/a"}`,
    `Longest sentence: ${n(s.longestSentenceWords)} words`,
    `Sentences over ${LONG_SENTENCE} words: ${n(s.longSentences)}`,
    `Different words: ${n(s.uniqueWords)}`,
    `Markdown headings: ${s.headings.length ? s.headings.map((h) => `H${h.level} ${h.text}`).join(" | ") : "none found"}`,
    `Most frequent words: ${s.topWords.length ? s.topWords.map((w) => `${w.term} (${w.count})`).join(", ") : "none repeated"}`,
    `Repeated two-word phrases: ${s.topPhrases.length ? s.topPhrases.map((w) => `${w.term} (${w.count})`).join(", ") : "none"}`,
    "",
    "Counts follow fixed, documented rules; sentence counts are approximate. Created with the free Word Counter by ClickMasters.",
  ].join("\n") + "\n";
}
