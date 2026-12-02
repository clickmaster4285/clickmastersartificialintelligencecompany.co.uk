// /technologies/nextjs: Next.js Development Services.
// Content: ./content.ts (from the Next.js Technology SEO pack). Fully server-rendered.
// This real folder takes precedence over the app/technologies/[slug] placeholder route.
import {
  RiAlarmWarningLine, RiApps2Line, RiArrowDownLine, RiAspectRatioLine, RiBrainLine, RiBriefcase4Line,
  RiBuilding2Line, RiChat3Line, RiCheckDoubleLine, RiCheckLine, RiCloudLine, RiCodeBoxLine, RiDatabase2Line,
  RiDragMoveLine, RiFileCopy2Line, RiFileSearchLine, RiFileTextLine, RiFlowChart, RiFolder3Line, RiGlobalLine,
  RiHistoryLine, RiInformationLine, RiInstanceLine, RiLayoutMasonryLine, RiNextjsLine, RiPlugLine,
  RiPriceTag3Line, RiReactjsLine, RiRefreshLine, RiRobot2Line, RiRocket2Line, RiRouteLine, RiSearchLine,
  RiServerLine, RiShieldKeyholeLine, RiShoppingCart2Line, RiSparkling2Line, RiSpeedUpLine,
  RiSplitCellsHorizontal, RiStackLine, RiTeamLine, RiTestTubeLine, RiTimerFlashLine, RiToolsLine,
  RiWheelchairLine,
} from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import ScopingCallBlock from "../../Components/ScopingCallBlock";
import TechLogoGroups from "../../Components/TechLogoGroups";
import { IconTile, SectionHeading, WRAP } from "../../Components/ServicePageUI";
import {
  ComparisonTable, FaqSection, FinalCta, IconCardGrid, ProcessGrid, RichText, ServiceHero, faqPageJsonLd,
} from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  AI, APPLICATIONS, ARCHITECTURE, ECOSYSTEM, ENGINEERING, FAQS, FINAL_CTA, HERO, HERO_FLOW, PATH, PROCESS,
  SCHEMA_SERVICE, SEO, SEO_SECTION, SERVICES, WHAT, WHY, WHY_NEXT,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Technologies", path: "/technologies" },
  { name: "Next.js", path: PATH },
];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  rendering: RiLayoutMasonryLine, ssr: RiServerLine, static: RiFileCopy2Line, rsc: RiInstanceLine,
  router: RiRouteLine, files: RiFolder3Line, metadata: RiPriceTag3Line, image: RiAspectRatioLine,
  split: RiSplitCellsHorizontal, api: RiPlugLine, scale: RiStackLine, productivity: RiRocket2Line,
  custom: RiToolsLine, enterprise: RiBuilding2Line, saas: RiApps2Line, frontend: RiReactjsLine,
  fullstack: RiStackLine, ecommerce: RiShoppingCart2Line, modernise: RiRefreshLine, client: RiDragMoveLine,
  cache: RiHistoryLine, data: RiDatabase2Line, routing: RiGlobalLine, auth: RiShieldKeyholeLine,
  performance: RiSpeedUpLine, typescript: RiCodeBoxLine, testing: RiTestTubeLine, sparkle: RiSparkling2Line,
  chat: RiChat3Line, agent: RiRobot2Line, rag: RiFileSearchLine, document: RiFileTextLine, search: RiSearchLine,
  stream: RiTimerFlashLine, workflow: RiFlowChart, approval: RiCheckDoubleLine, a11y: RiWheelchairLine,
  nextjs: RiNextjsLine, team: RiTeamLine, cloud: RiCloudLine, business: RiBriefcase4Line, delivery: RiTeamLine,
};
const withIcons = (items) => items.map((it) => ({ ...it, icon: ICONS[it.icon] }));

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const SERIF = { fontFamily: "Garamond, serif" };
const CODE = "rounded bg-[#f3e8fa] px-1 py-0.5 font-mono text-[0.88em] text-[#6b1a8f]";

