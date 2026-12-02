// /technologies/python-ai: Python AI Development Services.
// Content: ./content.ts (from the Python AI Technology SEO pack). Fully server-rendered.
// This real folder takes precedence over the app/technologies/[slug] placeholder route.
import {
  RiArrowDownLine, RiBarChartBoxLine, RiBrainLine, RiBubbleChartLine, RiChat3Line, RiCheckLine,
  RiCheckboxCircleLine, RiCloudLine, RiDashboard3Line, RiDatabase2Line, RiEqualizerLine, RiEyeLine,
  RiFileSearchLine, RiFileTextLine, RiInformationLine, RiLayoutLine, RiLineChartLine, RiLockLine,
  RiLoopLeftLine, RiPlugLine, RiQuillPenLine, RiRobot2Line, RiRocket2Line, RiScales3Line, RiServerLine,
  RiSettings3Line, RiShieldKeyholeLine, RiSparkling2Line, RiStackLine, RiTestTubeLine, RiThumbUpLine,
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
  ARCHITECTURE, ECOSYSTEM, FAQS, FINAL_CTA, GENAI, HERO, HERO_FLOW, ML, PATH, PERCEPTION, PROCESS, RESPONSIBLE,
  SCHEMA_SERVICE, SEO, SERVICES, STACK, USE_CASES, WHAT, WHY, WHY_PYTHON,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Technologies", path: "/technologies" },
  { name: "Python & AI", path: PATH },
];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  ecosystem: RiStackLine, data: RiDatabase2Line, ml: RiLineChartLine, deep: RiBrainLine, nlp: RiQuillPenLine,
  vision: RiEyeLine, genai: RiSparkling2Line, prototype: RiTestTubeLine, evaluate: RiBarChartBoxLine,
  api: RiPlugLine, production: RiRocket2Line, cloud: RiCloudLine, custom: RiSettings3Line, llm: RiChat3Line,
  rag: RiFileSearchLine, agent: RiRobot2Line, predict: RiDashboard3Line, automation: RiLoopLeftLine,
  deploy: RiServerLine, supervised: RiCheckboxCircleLine, unsupervised: RiBubbleChartLine,
  features: RiEqualizerLine, security: RiShieldKeyholeLine, privacy: RiLockLine, responsible: RiScales3Line,
  stack: RiLayoutLine, honest: RiThumbUpLine, document: RiFileTextLine,
};
const withIcons = (items) => items.map((it) => ({ ...it, icon: ICONS[it.icon] }));

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const SERIF = { fontFamily: "Garamond, serif" };
const H3_LARGE = "text-[24px] font-bold leading-snug text-[#1a1a1a] lg:text-[28px]";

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

