// /resources/templates: the Free Templates hub.
// Copy: ./content.ts (Templates & UI Kits pack, section 3). Templates: ./_data/templates.ts
// (only templates with a real file are listed; counts are calculated). Files are served from
// public/resources/templates/files/. Detail pages: ./[slug]/page.jsx.
// UI kits do not exist yet: they are described as planned, with no download control.
import Link from "next/link";
import { RiArrowRightLine, RiLayout4Line } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { IconTile, SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FaqSection, FinalCta, RichText, ServiceHero, faqPageJsonLd } from "../../Components/ServicePageSections";
import { collectionPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  AI, COMPARE, DESIGNED_FOR, FAQS, FORMAT_NOTES, HERO, HOW_TO_USE, PATH, SAAS, SEO, SOFTWARE_DOCS, UI_KITS,
} from "./content";
import { FEATURED_TEMPLATES, FORMATS, LICENCE, TEMPLATES, TEMPLATE_CATEGORIES, findTemplate, templatePath } from "./_data/templates";
import { CATEGORY_SHORT, FORMAT_ICONS, TemplateCard, TemplateCover, structureLabel } from "./_components/TemplateParts";
import TemplateBrowser from "./_components/TemplateBrowser";
import HeroSearch from "./_components/HeroSearch";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Resources", path: "/resources" },
  { name: "Free Templates & UI Kits", path: PATH },
];

const SERIF = { fontFamily: "Garamond, serif" };
const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const TEXT_LINK = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";

/** One real template per format, shown as stacked structure previews in the hero. */
const SHOWCASE = [
  { slug: "software-requirements-specification-template", pos: "left-0 top-6 z-10 w-[62%] -rotate-[5deg]" },
  { slug: "api-documentation-template", pos: "right-0 top-0 z-20 w-[58%] rotate-[4deg]" },
  { slug: "feature-prioritisation-rice-template", pos: "bottom-0 left-[18%] z-30 w-[64%] -rotate-[1deg]" },
];

