// /locations/london
// Content: ./content.ts. Built from the shared service-page sections. This real folder takes
// precedence over the app/locations/[slug] placeholder route; its nav status in
// app/config/navigation.ts is "live", so it is indexed and listed in the sitemap.
// Remote delivery only: no London office, staff, clients or projects are claimed.
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine, RiMapPinLine, RiShieldCheckLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FaqSection, FinalCta, ProcessGrid, RichText, ServiceHero, faqPageJsonLd } from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  CRUMBS, FAQS, FCA_AI, FCA_DUTY, HERO, LIMITS, LONDON_DATASTORE, PATH, SECTORS, SEO, SERVICES, STEPS, USE_CASES, WHY,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";

function HeroFigure() {
  const facts = [
    ["Delivery", "Remote: video calls, shared project board, sprint reviews"],
    ["Coverage", "London and the rest of the UK, same team and process"],
    ["Data", "Designed with UK GDPR in mind; UK cloud hosting where needed"],
    ["Start", "Discovery call, feasibility check or strategy session"],
  ];
  return (
    <dl className="space-y-3">
      {facts.map(([k, v]) => (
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

export default function LondonPage() {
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
        secondaryCta={{ label: "Custom AI development", href: "/services/aiservices/custom-ai-development" }}
        afterCtas={
          <p className="mt-5 flex items-center gap-2 text-sm text-gray-500">
            <RiMapPinLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
            <span>Part of our <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">UK-wide AI development service</Link>. No London office is claimed.</span>
          </p>
        }
        figureLabel="Working with London businesses"
        figure={<HeroFigure />}
      />

      {/* Services */}
      <section aria-labelledby="services-heading" className="border-b border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="Services">AI development services for London businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              London organisations rarely need &quot;an AI&quot;. They need a specific task done faster or more reliably, inside systems they already depend on. These are the services we offer, each delivered remotely and each linked to a page that explains it in full. If you are not sure where to start, <Link href="/services/aiservices/ai-consulting-strategy" className="font-medium text-[#AF00E8] hover:underline">AI strategy consulting</Link> helps you choose.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => <LinkCard key={s.title} {...s} />)}
          </ul>
        </div>
      </section>

      {/* Business environment */}
      <section aria-labelledby="environment-heading" className="bg-[#0d0a12] py-16 text-white lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <SectionHeading id="environment-heading" eyebrow="London context" dark>AI solutions for London&apos;s business environment</SectionHeading>
            <p className="text-[15px] leading-relaxed text-gray-300">
              London&apos;s economy is weighted towards services: finance, law and consulting, technology, retail, property, healthcare and education, supported by dense logistics. The examples below are illustrative: typical challenges and where AI can help, not descriptions of ClickMasters projects.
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
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Typical challenge</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-300">{s.challenge}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Where AI can help</p>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-gray-300">{s.ai}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-bold">London factors worth planning for</h3>
            <ul className="mt-4 grid gap-4 text-sm leading-relaxed text-gray-300 lg:grid-cols-3">
              <li>
                <span className="font-semibold text-white">Regulated firms.</span> Many London financial and legal firms answer to UK-wide regulators. The FCA has said it oversees firms&apos; use of AI through its existing rules, such as the <a href={FCA_DUTY} className="underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]">Consumer Duty</a>, rather than separate AI rules (see its <a href={FCA_AI} className="underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]">AI update</a>). Design for explainability and audit from the start.
              </li>
              <li>
                <span className="font-semibold text-white">Open city data.</span> The Greater London Authority publishes datasets on the <a href={LONDON_DATASTORE} className="underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]">London Datastore</a>, which can enrich property, planning or operations analysis alongside your own data, subject to each dataset&apos;s licence.
              </li>
              <li>
                <span className="font-semibold text-white">Urban operations.</span> Fleets working in London deal with the ULEZ, the Congestion Charge and tight delivery windows. Planning and scheduling tools need those constraints as rules, not as something a model is expected to know.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section aria-labelledby="use-cases-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="use-cases-heading" eyebrow="Use cases">Practical AI use cases</SectionHeading>
            <p className={`mt-5 ${P}`}>
              These are realistic starting points for most organisations: each has a clear task, outputs that can be checked, and a defined place for human judgement.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {USE_CASES.map((u) => (
              <li key={u.title} className="flex flex-col rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{u.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{u.text}</p>
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-white px-4 py-3 text-xs leading-relaxed text-gray-700 ring-1 ring-[#5EEAD4]/60">
                  <RiShieldCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F94]" />
                  <span><span className="font-bold uppercase tracking-wider text-[#0F9F94]">Oversight: </span>{u.oversight}</span>
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-10 max-w-4xl rounded-2xl bg-[#faf5fd] p-6 text-sm leading-relaxed text-[#4b1d63] ring-1 ring-[#AF00E8]/15">
            <p><span className="font-semibold">Limitations, security and oversight.</span> {LIMITS}</p>
            <p className="mt-3">
              <RichText text="For the detail, see our [AI integration planning guide](/resources/guides/ai-integration-planning-guide) and our article on [AI integration with ERP, CRM and existing software](/resources/blog/ai-integration-for-businesses-erp-crm)." />
            </p>
          </div>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Process"
        title="Our AI development process"
        intro="Six stages, each with a clear output, so you can decide at every step whether to continue, change course or stop."
        steps={STEPS}
        faint
        checkLabel="Risk reduced"
      />

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why ClickMasters">Why choose ClickMasters for AI development?</SectionHeading>
            <p className={`mt-5 ${P}`}>
              We focus on practical delivery: understanding the business requirement, building and integrating the software properly, and being open about progress and limitations.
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
            Not in London? We work the same way <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">across the UK</Link>.
          </p>
        </div>
      </section>

      <FaqSection
        title="Frequently asked questions"
        intro="About working with ClickMasters on AI development from London."
        faqs={FAQS}
      />

      <FinalCta
        title="Start your AI project"
        titleAccent="with a clear first step"
        body={{
          text: "Tell us about the problem you want to solve, the systems and data involved, and any deadlines. We will suggest a practical next step, whether that is a discovery call, a feasibility check on sample data or [[link]].",
          link: { anchor: "an AI strategy session", href: "/services/aiservices/ai-consulting-strategy" },
        }}
        bring={["The problem and who it affects", "The systems and data involved", "Any deadlines or constraints"]}
        primaryCta={{ label: "Get a free consultation", href: "/contact" }}
        secondaryCta={{ label: "All UK locations", href: "/locations" }}
      />
    </>
  );
}
