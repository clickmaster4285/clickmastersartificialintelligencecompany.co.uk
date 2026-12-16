// /locations/leeds
// Content: ./content.ts. Same section components and visual language as the other live city
// pages, with Leeds content (professional services and data focus, a "do you need custom AI?"
// comparison table and integration checklists). This real folder takes precedence over the
// app/locations/[slug] placeholder route; its nav status in app/config/navigation.ts is "live",
// so it is indexed and listed in the sitemap.
// Remote delivery only: no Leeds office, branch, staff, clients or projects are claimed.
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine, RiInformationLine, RiMapPinLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import {
  CheckCard, ComparisonTable, FaqSection, FinalCta, ProcessGrid, RichText, ServiceHero, faqPageJsonLd,
} from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  CONTEXT, CRUMBS, EXAMPLE, FAQS, HERO, INTEGRATION, OPTIONS_TABLE, PATH, SECTORS, SEO, SERVICES, STEPS, USE_CASES, WHY,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const DARK_LINK = "underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]";

function HeroFigure() {
  const steps = [
    ["Is AI the right answer?", "Some tasks need a rule, a report or an existing tool instead"],
    ["Which option fits?", "Existing tool, integrated model or custom solution"],
    ["Is the data ready?", "Quality, access and permissions checked on real samples"],
    ["Who reviews outputs?", "Human approval designed in from the start"],
  ];
  return (
    <ol className="space-y-3">
      {steps.map(([q, a], i) => (
        <li key={q} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3.5">
          <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#AF00E8] to-[#7c00c9] text-xs font-bold text-white">
            {i + 1}
          </span>
          <span>
            <span className="block text-sm font-semibold text-[#1a1a1a]">{q}</span>
            <span className="mt-0.5 block text-xs leading-relaxed text-gray-500">{a}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function LinkCard({ title, href, text }) {
  return (
    <li className="group relative flex flex-col rounded-2xl border border-gray-100 bg-white p-6 transition-colors hover:border-[#AF00E8]/30 hover:bg-[#faf5fd]">
      <h3 className="text-lg font-bold text-[#1a1a1a]">
        <Link href={href} className="after:absolute after:inset-0 after:rounded-2xl group-hover:text-[#AF00E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]">
          {title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{text}</p>
      <RiArrowRightLine aria-hidden="true" className="mt-4 h-4 w-4 text-[#AF00E8] transition-transform group-hover:translate-x-1" />
    </li>
  );
}

export default function LeedsPage() {
  return (
    <>
      <JsonLd data={detailPageJsonLd({ path: PATH, name: SEO.title, description: SEO.description, crumbs: CRUMBS })} />
      <JsonLd data={faqPageJsonLd(FAQS)} />

      <ServiceHero
        crumbs={CRUMBS.map((c) => ({ name: c.name, href: c.path }))}
        eyebrow={HERO.eyebrow}
        title={HERO.title}
        titleAccent={HERO.titleAccent}
        lead={HERO.lead}
        audience={HERO.audience}
        primaryCta={{ label: "Discuss your AI project", href: "/contact" }}
        secondaryCta={{ label: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy" }}
        afterCtas={
          <p className="mt-5 flex items-center gap-2 text-sm text-gray-500">
            <RiMapPinLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
            <span>Part of our <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">UK-wide AI development service</Link>. No Leeds office or branch is claimed.</span>
          </p>
        }
        figureLabel="Four questions we answer first"
        figure={<HeroFigure />}
      />

      {/* Services */}
      <section aria-labelledby="services-heading" className="border-b border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="Services">AI development services for Leeds businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              All of these are delivered remotely, and each links to a page with the full detail. Which one you need depends on the problem; the comparison further down helps you decide whether a custom build is warranted at all.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => <LinkCard key={s.title} {...s} />)}
          </ul>
        </div>
      </section>

      {/* Sectors */}
      <section aria-labelledby="sectors-heading" className="bg-[#0d0a12] py-16 text-white lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <SectionHeading id="sectors-heading" eyebrow="Leeds sectors" dark>AI opportunities across Leeds&apos; business sectors</SectionHeading>
            <p className="text-[15px] leading-relaxed text-gray-300">
              Leeds is one of the largest centres for financial and legal services outside London, with significant health, digital, education, retail and manufacturing activity across West Yorkshire. The examples below are typical cases, not descriptions of ClickMasters projects.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((s) => (
              <li key={s.title} className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-[#AF00E8]/50 hover:bg-white/[0.07]">
                <h3 className="text-lg font-bold">
                  <Link href={s.href} className="after:absolute after:inset-0 after:rounded-2xl group-hover:text-[#e9c2ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Business challenge</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-300">{s.challenge}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Relevant AI</p>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-gray-300">{s.ai}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-bold">Leeds data context</h3>
            <ul className="mt-4 grid gap-5 text-sm leading-relaxed text-gray-300 lg:grid-cols-2">
              {CONTEXT.map((c) => (
                <li key={c.title}>
                  <span className="font-semibold text-white">{c.title}.</span> {c.text}{" "}
                  <a href={c.link.href} className={DARK_LINK}>{c.link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section aria-labelledby="use-cases-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="use-cases-heading" eyebrow="Use cases">Practical AI use cases for Leeds businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Each use case below shows where outputs are validated automatically and where a person reviews them. Both are needed: validation catches the predictable errors, people catch the rest.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {USE_CASES.map((u) => (
              <li key={u.title} className="flex flex-col rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{u.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{u.text}</p>
                <dl className="mt-4 space-y-2 rounded-xl bg-white p-4 text-xs leading-relaxed text-gray-700 ring-1 ring-gray-100">
                  <div><dt className="inline font-bold uppercase tracking-wider text-[#7a1fa2]">Validation: </dt><dd className="inline">{u.validation}</dd></div>
                  <div><dt className="inline font-bold uppercase tracking-wider text-[#0F9F94]">Human review: </dt><dd className="inline">{u.review}</dd></div>
                </dl>
              </li>
            ))}
          </ul>

          <div className="mt-10 max-w-4xl rounded-2xl bg-[#faf5fd] p-6 ring-1 ring-[#AF00E8]/15 sm:p-8">
            <h3 className="flex items-start gap-2 text-lg font-bold text-[#1a1a1a]">
              <RiInformationLine aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#AF00E8]" />
              {EXAMPLE.title}
            </h3>
            <p className="mt-2 text-sm font-semibold text-[#4b1d63]">{EXAMPLE.intro}</p>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-gray-700">
              {EXAMPLE.points.map((p) => <li key={p.slice(0, 32)}>{p}</li>)}
            </ol>
          </div>
        </div>
      </section>

      {/* Integration */}
      <section aria-labelledby="integration-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="integration-heading" eyebrow="Integration">Integrating AI with existing business software</SectionHeading>
            <p className={`mt-5 ${P}`}>{INTEGRATION.intro}</p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <CheckCard title="Integration approaches" items={INTEGRATION.approaches} tone="purple" />
            <CheckCard title="Controls every integration needs" items={INTEGRATION.controls} tone="teal" />
          </div>

          <h3 id="options-table" className="mt-14 text-xl font-bold text-[#1a1a1a]">Do you need a custom AI system?</h3>
          <p className={`mt-3 max-w-3xl ${P}`}>{OPTIONS_TABLE.note}</p>
          <div className="mt-6">
            <ComparisonTable
              labelledBy="options-table"
              headers={OPTIONS_TABLE.headers.map((label, i) => ({ label: label || "Compare", ...(i === 3 && { dot: "#AF00E8" }) }))}
              rows={OPTIONS_TABLE.rows}
            />
          </div>
          <p className={`mt-8 max-w-3xl ${P}`}><RichText text={INTEGRATION.after} /></p>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Process"
        title="Our AI development process"
        intro="Six stages, each with a clear outcome and a point at which you decide whether to continue."
        steps={STEPS}
        checkLabel="Guards against"
      />

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className="border-t border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why ClickMasters">Why choose ClickMasters for AI development?</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Our aim is AI that earns its place in your business: chosen for a clear reason, planned around your systems and implemented with the controls your clients and regulators would expect.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w) => (
              <li key={w.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
                <h3 className="flex items-start gap-2.5 text-lg font-bold text-[#1a1a1a]">
                  <span aria-hidden="true" className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f7effa] text-[#AF00E8]">
                    <RiCheckLine className="h-3.5 w-3.5" />
                  </span>
                  {w.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{w.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-gray-600">
            The same team and process serve <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">businesses across the UK</Link>.
          </p>
        </div>
      </section>

      <FaqSection
        title="Frequently asked questions"
        intro="About AI development for Leeds organisations and how we work remotely."
        faqs={FAQS}
      />

      <FinalCta
        title="Discuss an AI solution"
        titleAccent="for your business"
        body={{
          text: "Share the problem, the systems and data involved, and any deadlines. We will suggest a practical next step, whether that is a discovery call, a feasibility check on sample data or [[link]].",
          link: { anchor: "custom AI development", href: "/services/ai-services/custom-ai-development" },
        }}
        bring={["The problem and who it affects", "Systems and data involved", "Any deadlines or obligations"]}
        primaryCta={{ label: "Get a free consultation", href: "/contact" }}
        secondaryCta={{ label: "All UK locations", href: "/locations" }}
      />
    </>
  );
}
