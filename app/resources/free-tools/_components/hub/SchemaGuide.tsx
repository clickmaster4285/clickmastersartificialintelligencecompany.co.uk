// Educational sections for /resources/free-tools/schema-markup-generator (server-rendered).
// Claims are limited to how structured data works as described by Schema.org and Google Search
// Central. No statistics, no ranking or rich-result promises. The examples are shown as text,
// not as script tags, so they never become this page's own structured data.
// Internal links checked on 17 Dec 2026 (HTTP 200, "index, follow").
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHeading, WRAP } from "../../../../Components/ServicePageUI";

const A = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";
const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const CODE = "rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[13px] text-[#1a1a1a]";
const PRE = "mt-6 overflow-x-auto rounded-2xl bg-[#1a1a1a] p-4 text-[13px] leading-relaxed text-gray-100";
const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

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

const Bullets = ({ items, border = "border-[#AF00E8]/30" }: { items: [string, ReactNode][]; border?: string }) => (
  <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-gray-700">
    {items.map(([t, d]) => <li key={t} className={`border-l-2 ${border} pl-4`}><strong className="font-semibold text-[#1a1a1a]">{t}.</strong> {d}</li>)}
  </ul>
);

const EXAMPLE = `{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Example Ltd",
  "url": "https://www.example.co.uk",
  "logo": "https://www.example.co.uk/logo.png"
}`;

