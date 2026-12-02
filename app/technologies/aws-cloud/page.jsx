// /technologies/aws-cloud: AWS Cloud Development Services.
// Content: ./content.ts (from the AWS Cloud Technology SEO pack). Fully server-rendered.
// This real folder takes precedence over the app/technologies/[slug] placeholder route.
import Link from "next/link";
import {
  RiApps2Line, RiArrowDownLine, RiArrowRightLine, RiBankLine, RiBrainLine, RiBuilding2Line, RiCalendarCheckLine,
  RiCheckLine, RiCloudLine, RiCodeSSlashLine, RiDatabase2Line, RiGlobalLine, RiGraduationCapLine,
  RiHeartPulseLine, RiHome4Line, RiInformationLine, RiMapPin2Line, RiMoneyPoundCircleLine, RiScales3Line,
  RiServerLine, RiShieldCheckLine, RiShieldKeyholeLine, RiShoppingCart2Line, RiSpeedUpLine, RiStackLine,
  RiTeamLine, RiTruckLine,
} from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import ScopingCallBlock from "../../Components/ScopingCallBlock";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import {
  ComparisonTable, FaqSection, FinalCta, IconCardGrid, ProcessGrid, RichText, ServiceHero, faqPageJsonLd,
} from "../../Components/ServicePageSections";
import { CONTACT, detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  APPLICATIONS, ARCHITECTURE, CAPABILITIES, COMPARISON, COST, DATABASE, DEVOPS, FAQS, FINAL_CTA, HERO, HERO_FLOW,
  INDUSTRIES, INTRO, MIGRATION, PATH, PROCESS, SCHEMA_SERVICE, SECURITY, SEO, SERVERLESS, WHY, WHY_AWS,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Technologies", path: "/technologies" },
  { name: "AWS Cloud", path: PATH },
];

const CONSULT = { label: "Book a free AWS consultation", href: "/contact" };
const ukPhone = CONTACT.phones[0];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  managed: RiStackLine, scale: RiSpeedUpLine, resilience: RiShieldCheckLine, location: RiMapPin2Line,
  security: RiShieldKeyholeLine, ecosystem: RiGlobalLine, cost: RiMoneyPoundCircleLine,
  health: RiHeartPulseLine, finance: RiBankLine, ecommerce: RiShoppingCart2Line, logistics: RiTruckLine,
  education: RiGraduationCapLine, property: RiHome4Line, saas: RiApps2Line, ai: RiBrainLine,
  "right-size": RiServerLine, neutral: RiScales3Line, together: RiTeamLine, code: RiCodeSSlashLine,
  delivery: RiCalendarCheckLine, honest: RiBuilding2Line,
};
const withIcons = (items) => items.map((it) => ({ ...it, icon: ICONS[it.icon] }));

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const H3 = "text-[24px] font-bold leading-snug text-[#1a1a1a] lg:text-[28px]";
const SERIF = { fontFamily: "Garamond, serif" };