/** Hero diagram: business data → Python AI layer → secure API → business applications. */
function PythonAiDiagram() {
  return (
    <div role="img" aria-label={HERO.figureAlt} className="text-sm">
      <ul className="grid grid-cols-3 gap-2">
        {HERO_FLOW.data.map((d) => (
          <li key={d} className="rounded-xl border border-gray-100 bg-[#faf9f7] px-2 py-2.5 text-center text-[12px] font-semibold text-gray-700">{d}</li>
        ))}
      </ul>
      <FlowArrow />
      <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] px-4 py-3 text-white">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9c2ff]">
          <RiBrainLine aria-hidden="true" className="h-4 w-4" />{HERO_FLOW.python}
        </p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {HERO_FLOW.libraries.map((l) => (
            <li key={l} className="rounded-md bg-white/10 px-2 py-1 text-[11.5px] font-semibold">{l}</li>
          ))}
        </ul>
        <ul className="mt-2.5 grid grid-cols-3 gap-1.5 border-t border-white/10 pt-2.5">
          {HERO_FLOW.outputs.map((o) => (
            <li key={o} className="rounded-md bg-[#AF00E8]/30 px-2 py-1.5 text-center text-[11px] font-semibold text-[#f3e1ff]">{o}</li>
          ))}
        </ul>
      </div>
      <FlowArrow />
      <p className="flex items-center justify-center gap-2 rounded-xl bg-[#fffaeb] px-3 py-2.5 text-center text-[12px] font-semibold text-[#8a6400] ring-1 ring-[#E3A600]/30">
        <RiShieldKeyholeLine aria-hidden="true" className="h-4 w-4 shrink-0" />{HERO_FLOW.serving}
      </p>
      <FlowArrow />
      <ul className="grid grid-cols-3 gap-2">
        {HERO_FLOW.apps.map((a) => (
          <li key={a} className="rounded-xl bg-[#f1fbf9] px-2 py-2.5 text-center text-[12px] font-semibold text-[#0b6f68] ring-1 ring-[#0F9F94]/20">{a}</li>
        ))}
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

function Note({ children, tone = "purple", className = "" }) {
  const t = tone === "sun" ? "bg-[#fffaeb] ring-[#E3A600]/25" : "bg-[#faf5fd] ring-[#AF00E8]/15";
  return (
    <p className={`flex max-w-4xl gap-3 rounded-2xl px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ${t} ${className}`}>
      <RiInformationLine aria-hidden="true" className={`mt-0.5 h-5 w-5 shrink-0 ${tone === "sun" ? "text-[#B58300]" : "text-[#AF00E8]"}`} />
      <span>{children}</span>
    </p>
  );
}

export default function PythonAiTechnologyPage() {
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
        primaryCta={{ label: "Discuss Your AI Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our AI Development Services", href: "/services#ai-services" }}
        stats={HERO.stats}
        figureLabel="From data to a working AI service"
        figure={<PythonAiDiagram />}
        figcaption="Illustrative architecture, not a client project."
      />

      <ScopingCallBlock path={PATH} service="Python AI development" />

      {/* ───────────── B. What is Python AI development ───────────── */}
      <section aria-labelledby="what-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-16">
            <div>
              <SectionHeading id="what-heading" eyebrow="Language, libraries, systems">{WHAT.title}</SectionHeading>
              <p className={`mt-5 ${P}`}><Rich text={WHAT.intro} /></p>
              <Note className="mt-6"><Rich text={WHAT.keyIdea} /></Note>
            </div>
            <div className="rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8">
              <p className="text-sm font-semibold leading-relaxed text-gray-500">{WHAT.listIntro}</p>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {WHAT.items.map((it) => (
                  <div key={it.title} className="rounded-xl bg-white px-4 py-3 ring-1 ring-gray-100">
                    <dt className="font-bold text-[#1a1a1a]">{it.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-gray-600">{it.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── C. Why Python ───────────── */}
      <section aria-labelledby="why-python-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-python-heading" eyebrow="The default language for AI">{WHY_PYTHON.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{WHY_PYTHON.intro}</p>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(WHY_PYTHON.items)} columns="sm:grid-cols-2 lg:grid-cols-3" />
          </div>
          <Note className="mt-8"><Rich text={WHY_PYTHON.fit} /></Note>
        </div>
      </section>

      {/* ───────────── D. Services ───────────── */}
      <section id="services" aria-labelledby="services-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="What we deliver">{SERVICES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SERVICES.intro}</p>
          </div>

          <nav aria-label="Python AI development services" className="mt-8 flex flex-wrap gap-2">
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
                <dl className="mt-5 space-y-3">
                  {s.fields.map((f) => (
                    <div key={f.label} className="rounded-xl bg-white px-4 py-3 ring-1 ring-gray-100">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#AF00E8]">{f.label}</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-gray-700"><Rich text={f.text} /></dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── E. Ecosystem ───────────── */}
      <section aria-labelledby="ecosystem-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="ecosystem-heading" eyebrow="The right tool for each job">{ECOSYSTEM.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ECOSYSTEM.intro}</p>
          </div>
          <ol className="mt-8 grid gap-3 md:grid-cols-3">
            {ECOSYSTEM.stages.map((s, i) => (
              <li key={s.title} className="flex gap-3 rounded-2xl bg-white px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-gray-100">
                <span aria-hidden="true" className="text-xl font-bold text-[#AF00E8]" style={SERIF}>{i + 1}</span>
                <span><strong className="font-semibold text-[#1a1a1a]">{s.title}</strong> {s.text}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="ecosystem-heading"
              headers={ECOSYSTEM.headers.map((label) => ({ label }))}
              rows={ECOSYSTEM.rows}
              minWidth="min-w-[960px]"
            />
          </div>
          <p className={`mt-6 max-w-4xl ${P}`}>{ECOSYSTEM.outro}</p>
          <div className="mt-10">
            <TechLogoGroups groups={[{ title: "Platforms our Python AI services run on", items: ECOSYSTEM.logos }]} />
          </div>
        </div>
      </section>

      {/* ───────────── F. Generative AI and LLMs ───────────── */}
      <section aria-labelledby="genai-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="genai-heading" eyebrow="From demo to dependable">{GENAI.title}</SectionHeading>
            <p className={`mt-5 ${P}`}><RichText text={GENAI.intro} /></p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.3fr]">
            <div className="rounded-2xl bg-[#faf5fd] p-6 ring-1 ring-[#AF00E8]/15 sm:p-8">
              <h3 className="text-[22px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{GENAI.buildTitle}</h3>
              <TickList items={GENAI.build} className="mt-5" />
            </div>
            <div className="rounded-2xl bg-[#f1fbf9] p-6 ring-1 ring-[#0F9F94]/20 sm:p-8">
              <h3 className="text-[22px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{GENAI.reliableTitle}</h3>
              <TickList items={GENAI.reliable} className="mt-5" />
            </div>
          </div>
          <h3 id="options-heading" className={`mt-14 ${H3_LARGE}`} style={SERIF}>{GENAI.optionsTitle}</h3>
          <div className="mt-6">
            <ComparisonTable
              labelledBy="options-heading"
              headers={GENAI.optionsHeaders.map((label) => ({ label }))}
              rows={GENAI.options}
              minWidth="min-w-[900px]"
            />
          </div>
          <Note className="mt-6">{GENAI.optionsOutro}</Note>
        </div>
      </section>

      {/* ───────────── G. Machine learning ───────────── */}
      <section aria-labelledby="ml-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="ml-heading" eyebrow="Predictive intelligence">{ML.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ML.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ML.items.map((it) => (
              <li key={it.title} className="rounded-2xl border border-gray-100 bg-white p-6">
                <IconTile icon={ICONS[it.icon]} />
                <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600"><Rich text={it.text} /></p>
              </li>
            ))}
          </ul>
          <p className={`mt-8 max-w-4xl ${P}`}><Rich text={ML.outro} /></p>
        </div>
      </section>

      {/* ───────────── H. Computer vision and NLP ───────────── */}
      <section aria-labelledby="perception-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="perception-heading" eyebrow="Reading images and text">{PERCEPTION.title}</SectionHeading>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {PERCEPTION.groups.map((g) => (
              <div key={g.title} className="flex flex-col rounded-2xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[g.icon]} />
                  <h3 className="text-[22px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{g.title}</h3>
                </div>
                <TickList items={g.items} className="mt-5 flex-1" />
                <p className="mt-6 rounded-xl bg-white px-4 py-3 text-sm leading-relaxed text-gray-700 ring-1 ring-gray-100">
                  <span className="font-semibold text-[#1a1a1a]">Example business applications: </span>{g.examples}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── I. Business applications ───────────── */}
      <section aria-labelledby="use-cases-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="use-cases-heading" eyebrow="Where Python AI fits">{USE_CASES.title}</SectionHeading>
            <Note className="mt-5 italic">{USE_CASES.note}</Note>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="use-cases-heading"
              headers={USE_CASES.headers.map((label) => ({ label }))}
              rows={USE_CASES.rows}
              minWidth="min-w-[1100px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── J. Architecture ───────────── */}
      <section aria-labelledby="architecture-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="architecture-heading" eyebrow="A system, not a model">{ARCHITECTURE.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ARCHITECTURE.intro}</p>
          </div>
          <ol className="mt-10 grid gap-3 md:grid-cols-2">
            {ARCHITECTURE.layers.map((l, i) => (
              <li key={l.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-[#faf9f7] p-5">
                <span aria-hidden="true" className="text-[26px] font-bold leading-none text-transparent [-webkit-text-stroke:1.2px_#AF00E8]" style={SERIF}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-bold text-[#1a1a1a]">{l.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{l.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Note tone="sun" className="mt-6"><Rich text={ARCHITECTURE.note} /></Note>
        </div>
      </section>

      {/* ───────────── K. Security, privacy and responsible AI ───────────── */}
      <section aria-labelledby="responsible-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="responsible-heading" eyebrow="Designed for new and familiar risks" dark>{RESPONSIBLE.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{RESPONSIBLE.intro}</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {RESPONSIBLE.groups.map((g) => (
              <div key={g.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[g.icon]} dark size="sm" />
                  <h3 className="text-lg font-bold text-white">{g.title}</h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-gray-300 [&_strong]:text-white">
                      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
                      <span><Rich text={it} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.06] p-6 sm:p-7">
            <h3 className="text-lg font-bold text-white">{RESPONSIBLE.governanceTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-300">{RESPONSIBLE.governance}</p>
          </div>
        </div>
      </section>

      {/* ───────────── L. Modern software architecture ───────────── */}
      <section aria-labelledby="stack-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="stack-heading" eyebrow="Interface, workflows, intelligence">{STACK.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{STACK.intro}</p>
          </div>
          <ol className="mt-8 grid gap-3 md:grid-cols-3">
            {STACK.layers.map((l, i) => (
              <li key={l.name} className={`rounded-2xl p-5 text-sm leading-relaxed text-gray-700 ring-1 ${["bg-[#faf5fd] ring-[#AF00E8]/15", "bg-[#fffaeb] ring-[#E3A600]/25", "bg-[#f1fbf9] ring-[#0F9F94]/20"][i]}`}>
                <strong className="block text-base font-bold text-[#1a1a1a]">{l.name}</strong>
                <span className="mt-1 block">{l.text}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="stack-heading"
              headers={STACK.headers.map((label) => ({ label }))}
              rows={STACK.rows}
              minWidth="min-w-[640px]"
            />
          </div>
          <p className={`mt-6 max-w-4xl ${P}`}>{STACK.outro}</p>
        </div>
      </section>

      {/* ───────────── M. Why ClickMasters ───────────── */}
      <section aria-labelledby="why-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="AI engineering, put to work" dark>{WHY.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{WHY.intro}</p>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(WHY.items)} dark columns="sm:grid-cols-2 lg:grid-cols-4" />
          </div>
        </div>
      </section>

      {/* ───────────── N. Process ───────────── */}
      <ProcessGrid
        headingId="process-heading"
        eyebrow="Eleven stages, scaled to risk"
        title={PROCESS.title}
        intro={PROCESS.intro}
        columns="md:grid-cols-2 lg:grid-cols-4"
        steps={PROCESS.steps.map((s) => ({ title: s.title, rows: [{ label: "What happens", text: s.text }] }))}
        after={<p className="mt-8 text-sm italic text-gray-500">{PROCESS.outro}</p>}
      />

      {/* ───────────── O. FAQ ───────────── */}
      <FaqSection
        title="Python AI Development Services: Frequently Asked Questions"
        intro="Machine learning vs deep learning, LLMs, RAG, frameworks, integration with React and Node.js, and cost, answered plainly."
        faqs={FAQS}
      />

      {/* ───────────── P. Final CTA ───────────── */}
      <FinalCta
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Discuss Your AI Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our AI Development Services", href: "/services#ai-services" }}
      />
    </>
  );
}
