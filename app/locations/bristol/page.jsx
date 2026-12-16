// /locations/bristol
// Content: ./content.ts. Same section components and visual language as the other live city
// pages, with Bristol content (technology, aerospace and creative focus, a "pilot, prove, scale"
// hero, a good-fit / not-a-good-fit use-case table and a system-by-system integration view). This
// real folder takes precedence over the app/locations/[slug] placeholder route; its nav status in
// app/config/navigation.ts is "live", so it is indexed and listed in the sitemap.
// Remote delivery only: no Bristol office, branch, staff, clients or projects are claimed.
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine, RiInformationLine, RiMapPinLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import {
  ComparisonTable, FaqSection, FinalCta, ProcessGrid, RichText, ServiceHero, faqPageJsonLd,
} from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  CONTEXT, CRUMBS, EXAMPLE, FAQS, HERO, HERO_STAGES, INTEGRATION, PATH, SECTORS, SEO, SERVICES, STEPS, USE_CASE_TABLE, WHY,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const DARK_LINK = "underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]";

function HeroFigure() {
  return (
    <ol className="space-y-3">
      {HERO_STAGES.map((s, i) => (
        <li key={s.title} className="rounded-xl border border-gray-100 bg-white p-4">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="font-mono text-xs font-bold text-[#AF00E8]">0{i + 1}</span>
            <span className="text-sm font-semibold text-[#1a1a1a]">{s.title}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-gray-500">{s.text}</p>
          <div aria-hidden="true" className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full rounded-full bg-gradient-to-r from-[#AF00E8] to-[#7c00c9]" style={{ width: `${(i + 1) * 33.3}%` }} />
          </div>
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

export default function BristolPage() {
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
            <span>Part of our <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">UK-wide AI development service</Link>. No Bristol office or branch is claimed.</span>
          </p>
        }
        figureLabel="Pilot, prove, then scale"
        figure={<HeroFigure />}
      />

      {/* Services */}
      <section aria-labelledby="services-heading" className="border-b border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="Services">AI development services for Bristol businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              We work remotely, and every service below links to a full description. In practice most Bristol projects begin as one pilot that draws on two or three of them, typically development, integration and automation together.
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
            <SectionHeading id="sectors-heading" eyebrow="Bristol sectors" dark>AI opportunities across Bristol&apos;s business sectors</SectionHeading>
            <p className="text-[15px] leading-relaxed text-gray-300">
              Bristol and the wider West of England combine a strong technology and creative scene with aerospace, engineering and advanced manufacturing, alongside professional services, health and retail. The examples below are typical cases, not descriptions of ClickMasters projects.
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
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Possible AI applications</p>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-gray-300">{s.ai}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-bold">Bristol context</h3>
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
            <SectionHeading id="use-cases-heading" eyebrow="Use cases">Practical AI use cases for Bristol businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Knowing when a use case does not fit is as useful as knowing when it does. The table sets out both, with the human oversight each one needs.
            </p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="use-cases-heading"
              headers={USE_CASE_TABLE.headers.map((label, i) => ({ label, ...(i === 1 && { dot: "#0F9F94" }), ...(i === 2 && { dot: "#E85D75" }) }))}
              rows={USE_CASE_TABLE.rows}
              minWidth="min-w-[900px]"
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
            <SectionHeading id="integration-heading" eyebrow="Integration">Integrating AI with existing business software</SectionHeading>
            <p className={`mt-5 ${P}`}>{INTEGRATION.intro}</p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INTEGRATION.systems.map((s) => (
              <li key={s.title} className="rounded-2xl border border-gray-100 bg-white p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{s.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl bg-[#1a1022] p-6 text-white sm:p-8">
            <h3 className="text-lg font-bold">Building blocks we use</h3>
            <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {INTEGRATION.techniques.map((t) => (
                <div key={t.title} className="flex gap-2.5">
                  <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#e9c2ff]" />
                  <div>
                    <dt className="text-sm font-semibold">{t.title}</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-gray-300">{t.text}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <p className={`mt-8 max-w-3xl ${P}`}><RichText text={INTEGRATION.after} /></p>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Process"
        title="Our AI development process"
        intro="Six stages that take a pilot from idea to proven system, with a decision point at each."
        steps={STEPS}
        checkLabel="Prevents"
      />

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className="border-t border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why ClickMasters">Why choose ClickMasters for AI development?</SectionHeading>
            <p className={`mt-5 ${P}`}>
              We build AI as working software: scoped from your requirements, connected to the tools you already run, and proven in a pilot before it grows.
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
            The same team and process serve <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">organisations across the UK</Link>.
          </p>
        </div>
      </section>

      <FaqSection
        title="Frequently asked questions"
        intro="About AI development for Bristol organisations."
        faqs={FAQS}
      />

      <FinalCta
        title="Plan your first"
        titleAccent="AI pilot"
        body={{
          text: "Describe what you would like a pilot to achieve and the tools your team relies on. We will come back with a proposed scope, whether that is a quick test on sample data, a focused pilot or full [[link]].",
          link: { anchor: "custom AI development", href: "/services/ai-services/custom-ai-development" },
        }}
        bring={["What success would look like", "The tools and data your team uses", "Timescales and budget range"]}
        primaryCta={{ label: "Get a free consultation", href: "/contact" }}
        secondaryCta={{ label: "All UK locations", href: "/locations" }}
      />
    </>
  );
}
