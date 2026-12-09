// /services/software-development/microservices-architecture: Microservices Architecture Services.
// Content: ./content.ts (from the Microservices Architecture SEO pack). Fully server-rendered.
// This real folder takes precedence over the app/services/[slug] placeholder route.
import {
  RiArrowDownLine, RiArrowLeftRightLine, RiCheckLine, RiCodeSSlashLine, RiDatabase2Line, RiGitBranchLine,
  RiGlobalLine, RiInformationLine, RiNodeTree, RiPlugLine, RiPulseLine, RiRadarLine, RiRocket2Line,
  RiScales3Line, RiServerLine, RiShieldKeyholeLine, RiSmartphoneLine, RiSplitCellsHorizontal, RiStackLine,
  RiToolsLine,
} from "../../../Components/icons";

import JsonLd from "../../../Components/JsonLd";
import ScopingCallBlock from "../../../Components/ScopingCallBlock";
import TechLogoGroups from "../../../Components/TechLogoGroups";
import { IconTile, SectionHeading, WRAP } from "../../../Components/ServicePageUI";
import { FaqSection, FinalCta, IconCardGrid, ProcessGrid, RichText, ServiceHero, faqPageJsonLd } from "../../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../../lib/site";
import {
  ABOUT, CASE_STUDIES, FAQS, FINAL_CTA, HERO, HERO_FLOW, INTRO, PATH, PROCESS, SCHEMA_SERVICE, SEO, SERVICES,
  SHOW_CASE_STUDIES, SHOW_STATS, STATS, TECH, WHY,
} from "./content";
import { relatedLinks } from "../../../lib/internal-links";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Services", path: "/services" },
  { name: "Software Development", path: "/services/software-development" },
  { name: "Microservices Architecture", path: PATH },
];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  design: RiNodeTree, migrate: RiGitBranchLine, api: RiPlugLine, integration: RiArrowLeftRightLine,
  events: RiPulseLine, container: RiStackLine, monitor: RiRadarLine, honest: RiScales3Line,
  boundary: RiSplitCellsHorizontal, maintain: RiToolsLine, stack: RiCodeSSlashLine, build: RiRocket2Line,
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

