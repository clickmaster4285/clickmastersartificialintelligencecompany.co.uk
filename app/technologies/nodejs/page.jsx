// /technologies/nodejs: Node.js Development Services.
// Content: ./content.ts (from the Node.js Technology SEO pack). Fully server-rendered.
// This real folder takes precedence over the app/technologies/[slug] placeholder route.
import {
  RiApps2Line, RiArchiveStackLine, RiArrowDownLine, RiBrainLine, RiBuilding2Line, RiCalendarCheckLine,
  RiChat3Line, RiCheckDoubleLine, RiCheckLine, RiCloudLine, RiCodeSSlashLine, RiCpuLine, RiDatabase2Line,
  RiDatabaseLine, RiExchangeLine, RiFileSearchLine, RiFileTextLine, RiFlowChart, RiGlobalLine,
  RiInboxArchiveLine, RiInformationLine, RiLinksLine, RiNodeTree, RiNodejsLine, RiPlugLine, RiPulseLine,
  RiRadarLine, RiReactjsLine, RiRefreshLine, RiRobot2Line, RiRocket2Line, RiRouteLine, RiScales3Line,
  RiServerLine, RiSettings3Line, RiShieldCheckLine, RiShieldKeyholeLine, RiShoppingCart2Line, RiShuffleLine,
  RiSignalTowerLine, RiSmartphoneLine, RiStackLine, RiTestTubeLine, RiTimerFlashLine, RiToolsLine,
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
  AI, APPLICATIONS, ARCHITECTURE, ECOSYSTEM, FAQS, FINAL_CTA, HERO, HERO_FLOW, PATH, PERFORMANCE, PROCESS,
  SCHEMA_SERVICE, SECURITY, SEO, SERVICES, WHAT, WHY, WHY_NODE,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Technologies", path: "/technologies" },
  { name: "Node.js", path: PATH },
];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  language: RiCodeSSlashLine, events: RiPulseLine, io: RiExchangeLine, concurrency: RiShuffleLine,
  api: RiPlugLine, npm: RiArchiveStackLine, realtime: RiSignalTowerLine, micro: RiNodeTree, cloud: RiCloudLine,
  maintain: RiToolsLine, frontend: RiReactjsLine, scale: RiStackLine, custom: RiSettings3Line,
  enterprise: RiBuilding2Line, saas: RiApps2Line, ecommerce: RiShoppingCart2Line, modernise: RiRefreshLine,
  integration: RiLinksLine, ai: RiBrainLine, rest: RiRouteLine, express: RiNodejsLine, async: RiTimerFlashLine,
  data: RiDatabase2Line, auth: RiShieldKeyholeLine, jobs: RiInboxArchiveLine, security: RiShieldCheckLine,
  testing: RiTestTubeLine, logging: RiRadarLine, deploy: RiRocket2Line, server: RiServerLine, plug: RiPlugLine,
  agent: RiRobot2Line, rag: RiFileSearchLine, document: RiFileTextLine, chat: RiChat3Line, workflow: RiFlowChart,
  stream: RiTimerFlashLine, approval: RiCheckDoubleLine, vector: RiDatabaseLine, honest: RiScales3Line,
  delivery: RiCalendarCheckLine,
};
const withIcons = (items) => items.map((it) => ({ ...it, icon: ICONS[it.icon] }));

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const SERIF = { fontFamily: "Garamond, serif" };
const CODE = "rounded bg-[#f3e8fa] px-1 py-0.5 font-mono text-[0.88em] text-[#6b1a8f]";