export default function SchemaGuide() {
  return (
    <>
      {/* ───────── Schema markup / JSON-LD ───────── */}
      <section aria-labelledby="what-schema-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="what-schema-heading" eyebrow="The basics">What Is Schema Markup?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Schema markup is code that labels the information on a page so software can read it reliably. A person can see that “01134 960000” on a contact page is a phone number; schema markup states it explicitly, along with whose number it is.
            </p>
            <p className={`mt-4 ${P}`}>
              The labels come from <strong className="font-semibold text-[#1a1a1a]">Schema.org</strong>, a shared vocabulary started by the major search engines and maintained as an open community project. It defines types, such as Organization, Article and Event, and the properties each type can have, such as name, url and datePublished.
            </p>
            <p className={`mt-4 ${P}`}>
              Search engines use structured data to understand a page more precisely and, for some types, to show extra features in results. It describes what is already on the page; it does not replace clear content.
            </p>
          </div>
          <div>
            <SectionHeading id="what-jsonld-heading" eyebrow="The basics">What Is JSON-LD?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              JSON-LD (JavaScript Object Notation for Linked Data) is one way of writing structured data. The markup sits in its own <code className={CODE}>script</code> tag rather than being woven into the visible HTML, which makes it easy to add, read and update. Google supports JSON-LD, Microdata and RDFa, and recommends JSON-LD where your setup allows it.
            </p>
            <p className={`mt-4 ${P}`}>
              Every block starts with <code className={CODE}>@context</code>, which names the vocabulary, and <code className={CODE}>@type</code>, which says what is being described. The remaining lines are properties and their values:
            </p>
            <pre className={PRE}><code>{EXAMPLE}</code></pre>
            <p className="mt-2 text-xs text-gray-500">Illustrative example for a made-up company.</p>
          </div>
        </div>
      </section>

      {/* ───────── Types ───────── */}
      <section aria-labelledby="types-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="types-heading" eyebrow="Choosing a type">Common Schema Types Explained</SectionHeading>
            <p className={`mt-4 ${P}`}>
              Schema.org defines hundreds of types. These six, all available in the generator, cover the pages most business websites have. Choose the type that matches what the page is mainly about.
            </p>
          </div>
          <Cards items={[
            { title: "Organization", body: "Your organisation as a whole: name, website, logo, contact details and official social profiles. Usually placed on the home page or about page. Schema.org uses the American spelling." },
            { title: "LocalBusiness", body: "A business with a physical place customers visit, with its address, phone number and opening hours. More specific types, such as Dentist or Plumber, are subtypes of LocalBusiness." },
            { title: "Service", body: "A particular service you offer, such as bookkeeping or boiler repair, linked to the organisation that provides it and, optionally, the area it covers." },
            { title: "Article", body: "A blog post, guide or news story, with its headline, author, publisher and dates. The dates and author should match what the article shows." },
            { title: "FAQPage", body: "A page of questions with one answer each, written by the site owner. The same questions and answers must be visible on the page." },
            { title: "BreadcrumbList", body: "The trail from your home page to the current page. Each item has a name, a URL and a position, starting at 1." },
          ]} />
        </div>
      </section>

      {/* ───────── Adding / errors ───────── */}
      <section aria-labelledby="add-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="add-heading" eyebrow="Putting it live">How to Add Schema Markup to a Website</SectionHeading>
            <ol className="mt-6 list-decimal space-y-3 pl-5 text-[15px] leading-relaxed text-gray-700 marker:font-semibold marker:text-[#7a1fa2]">
              <li><strong className="font-semibold text-[#1a1a1a]">Check what you already have.</strong> Many themes, plugins and platforms output some structured data automatically. View the page source or run a test first, so you do not add a second, conflicting copy.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">Generate the markup</strong> for one page and one type at a time, using details that appear on that page.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">Add the script tag</strong> to the page&apos;s HTML, in the head or the body. In a content management system, look for a header code setting, a custom HTML block or a field in your SEO plugin. In a custom-built site, a developer can output it from the page template.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">Test the live page</strong>, then fix any errors before moving on to the next page.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">Keep it up to date.</strong> When opening hours, prices or authors change, update the markup at the same time as the page.</li>
            </ol>
            <p className={`mt-5 ${P}`}>
              Sites with many similar pages, such as products or articles, are better served by generating markup from the page template than by pasting it in by hand. Our <Link href="/services/software-development/web-application-development" className={A}>web application development team</Link> can build that into a new site.
            </p>
          </div>
          <div>
            <SectionHeading id="errors-heading" eyebrow="Things to avoid">Common Structured Data Errors</SectionHeading>
            <Bullets border="border-[#E3A600]/60" items={[
              ["Invalid JSON", <>A missing comma, an unclosed bracket or “smart” quotes copied from a word processor stop the whole block from being read. Generating the markup, rather than typing it, avoids most of these.</>],
              ["Marking up hidden content", "Structured data should describe what visitors can see. Reviews, FAQs or prices that are not on the page break Google's guidelines."],
              ["Wrong or invented values", "Made-up ratings, placeholder addresses, guessed coordinates or a publication date that has been changed without a real update."],
              ["Relative or broken URLs", <>Use full addresses such as <code className={CODE}>https://www.example.co.uk/logo.png</code>, and check that images and pages actually load.</>],
              ["Wrong date format", <>Dates should use ISO 8601, for example <code className={CODE}>2026-03-02</code>, not 02/03/2026.</>],
              ["Duplicate or conflicting markup", "Two Organization blocks with different names, often from a theme and a plugin both adding their own."],
              ["The wrong type for the page", "FAQPage on a page without visible questions, or Article markup on a product page."],
            ]} />
          </div>
        </div>
      </section>

      {/* ───────── Testing / rich results ───────── */}
      <section aria-labelledby="test-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="test-heading" eyebrow="Checking your work">How to Test Structured Data</SectionHeading>
            <Bullets items={[
              ["Google's Rich Results Test", <>Shows which Google rich result types a page or code snippet is eligible for, and any errors or warnings for those types. <a href="https://search.google.com/test/rich-results" className={A} {...EXT}>Open the Rich Results Test<span className="sr-only"> (opens in a new tab)</span></a>.</>],
              ["Schema Markup Validator", <>Checks markup against the full Schema.org vocabulary, including types Google does not use for rich results. <a href="https://validator.schema.org/" className={A} {...EXT}>Open the Schema Markup Validator<span className="sr-only"> (opens in a new tab)</span></a>.</>],
              ["Google Search Console", "After Google has crawled the page, the reports for supported rich result types show valid items and any problems across your site."],
              ["Check the page itself", "Confirm that every value in the markup matches what the page shows, and that there is only one block of each type."],
            ]} />
            <p className={`mt-6 ${P}`}>
              Schema.org and Google both update their documentation, and Google&apos;s requirements for each feature change over time. Always check generated markup against the current Schema.org definitions and Google Search Central documentation before relying on it.
            </p>
          </div>
          <div>
            <SectionHeading id="guarantee-heading" eyebrow="Setting expectations">Does Schema Markup Guarantee Rich Results?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              No. Valid structured data makes a page <em>eligible</em> for some search features; it does not make Google show them. Google decides whether to display a rich result for each search, and may not show one even when the markup passes every test.
            </p>
            <p className={`mt-4 ${P}`}>
              Some features are also restricted. FAQ rich results, for example, are shown only for a limited set of sites, mainly well-known government and health websites, so for most businesses FAQPage markup will not produce an FAQ result. It can still help search engines understand the page.
            </p>
            <p className={`mt-4 ${P}`}>
              Structured data is not a shortcut to higher rankings either. It helps search engines interpret your content; the content itself, and how well it answers the search, matters far more.
            </p>
            <p className={`mt-5 ${P}`}>
              While you are working on the page, write its title and description with the <Link href="/resources/free-tools/seo-meta-tag-generator" className={A}>SEO meta tag generator</Link>, plan new content with the <Link href="/resources/free-tools/seo-content-brief-generator" className={A}>SEO content brief generator</Link>, or check a draft with the <Link href="/resources/free-tools/word-counter" className={A}>word counter</Link>. You can find every tool in the <Link href="/resources/free-tools" className={A}>free tools directory</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