/** **bold** and `code` markers, with [anchor](/path) links in the plain parts. */
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-[#1a1a1a]"><Rich text={part.slice(2, -2)} /></strong>;
    if (part.startsWith("`")) return <code key={i} className={CODE}>{part.slice(1, -1)}</code>;
    return <RichText key={i} text={part} />;
  });
}

function FlowArrow() {
  return (
    <div aria-hidden="true" className="flex justify-center py-1.5 text-[#AF00E8]/60">
      <RiArrowDownLine className="h-5 w-5" />
    </div>
  );
}

/** Hero diagram: browser → Next.js server layer → APIs, data and AI. */
function NextjsDiagram() {
  return (
    <div role="img" aria-label={HERO.figureAlt} className="text-sm">
      <div className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-3">
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">
          <RiGlobalLine aria-hidden="true" className="h-3.5 w-3.5" />{HERO_FLOW.browser}
        </p>
        <ul className="mt-2 grid grid-cols-2 gap-2">
          {HERO_FLOW.browserItems.map((it, i) => (
            <li key={it} className={`rounded-lg px-2.5 py-2 text-center text-[12px] font-semibold ring-1 ${i ? "bg-[#fffaeb] font-mono text-[#8a6400] ring-[#E3A600]/30" : "bg-white text-gray-700 ring-gray-100"}`}>{it}</li>
          ))}
        </ul>
      </div>
      <FlowArrow />
      <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] px-4 py-3 text-white">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9c2ff]">
          <RiNextjsLine aria-hidden="true" className="h-4 w-4" />{HERO_FLOW.server}
        </p>
        <ul className="mt-2 grid grid-cols-2 gap-1.5">
          {HERO_FLOW.serverItems.map((it) => (
            <li key={it} className="rounded-md bg-white/10 px-2 py-1.5 text-[11.5px] font-semibold">{it}</li>
          ))}
        </ul>
      </div>
      <FlowArrow />
      <ul className="grid grid-cols-3 gap-2">
        {HERO_FLOW.backends.map((b, i) => {
          const Icon = [RiPlugLine, RiDatabase2Line, RiBrainLine][i];
          return (
            <li key={b} className="flex flex-col items-center gap-1.5 rounded-xl bg-[#f1fbf9] px-2 py-3 text-center text-[12px] font-semibold text-[#0b6f68] ring-1 ring-[#0F9F94]/20">
              <Icon aria-hidden="true" className="h-5 w-5" />{b}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function TickList({ items, className = "" }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((it) => (
        <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
          <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
          <span><Rich text={it} /></span>
        </li>
      ))}
    </ul>
  );
}

export default function NextjsTechnologyPage() {
  return (
    <>
      <JsonLd
        data={detailPageJsonLd({
          path: PATH,
          name: SEO.ogTitle,
          description: SEO.description,
          crumbs: CRUMBS,
          service: SCHEMA_SERVICE,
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
        primaryCta={{ label: "Discuss Your Next.js Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Development Services", href: "/services" }}
        stats={HERO.stats}
        figureLabel="One application, server and client"
        figure={<NextjsDiagram />}
        figcaption="Illustrative architecture, not a client project."
      />

      <ScopingCallBlock path={PATH} service="Next.js development" />

      {/* ───────────── B. What is Next.js ───────────── */}
      <section aria-labelledby="what-heading" className="bg-white py-16 lg:py-24">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-16`}>
          <div>
            <SectionHeading id="what-heading" eyebrow="The framework">{WHAT.title}</SectionHeading>
            <p className={`mt-5 ${P}`}><Rich text={WHAT.intro} /></p>
          </div>
          <div className="rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8">
            <p className="text-sm font-semibold text-gray-500">{WHAT.listIntro}</p>
            <dl className="mt-4 space-y-3">
              {WHAT.items.map((it) => (
                <div key={it.title} className="rounded-xl bg-white px-4 py-3 ring-1 ring-gray-100">
                  <dt className="font-bold text-[#1a1a1a]">{it.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-gray-600"><Rich text={it.text} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ───────────── C. Why Next.js ───────────── */}
      <section aria-labelledby="why-next-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-next-heading" eyebrow="Benefits and trade-offs">{WHY_NEXT.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{WHY_NEXT.intro}</p>
          </div>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_NEXT.items.map((it) => (
              <li key={it.title} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6">
                <IconTile icon={ICONS[it.icon]} />
                <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600"><Rich text={it.text} /></p>
                {it.tradeoff && (
                  <p className="mt-4 flex gap-2 rounded-xl bg-[#fffaeb] px-3.5 py-2.5 text-[13px] leading-relaxed text-gray-700 ring-1 ring-[#E3A600]/25">
                    <RiAlarmWarningLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B58300]" />
                    <span><span className="font-semibold text-[#8a6400]">Trade-off: </span>{it.tradeoff}</span>
                  </p>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-8 flex max-w-4xl gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />
            <span><Rich text={WHY_NEXT.simpler} /></span>
          </p>
        </div>
      </section>

      {/* ───────────── D. Services ───────────── */}
      <section id="services" aria-labelledby="services-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="What we deliver">{SERVICES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SERVICES.intro}</p>
          </div>

          <nav aria-label="Next.js development services" className="mt-8 flex flex-wrap gap-2">
            {SERVICES.items.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-[#AF00E8]/25 bg-[#faf5fd] px-3.5 py-1.5 text-xs font-semibold text-[#7a1fa2] hover:border-[#AF00E8] hover:bg-white"
              >
                {String(i + 1).padStart(2, "0")} · {s.title}
              </a>
            ))}
          </nav>

          <ol className="mt-10 grid gap-5 lg:grid-cols-2">
            {SERVICES.items.map((s, i) => (
              <li key={s.id} id={s.id} className="scroll-mt-28 flex flex-col rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <IconTile icon={ICONS[s.icon]} />
                    <h3 className="text-[22px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{s.title}</h3>
                  </div>
                  <span aria-hidden="true" className="text-[28px] font-bold leading-none text-transparent [-webkit-text-stroke:1.2px_#AF00E8]" style={SERIF}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                {s.paragraphs.map((p) => <p key={p.slice(0, 24)} className={`mt-4 ${P}`}><RichText text={p} /></p>)}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── E. Architecture ───────────── */}
      <section aria-labelledby="architecture-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="architecture-heading" eyebrow="How we engineer it">{ARCHITECTURE.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ARCHITECTURE.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {ARCHITECTURE.items.map((it) => (
              <li key={it.title} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[it.icon]} size="sm" />
                  <h3 className="text-lg font-bold text-[#1a1a1a]">{it.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-gray-600"><Rich text={it.text} /></p>
                {it.callout && (
                  <p className="mt-4 flex gap-3 rounded-xl bg-[#fffaeb] px-4 py-3 text-sm leading-relaxed text-gray-700 ring-1 ring-[#E3A600]/30">
                    <RiShieldKeyholeLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#B58300]" />
                    <span><Rich text={it.callout} /></span>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── F. SEO ───────────── */}
      <section aria-labelledby="seo-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="seo-heading" eyebrow="Search-ready architecture">{SEO_SECTION.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SEO_SECTION.intro}</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {[SEO_SECTION.provides, SEO_SECTION.adds].map((g, i) => (
              <div key={g.title} className={`rounded-2xl p-6 ring-1 sm:p-8 ${i ? "bg-[#f1fbf9] ring-[#0F9F94]/20" : "bg-[#faf5fd] ring-[#AF00E8]/15"}`}>
                <h3 className="text-[22px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{g.title}</h3>
                <TickList items={g.items} className="mt-5" />
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-[#E3A600]/30 bg-[#fffaeb] p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#1a1a1a]">
              <RiInformationLine aria-hidden="true" className="h-5 w-5 text-[#B58300]" />{SEO_SECTION.rankingsTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-700 lg:text-[15px]">{SEO_SECTION.rankings}</p>
          </div>
        </div>
      </section>

      {/* ───────────── G. AI ───────────── */}
      <section aria-labelledby="ai-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="ai-heading" eyebrow="The secure application layer" dark>{AI.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{AI.intro}</p>
          </div>
          <p className="mt-8 flex max-w-4xl gap-3 rounded-2xl bg-white/[0.06] px-5 py-4 text-sm leading-relaxed text-gray-200 ring-1 ring-white/10 [&_strong]:text-white">
            <RiShieldKeyholeLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />
            <span><Rich text={AI.division} /></span>
          </p>
          <p className="mt-10 text-sm font-semibold text-gray-300">{AI.listIntro}</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AI.items.map((it) => (
              <li key={it.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <IconTile icon={ICONS[it.icon]} dark />
                <h3 className="mt-4 text-lg font-bold text-white">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
                  <RichText text={it.text} className="font-medium text-white underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]" />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── H. Ecosystem ───────────── */}
      <section aria-labelledby="ecosystem-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="ecosystem-heading" eyebrow="Full-stack context">{ECOSYSTEM.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ECOSYSTEM.intro}</p>
          </div>
          <div className="mt-10">
            <TechLogoGroups groups={[{ title: "Technologies we pair with Next.js", items: ECOSYSTEM.logos }]} />
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="ecosystem-heading"
              headers={ECOSYSTEM.headers.map((label) => ({ label }))}
              rows={ECOSYSTEM.rows}
              minWidth="min-w-[640px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── I. Business applications ───────────── */}
      <section aria-labelledby="applications-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="applications-heading" eyebrow="Where Next.js fits">{APPLICATIONS.title}</SectionHeading>
            <p className="mt-5 flex gap-3 rounded-2xl bg-white px-5 py-4 text-sm italic leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
              <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{APPLICATIONS.note}
            </p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="applications-heading"
              headers={APPLICATIONS.headers.map((label) => ({ label }))}
              rows={APPLICATIONS.rows}
              minWidth="min-w-[960px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── J. Performance, accessibility, security ───────────── */}
      <section aria-labelledby="engineering-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="engineering-heading" eyebrow="Built in, not bolted on">{ENGINEERING.title}</SectionHeading>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {ENGINEERING.groups.map((g) => (
              <div key={g.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[g.icon]} size="sm" />
                  <h3 className="text-lg font-bold text-[#1a1a1a]">{g.title}</h3>
                </div>
                <TickList items={g.items} className="mt-4" />
              </div>
            ))}
          </div>
          <p className="mt-6 flex max-w-4xl gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{ENGINEERING.note}
          </p>
        </div>
      </section>

      {/* ───────────── K. Why ClickMasters ───────────── */}
      <section aria-labelledby="why-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Application engineering" dark>{WHY.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{WHY.intro}</p>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(WHY.items)} dark columns="sm:grid-cols-2 lg:grid-cols-3" />
          </div>
        </div>
      </section>

      {/* ───────────── L. Process ───────────── */}
      <ProcessGrid
        headingId="process-heading"
        eyebrow="Ten stages, scaled to scope"
        title={PROCESS.title}
        intro={PROCESS.intro}
        columns="md:grid-cols-2 lg:grid-cols-5"
        steps={PROCESS.steps.map((s) => ({ title: s.title, rows: [{ label: "What happens", text: s.text }] }))}
      />

      {/* ───────────── M. FAQ ───────────── */}
      <FaqSection
        title="Next.js Development Services: Frequently Asked Questions"
        intro="Next.js vs React, Server and Client Components, SEO, the App Router, SaaS, migrations and cost, answered plainly."
        faqs={FAQS}
      />

      {/* ───────────── N. Final CTA ───────────── */}
      <FinalCta
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Discuss Your Next.js Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Development Services", href: "/services" }}
      />
    </>
  );
}
