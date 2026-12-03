// /technologies: Software Development Technologies pillar page.
// Content: ./content.ts. Fully server-rendered. Replaces the former noindex placeholder hub
// (SEO topical map implementation, 3 Dec 2026). Child pages live in ./<slug>/page.jsx.
import Link from "next/link";
import {
  RiAmazonLine, RiArrowRightLine, RiBuilding2Line, RiCheckboxCircleLine, RiCodeBoxLine, RiCodeSSlashLine,
  RiDatabase2Line, RiFlutterFill, RiGlobalLine, RiHistoryLine, RiInformationLine, RiMoneyPoundCircleLine,
  RiNextjsLine, RiNodeTree, RiNodejsLine, RiPlugLine, RiReactjsLine, RiShieldCheckLine, RiSmartphoneLine,
  RiSparkling2Line, RiTeamLine,
} from "../Components/icons";

import JsonLd from "../Components/JsonLd";
import { IconTile, SectionHeading, WRAP } from "../Components/ServicePageUI";
import {
  ComparisonTable, FaqSection, FinalCta, IconCardGrid, RichText, ServiceHero, faqPageJsonLd,
} from "../Components/ServicePageSections";
import { collectionPageJsonLd, detailPageMetadata } from "../lib/site";
import {
  COMBINATIONS, DECISION, FAQS, FINAL_CTA, HERO, INTEGRATION, LAYERS, PATH, RESOURCES, SCHEMA, SELECTION, SEO, STACK,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

// All icons are decorative (headings carry the meaning).
const ICONS = {
  fit: RiCheckboxCircleLine, team: RiTeamLine, longevity: RiHistoryLine, security: RiShieldCheckLine,
  cost: RiMoneyPoundCircleLine, integration: RiPlugLine, react: RiReactjsLine, nextjs: RiNextjsLine,
  node: RiNodejsLine, python: RiCodeSSlashLine, laravel: RiCodeBoxLine, flutter: RiFlutterFill, aws: RiAmazonLine,
  web: RiGlobalLine, mobile: RiSmartphoneLine, ai: RiSparkling2Line, business: RiBuilding2Line, api: RiPlugLine,
  database: RiDatabase2Line, architecture: RiNodeTree,
};

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const FAINT = "border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24";
const PLAIN = "bg-white py-16 lg:py-24";

/** Hero figure: the three layers of a typical system, each technology linking to its page. */
function LayerDiagram() {
  return (
    <div role="img" aria-label={HERO.figureAlt} className="space-y-3">
      {LAYERS.map((layer) => (
        <div key={layer.label} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">{layer.label}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {layer.items.map((t) => (
              <li key={t.name} className="rounded-lg bg-white px-3 py-2 font-mono text-[12.5px] font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20">
                {t.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function TechnologiesPage() {
  const jsonLd = collectionPageJsonLd({
    path: PATH,
    name: `${HERO.title}: ${HERO.titleAccent}`,
    description: SEO.description,
    crumbs: [{ name: "Technologies", path: PATH }],
    listName: SCHEMA.listName,
    items: STACK.items.map((t) => ({ name: t.name, path: t.href })),
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={faqPageJsonLd(FAQS)} />

      <ServiceHero
        crumbs={[{ name: "Technologies", href: PATH }]}
        eyebrow={HERO.eyebrow}
        title={HERO.title}
        titleAccent={HERO.titleAccent}
        lead={HERO.lead}
        audience={HERO.audience}
        primaryCta={HERO.primaryCta}
        secondaryCta={HERO.secondaryCta}
        figureLabel={HERO.figureLabel}
        figure={<LayerDiagram />}
      />

      {/* ───────────── How we choose ───────────── */}
      <section aria-labelledby="selection-heading" className={PLAIN}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="selection-heading" eyebrow="Choosing a stack">{SELECTION.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SELECTION.intro}</p>
          </div>
          <div className="mt-10">
            <IconCardGrid items={SELECTION.items.map((it) => ({ ...it, icon: ICONS[it.icon] }))} />
          </div>
        </div>
      </section>

      {/* ───────────── The seven technologies ───────────── */}
      <section aria-labelledby="stack-heading" className={`${FAINT} scroll-mt-24`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="stack-heading" eyebrow="Our stack">{STACK.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{STACK.intro}</p>
          </div>
          <ul className="mt-10 grid gap-5 lg:grid-cols-2">
            {STACK.items.map((t) => (
              <li key={t.href} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <IconTile icon={ICONS[t.icon]} />
                  <h3 className="text-xl font-bold text-[#1a1a1a]">{t.name}</h3>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-gray-700">{t.what}</p>
                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="font-semibold text-[#1a1a1a]">Best for</dt>
                    <dd className="mt-0.5 text-gray-600">{t.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#1a1a1a]">Commonly paired with</dt>
                    <dd className="mt-0.5 text-gray-600">{t.pairs}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#1a1a1a]">Related work</dt>
                    <dd className="mt-0.5 text-gray-600"><RichText text={t.related} /></dd>
                  </div>
                </dl>
                <Link
                  href={t.href}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]"
                >
                  Explore {t.anchor}
                  <RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Combinations ───────────── */}
      <section aria-labelledby="combinations-heading" className={PLAIN}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="combinations-heading" eyebrow="Architecture">{COMBINATIONS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{COMBINATIONS.intro}</p>
            <p className="mt-4 flex gap-2 text-sm text-gray-500">
              <RiInformationLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
              {COMBINATIONS.note}
            </p>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {COMBINATIONS.items.map((c) => (
              <li key={c.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
                <IconTile icon={ICONS[c.icon]} />
                <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">{c.title}</h3>
                <p className="mt-1 font-mono text-[12.5px] text-[#7a1fa2]">{c.stack}</p>
                <p className="mt-3 text-sm leading-relaxed text-gray-600"><RichText text={c.text} /></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Decision table ───────────── */}
      <section aria-labelledby="decision-heading" className={FAINT}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="decision-heading" eyebrow="Quick guide">{DECISION.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{DECISION.intro}</p>
          </div>
          <div className="mt-10">
            <ComparisonTable labelledBy="decision-heading" headers={DECISION.headers} rows={DECISION.rows} minWidth="min-w-[860px]" />
          </div>
        </div>
      </section>

      {/* ───────────── Integration, data and security ───────────── */}
      <section aria-labelledby="integration-heading" className={PLAIN}>
        <div className={WRAP}>
          <SectionHeading id="integration-heading" eyebrow="Beyond the framework">{INTEGRATION.title}</SectionHeading>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {INTEGRATION.items.map((it) => (
              <li key={it.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
                <IconTile icon={ICONS[it.icon]} size="sm" />
                <div>
                  <h3 className="font-bold text-[#1a1a1a]">{it.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600"><RichText text={it.text} /></p>
                </div>
              </li>
            ))}
          </ul>

          <h3 className="mt-14 text-xl font-bold text-[#1a1a1a]">{RESOURCES.title}</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCES.links.map((r) => (
              <li key={r.href} className="relative rounded-xl border border-gray-100 p-4 hover:border-[#AF00E8]/30 hover:bg-[#faf5fd]">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">{r.kind}</span>
                <Link href={r.href} className="mt-1 block font-semibold text-gray-900 after:absolute after:inset-0 hover:text-[#AF00E8]">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection title="Technology Questions We Are Often Asked" faqs={FAQS} />

      <FinalCta
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Get a Free Quote", href: "/contact" }}
        secondaryCta={{ label: "View all services", href: "/services" }}
        links={FINAL_CTA.links}
      />
    </>
  );
}