/** Hero figure: real templates in each format, and what can be downloaded today (counted from the data). */
function HeroShowcase() {
  const byFormat = Object.keys(FORMATS)
    .map((f) => [f, TEMPLATES.filter((t) => t.format === f).length])
    .filter(([, n]) => n > 0);
  return (
    <div>
      <div className="relative h-[300px] sm:h-[340px]">
        {SHOWCASE.map(({ slug, pos }) => {
          const t = findTemplate(slug);
          return (
            <Link
              key={slug}
              href={templatePath(t)}
              className={`group absolute ${pos} overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-20px_rgba(30,10,60,0.45)] ring-1 ring-black/5 motion-safe:transition-transform motion-safe:duration-300 hover:z-40 hover:rotate-0 hover:scale-[1.03] focus-visible:z-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]`}
            >
              <span className="relative block aspect-[16/10]"><TemplateCover template={t} sizes="320px" priority /></span>
              <span className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="truncate text-xs font-semibold text-[#1a1a1a]">{t.title}</span>
                <span className="shrink-0 text-[11px] text-gray-500">{FORMATS[t.format].short}</span>
              </span>
            </Link>
          );
        })}
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-gray-100 ring-1 ring-gray-100 sm:grid-cols-4">
        <div className="flex flex-col-reverse bg-white px-4 py-3">
          <dt className="text-xs text-gray-500">Templates</dt>
          <dd className="text-xl font-bold text-[#1a1a1a]">{TEMPLATES.length}</dd>
        </div>
        {byFormat.map(([f, n]) => {
          const Icon = FORMAT_ICONS[f];
          return (
            <div key={f} className="flex flex-col-reverse bg-white px-4 py-3">
              <dt className="inline-flex items-center gap-1.5 text-xs text-gray-500"><Icon aria-hidden="true" className="h-3.5 w-3.5 text-[#AF00E8]" />{FORMATS[f].short}</dt>
              <dd className="text-xl font-bold text-[#1a1a1a]">{n}</dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-3 text-xs text-gray-500">Free, editable files. UI kits: coming soon.</p>
    </div>
  );
}

/** A bullet list of templates: "<Template link>: text". */
function TemplateList({ points }) {
  return (
    <ul className="mt-6 space-y-3">
      {points.map((p) => {
        const t = findTemplate(p.slug);
        return (
          <li key={p.slug} className="flex gap-3 text-[15px] leading-relaxed text-gray-700">
            <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AF00E8]" />
            <span>
              {p.lead ? <><strong className="font-semibold text-[#1a1a1a]">{p.lead}</strong> {p.text} </> : null}
              <Link href={templatePath(t)} className={TEXT_LINK}>{p.anchor}</Link>
              {p.lead ? "." : <>: {p.text}</>}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default function TemplatesHub() {
  const categories = TEMPLATE_CATEGORIES
    .filter((c) => TEMPLATES.some((t) => t.category === c.key))
    .map((c) => ({ ...c, short: CATEGORY_SHORT[c.key] }));
  const formats = Object.keys(FORMATS)
    .filter((f) => TEMPLATES.some((t) => t.format === f))
    .map((f) => ({ key: f, label: FORMATS[f].short }));
  const libraryItems = TEMPLATES.map((t) => ({
    slug: t.slug,
    category: t.category,
    format: t.format,
    haystack: [
      t.title, t.description, t.includes, t.who, CATEGORY_SHORT[t.category], FORMATS[t.format].label, structureLabel(t),
      ...t.contents.map((c) => `${c.name} ${c.text ?? ""}`),
    ].join(" ").toLowerCase(),
    card: <TemplateCard template={t} />,
  }));
  const featured = FEATURED_TEMPLATES.map(findTemplate).filter(Boolean);

  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          path: PATH,
          name: `${SEO.title} | ClickMasters`,
          description: SEO.description,
          crumbs: CRUMBS,
          listName: "Free software development templates",
          items: TEMPLATES.map((t) => ({ name: t.title, path: templatePath(t) })),
        })}
      />
      <JsonLd data={faqPageJsonLd(FAQS)} />

      <ServiceHero
        crumbs={CRUMBS.map((c) => ({ name: c.name, href: c.path }))}
        eyebrow={HERO.eyebrow}
        title={HERO.title}
        titleAccent={HERO.titleAccent}
        lead={HERO.lead}
        audience={HERO.audience}
        primaryCta={{ label: "Explore Templates", href: "#templates" }}
        secondaryCta={{ label: "UI Kits (Coming Soon)", href: "#ui-kits" }}
        afterCtas={<HeroSearch />}
        figureLabel="Inside the library"
        figure={<HeroShowcase />}
      />

      {/* ───────────── Who for + formats ───────────── */}
      <section aria-labelledby="for-heading" className="bg-white pt-16 lg:pt-20">
        <div className={`${WRAP} grid gap-8 lg:grid-cols-2`}>
          <div className="rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8">
            <h2 id="for-heading" className="text-[22px] font-bold text-[#1a1a1a]" style={SERIF}>Who They Are For</h2>
            <ul className="mt-4 space-y-2.5 text-[15px] text-gray-700">
              {DESIGNED_FOR.map((d) => <li key={d} className="flex gap-2.5"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AF00E8]" />{d}</li>)}
            </ul>
            <p className="mt-4 text-sm text-gray-600">Use them as they are, adapt them to your process, or share them with your development partner.</p>
          </div>
          <div className="rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8">
            <h2 className="text-[22px] font-bold text-[#1a1a1a]" style={SERIF}>Standard File Formats</h2>
            <ul className="mt-4 space-y-3 text-[15px] text-gray-700">
              {FORMAT_NOTES.map((f) => {
                const Icon = FORMAT_ICONS[f.format];
                return <li key={f.format} className="flex gap-3"><Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{f.text}</li>;
              })}
            </ul>
            <p className="mt-4 text-sm text-gray-600">Free to download and use, including commercially, with no sign-up. <Link href="#licence" className={TEXT_LINK}>Licence terms</Link>.</p>
          </div>
        </div>
      </section>

      {/* ───────────── Template library: search, filters and cards ───────────── */}
      <section id="templates" aria-labelledby="templates-heading" className="relative scroll-mt-28 overflow-hidden bg-white py-16 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-[#faf5fd] to-transparent" />
        <div className={`${WRAP} relative`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <SectionHeading id="templates-heading" eyebrow={`${TEMPLATES.length} templates · ${categories.length} categories`}>Browse the Template Library</SectionHeading>
              <p className={`mt-4 ${P}`}>Open a template to see everything it includes, or download it straight away.</p>
            </div>
          </div>
          <div className="mt-10">
            <TemplateBrowser items={libraryItems} categories={categories} formats={formats} />
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-4 rounded-3xl border border-dashed border-gray-300 bg-[#faf9f7] p-6">
            <IconTile icon={RiLayout4Line} size="sm" />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-[#1a1a1a]">UI Kits &amp; Design Systems</h3>
              <p className="mt-1 text-sm text-gray-600">Coming soon. No UI kits are available to download yet.</p>
            </div>
            <Link href="#ui-kits" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#7a1fa2] hover:text-[#AF00E8]">
              What is planned<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── Featured ───────────── */}
      <section id="featured" aria-labelledby="featured-heading" className="scroll-mt-28 border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="featured-heading" eyebrow="Start here">Featured Templates</SectionHeading>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {featured.map((t) => <TemplateCard key={t.slug} template={t} showWho />)}
          </ul>
        </div>
      </section>

      {/* ───────────── Software documentation ───────────── */}
      <section aria-labelledby="docs-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}><div className="max-w-4xl">
          <SectionHeading id="docs-heading" eyebrow="Plan, build and test">{SOFTWARE_DOCS.title}</SectionHeading>
          <p className={`mt-6 ${P}`}>{SOFTWARE_DOCS.intro}</p>
          <TemplateList points={SOFTWARE_DOCS.points} />
          <p className={`mt-6 ${P}`}><RichText text={SOFTWARE_DOCS.more} /></p>
        </div></div>
      </section>

      {/* ───────────── UI kits (planned) ───────────── */}
      <section id="ui-kits" aria-labelledby="ui-kits-heading" className="scroll-mt-28 border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}><div className="max-w-4xl">
          <SectionHeading id="ui-kits-heading" eyebrow="Coming soon">{UI_KITS.title}</SectionHeading>
          <p className="mt-6 inline-flex rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-gray-800 ring-1 ring-gray-200">{UI_KITS.status}</p>
          <p className={`mt-5 ${P}`}>{UI_KITS.text}</p>
          <p className={`mt-5 ${P}`}>{UI_KITS.tipsIntro}</p>
          <ul className="mt-4 space-y-3">
            {UI_KITS.tips.map((t) => (
              <li key={t.lead} className="rounded-2xl border border-gray-100 bg-white p-4 text-[15px] leading-relaxed text-gray-700">
                <strong className="font-semibold text-[#1a1a1a]">{t.lead}</strong> {t.text}
              </li>
            ))}
          </ul>
        </div></div>
      </section>

      {/* ───────────── SaaS + AI ───────────── */}
      <section aria-labelledby="saas-heading" className="bg-white py-16 lg:py-24">
        <div className={`${WRAP} grid gap-14 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading id="saas-heading" eyebrow="Product teams">{SAAS.title}</SectionHeading>
            <p className={`mt-6 ${P}`}>{SAAS.intro}</p>
            <TemplateList points={SAAS.points} />
            <p className={`mt-6 text-sm leading-relaxed text-gray-600`}><RichText text={SAAS.more} /></p>
          </div>
          <div>
            <SectionHeading id="ai-heading" eyebrow="AI projects">{AI.title}</SectionHeading>
            <p className={`mt-6 ${P}`}>{AI.intro}</p>
            <TemplateList points={AI.points} />
            <p className={`mt-6 text-sm leading-relaxed text-gray-600`}><RichText text={AI.more} /></p>
          </div>
        </div>
      </section>

      {/* ───────────── How to use ───────────── */}
      <section id="how-to-use" aria-labelledby="how-heading" className="scroll-mt-28 border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}><div className="max-w-4xl">
          <SectionHeading id="how-heading" eyebrow="Six steps">{HOW_TO_USE.title}</SectionHeading>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {HOW_TO_USE.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-4">
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-sm font-bold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20">{i + 1}</span>
                <p className="pt-1 text-[15px] leading-relaxed text-gray-700"><strong className="font-semibold text-[#1a1a1a]">{s.title}</strong> {s.text}</p>
              </li>
            ))}
          </ol>
        </div></div>
      </section>

      {/* ───────────── Compare resource types ───────────── */}
      <section aria-labelledby="compare-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}><div className="max-w-5xl">
          <SectionHeading id="compare-heading" eyebrow="Resources">{COMPARE.title}</SectionHeading>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[#faf9f7] text-gray-800">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Resource</th>
                  <th scope="col" className="px-4 py-3 font-semibold">What it gives you</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {COMPARE.rows.map((r) => (
                  <tr key={r.resource}>
                    <th scope="row" className="px-4 py-3 font-semibold text-[#1a1a1a]">
                      {r.href ? <Link href={r.href} className={TEXT_LINK}>{r.resource}</Link> : r.resource}
                    </th>
                    <td className="px-4 py-3">{r.gives}</td>
                    <td className="px-4 py-3"><Link href={r.example.href} className={TEXT_LINK}>{r.example.label}</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-gray-600">All resources: <Link href="/resources" className={TEXT_LINK}>Resources hub</Link>.</p>
        </div></div>
      </section>

      {/* ───────────── Licence ───────────── */}
      <section id="licence" aria-labelledby="licence-heading" className="scroll-mt-28 bg-white pb-16">
        <div className={WRAP}><div className="max-w-4xl">
          <div className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 sm:p-8">
            <h2 id="licence-heading" className="text-[22px] font-bold text-[#1a1a1a]" style={SERIF}>Licence</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-700">{LICENCE}</p>
            <p className="mt-3 text-sm text-gray-500">The same statement is printed in every template file.</p>
          </div>
        </div></div>
      </section>

      <FaqSection title="Frequently Asked Questions" faqs={FAQS} />

      <FinalCta
        title="Need Help Putting a Plan"
        titleAccent="into Practice?"
        body={{ text: "If you are planning custom software, a SaaS product or an AI solution, we can help you turn these documents into a working product." }}
        primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryCta={{ label: "Explore All Resources", href: "/resources" }}
        links={[
          { label: "Custom software development", href: "/services/software-development/custom-software-development" },
          { label: "MVP and SaaS development", href: "/services/software-development/mvp-saas-development" },
          { label: "AI development services", href: "/services/ai-services" },
        ]}
      />
    </>
  );
}
