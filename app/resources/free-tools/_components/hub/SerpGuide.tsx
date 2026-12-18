// Educational sections for /resources/free-tools/seo-meta-tag-generator (server-rendered).
// Claims are limited to how titles, descriptions and snippets work, as described in Google
// Search Central documentation. No statistics, rankings or click-through promises.
// Internal links checked on 17 Dec 2026 (HTTP 200, "index, follow").
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHeading, WRAP } from "../../../../Components/ServicePageUI";

const A = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";
const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const CODE = "rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[13px] text-[#1a1a1a]";

function Cards({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((x) => (
        <article key={x.title} className="rounded-3xl border border-gray-200 bg-white p-6">
          <h3 className="text-lg font-bold text-[#1a1a1a]">{x.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-700">{x.body}</p>
        </article>
      ))}
    </div>
  );
}

function Compare({ weak, better, note }: { weak: string; better: string; note: string }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">Weaker</p>
      <p className="mt-1 text-[15px] text-gray-700">{weak}</p>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#7a1fa2]">Clearer</p>
      <p className="mt-1 text-[15px] text-[#1a1a1a]">{better}</p>
      <p className="mt-3 text-sm leading-relaxed text-gray-600">{note}</p>
    </div>
  );
}

const Bullets = ({ items, border = "border-[#AF00E8]/30" }: { items: [string, string][]; border?: string }) => (
  <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-gray-700">
    {items.map(([t, d]) => <li key={t} className={`border-l-2 ${border} pl-4`}><strong className="font-semibold text-[#1a1a1a]">{t}.</strong> {d}</li>)}
  </ul>
);