/** **bold**, *italic* and `code` markers, with [anchor](/path) links in the plain parts. */
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-[#1a1a1a]"><Rich text={part.slice(2, -2)} /></strong>;
    if (part.startsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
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

/** Hero diagram: requests → event loop → async I/O, with CPU-heavy work moved off the main thread. */
function EventLoopDiagram() {
  return (
    <div role="img" aria-label={HERO.figureAlt} className="text-sm">
      <ul className="grid grid-cols-3 gap-2">
        {HERO_FLOW.clients.map((c, i) => {
          const Icon = [RiGlobalLine, RiSmartphoneLine, RiPlugLine][i];
          return (
            <li key={c} className="flex flex-col items-center gap-1.5 rounded-xl border border-gray-100 bg-[#faf9f7] px-2 py-3 text-center text-[12px] font-semibold text-gray-700">
              <Icon aria-hidden="true" className="h-5 w-5 text-gray-400" />{c}
            </li>
          );
        })}
      </ul>
      <FlowArrow />
      <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] px-4 py-3 text-white">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9c2ff]">
          <RiNodejsLine aria-hidden="true" className="h-4 w-4" />{HERO_FLOW.loop}
        </p>
        <ol className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {HERO_FLOW.loopItems.map((it) => (
            <li key={it} className="rounded-md bg-white/10 px-2 py-1.5 text-center text-[11.5px] font-semibold">{it}</li>
          ))}
        </ol>
      </div>
      <FlowArrow />
      <ul className="grid grid-cols-3 gap-2">
        {HERO_FLOW.io.map((b, i) => {
          const Icon = [RiDatabase2Line, RiLinksLine, RiInboxArchiveLine][i];
          return (
            <li key={b} className="flex flex-col items-center gap-1.5 rounded-xl bg-[#f1fbf9] px-2 py-3 text-center text-[12px] font-semibold text-[#0b6f68] ring-1 ring-[#0F9F94]/20">
              <Icon aria-hidden="true" className="h-5 w-5" />{b}
            </li>
          );
        })}
      </ul>
      <p className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#fffaeb] px-3 py-2.5 text-center text-[12px] font-semibold text-[#8a6400] ring-1 ring-[#E3A600]/30">
        <RiCpuLine aria-hidden="true" className="h-4 w-4 shrink-0" />{HERO_FLOW.offload}
      </p>
    </div>
  );
}

function TickList({ items, className = "", dark = false }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((it) => (
        <li key={it} className={`flex gap-2.5 text-sm leading-relaxed ${dark ? "text-gray-200" : "text-gray-700"}`}>
          <RiCheckLine aria-hidden="true" className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? "text-[#5EEAD4]" : "text-[#AF00E8]"}`} />
          <span><Rich text={it} /></span>
        </li>
      ))}
    </ul>
  );
}

/** Card body shared by services and architecture items: paragraphs, optional list, closing line and callout. */
function CardBody({ item, pClass }) {
  return (
    <>
      {item.paragraphs.map((p) => <p key={p.slice(0, 24)} className={`mt-4 ${pClass}`}><Rich text={p} /></p>)}
      {item.list && <TickList items={item.list} className="mt-4" />}
      {item.after && <p className={`mt-4 ${pClass}`}><Rich text={item.after} /></p>}
      {item.callout && (
        <p className="mt-4 flex gap-3 rounded-xl bg-[#fffaeb] px-4 py-3 text-sm leading-relaxed text-gray-700 ring-1 ring-[#E3A600]/30">
          <RiShieldKeyholeLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#B58300]" />
          <span><Rich text={item.callout} /></span>
        </p>
      )}
    </>
  );
}

export default function NodejsTechnologyPage() {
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
        primaryCta={{ label: "Discuss Your Node.js Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Development Services", href: "/services" }}
        stats={HERO.stats}
        figureLabel="Many requests, one event loop"
        figure={<EventLoopDiagram />}
        figcaption="Illustrative request flow, not a client project."
      />

      <ScopingCallBlock path={PATH} service="Node.js development" />

      {/* ───────────── B. What is Node.js ───────────── */}
      <section aria-labelledby="what-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-16">
            <div>
              <SectionHeading id="what-heading" eyebrow="The runtime">{WHAT.title}</SectionHeading>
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
          <p className="mt-10 flex gap-3 rounded-2xl bg-[#fffaeb] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#E3A600]/25 lg:text-[15px]">
            <RiCpuLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#B58300]" />
            <span><Rich text={WHAT.limits} /></span>
          </p>
        </div>
      </section>

      {/* ───────────── C. Why Node.js ───────────── */}
      <section aria-labelledby="why-node-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-node-heading" eyebrow="Strengths, honestly">{WHY_NODE.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{WHY_NODE.intro}</p>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(WHY_NODE.items)} columns="sm:grid-cols-2 lg:grid-cols-3" />
          </div>
          <p className="mt-8 flex max-w-4xl gap-3 rounded-2xl bg-white px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />
            <span><Rich text={WHY_NODE.other} /></span>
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

          <nav aria-label="Node.js development services" className="mt-8 flex flex-wrap gap-2">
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
                <CardBody item={s} pClass={P} />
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
                <CardBody item={it} pClass="text-sm leading-relaxed text-gray-600" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── F. Ecosystem + MERN ───────────── */}
      <section aria-labelledby="ecosystem-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="ecosystem-heading" eyebrow="From the backend's point of view">{ECOSYSTEM.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ECOSYSTEM.intro}</p>
          </div>
          <div className="mt-10">
            <TechLogoGroups groups={[{ title: "Technologies we pair with Node.js", items: ECOSYSTEM.logos }]} />
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="ecosystem-heading"
              headers={ECOSYSTEM.headers.map((label) => ({ label }))}
              rows={ECOSYSTEM.rows}
              minWidth="min-w-[820px]"
            />
          </div>

          <div className="mt-14 grid gap-8 rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
            <div>
              <h3 className="text-[24px] font-bold leading-snug text-[#1a1a1a] lg:text-[28px]" style={SERIF}>{ECOSYSTEM.mern.title}</h3>
              <p className="mt-4 text-sm font-semibold text-gray-500">{ECOSYSTEM.mern.intro}</p>
              <ol className="mt-4 space-y-2">
                {ECOSYSTEM.mern.parts.map((p) => (
                  <li key={p.name} className="flex items-baseline gap-3 rounded-xl bg-white px-4 py-3 text-sm text-gray-700 ring-1 ring-gray-100">
                    <span aria-hidden="true" className="w-6 shrink-0 text-lg font-bold text-[#AF00E8]" style={SERIF}>{p.name[0]}</span>
                    <span><strong className="font-semibold text-[#1a1a1a]">{p.name}</strong> {p.text}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:pt-2">
              {ECOSYSTEM.mern.paragraphs.map((p) => <p key={p.slice(0, 24)} className={`mt-4 first:mt-0 ${P}`}><RichText text={p} /></p>)}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── G. AI ───────────── */}
      <section aria-labelledby="ai-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="ai-heading" eyebrow="The orchestration layer" dark>{AI.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{AI.intro}</p>
          </div>
          <p className="mt-8 flex max-w-4xl gap-3 rounded-2xl bg-white/[0.06] px-5 py-4 text-sm leading-relaxed text-gray-200 ring-1 ring-white/10 [&_strong]:text-white">
            <RiShieldKeyholeLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />
            <span><Rich text={AI.division} /></span>
          </p>
          <p className="mt-10 text-sm font-semibold text-gray-300">{AI.listIntro}</p>
          <div className="mt-5">
            <IconCardGrid items={withIcons(AI.items)} dark columns="sm:grid-cols-2 lg:grid-cols-3" />
          </div>
        </div>
      </section>

      {/* ───────────── H. Business applications ───────────── */}
      <section aria-labelledby="applications-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="applications-heading" eyebrow="Where Node.js fits">{APPLICATIONS.title}</SectionHeading>
            <p className="mt-5 flex gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm italic leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
              <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{APPLICATIONS.note}
            </p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="applications-heading"
              headers={APPLICATIONS.headers.map((label) => ({ label }))}
              rows={APPLICATIONS.rows}
              minWidth="min-w-[1100px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── I. Performance and scalability ───────────── */}
      <section aria-labelledby="performance-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="performance-heading" eyebrow="Respecting the event loop">{PERFORMANCE.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{PERFORMANCE.intro}</p>
          </div>

          <h3 className="mt-12 text-[24px] font-bold leading-snug text-[#1a1a1a] lg:text-[28px]" style={SERIF}>{PERFORMANCE.workloadTitle}</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-[#f1fbf9] p-6 ring-1 ring-[#0F9F94]/20 sm:p-7">
              <p className="flex items-center gap-2 text-lg font-bold text-[#0b6f68]"><RiExchangeLine aria-hidden="true" className="h-5 w-5" />{PERFORMANCE.io.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">{PERFORMANCE.io.text}</p>
            </div>
            <div className="rounded-2xl bg-[#fffaeb] p-6 ring-1 ring-[#E3A600]/25 sm:p-7">
              <p className="flex items-center gap-2 text-lg font-bold text-[#8a6400]"><RiCpuLine aria-hidden="true" className="h-5 w-5" />{PERFORMANCE.cpu.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">{PERFORMANCE.cpu.text}</p>
            </div>
          </div>
          <p className={`mt-6 max-w-4xl ${P}`}>{PERFORMANCE.workloadOutro}</p>

          <h3 className="mt-12 text-[24px] font-bold leading-snug text-[#1a1a1a] lg:text-[28px]" style={SERIF}>{PERFORMANCE.practicesTitle}</h3>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {PERFORMANCE.practices.map((it) => (
              <li key={it} className="flex gap-2.5 rounded-xl bg-white px-4 py-3 text-sm leading-relaxed text-gray-700 ring-1 ring-gray-100">
                <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                <span><Rich text={it} /></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── J. Security and reliability ───────────── */}
      <section aria-labelledby="security-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="security-heading" eyebrow="OWASP API Security Top 10">{SECURITY.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SECURITY.intro}</p>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {SECURITY.items.map((it) => (
              <li key={it} className="flex gap-2.5 rounded-xl bg-[#faf9f7] px-4 py-3 text-sm leading-relaxed text-gray-700 ring-1 ring-gray-100">
                <RiShieldCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F94]" />
                <span><Rich text={it} /></span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex max-w-4xl gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{SECURITY.note}
          </p>
        </div>
      </section>

      {/* ───────────── K. Why ClickMasters ───────────── */}
      <section aria-labelledby="why-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Backend engineering" dark>{WHY.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base"><RichText text={WHY.intro} className="font-medium text-white underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]" /></p>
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
        title="Node.js Development Services: Frequently Asked Questions"
        intro="Node.js vs Express, REST APIs, enterprise and SaaS use, real-time features, AI and cost, answered plainly."
        faqs={FAQS}
      />

      {/* ───────────── N. Final CTA ───────────── */}
      <FinalCta
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Discuss Your Node.js Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Development Services", href: "/services" }}
      />
    </>
  );
}