/** Hero diagram: clients → API gateway → independent services, each with its own data, joined by an event bus. */
function MicroservicesDiagram() {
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
          <RiShieldKeyholeLine aria-hidden="true" className="h-3.5 w-3.5" />{HERO_FLOW.gateway}
        </p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {HERO_FLOW.gatewayItems.map((it) => (
            <li key={it} className="rounded-md bg-white/10 px-2 py-1 text-[11.5px] font-semibold">{it}</li>
          ))}
        </ul>
      </div>
      <FlowArrow />
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {HERO_FLOW.services.map((s) => (
          <li key={s} className="overflow-hidden rounded-xl bg-white ring-1 ring-[#AF00E8]/20">
            <p className="flex items-center gap-1.5 px-2.5 py-2 text-[12px] font-bold text-[#1a1a1a]">
              <RiServerLine aria-hidden="true" className="h-3.5 w-3.5 text-[#AF00E8]" />{s}
            </p>
            <p className="flex items-center gap-1 border-t border-[#0F9F94]/15 bg-[#f1fbf9] px-2.5 py-1.5 text-[10.5px] font-semibold text-[#0b6f68]">
              <RiDatabase2Line aria-hidden="true" className="h-3 w-3" />Own data
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#fffaeb] px-3 py-2.5 text-[12px] font-semibold text-[#8a6400] ring-1 ring-[#E3A600]/30">
        <RiPulseLine aria-hidden="true" className="h-4 w-4" />{HERO_FLOW.bus}
      </div>
    </div>
  );
}

export default function MicroservicesArchitecturePage() {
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
        primaryCta={{ label: "Discuss Your Microservices Project", href: "/contact" }}
        secondaryCta={{ label: "Book a Consultation", href: "/contact" }}
        stats={HERO.stats}
        figureLabel="Independent services, one application"
        figure={<MicroservicesDiagram />}
        figcaption="Illustrative architecture, not a client project."
      />

      {SHOW_STATS && (
        <section aria-label="ClickMasters in numbers" className="border-b border-[#9b1fe0]/10 bg-white py-8">
          <dl className={`${WRAP} grid grid-cols-2 gap-6 text-center sm:grid-cols-4`}>
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-gray-500">{s.label}</dt>
                <dd className="text-3xl font-bold text-[#AF00E8]" style={SERIF}>{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <ScopingCallBlock path={PATH} service="microservices architecture" />

      {/* ───────────── Intro + capabilities ───────────── */}
      <section aria-labelledby="intro-heading" className="bg-white py-16 lg:py-24">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-16`}>
          <div>
            <SectionHeading id="intro-heading" eyebrow="Why microservices">{INTRO.title}</SectionHeading>
            {INTRO.paragraphs.map((p) => <p key={p.slice(0, 24)} className={`mt-5 ${P}`}>{p}</p>)}
            <p className="mt-6 flex gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm font-medium leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
              <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{INTRO.honest}
            </p>
          </div>
          <div className="rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8">
            <h3 className="text-[22px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{INTRO.capabilitiesTitle}</h3>
            <ul className="mt-5 space-y-3">
              {INTRO.capabilities.map((c) => (
                <li key={c} className="flex gap-3 rounded-xl bg-white px-4 py-3 text-[15px] font-medium text-gray-800 ring-1 ring-gray-100">
                  <RiCheckLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── About ───────────── */}
      <section aria-labelledby="about-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="about-heading" eyebrow="How we work">{ABOUT.title}</SectionHeading>
            {ABOUT.paragraphs.map((p) => <p key={p.slice(0, 24)} className={`mt-5 ${P}`}>{p}</p>)}
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {ABOUT.paths.map((it) => (
              <li key={it.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-6">
                <IconTile icon={ICONS[it.icon]} />
                <div>
                  <h3 className="text-lg font-bold text-[#1a1a1a]">{it.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{it.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className={`mt-8 max-w-3xl ${P}`}>{ABOUT.outro}</p>
        </div>
      </section>

      {/* ───────────── Services ───────────── */}
      <section id="services" aria-labelledby="services-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="What we deliver">{SERVICES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SERVICES.intro}</p>
          </div>

          <nav aria-label="Microservices services" className="mt-8 flex flex-wrap gap-2">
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
                <p className={`mt-4 ${P}`}><RichText text={s.intro} /></p>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-gray-500">{s.listLabel}</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {s.list.map((it) => (
                    <li key={it} className="flex gap-2 text-sm leading-relaxed text-gray-700">
                      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />{it}
                    </li>
                  ))}
                </ul>
                {s.outro && (
                  <p className="mt-5 rounded-xl bg-white px-4 py-3 text-sm leading-relaxed text-gray-700 ring-1 ring-gray-100">
                    <Rich text={s.outro} />
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Why ClickMasters ───────────── */}
      <section aria-labelledby="why-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Practical, not fashionable" dark>{WHY.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{WHY.intro}</p>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(WHY.items)} dark columns="sm:grid-cols-2 lg:grid-cols-3" />
          </div>
        </div>
      </section>

      {/* ───────────── Process ───────────── */}
      <ProcessGrid
        headingId="process-heading"
        eyebrow="Seven stages"
        title={PROCESS.title}
        intro={PROCESS.intro}
        columns="md:grid-cols-2 lg:grid-cols-4"
        checkLabel="Why it matters"
        steps={PROCESS.steps.map((s) => ({ title: s.title, rows: [{ label: "What happens", text: s.text }], risk: s.why }))}
      />

      {/* ───────────── Technologies ───────────── */}
      <section aria-labelledby="tech-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="tech-heading" eyebrow="Chosen to fit the application">{TECH.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{TECH.intro}</p>
          </div>
          <div className="mt-12">
            <TechLogoGroups groups={TECH.groups} />
          </div>
          <p className="mt-8 flex max-w-4xl gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
            <RiStackLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{TECH.note}
          </p>
        </div>
      </section>

      {SHOW_CASE_STUDIES && (
        <section aria-labelledby="cases-heading" className="bg-white py-16 lg:py-24">
          <div className={WRAP}>
            <div className="max-w-3xl">
              <SectionHeading id="cases-heading" eyebrow="Our work">{CASE_STUDIES.title}</SectionHeading>
              <p className={`mt-5 ${P}`}>{CASE_STUDIES.intro}</p>
            </div>
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {CASE_STUDIES.items.map((c) => (
                <li key={c.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#AF00E8]">{c.client}</p>
                  <h3 className="mt-2 text-xl font-bold text-[#1a1a1a]" style={SERIF}>{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{c.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm italic text-gray-500">{CASE_STUDIES.note}</p>
          </div>
        </section>
      )}

      <FaqSection
        title="Frequently Asked Questions About Microservices Architecture Services"
        intro="Monolith or microservices, migration, APIs, shared databases, DevOps, cost, timelines and security, answered plainly."
        faqs={FAQS}
      />

      <FinalCta
        links={relatedLinks("/services/software-development/microservices-architecture")}
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Discuss Your Microservices Project", href: "/contact" }}
        secondaryCta={{ label: "Book a Consultation", href: "/contact" }}
      />
    </>
  );
}
