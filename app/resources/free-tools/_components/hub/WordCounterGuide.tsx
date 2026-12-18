// Educational sections for /resources/free-tools/word-counter (server-rendered).
// The "How to use" section comes from ToolPage (page.steps), so it is not repeated here.
// Worked examples are calculated with the tool's own functions and labelled illustrative. No statistics or ranking claims.
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHeading, WRAP } from "../../../../Components/ServicePageUI";
import { DEFAULT_WPM, LONG_SENTENCE, SPEAKING_WPM, analyseText, readingMinutes } from "../../_lib/text-analysis";

const A = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";
const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";

const Bullets = ({ items, border = "border-[#AF00E8]/30" }: { items: [string, ReactNode][]; border?: string }) => (
  <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-gray-700">
    {items.map(([t, d]) => <li key={t} className={`border-l-2 ${border} pl-4`}><strong className="font-semibold text-[#1a1a1a]">{t}.</strong> {d}</li>)}
  </ul>
);

const SAMPLE = "Don't over-plan. The team's 2.5-hour review, e.g. on Fridays, works well 👍";

export default function WordCounterGuide() {
  const sample = analyseText(SAMPLE);
  const reading = [1250, 600].map((w) => ({ w, read: readingMinutes(w, DEFAULT_WPM), speak: readingMinutes(w, SPEAKING_WPM) }));

  return (
    <>
      {/* ───────── What is it / why it matters ───────── */}
      <section aria-labelledby="what-counter-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="what-counter-heading" eyebrow="The basics">What Is a Word Counter?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A word counter measures the length of a piece of text. At its simplest it counts words, but most writing has other limits too: characters for a social post or a form field, sentences and paragraphs for readability, minutes for a talk or a podcast script.
            </p>
            <p className={`mt-4 ${P}`}>
              Counting sounds simple, but every counter has to make decisions. Is “well-known” one word or two? Does “Dr. Smith” end a sentence? Does an emoji count as a character? Different tools answer differently, which is why two counters can disagree by a few words. This one sets its rules out in full under “How the tool works”, so you always know what a number means.
            </p>
            <div className="mt-6 rounded-2xl border border-gray-200 bg-[#faf9f7] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a1fa2]">Illustrative example</p>
              <p className="mt-2 font-mono text-[13px] text-[#1a1a1a]">{SAMPLE}</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                This counts as <strong>{sample.words} words</strong>, <strong>{sample.characters} characters</strong> and <strong>{sample.sentences} sentences</strong>: “Don&apos;t”, “over-plan”, “team&apos;s”, “2.5-hour” and “e.g.” each count once, the emoji counts as one character but not as a word, and “e.g.” does not end a sentence.
              </p>
            </div>
          </div>
          <div>
            <SectionHeading id="why-count-heading" eyebrow="Why it matters">Why Word Count Matters for Website Content</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Word count is a useful planning and editing measure, not a goal in itself. On a website it helps you:
            </p>
            <Bullets items={[
              ["Meet a brief", "Writers and agencies are usually briefed with a target range; counting keeps drafts in scope."],
              ["Match the page to its purpose", "A product page, a news update and a buying guide need very different amounts of text."],
              ["Spot padding", "A draft far longer than planned often repeats itself; the repeated words list shows where."],
              ["Fit the format", "Emails, adverts, social posts and form fields have fixed or practical limits."],
              ["Plan time", "Reading and speaking time tell you whether a piece fits the time your audience has."],
            ]} />
            <p className={`mt-5 ${P}`}>
              What matters to readers, and to search engines, is whether the page answers the question well. A longer page is not automatically better, and no word count guarantees rankings.
            </p>
          </div>
        </div>
      </section>

      {/* ───────── Words vs characters / reading time ───────── */}
      <section aria-labelledby="vs-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="vs-heading" eyebrow="Two measures">Word Count vs Character Count</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Word count suits long-form writing: essays, articles and reports are usually briefed in words. Character count suits short, constrained text: social posts, text messages, advert copy, form fields and search snippets, where the platform limits how much fits.
            </p>
            <p className={`mt-4 ${P}`}>
              Check which kind of character count a limit means. Most platforms count spaces, so use <strong className="font-semibold text-[#1a1a1a]">characters with spaces</strong> unless told otherwise; some academic and translation briefs count <strong className="font-semibold text-[#1a1a1a]">characters without spaces</strong>. Platforms can also treat emoji, accented letters and line breaks differently, so leave a small margin below any hard limit.
            </p>
            <p className={`mt-4 ${P}`}>
              Search titles and descriptions are a special case: what fits depends on the pixel width of the text, not just its length. The <Link href="/resources/free-tools/seo-meta-tag-generator" className={A}>SEO meta tag generator</Link> previews how they are likely to appear.
            </p>
          </div>
          <div>
            <SectionHeading id="reading-heading" eyebrow="Time">How Reading Time Is Estimated</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Reading time is the word count divided by a reading speed, rounded up to a whole minute. This tool uses {DEFAULT_WPM} words per minute by default, a common planning figure for on-screen reading, and lets you choose a different speed. Speaking time uses {SPEAKING_WPM} words per minute, a comfortable pace for a presentation.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 bg-white">
              <table className="w-full min-w-[360px] text-left text-sm">
                <caption className="px-4 pt-3 text-left text-xs font-semibold uppercase tracking-[0.14em] text-[#7a1fa2]">Illustrative calculations</caption>
                <thead className="text-[#1a1a1a]">
                  <tr><th scope="col" className="px-4 py-2 font-semibold">Words</th><th scope="col" className="px-4 py-2 font-semibold">Reading at {DEFAULT_WPM}/min</th><th scope="col" className="px-4 py-2 font-semibold">Speaking at {SPEAKING_WPM}/min</th></tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {reading.map((r) => (
                    <tr key={r.w}>
                      <td className="px-4 py-2 tabular-nums">{r.w.toLocaleString("en-GB")}</td>
                      <td className="px-4 py-2 tabular-nums">{(r.w / DEFAULT_WPM).toLocaleString("en-GB", { maximumFractionDigits: 2 })} → {r.read} min</td>
                      <td className="px-4 py-2 tabular-nums">{(r.w / SPEAKING_WPM).toLocaleString("en-GB", { maximumFractionDigits: 2 })} → {r.speak} min</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`mt-4 ${P}`}>
              Real reading speed varies with the reader, the subject and the device. Technical text, tables and code take longer than the estimate; skimming takes less. Treat the figure as a guide for planning and for telling readers what to expect.
            </p>
          </div>
        </div>
      </section>

      {/* ───────── Blog length / readability ───────── */}
      <section aria-labelledby="length-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="length-heading" eyebrow="Content length">How Many Words Should a Blog Post Have?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              There is no correct length. The right length is the shortest one that fully answers what the reader came for, and that depends on three things:
            </p>
            <Bullets items={[
              ["Search intent", "Someone looking for a quick definition wants a direct answer; someone comparing options wants detail, examples and trade-offs."],
              ["Subject depth", "A narrow question can be answered in a few hundred words; a complex process or buying decision may need several thousand."],
              ["Reader needs", "Experts may want less background and more specifics; newcomers may need terms explained."],
            ]} />
            <p className={`mt-5 ${P}`}>
              Look at what genuinely helps for the topic, plan the sections needed, and let the length follow. The <Link href="/resources/free-tools/seo-content-brief-generator" className={A}>SEO content brief generator</Link> helps you plan an outline and a sensible target range before you write, and our <Link href="/resources/blog" className={A}>blog</Link> shows how we structure longer guides.
            </p>
          </div>
          <div>
            <SectionHeading id="readability-heading" eyebrow="Editing">How to Improve Content Readability</SectionHeading>
            <Bullets items={[
              ["Lead with the answer", "Put the main point in the first paragraph, then add detail."],
              ["Shorten long sentences", `Sentences over ${LONG_SENTENCE} words are flagged by this tool. Split them where a full stop reads naturally.`],
              ["Keep paragraphs short", "Two to four sentences is easier to read on a phone than a dense block."],
              ["Use descriptive headings", "Headings that say what a section covers help people scan and find what they need."],
              ["Cut repetition", "If a word or phrase dominates the frequency list, vary it or remove what is not needed."],
              ["Prefer plain words", "Use the word your reader would use, and explain any technical term the first time."],
              ["Use lists for steps and options", "Numbered steps and bullet points are quicker to follow than a long paragraph."],
            ]} />
          </div>
        </div>
      </section>

      {/* ───────── Mistakes ───────── */}
      <section aria-labelledby="mistakes-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common Word Counting Mistakes</SectionHeading>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[
              ["Comparing counts from different tools", "Counters treat hyphens, numbers and abbreviations differently. Use one tool consistently for a project and leave a margin below strict limits."],
              ["Forgetting what is included", "Check whether a limit includes headings, captions, references or footnotes, and paste only the text that counts."],
              ["Mixing up the two character counts", "Spaces make up a large share of ordinary text, so a limit “with spaces” and one “without spaces” allow very different amounts of writing."],
              ["Pasting hidden formatting", "Text copied from documents or web pages can carry extra line breaks or invisible spaces that change line, paragraph and sentence counts."],
              ["Treating length as quality", "Hitting a word count does not make content useful. Padding to reach a target usually makes a page worse."],
              ["Chasing keyword density", "Repeating a phrase to reach a percentage reads badly. Use frequency to spot repetition, not as a target."],
            ].map(([t, d]) => (
              <article key={t} className="rounded-3xl border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">{d}</p>
              </article>
            ))}
          </div>
          <p className={`mt-8 max-w-3xl ${P}`}>
            For more ways to plan, preview and track your content, browse all our <Link href="/resources/free-tools" className={A}>free tools</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
