// /resources/glossary: Software & AI Glossary.
// Content: ./content.ts. Fully server-rendered: A-Z and category navigation are plain
// anchor links, so every definition is in the HTML and works without JavaScript.
// This real folder takes precedence over the app/resources/[slug] placeholder route.
import Link from "next/link";
import JsonLd from "../../Components/JsonLd";
import Breadcrumbs from "../../Components/Breadcrumbs";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { RichText, plainText } from "../../Components/ServicePageSections";
import { absoluteUrl, detailPageMetadata } from "../../lib/site";
import { CATEGORIES, HERO, PATH, RELATED, SEO, TERMS } from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const SERIF = { fontFamily: "Garamond, serif" };
const CRUMBS = [
  { name: "Resources", href: "/resources" },
  { name: "Glossary", href: PATH },
];

const sorted = [...TERMS].sort((a, b) => a.term.localeCompare(b.term, "en-GB"));
const letterOf = (t) => t.term[0].toUpperCase();
const LETTERS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
const present = new Set(sorted.map(letterOf));
/** First term id for each letter, used as the A-Z jump target. */
const firstOfLetter = Object.fromEntries([...present].map((l) => [l, sorted.find((t) => letterOf(t) === l).id]));

function glossaryJsonLd() {
  const url = absoluteUrl(PATH);
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${url}#glossary`,
    name: `${HERO.title}: ${HERO.titleAccent}`,
    description: SEO.description,
    url,
    inLanguage: "en-GB",
    hasDefinedTerm: sorted.map((t) => ({
      "@type": "DefinedTerm",
      "@id": `${url}#${t.id}`,
      name: t.term,
      description: plainText(t.definition),
      url: `${url}#${t.id}`,
      inDefinedTermSet: { "@id": `${url}#glossary` },
    })),
  };
}

export default function GlossaryPage() {
  return (
    <>
      <JsonLd data={glossaryJsonLd()} />

      <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-[#9b1fe0]/15 bg-[#faf9f7]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#AF00E8]/10 blur-3xl" />
        <div className={`${WRAP} relative py-14 lg:py-20`}>
          {/* Emits the BreadcrumbList JSON-LD for this page. */}
          <Breadcrumbs items={CRUMBS} />
          <h1 id="hero-heading" className="mt-6 max-w-4xl text-[36px] font-bold leading-[42px] text-[#1a1a1a] sm:text-[44px] sm:leading-[50px] xl:text-[54px] xl:leading-[60px]" style={SERIF}>
            {HERO.title}{" "}
            <span className="font-normal italic text-[#AF00E8]">{HERO.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-gray-700 lg:text-[17px]">{HERO.lead}</p>
          <p className="mt-3 text-sm text-gray-500">{TERMS.length} terms in {CATEGORIES.length} categories.</p>

          <nav aria-label="Glossary A to Z" className="mt-8">
            <ul className="flex flex-wrap gap-1.5">
              {LETTERS.map((l) => (
                <li key={l}>
                  {present.has(l) ? (
                    <a href={`#${firstOfLetter[l]}`} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sm font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:bg-[#AF00E8] hover:text-white">
                      {l}
                    </a>
                  ) : (
                    <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-lg text-sm text-gray-300">{l}</span>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Glossary categories" className="mt-4">
            <ul className="flex flex-wrap gap-2 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.key}>
                  <a href={`#cat-${c.key}`} className="inline-block rounded-full border border-[#AF00E8]/30 bg-white px-3.5 py-1.5 font-medium text-[#7a1fa2] hover:border-[#AF00E8]">
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {CATEGORIES.map((c, ci) => {
        const terms = sorted.filter((t) => t.category === c.key);
        return (
          <section
            key={c.key}
            id={`cat-${c.key}`}
            aria-labelledby={`cat-${c.key}-heading`}
            className={`scroll-mt-24 py-14 lg:py-20 ${ci % 2 ? "border-y border-[#9b1fe0]/10 bg-[#faf9f7]" : "bg-white"}`}
          >
            <div className={WRAP}>
              <SectionHeading id={`cat-${c.key}-heading`} eyebrow={`${terms.length} terms`}>{c.title}</SectionHeading>
              <p className="mt-3 text-[15px] text-gray-600">{c.intro}</p>
              <dl className="mt-8 grid gap-4 md:grid-cols-2">
                {terms.map((t) => (
                  <div key={t.id} id={t.id} className="scroll-mt-28 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                    <dt className="text-lg font-bold text-[#1a1a1a]">{t.term}</dt>
                    <dd className="mt-2 space-y-2 text-sm leading-relaxed text-gray-600">
                      <p className="text-gray-700">{t.definition}</p>
                      <p><RichText text={t.why} /></p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        );
      })}

      <section aria-labelledby="related-heading" className="bg-white pb-20 pt-4">
        <div className={WRAP}>
          <h2 id="related-heading" className="text-2xl font-bold text-[#1a1a1a]" style={SERIF}>{RELATED.title}</h2>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {RELATED.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-medium text-[#AF00E8] underline decoration-[#AF00E8]/30 underline-offset-4 hover:decoration-[#AF00E8]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-gray-500">
            Missing a term? <Link href="/contact" className="font-medium text-[#AF00E8] underline underline-offset-4">Ask our team</Link> and we will explain it.
          </p>
        </div>
      </section>
    </>
  );
}
