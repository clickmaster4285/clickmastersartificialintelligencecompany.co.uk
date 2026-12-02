// /technologies/react: React Development Services.
// Content: ./content.ts (from the React.js Technology SEO pack). Fully server-rendered.
// This real folder takes precedence over the app/technologies/[slug] placeholder route.
import {
  RiApps2Line, RiArrowDownLine, RiBrainLine, RiBuilding2Line, RiChat3Line,
  RiCheckDoubleLine, RiCheckLine, RiCloseCircleLine, RiCloudLine, RiCodeBoxLine,
  RiDashboard3Line, RiDatabase2Line, RiFileSearchLine, RiFileTextLine, RiFlowChart, RiInformationLine,
  RiLayoutGridLine, RiLayoutLine, RiLockLine, RiPlugLine, RiPuzzle2Line, RiReactjsLine, RiRefreshLine,
  RiRobot2Line, RiRouteLine, RiSearchLine, RiServerLine, RiShieldKeyholeLine, RiSmartphoneLine,
  RiSpeedUpLine, RiStackLine, RiTeamLine, RiTestTubeLine, RiTimerFlashLine,
  RiToolsLine, RiWheelchairLine, RiWindowLine,
} from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import ScopingCallBlock from "../../Components/ScopingCallBlock";
import TechLogoGroups from "../../Components/TechLogoGroups";
import { IconTile, SectionHeading, WRAP } from "../../Components/ServicePageUI";
import {
  CheckCard, ComparisonTable, FaqSection, FinalCta, IconCardGrid, ProcessGrid, RichText, ServiceHero, faqPageJsonLd,
} from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  AI, ARCHITECTURE, ECOSYSTEM, FAQS, FINAL_CTA, HERO, HERO_FLOW, PATH, PROCESS, QUALITY, SCHEMA_SERVICE, SEO,
  SERVICES, USE_CASES, WHY, WHY_REACT,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Technologies", path: "/technologies" },
  { name: "React", path: PATH },
];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  components: RiLayoutGridLine, reuse: RiPuzzle2Line, declarative: RiCodeBoxLine, state: RiRefreshLine,
  api: RiPlugLine, ecosystem: RiStackLine, mobile: RiSmartphoneLine, custom: RiToolsLine, frontend: RiReactjsLine,
  saas: RiApps2Line, enterprise: RiBuilding2Line, spa: RiWindowLine, modernise: RiRefreshLine,
  performance: RiSpeedUpLine, routing: RiRouteLine, data: RiDatabase2Line, auth: RiShieldKeyholeLine,
  responsive: RiLayoutLine, testing: RiTestTubeLine, dashboard: RiDashboard3Line, chat: RiChat3Line,
  agent: RiRobot2Line, rag: RiFileSearchLine, document: RiFileTextLine, search: RiSearchLine,
  workflow: RiFlowChart, stream: RiTimerFlashLine, approval: RiCheckDoubleLine, a11y: RiWheelchairLine,
  backend: RiServerLine, cloud: RiCloudLine, delivery: RiTeamLine, ownership: RiLockLine,
};
const withIcons = (items) => items.map((it) => ({ ...it, icon: ICONS[it.icon] }));

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const SERIF = { fontFamily: "Garamond, serif" };

/** **bold** markers, with [anchor](/path) links in the plain parts. */
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**")
      ? <strong key={i} className="font-semibold text-[#1a1a1a]">{part.slice(2, -2)}</strong>
      : <RichText key={i} text={part} />,
  );
}

function FlowArrow() {
  return (
    <div aria-hidden="true" className="flex justify-center py-1.5 text-[#AF00E8]/60">
      <RiArrowDownLine className="h-5 w-5" />
    </div>
  );
}

const CHIP = "rounded-lg bg-white px-2.5 py-2 font-mono text-[11.5px] font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20";

