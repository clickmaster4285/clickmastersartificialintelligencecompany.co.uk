"use client";
// Word Counter & Content Analyser (/resources/free-tools/word-counter). Counting rules: ../../_lib/text-analysis.ts.
// The text is analysed in the browser only: it is never sent anywhere or saved.
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_WPM, LONG_SENTENCE, MAX_CHARS, SPEAKING_WPM, WPM_OPTIONS, analyseText, analysisSummary, minutes, type Frequency,
} from "../../_lib/text-analysis";
import { BTN_GHOST, BTN_SECONDARY, CopyButton, Notice, SelectField, Stat, SubHeading, TextAreaField } from "./ui";
import { RiDeleteBinLine, RiRestartLine } from "../../../../Components/icons";

const P = "words";
const fmt = (n: number) => n.toLocaleString("en-GB");

function FrequencyList({ id, title, items, empty }: { id: string; title: string; items: Frequency[]; empty: string }) {
  return (
    <div>
      <SubHeading level={3}>{title}</SubHeading>
      {items.length ? (
        <table id={id} className="mt-2 w-full text-sm">
          <thead className="sr-only"><tr><th scope="col">Term</th><th scope="col">Times used</th><th scope="col">Share of all words</th></tr></thead>
          <tbody>
            {items.map((w) => (
              <tr key={w.term} className="border-b border-gray-100">
                <td className="break-all py-1.5 pr-3 text-gray-800">{w.term}</td>
                <td className="py-1.5 text-right tabular-nums text-gray-700">{w.count}×</td>
                <td className="w-16 py-1.5 text-right tabular-nums text-gray-500">{w.share}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p className="mt-2 text-sm text-gray-600">{empty}</p>}
    </div>
  );
}

export default function WordCounterTool() {
  const [text, setText] = useState("");
  const [wpm, setWpm] = useState(DEFAULT_WPM);
  const [cleared, setCleared] = useState<string | null>(null);
  // Analysis runs on a deferred copy, so typing stays responsive with long text.
  const deferred = useDeferredValue(text);
  const s = useMemo(() => analyseText(deferred, wpm), [deferred, wpm]);
  const empty = !text.trim();
  const atLimit = text.length >= MAX_CHARS;
  const area = () => document.getElementById(`${P}-text`) as HTMLTextAreaElement | null;

  // A short, calm announcement for screen readers once typing pauses (not on every keystroke).
  const [spoken, setSpoken] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSpoken(s.words ? `${fmt(s.words)} words, ${fmt(s.characters)} characters, ${minutes(s.readingMinutes)} reading time.` : ""), 1200);
    return () => window.clearTimeout(timer.current);
  }, [s.words, s.characters, s.readingMinutes]);

  const clearText = () => { setCleared(text); setText(""); area()?.focus(); };
  const reset = () => { setText(""); setWpm(DEFAULT_WPM); setCleared(null); area()?.focus(); };
  const undo = () => { if (cleared !== null) setText(cleared); setCleared(null); area()?.focus(); };
  const onChange = (v: string) => { setText(v); if (cleared !== null && v) setCleared(null); };

  return (
    <div className="space-y-6">
      <TextAreaField
        id={`${P}-text`}
        label="Your text"
        noMarker
        rows={12}
        value={text}
        onChange={onChange}
        maxLength={MAX_CHARS}
        placeholder="Paste or type your text here. The counts update as you type. Separate paragraphs with a blank line; Markdown headings such as “## Heading” are recognised."
        help={<>Up to {fmt(MAX_CHARS)} characters. Your text is analysed in your browser and is not sent anywhere or saved.{atLimit && <strong className="block font-semibold text-[#92400e]">Limit reached: text beyond {fmt(MAX_CHARS)} characters was not added.</strong>}</>}
      />

      <div className="flex flex-wrap items-end gap-3">
        <CopyButton text={() => analysisSummary(s)} label="Copy full analysis" copiedLabel="Analysis copied" disabled={empty} variant="primary" />
        <CopyButton text={() => text} label="Copy text" copiedLabel="Text copied" disabled={empty} />
        <button type="button" className={BTN_SECONDARY} disabled={empty} onClick={clearText}>
          <RiDeleteBinLine aria-hidden="true" className="h-4 w-4" />Clear text
        </button>
        <button type="button" className={BTN_SECONDARY} disabled={!text && wpm === DEFAULT_WPM} onClick={reset} aria-describedby={`${P}-reset-help`}>
          <RiRestartLine aria-hidden="true" className="h-4 w-4" />Reset analysis
        </button>
        <span id={`${P}-reset-help`} className="sr-only">Clears the text and sets the reading speed back to {DEFAULT_WPM} words per minute.</span>
        <SelectField
          id={`${P}-wpm`}
          className="w-full sm:ml-auto sm:w-60"
          label="Reading speed"
          noMarker
          placeholder={null}
          value={String(wpm)}
          onChange={(v) => setWpm(Number(v))}
          options={WPM_OPTIONS.map((w) => [String(w), `${w} words/min${w === DEFAULT_WPM ? " (default)" : ""}`] as const)}
        />
      </div>

      {cleared !== null && !text && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-gray-200 bg-[#fcfbfa] px-4 py-3 text-sm text-gray-700" role="status">
          Text cleared.
          <button type="button" className={BTN_GHOST} onClick={undo}>Undo</button>
        </div>
      )}

      <section aria-labelledby={`${P}-stats-heading`} className="space-y-6">
        <h3 id={`${P}-stats-heading`} className="sr-only">Text statistics</h3>
        <p className="sr-only" aria-live="polite">{spoken}</p>
        <dl id={`${P}-stats`} className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="Words" value={fmt(s.words)} tone="accent" />
          <Stat label="Characters (with spaces)" value={fmt(s.characters)} />
          <Stat label="Characters (without spaces)" value={fmt(s.charactersNoSpaces)} />
          <Stat label="Sentences" value={fmt(s.sentences)} />
          <Stat label="Paragraphs" value={fmt(s.paragraphs)} />
          <Stat label="Lines" value={fmt(s.lines)} />
          <Stat label="Reading time" note={`at ${s.wpm} words/min`} value={minutes(s.readingMinutes)} tone="accent" />
          <Stat label="Speaking time" note={`at ${SPEAKING_WPM} words/min`} value={minutes(s.speakingMinutes)} />
        </dl>

        {empty ? (
          <p className="text-sm text-gray-600">Paste or type some text to see its length, sentence statistics, headings and most frequent words.</p>
        ) : (
          <div id={`${P}-details`} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-gray-200 p-4">
                <SubHeading level={3}>Content length</SubHeading>
                <p id={`${P}-band`} className="mt-1.5 font-semibold text-[#1a1a1a]">{s.band.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{s.band.text} The right length depends on what readers need; this is not a quality or ranking score.</p>
              </div>
              <div className="rounded-xl border border-gray-200 p-4">
                <SubHeading level={3}>Sentences</SubHeading>
                <dl className="mt-1.5 grid grid-cols-3 gap-2 text-sm">
                  <div><dt className="text-gray-600">Average</dt><dd className="font-semibold tabular-nums text-[#1a1a1a]">{s.sentences ? `${fmt(s.avgSentenceWords)} words` : "—"}</dd></div>
                  <div><dt className="text-gray-600">Longest</dt><dd className="font-semibold tabular-nums text-[#1a1a1a]">{fmt(s.longestSentenceWords)} words</dd></div>
                  <div><dt className="text-gray-600">Over {LONG_SENTENCE} words</dt><dd id={`${P}-long`} className="font-semibold tabular-nums text-[#1a1a1a]">{fmt(s.longSentences)}</dd></div>
                </dl>
                <p className="mt-2 text-xs text-gray-500">{fmt(s.uniqueWords)} different words. Sentence counts are approximate.</p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3 [&>*]:min-w-0">
              <div>
                <SubHeading level={3}>Markdown headings ({s.headings.length})</SubHeading>
                {s.headings.length ? (
                  <ul id={`${P}-headings`} className="mt-2 space-y-1.5 text-sm text-gray-700">
                    {s.headings.map((h) => (
                      <li key={`${h.line}-${h.text}`} className="flex gap-2" style={{ paddingLeft: `${(h.level - 1) * 0.75}rem` }}>
                        <span className="mt-px shrink-0 rounded bg-[#faf5fd] px-1.5 text-xs font-bold text-[#7a1fa2]">H{h.level}</span>
                        <span className="break-words">{h.text}</span>
                      </li>
                    ))}
                  </ul>
                ) : <p className="mt-2 text-sm text-gray-600">None found. Lines starting with # to ###### followed by a space, or a line underlined with === or ---, are counted as headings.</p>}
              </div>
              <FrequencyList id={`${P}-top-words`} title="Most frequent words" items={s.topWords} empty="No word is used more than once yet (common words such as “the” are ignored)." />
              <FrequencyList id={`${P}-top-phrases`} title="Repeated two-word phrases" items={s.topPhrases} empty="No two-word phrase is repeated yet." />
            </div>
            <p className="text-xs leading-relaxed text-gray-500">
              Frequency shows how often a word or phrase appears and its share of all words, so you can spot repetition. It is not a keyword score: search engines do not rank pages by keyword density.
            </p>
          </div>
        )}
        <Notice>Counts follow fixed, documented rules (see “How the tool works” below), so sentence counts are approximate. This tool does not check grammar, plagiarism or whether text was written by AI.</Notice>
      </section>
    </div>
  );
}