export default function SerpGuide() {
  return (
    <>
      {/* ───────── Title tag / meta description ───────── */}
      <section aria-labelledby="title-tag-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="title-tag-heading" eyebrow="The basics">What Is an SEO Title Tag?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The title tag is the <code className={CODE}>&lt;title&gt;</code> element in a page&apos;s HTML <code className={CODE}>&lt;head&gt;</code>. Browsers show it in the tab, it is used as the default name when someone bookmarks or shares the page, and search engines use it as the main source for the clickable headline in a search result, which Google calls the title link.
            </p>
            <p className={`mt-4 ${P}`}>
              A good title tells someone scanning a page of results what the page is about and who it is from, in a few words. Each page on a site should have its own title, because near-identical titles make it hard to tell pages apart, for people and for search engines.
            </p>
            <pre className="mt-6 overflow-x-auto rounded-2xl bg-[#1a1a1a] p-4 text-[13px] leading-relaxed text-gray-100"><code>{`<title>Web Design for Small Businesses | Example Ltd</title>`}</code></pre>
          </div>
          <div>
            <SectionHeading id="meta-description-heading" eyebrow="The basics">What Is a Meta Description?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The meta description is a short summary of the page, placed in the HTML head as a <code className={CODE}>meta</code> tag. Visitors do not see it on the page itself. Its job is to give search engines a concise, accurate description they can show under the title.
            </p>
            <p className={`mt-4 ${P}`}>
              Google uses the meta description for the snippet when it describes the page better than other text on the page. For many searches it builds the snippet from the page content instead, choosing the passage that best matches what was searched for. A clear description still matters: it is the summary you control, it may be used for broader searches, and some websites and apps fall back to it when the page is shared.
            </p>
            <pre className="mt-6 overflow-x-auto rounded-2xl bg-[#1a1a1a] p-4 text-[13px] leading-relaxed text-gray-100"><code>{`<meta name="description"
  content="Website design and build for small businesses,
  from planning to launch. See our process and prices.">`}</code></pre>
          </div>
        </div>
      </section>

      {/* ───────── Writing titles ───────── */}
      <section aria-labelledby="write-titles-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="write-titles-heading" eyebrow="Writing guidance">How to Write Effective SEO Titles</SectionHeading>
            <p className={`mt-4 ${P}`}>
              There is no formula that works for every page, but titles that do their job well tend to share the same habits. Use the generator&apos;s suggestions as a starting point, then apply these checks.
            </p>
          </div>
          <Cards items={[
            { title: "Describe the page, specifically", body: "Say what the page is actually about. “Boiler Servicing in Leeds” is more useful than “Services” or “Welcome to Our Website”." },
            { title: "Lead with what matters", body: "Put the words people are looking for near the start. If the title is shortened, the important part is still visible." },
            { title: "Write for people first", body: "Use the phrase people would recognise, once. Repeating keywords makes the title harder to read and adds nothing." },
            { title: "Make every title unique", body: "Pages with the same title compete for the same attention. Give each page a title that reflects its own content." },
            { title: "Use your brand sensibly", body: "Adding the brand at the end, after a separator, helps people recognise you. On the home page it can come first." },
            { title: "Keep it honest", body: "The title should match what the visitor finds. A misleading title may earn a click but loses the visitor, and Google may replace it." },
          ]} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Compare weak="Home | Services | Products | Example Ltd" better="Commercial Cleaning in Manchester | Example Ltd" note="Navigation labels do not describe the page; the clearer version says what is offered and where." />
            <Compare weak="Cheap Plumber, Plumber Leeds, Best Plumber Leeds, Plumbers" better="Emergency Plumber in Leeds, Available Evenings | Example Ltd" note="A list of keyword variations reads as spam. One clear phrase with a useful detail reads better." />
          </div>
          <p className="mt-4 text-xs text-gray-500">Illustrative examples only, using made-up businesses.</p>
        </div>
      </section>

      {/* ───────── Writing descriptions / mistakes ───────── */}
      <section aria-labelledby="write-descriptions-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="write-descriptions-heading" eyebrow="Writing guidance">How to Write Useful Meta Descriptions</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Think of the description as a short answer to the question “why should I open this page?”. It works best when it is specific to the page and helps the right person decide.
            </p>
            <Bullets items={[
              ["Summarise the page", "Say what someone will find: the service, the product, the guide or the answer."],
              ["Add useful detail", "Facts help people choose: who it is for, what is included, the area you cover, or what they can do on the page."],
              ["Front-load the key message", "Descriptions are often cut shorter on mobile, so make the first sentence work on its own."],
              ["Use full sentences", "Write in plain English. A string of keywords rarely reads as a reason to click."],
              ["Write one for each important page", "Unique descriptions for key pages are better than a single description copied across the site."],
              ["Avoid promises you cannot keep", "Claims the page does not back up will disappoint visitors and may not be shown."],
            ]} />
          </div>
          <div>
            <SectionHeading id="mistakes-heading" eyebrow="Things to avoid">Common Metadata Mistakes</SectionHeading>
            <p className={`mt-6 ${P}`}>Most metadata problems come from templates, copying and rushed launches rather than poor writing. Look out for:</p>
            <Bullets border="border-[#E3A600]/60" items={[
              ["Missing titles or descriptions", "Pages published with an empty field, or with the content management system's default."],
              ["Duplicates across pages", "The same title or description on many pages, often from a template or a copied page."],
              ["Generic or placeholder text", "“Home”, “Untitled”, “New page”, lorem ipsum or [square-bracket] placeholders left in place."],
              ["Keyword stuffing", "Repeating the same phrase, or listing variations, in the hope of ranking. It reads badly and does not help."],
              ["Text that does not match the page", "Outdated offers, old prices or a description of a different page. Search engines may ignore it, and visitors leave."],
              ["Everything in capitals", "Harder to read, and it can look like shouting in a list of results."],
              ["Leaving the important words until the end", "If the snippet is shortened, the part that matters is lost."],
            ]} />
          </div>
        </div>
      </section>

      {/* ───────── Previewing / rankings ───────── */}
      <section aria-labelledby="preview-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="preview-heading" eyebrow="Checking your work">How to Preview Search Snippets</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Before publishing, paste your title, description and URL into the generator above. Switch between the desktop and mobile previews to see where text is likely to be shortened, and use the analysis to catch empty fields, repetition and missing keywords. Remember that the preview is illustrative: it approximates the layout, but it is not Google&apos;s own rendering.
            </p>
            <p className={`mt-4 ${P}`}>After publishing, you can check what is actually shown:</p>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-gray-700 marker:font-semibold marker:text-[#7a1fa2]">
              <li>View the page source, or use your browser&apos;s developer tools, to confirm the title and meta description tags are present and correct.</li>
              <li>Search for the page on desktop and on a phone. Results can differ by search, device and location, so try more than one search.</li>
              <li>If you have access to Google Search Console, use it to see which searches show the page and how often it is clicked.</li>
              <li>Allow time: changes appear only after the page has been crawled again.</li>
            </ol>
            <p className={`mt-5 ${P}`}>
              While you are checking the page&apos;s head, consider adding structured data with the <Link href="/resources/free-tools/schema-markup-generator" className={A}>free schema markup generator</Link>.
            </p>
          </div>
          <div>
            <SectionHeading id="rankings-heading" eyebrow="Setting expectations">Do Meta Descriptions Directly Affect Rankings?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              No. Google has said for many years that it does not use the meta description as a ranking signal. (The older <code className={CODE}>meta keywords</code> tag is not used by Google at all.)
            </p>
            <p className={`mt-4 ${P}`}>
              Descriptions still matter indirectly. A clear, relevant snippet helps people understand whether your page answers their question, which can affect whether they choose it. That influence is not guaranteed, because Google may show different text, and the result also depends on the searcher, the competing results and the page itself.
            </p>
            <p className={`mt-4 ${P}`}>
              Title tags are different: the words in a title help search engines understand what a page is about. Even so, a title is one signal among many. Useful content, a page that works well, and a site people trust matter far more than any single tag.
            </p>
            <p className={`mt-5 ${P}`}>
              To plan the content itself, use the <Link href="/resources/free-tools/seo-content-brief-generator" className={A}>SEO content brief generator</Link>, and check the finished draft with the <Link href="/resources/free-tools/word-counter" className={A}>word counter and content analyser</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
