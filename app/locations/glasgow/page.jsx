// /locations/glasgow
// Content: ./content.ts. Same section components and visual language as the other live city
// pages, with Glasgow and Scotland content (engineering and energy focus, a use-case table of
// data, testing and oversight, and an integration decision guide). This real folder takes
// precedence over the app/locations/[slug] placeholder route; its nav status in
// app/config/navigation.ts is "live", so it is indexed and listed in the sitemap.
// Remote delivery only: no Glasgow office, branch, staff, clients or projects are claimed.
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine, RiInformationLine, RiMapPinLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import {
  CheckCard, ComparisonTable, FaqSection, FinalCta, ProcessGrid, RichText, ServiceHero, faqPageJsonLd,
} from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  CONTEXT, CRUMBS, EXAMPLE, FAQS, HERO, INTEGRATION, PATH, SECTORS, SEO, SERVICES, STEPS, USE_CASE_TABLE, WHY,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const DARK_LINK = "underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]";

function HeroFigure() {
  const stages = [
    ["Your data", "Checked for quality, access and permissions"],
    ["Tested on real cases", "Against acceptance criteria agreed up front"],
    ["Connected to your systems", "ERP, CRM and databases via APIs or middleware"],
    ["Overseen by people", "Approval for sensitive or uncertain results"],
  ];
  return (
    <ol className="relative space-y-3 before:absolute before:bottom-6 before:left-[13px] before:top-6 before:w-px before:bg-[#AF00E8]/25">
      {stages.map(([k, v]) => (
        <li key={k} className="relative flex gap-3 rounded-xl border border-gray-100 bg-white p-3.5">
          <span aria-hidden="true" className="relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#AF00E8] text-white">
            <RiCheckLine className="h-3.5 w-3.5" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-[#1a1a1a]">{k}</span>
            <span className="mt-0.5 block text-xs leading-relaxed text-gray-500">{v}</span>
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

export default function GlasgowPage() {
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
        secondaryCta={{ label: "Custom AI development", href: "/services/ai-services/custom-ai-development" }}
        afterCtas={
          <p className="mt-5 flex items-center gap-2 text-sm text-gray-500">
            <RiMapPinLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
            <span>Part of our <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">UK-wide AI development service</Link>. No Glasgow office or branch is claimed.</span>
          </p>
        }
        figureLabel="How we take AI from idea to use"
        figure={<HeroFigure />}
      />

      {/* Services */}
      <section aria-labelledby="services-heading" className="border-b border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="Services">AI development services for Glasgow businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Every service is delivered remotely and has its own page with more detail. Many organisations combine two or three, for example strategy to choose the use case, then development and integration to deliver it.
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
            <SectionHeading id="sectors-heading" eyebrow="Glasgow sectors" dark>AI opportunities across Glasgow&apos;s business sectors</SectionHeading>
            <p className="text-[15px] leading-relaxed text-gray-300">
              Glasgow is Scotland&apos;s largest city, with a long engineering heritage, a significant financial and professional services base, growing energy and technology sectors, and major universities. The examples below are typical cases, not descriptions of ClickMasters projects.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((s) => (
              <li key={s.title} className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-[#AF00E8]/50 hover:bg-white/[0.07]">
                <h3 className="text-lg font-bold">
                  {s.href ? (
                    <Link href={s.href} className="after:absolute after:inset-0 after:rounded-2xl group-hover:text-[#e9c2ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                      {s.title}
                    </Link>
                  ) : s.title}
                </h3>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Challenge</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-300">{s.challenge}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Where AI can help</p>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-gray-300">{s.ai}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-bold">Glasgow and Scotland context</h3>
            <ul className="mt-4 grid gap-5 text-sm leading-relaxed text-gray-300 lg:grid-cols-2">
              {CONTEXT.map((c) => (
                <li key={c.title}>
                  <span className="font-semibold text-white">{c.title}.</span> {c.text}
                  {c.links.map((l, i) => (
                    <span key={l.href}>{i ? " · " : " "}<a href={l.href} className={DARK_LINK}>{l.label}</a></span>
                  ))}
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
            <SectionHeading id="use-cases-heading" eyebrow="Use cases">Practical AI use cases for Glasgow businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              The table shows, for each use case, the data it relies on, how it should be tested before going live and where people stay involved.
            </p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="use-cases-heading"
              headers={USE_CASE_TABLE.headers.map((label) => ({ label }))}
              rows={USE_CASE_TABLE.rows}
              minWidth="min-w-[960px]"
            />
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>{USE_CASE_TABLE.note}</p>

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
            <SectionHeading id="integration-heading" eyebrow="Integration">AI integration with existing business systems</SectionHeading>
            <p className={`mt-5 ${P}`}>{INTEGRATION.intro}</p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
              {INTEGRATION.decisions.map((d) => (
                <li key={d.approach} className="rounded-2xl border border-gray-100 bg-white p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">When</p>
                  <p className="mt-1 text-sm text-gray-700">{d.when}</p>
                  <h3 className="mt-4 text-lg font-bold text-[#AF00E8]">{d.approach}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{d.note}</p>
                </li>
              ))}
            </ul>
            <CheckCard title="Whichever approach you use" items={INTEGRATION.controls} tone="teal" />
          </div>
          <p className={`mt-8 max-w-3xl ${P}`}><RichText text={INTEGRATION.after} /></p>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Process"
        title="Our AI development process"
        intro="Six stages with a clear result at each, so you can decide with evidence whether to continue."
        steps={STEPS}
        checkLabel="Reduces"
      />

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className="border-t border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why ClickMasters">Why choose ClickMasters for AI development?</SectionHeading>
            <p className={`mt-5 ${P}`}>
              We build AI to be used in day-to-day operations: grounded in your data, connected to your systems and tested before anyone relies on it.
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
            We work the same way with <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">businesses throughout the UK</Link>.
          </p>
        </div>
      </section>

      <FaqSection
        title="Frequently asked questions"
        intro="About AI development for Glasgow and Scottish organisations."
        faqs={FAQS}
      />

      <FinalCta
        title="Start your AI project"
        titleAccent="with a clear plan"
        body={{
          text: "Tell us about the problem, the systems and data involved, and any deadlines. We will suggest a practical next step, from a feasibility check on sample data to scoped [[link]].",
          link: { anchor: "custom AI development", href: "/services/ai-services/custom-ai-development" },
        }}
        bring={["The problem and how it is measured", "Systems and data involved", "Deadlines or constraints"]}
        primaryCta={{ label: "Get a free consultation", href: "/contact" }}
        secondaryCta={{ label: "All UK locations", href: "/locations" }}
      />
    </>
  );
}