/** **bold** and *italic* markers, with [anchor](/path) links in the plain parts. */
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-[#1a1a1a]"><Rich text={part.slice(2, -2)} /></strong>;
    if (part.startsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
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

/** Hero diagram: edge services → load balancer → app tier in two AZs → Multi-AZ database. */
function MultiAzDiagram() {
  return (
    <div role="img" aria-label={HERO.figureAlt} className="text-sm">
      <ul className="grid grid-cols-3 gap-2">
        {HERO_FLOW.edge.map((e) => (
          <li key={e} className="flex flex-col items-center gap-1.5 rounded-xl border border-gray-100 bg-[#faf9f7] px-2 py-3 text-center text-[12px] font-semibold text-gray-700">
            <RiGlobalLine aria-hidden="true" className="h-5 w-5 text-gray-400" />{e}
          </li>
        ))}
      </ul>
      <FlowArrow />
      <div className="rounded-2xl border-2 border-dashed border-[#AF00E8]/30 p-3">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7a1fa2]">
          <RiCloudLine aria-hidden="true" className="h-4 w-4" />{HERO_FLOW.region}
        </p>
        <p className="mt-2 rounded-lg bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] px-3 py-2 text-center text-[12px] font-semibold text-white">{HERO_FLOW.alb}</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {HERO_FLOW.zones.map((z, i) => (
            <div key={z} className="rounded-xl bg-white p-2 ring-1 ring-gray-100">
              <p className="text-center text-[10.5px] font-bold uppercase tracking-wider text-gray-500">{z}</p>
              <p className="mt-1.5 rounded-md bg-[#f7effa] px-2 py-1.5 text-center text-[11.5px] font-semibold text-[#7a00a8]">{HERO_FLOW.app}</p>
              <p className="mt-1.5 flex items-center justify-center gap-1.5 rounded-md bg-[#f1fbf9] px-2 py-1.5 text-center text-[11.5px] font-semibold text-[#0b6f68] ring-1 ring-[#0F9F94]/20">
                <RiDatabase2Line aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />{HERO_FLOW.db[i]}
              </p>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#fffaeb] px-3 py-2.5 text-center text-[12px] font-semibold text-[#8a6400] ring-1 ring-[#E3A600]/30">
        <RiShieldKeyholeLine aria-hidden="true" className="h-4 w-4 shrink-0" />{HERO_FLOW.footer}
      </p>
    </div>
  );
}

function TickList({ items }) {
  return (
    <ul className="mt-5 grid gap-3 md:grid-cols-2">
      {items.map((it) => (
        <li key={it} className="flex gap-2.5 rounded-xl bg-white px-4 py-3 text-sm leading-relaxed text-gray-700 ring-1 ring-gray-100">
          <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
          <span><Rich text={it} /></span>
        </li>
      ))}
    </ul>
  );
}

/** A horizontal sequence of steps (wraps on narrow screens). */
function Flow({ steps, label }) {
  return (
    <ol role="img" aria-label={label} className="mt-6 flex flex-wrap items-center gap-2 text-[13px] font-semibold">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          <span className="rounded-lg bg-[#f7effa] px-3 py-2 text-[#7a00a8] ring-1 ring-[#AF00E8]/20">{s}</span>
          {i < steps.length - 1 && <RiArrowRightLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]/60" />}
        </li>
      ))}
    </ol>
  );
}

/** Disaster recovery strategies on a cost / recovery-speed scale. */
function DrScale({ items, label }) {
  return (
    <figure className="mt-6" role="img" aria-label={label}>
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {items.map((s, i) => (
          <li
            key={s}
            className="rounded-xl px-3 py-3 text-center text-[13px] font-semibold text-white"
            style={{ background: `rgba(122, 0, 168, ${0.45 + i * 0.18})` }}
          >
            {s}
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="mt-2 flex justify-between gap-4 text-[11.5px] font-semibold text-gray-500">
        <span>Lower cost, slower recovery</span>
        <span className="text-right">Higher cost, faster recovery</span>
      </div>
    </figure>
  );
}

function Callout({ text, tone = "sun" }) {
  const t = tone === "sun"
    ? ["bg-[#fffaeb] ring-[#E3A600]/30", "text-[#B58300]", RiShieldKeyholeLine]
    : ["bg-[#faf5fd] ring-[#AF00E8]/15", "text-[#AF00E8]", RiInformationLine];
  const Icon = t[2];
  return (
    <p className={`mt-6 flex max-w-4xl gap-3 rounded-2xl px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 lg:text-[15px] ${t[0]}`}>
      <Icon aria-hidden="true" className={`mt-0.5 h-5 w-5 shrink-0 ${t[1]}`} />
      <span><Rich text={text} /></span>
    </p>
  );
}

/** Mid-page call to action: a button to the contact page (not a body link). */
function MidCta({ cta }) {
  return (
    <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-gradient-to-br from-[#faf5fd] to-[#f2fbf9] p-6 ring-1 ring-[#AF00E8]/10 sm:flex-row sm:items-center sm:justify-between sm:p-7">
      <p className="max-w-2xl text-[15px] font-semibold leading-relaxed text-[#1a1a1a]">{cta.text}</p>
      <Link
        href="/contact"
        className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-[#AF00E8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9600c7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8] sm:self-auto"
      >
        {cta.label}
        <RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
      </Link>
    </div>
  );
}

/** One H3 block: paragraphs, list, table, flow, after, DR scale, callout. */
function Block({ block, sectionId }) {
  return (
    <div className="mt-12 first:mt-10">
      {block.h3 && <h3 className={H3} style={SERIF}>{block.h3}</h3>}
      {block.paragraphs?.map((p) => <p key={p.slice(0, 32)} className={`mt-4 max-w-4xl ${P}`}><Rich text={p} /></p>)}
      {block.list && <TickList items={block.list} />}
      {block.table && (
        <div className="mt-6">
          <ComparisonTable
            labelledBy={`${sectionId}-heading`}
            headers={block.table.headers.map((label) => ({ label }))}
            rows={block.table.rows}
            minWidth={block.table.minWidth}
          />
        </div>
      )}
      {block.flow && <Flow steps={block.flow} label={block.flowAlt} />}
      {block.after && <p className={`mt-5 max-w-4xl ${P}`}><Rich text={block.after} /></p>}
      {block.dr && <DrScale items={block.dr} label={block.drAlt} />}
      {block.callout && <Callout text={block.callout} />}
    </div>
  );
}

/** A long-form section: H2, optional intro, then H3 blocks. Alternates white / tinted backgrounds. */
function LongSection({ section, tinted = false, children }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      className={`scroll-mt-28 py-16 lg:py-24 ${tinted ? "border-y border-[#9b1fe0]/10 bg-[#faf9f7]" : "bg-white"}`}
    >
      <div className={WRAP}>
        <div className="max-w-3xl">
          <SectionHeading id={`${section.id}-heading`} eyebrow={section.eyebrow}>{section.title}</SectionHeading>
          {section.intro && <p className={`mt-5 ${P}`}><Rich text={section.intro} /></p>}
        </div>
        {section.blocks.map((b) => <Block key={b.h3} block={b} sectionId={section.id} />)}
        {children}
      </div>
    </section>
  );
}

export default function AwsCloudTechnologyPage() {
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
        primaryCta={CONSULT}
        secondaryCta={{ label: "See our AWS development process", href: "#process" }}
        stats={HERO.stats}
        figureLabel="Resilient by design"
        figure={<MultiAzDiagram />}
        figcaption="Illustrative reference architecture, not a client project."
      />

      <ScopingCallBlock path={PATH} service="AWS cloud development" />

      {/* ───────────── Introduction ───────────── */}
      <LongSection section={INTRO} />

      {/* ───────────── Why AWS ───────────── */}
      <section aria-labelledby="why-aws-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-aws-heading" eyebrow="Strengths, honestly">{WHY_AWS.title}</SectionHeading>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(WHY_AWS.items)} columns="sm:grid-cols-2 lg:grid-cols-4" />
          </div>
          <Callout text={WHY_AWS.notFit} tone="purple" />
        </div>
      </section>

      {/* ───────────── Capabilities ───────────── */}
      <section id="capabilities" aria-labelledby="capabilities-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="capabilities-heading" eyebrow="What we deliver">{CAPABILITIES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{CAPABILITIES.intro}</p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="capabilities-heading"
              headers={CAPABILITIES.headers.map((label) => ({ label }))}
              rows={CAPABILITIES.rows}
              minWidth="min-w-[640px]"
            />
          </div>
          <MidCta cta={CAPABILITIES.cta} />
        </div>
      </section>

      <LongSection section={ARCHITECTURE} tinted />
      <LongSection section={APPLICATIONS} />
      <LongSection section={SERVERLESS} tinted />
      <LongSection section={DATABASE} />
      <LongSection section={MIGRATION} tinted />
      <LongSection section={DEVOPS} />
      <LongSection section={SECURITY} tinted />
      <LongSection section={COST}>
        <MidCta cta={COST.cta} />
      </LongSection>

      {/* ───────────── Industries ───────────── */}
      <section aria-labelledby="industries-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="industries-heading" eyebrow="Illustrative scenarios" dark>{INDUSTRIES.title}</SectionHeading>
            <p className="mt-5 flex gap-3 rounded-2xl bg-white/[0.06] px-5 py-4 text-sm italic leading-relaxed text-gray-200 ring-1 ring-white/10">
              <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />{INDUSTRIES.note}
            </p>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(INDUSTRIES.items)} dark columns="sm:grid-cols-2 lg:grid-cols-4" />
          </div>
        </div>
      </section>

      {/* ───────────── Comparison ───────────── */}
      <section aria-labelledby="comparison-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="comparison-heading" eyebrow="Platform-neutral advice">{COMPARISON.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{COMPARISON.intro}</p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="comparison-heading"
              headers={COMPARISON.headers.map((label) => ({ label }))}
              rows={COMPARISON.rows}
              minWidth="min-w-[900px]"
            />
          </div>
          <p className={`mt-6 max-w-4xl ${P}`}>{COMPARISON.outro}</p>
          <MidCta cta={COMPARISON.cta} />
        </div>
      </section>

      {/* ───────────── Process (target of the hero's secondary CTA) ───────────── */}
      <div id="process" className="scroll-mt-28">
        <ProcessGrid
          headingId="process-heading"
          eyebrow="Eight stages"
          title={PROCESS.title}
          intro={PROCESS.intro}
          faint
          columns="md:grid-cols-2 lg:grid-cols-4"
          steps={PROCESS.steps.map((s) => ({ title: s.title, rows: [{ label: "What happens", text: s.text }] }))}
        />
      </div>

      {/* ───────────── Why ClickMasters ───────────── */}
      <section aria-labelledby="why-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="AWS engineering" dark>{WHY.title}</SectionHeading>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(WHY.items)} dark columns="sm:grid-cols-2 lg:grid-cols-4" />
          </div>
        </div>
      </section>

      <FaqSection
        title="AWS Cloud Development Services: Frequently Asked Questions"
        intro="AWS basics, small business and SaaS fit, EC2 vs Lambda, migration, security, integration with your stack, and cost, answered plainly."
        faqs={FAQS}
      />

      <FinalCta
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={CONSULT}
        secondaryCta={{ label: "Call our UK team", href: `tel:${ukPhone.e164}` }}
      />
    </>
  );
}
