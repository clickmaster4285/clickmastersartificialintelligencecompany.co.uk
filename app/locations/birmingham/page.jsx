// /locations/birmingham
// Content: ./content.ts. Same section components and visual language as the other live city
// pages, with Birmingham and West Midlands content (automotive, quality inspection, supply
// chain). This real folder takes precedence over the app/locations/[slug] placeholder route; its
// nav status in app/config/navigation.ts is "live", so it is indexed and listed in the sitemap.
// Remote delivery only: no Birmingham office, staff, clients or projects are claimed.
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine, RiDatabase2Line, RiInformationLine, RiMapPinLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FaqSection, FinalCta, ProcessGrid, RichText, ServiceHero, faqPageJsonLd } from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  CONTEXT, CRUMBS, EXAMPLE, FAQS, HERO, INTEGRATION, PATH, SECTORS, SEO, SERVICES, STEPS, SUITABILITY, USE_CASES, WHY,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const DARK_LINK = "underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]";

function HeroFigure() {
  const items = [
    ["Shop floor", "Predictive maintenance, visual inspection, production forecasting"],
    ["Supply chain", "Demand forecasting, booking and document automation"],
    ["Office", "Document extraction, customer support, reporting"],
    ["Systems", "Connected to your ERP, CRM and databases with permissions and approval"],
  ];
  return (
    <dl className="space-y-3">
      {items.map(([k, v]) => (
        <div key={k} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3.5">
          <RiCheckLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />
          <div>
            <dt className="text-sm font-semibold text-[#1a1a1a]">{k}</dt>
            <dd className="mt-0.5 text-xs leading-relaxed text-gray-500">{v}</dd>
          </div>
        </div>
      ))}
    </dl>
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

export default function BirminghamPage() {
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
            <span>Part of our <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">UK-wide AI development service</Link>. No Birmingham office is claimed.</span>
          </p>
        }
        figureLabel="Where AI helps West Midlands firms"
        figure={<HeroFigure />}
      />

      {/* Services */}
      <section aria-labelledby="services-heading" className="border-b border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="Services">AI development services for Birmingham businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              We deliver every service remotely, and each has its own page with the detail. Birmingham projects often start with one focused problem, such as forecasting or document handling, and grow from there once the first result is proven.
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
            <SectionHeading id="sectors-heading" eyebrow="Birmingham sectors" dark>AI opportunities across Birmingham&apos;s business sectors</SectionHeading>
            <p className="text-[15px] leading-relaxed text-gray-300">
              Birmingham sits at the centre of the West Midlands&apos; manufacturing and automotive supply chain and the UK&apos;s road and rail network, alongside a large professional services, health and education base. The examples below are typical cases, not descriptions of ClickMasters projects.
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
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Operational challenge</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-300">{s.challenge}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Potential AI application</p>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-gray-300">{s.ai}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-bold">West Midlands context</h3>
            <ul className="mt-4 grid gap-5 text-sm leading-relaxed text-gray-300 lg:grid-cols-3">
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
            <SectionHeading id="use-cases-heading" eyebrow="Use cases">Practical AI use cases for Birmingham businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>{SUITABILITY}</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {USE_CASES.map((u) => (
              <li key={u.title} className="group relative flex flex-col rounded-2xl border border-gray-100 bg-[#faf9f7] p-6 transition-colors hover:border-[#AF00E8]/30">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  <Link href={u.href} className="after:absolute after:inset-0 after:rounded-2xl group-hover:text-[#AF00E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]">
                    {u.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{u.text}</p>
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-white px-4 py-3 text-xs leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
                  <RiDatabase2Line aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                  <span><span className="font-bold uppercase tracking-wider text-[#7a1fa2]">Data needed: </span>{u.data}</span>
                </p>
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
            <SectionHeading id="integration-heading" eyebrow="Integration">Integrating AI with existing business systems</SectionHeading>
            <p className={`mt-5 ${P}`}>{INTEGRATION.intro}</p>
          </div>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INTEGRATION.flow.map((f, i) => (
              <li key={f.title} className="rounded-2xl border border-gray-100 bg-white p-6">
                <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#AF00E8] to-[#7c00c9] text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{f.text}</p>
              </li>
            ))}
          </ol>
          <p className={`mt-8 max-w-3xl ${P}`}><RichText text={INTEGRATION.after} /></p>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Process"
        title="Our AI development process"
        intro="Six stages, each ending with something you can review and a decision about what happens next."
        steps={STEPS}
        checkLabel="Prevents"
      />

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className="border-t border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why ClickMasters">Why choose ClickMasters for AI development?</SectionHeading>
            <p className={`mt-5 ${P}`}>
              We treat AI as part of your software and operations, not a separate experiment: it has to fit your systems, meet agreed requirements and keep working after launch.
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
            Operating in more than one region? The same team and process apply <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">across all our UK locations</Link>.
          </p>
        </div>
      </section>

      <FaqSection
        title="Frequently asked questions"
        intro="About AI development for Birmingham and West Midlands businesses."
        faqs={FAQS}
      />

      <FinalCta
        title="Plan your AI project"
        titleAccent="with us"
        body={{
          text: "Tell us about the problem, the systems and data involved, and any deadlines. We will propose a practical next step, from a feasibility check on sample data to a scoped [[link]] project.",
          link: { anchor: "custom AI development", href: "/services/ai-services/custom-ai-development" },
        }}
        bring={["The problem and how you measure it", "Systems and data involved", "Deadlines or constraints"]}
        primaryCta={{ label: "Get a free consultation", href: "/contact" }}
        secondaryCta={{ label: "All UK locations", href: "/locations" }}
      />
    </>
  );
}
