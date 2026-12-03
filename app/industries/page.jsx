// /industries: Industry Software Development pillar page.
// Content: ./content.ts. Fully server-rendered. Rebuilt in the SEO topical map
// implementation (3 Dec 2026); the eight child pages live in ./<sector>/page.jsx.
import Link from "next/link";
import Image from "next/image";
import {
  RiArrowRightLine, RiBuilding2Line, RiCheckboxCircleLine, RiGraduationCapLine, RiHeartPulseLine, RiHome4Line,
  RiInformationLine, RiMoneyPoundCircleLine, RiPlugLine, RiSettings3Line, RiShieldCheckLine, RiShoppingCart2Line,
  RiTeamLine, RiTruckLine,
} from "../Components/icons";

import JsonLd from "../Components/JsonLd";
import { IconTile, SectionHeading, WRAP } from "../Components/ServicePageUI";
import { FaqSection, FinalCta, IconCardGrid, RichText, ServiceHero, faqPageJsonLd } from "../Components/ServicePageSections";
import { jsonLdFor, metadataFor } from "../lib/seo-pages";
import { BUILDING_BLOCKS, FAQS, FINAL_CTA, HERO, RESOURCES, SECTORS, SHARED } from "./content";

export const metadata = metadataFor("industries");

// All icons are decorative (headings carry the meaning).
const ICONS = {
  health: RiHeartPulseLine, finance: RiMoneyPoundCircleLine, cart: RiShoppingCart2Line, education: RiGraduationCapLine,
  home: RiHome4Line, truck: RiTruckLine, saas: RiBuilding2Line, factory: RiSettings3Line,
  shield: RiShieldCheckLine, plug: RiPlugLine, users: RiTeamLine, check: RiCheckboxCircleLine,
};

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const FAINT = "border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24";
const PLAIN = "bg-white py-16 lg:py-24";

/** Hero figure: the eight sectors, each a jump link to its summary below. */
function SectorIndex() {
  return (
    <div>
      <Image
        src="/assets/industries/industry.webp"
        alt=""
        width={600}
        height={400}
        className="mb-4 h-28 w-full rounded-xl object-cover"
        priority
      />
      <ul className="grid grid-cols-2 gap-2">
        {SECTORS.items.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="flex items-center gap-2 rounded-lg bg-[#faf9f7] px-3 py-2.5 text-[13px] font-semibold text-[#1a1a1a] ring-1 ring-gray-100 hover:text-[#AF00E8] hover:ring-[#AF00E8]/30"
            >
              {(() => { const Icon = ICONS[s.icon]; return <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#AF00E8]" />; })()}
              {s.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Industries() {
  return (
    <>
      <JsonLd data={jsonLdFor("industries", { itemList: SECTORS.items.map((s) => ({ name: s.name, path: s.href })) })} />
      <JsonLd data={faqPageJsonLd(FAQS)} />

      <ServiceHero
        crumbs={[{ name: "Industries", href: "/industries" }]}
        eyebrow={HERO.eyebrow}
        title={HERO.title}
        titleAccent={HERO.titleAccent}
        lead={HERO.lead}
        audience={HERO.audience}
        primaryCta={HERO.primaryCta}
        secondaryCta={HERO.secondaryCta}
        figureLabel={HERO.figureLabel}
        figure={<SectorIndex />}
      />

      {/* ───────────── The eight sectors ───────────── */}
      <section aria-labelledby="sectors-heading" className={`${PLAIN} scroll-mt-24`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="sectors-heading" eyebrow="Sectors">{SECTORS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SECTORS.intro}</p>
          </div>
          <div className="mt-12 space-y-6">
            {SECTORS.items.map((s) => (
              <article
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-heading`}
                className="scroll-mt-28 rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-4">
                  <IconTile icon={ICONS[s.icon]} />
                  <h3 id={`${s.id}-heading`} className="text-2xl font-bold text-[#1a1a1a]" style={{ fontFamily: "Garamond, serif" }}>
                    {s.name}
                  </h3>
                </div>
                <div className="mt-6 grid gap-6 lg:grid-cols-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">The challenge</p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-700">{s.challenge}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Suitable software</p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-700">{s.solutions}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Typical use cases</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-700 marker:text-[#AF00E8]">
                      {s.useCases.map((u) => <li key={u}>{u}</li>)}
                    </ul>
                  </div>
                </div>
                <p className="mt-6 border-t border-gray-200 pt-5 text-sm leading-relaxed text-gray-600"><RichText text={s.related} /></p>
                <Link
                  href={s.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]"
                >
                  Read more about {s.anchor}
                  <RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── What changes by sector ───────────── */}
      <section aria-labelledby="shared-heading" className={FAINT}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="shared-heading" eyebrow="Our approach">{SHARED.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SHARED.intro}</p>
          </div>
          <div className="mt-10">
            <IconCardGrid items={SHARED.items.map((it) => ({ ...it, icon: ICONS[it.icon] }))} columns="sm:grid-cols-2 lg:grid-cols-4" />
          </div>
        </div>
      </section>

      {/* ───────────── Building blocks + resources ───────────── */}
      <section aria-labelledby="blocks-heading" className={PLAIN}>
        <div className={WRAP}>
          <SectionHeading id="blocks-heading" eyebrow="Services and solutions">{BUILDING_BLOCKS.title}</SectionHeading>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUILDING_BLOCKS.items.map((b) => (
              <li key={b.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600"><RichText text={b.text} /></p>
              </li>
            ))}
          </ul>

          <h3 className="mt-14 text-xl font-bold text-[#1a1a1a]">{RESOURCES.title}</h3>
          <p className="mt-3 flex max-w-3xl gap-2 text-sm text-gray-500">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
            {RESOURCES.note}
          </p>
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

      <FaqSection title="Questions About Industry Software Projects" faqs={FAQS} />

      <FinalCta
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Consult a Specialist", href: "/contact" }}
        secondaryCta={{ label: "Explore our services", href: "/services" }}
        links={FINAL_CTA.links}
      />
    </>
  );
}