/** Hero diagram: one dashboard screen composed from components, fed by an API layer. */
function ComponentDiagram() {
  return (
    <div role="img" aria-label={HERO.figureAlt} className="text-sm">
      <div className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-3">
        <p className="flex items-center gap-1.5 font-mono text-[12px] font-bold text-[#1a1a1a]">
          <RiReactjsLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />{HERO_FLOW.shell}
        </p>
        <div className="mt-2.5"><p className={CHIP}>{HERO_FLOW.nav}</p></div>
        <div className="mt-2 grid grid-cols-[0.8fr_2fr] gap-2">
          <p className={`${CHIP} flex items-center justify-center`}>{HERO_FLOW.sidebar}</p>
          <div className="space-y-2 rounded-xl bg-[#faf5fd] p-2 ring-1 ring-[#AF00E8]/10">
            {HERO_FLOW.main.map((c) => <p key={c} className={CHIP}>{c}</p>)}
          </div>
        </div>
      </div>
      <FlowArrow />
      <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] px-4 py-3 text-center text-white">
        <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9c2ff]">
          <RiPlugLine aria-hidden="true" className="h-3.5 w-3.5" />{HERO_FLOW.api}
        </p>
      </div>
      <FlowArrow />
      <ul className="grid grid-cols-3 gap-2">
        {HERO_FLOW.backends.map((b, i) => {
          const Icon = [RiServerLine, RiDatabase2Line, RiBrainLine][i];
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

export default function ReactTechnologyPage() {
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
        primaryCta={{ label: "Discuss Your React Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Development Services", href: "/services" }}
        stats={HERO.stats}
        figureLabel="One screen, many components"
        figure={<ComponentDiagram />}
        figcaption="Illustrative component structure, not a client project."
      />

      <ScopingCallBlock path={PATH} service="React development" />

      {/* ───────────── B. Why React ───────────── */}
      <section aria-labelledby="why-react-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-react-heading" eyebrow="Why React.js">{WHY_REACT.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{WHY_REACT.intro}</p>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(WHY_REACT.items)} columns="sm:grid-cols-2 lg:grid-cols-3" />
          </div>

          <h3 className="mt-16 text-[24px] font-bold leading-snug text-[#1a1a1a] lg:text-[28px]" style={SERIF}>{WHY_REACT.fitTitle}</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <CheckCard title={WHY_REACT.goodFit.title} items={WHY_REACT.goodFit.items} tone="teal" />
            <div className="rounded-2xl bg-[#fffaeb] p-6 ring-1 ring-[#E3A600]/25 sm:p-8">
              <p className="text-lg font-bold text-[#1a1a1a]">{WHY_REACT.notFit.title}</p>
              <ul className="mt-4 space-y-2.5">
                {WHY_REACT.notFit.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                    <RiCloseCircleLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B58300]" />{it}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 flex gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />
            <span><Rich text={WHY_REACT.nextjsNote} /></span>
          </p>
        </div>
      </section>

      {/* ───────────── C. Services ───────────── */}
      <section id="services" aria-labelledby="services-heading" className="scroll-mt-28 border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="What we deliver">{SERVICES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SERVICES.intro}</p>
          </div>

          <nav aria-label="React development services" className="mt-8 flex flex-wrap gap-2">
            {SERVICES.items.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-[#AF00E8]/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#7a1fa2] hover:border-[#AF00E8]"
              >
                {String(i + 1).padStart(2, "0")} · {s.title}
              </a>
            ))}
          </nav>

          <ol className="mt-10 grid gap-5 lg:grid-cols-2">
            {SERVICES.items.map((s, i) => (
              <li key={s.id} id={s.id} className="scroll-mt-28 flex flex-col rounded-3xl border border-gray-100 bg-white p-6 sm:p-8">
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

      {/* ───────────── D. Architecture ───────────── */}
      <section aria-labelledby="architecture-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="architecture-heading" eyebrow="How we build">{ARCHITECTURE.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ARCHITECTURE.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {ARCHITECTURE.items.map((it) => (
              <li key={it.title} className="flex flex-col rounded-2xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[it.icon]} size="sm" />
                  <h3 className="text-lg font-bold text-[#1a1a1a]">{it.title}</h3>
                </div>
                {it.paragraphs.map((p) => <p key={p.slice(0, 24)} className="mt-4 text-sm leading-relaxed text-gray-600"><Rich text={p} /></p>)}
                {it.list && <TickList items={it.list} className="mt-4" />}
                {it.after && <p className="mt-4 text-sm leading-relaxed text-gray-600">{it.after}</p>}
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

      {/* ───────────── E. Ecosystem ───────────── */}
      <section aria-labelledby="ecosystem-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="ecosystem-heading" eyebrow="Full-stack context">{ECOSYSTEM.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ECOSYSTEM.intro}</p>
          </div>
          <div className="mt-10">
            <TechLogoGroups groups={[{ title: "Technologies we pair with React", items: ECOSYSTEM.logos }]} />
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="ecosystem-heading"
              headers={ECOSYSTEM.headers.map((label) => ({ label }))}
              rows={ECOSYSTEM.rows}
            />
          </div>
        </div>
      </section>

      {/* ───────────── F. AI interfaces ───────────── */}
      <section aria-labelledby="ai-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="ai-heading" eyebrow="AI-ready interfaces" dark>{AI.title}</SectionHeading>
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

      {/* ───────────── G. Use cases ───────────── */}
      <section aria-labelledby="use-cases-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="use-cases-heading" eyebrow="Where React fits">{USE_CASES.title}</SectionHeading>
            <p className="mt-5 flex gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm italic leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
              <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 not-italic text-[#AF00E8]" />{USE_CASES.note}
            </p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="use-cases-heading"
              headers={USE_CASES.headers.map((label) => ({ label }))}
              rows={USE_CASES.rows}
              minWidth="min-w-[960px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── H. Performance, accessibility, SEO ───────────── */}
      <section aria-labelledby="quality-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="quality-heading" eyebrow="Planned from day one">{QUALITY.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{QUALITY.intro}</p>
          </div>

          <h3 id="rendering-heading" className="mt-12 text-[24px] font-bold leading-snug text-[#1a1a1a] lg:text-[28px]" style={SERIF}>
            {QUALITY.renderingTitle}
          </h3>
          <div className="mt-6">
            <ComparisonTable
              labelledBy="rendering-heading"
              headers={QUALITY.renderingHeaders.map((label) => ({ label }))}
              rows={QUALITY.renderingRows}
              minWidth="min-w-[820px]"
            />
          </div>
          <p className={`mt-6 max-w-4xl ${P}`}>{QUALITY.renderingOutro}</p>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {QUALITY.groups.map((g) => (
              <div key={g.title} className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[g.icon]} size="sm" />
                  <h3 className="text-lg font-bold text-[#1a1a1a]">{g.title}</h3>
                </div>
                <TickList items={g.items} className="mt-4" />
              </div>
            ))}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <IconTile icon={RiSearchLine} size="sm" />
                <h3 className="text-lg font-bold text-[#1a1a1a]">{QUALITY.seoTitle}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">{QUALITY.seo}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── I. Why ClickMasters ───────────── */}
      <section aria-labelledby="why-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Front end and everything behind it" dark>{WHY.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{WHY.intro}</p>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(WHY.items)} dark columns="sm:grid-cols-2 lg:grid-cols-3" />
          </div>
        </div>
      </section>

      {/* ───────────── J. Process ───────────── */}
      <ProcessGrid
        headingId="process-heading"
        eyebrow="Ten stages, scaled to scope"
        title={PROCESS.title}
        intro={PROCESS.intro}
        columns="md:grid-cols-2 lg:grid-cols-5"
        steps={PROCESS.steps.map((s) => ({ title: s.title, rows: [{ label: "What happens", text: s.text }] }))}
      />

      {/* ───────────── K. FAQ ───────────── */}
      <FaqSection
        title="React Development Services: Frequently Asked Questions"
        intro="React vs Next.js, SEO, SaaS, enterprise scale, integrations, performance, upgrades and cost, answered plainly."
        faqs={FAQS}
      />

      {/* ───────────── L. Final CTA ───────────── */}
      <FinalCta
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Discuss Your React Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Development Services", href: "/services" }}
      />
    </>
  );
}
