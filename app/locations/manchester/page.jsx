// /locations/manchester
// Content: ./content.ts. Same section components and visual language as /locations/london,
// with Manchester-specific content (manufacturing and integration focus). This real folder takes
// precedence over the app/locations/[slug] placeholder route; its nav status in
// app/config/navigation.ts is "live", so it is indexed and listed in the sitemap.
// Remote delivery only: no Manchester office, staff, clients or projects are claimed.
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine, RiInformationLine, RiMapPinLine, RiShieldCheckLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FaqSection, FinalCta, ProcessGrid, RichText, ServiceHero, faqPageJsonLd } from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  APPLICATIONS, CONTEXT, CRUMBS, EXAMPLE, FAQS, HERO, INTEGRATION, PATH, SECTORS, SEO, SERVICES, STEPS, WHY,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const DARK_LINK = "underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]";

function HeroFigure() {
  return (
    <ol className="space-y-3">
      {INTEGRATION.approaches.slice(0, 4).map((a, i) => (
        <li key={a.title} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3.5">
          <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#AF00E8] to-[#7c00c9] text-xs font-bold text-white">
            {i + 1}
          </span>
          <span>
            <span className="block text-sm font-semibold text-[#1a1a1a]">{a.title}</span>
            <span className="mt-0.5 block text-xs leading-relaxed text-gray-500">{a.text}</span>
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

export default function ManchesterPage() {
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
            <span>Part of our <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">UK-wide AI development service</Link>. No Manchester office is claimed.</span>
          </p>
        }
        figureLabel="How AI connects to your systems"
        figure={<HeroFigure />}
      />

      {/* Services */}
      <section aria-labelledby="services-heading" className="border-b border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="Services">AI development services for Manchester businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Each service is delivered remotely and explained in full on its own page. Many Manchester projects combine two or three of them, for example machine learning on production data, integrated with an ERP and surfaced through an automated workflow.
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
            <SectionHeading id="sectors-heading" eyebrow="Manchester sectors" dark>AI opportunities across Manchester&apos;s business sectors</SectionHeading>
            <p className="text-[15px] leading-relaxed text-gray-300">
              Greater Manchester combines a long engineering and manufacturing tradition with growing digital, professional services, health and education sectors. The challenges and opportunities below are typical cases, not descriptions of ClickMasters projects.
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
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Common challenge</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-300">{s.challenge}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">AI opportunity</p>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-gray-300">{s.ai}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-bold">Useful Manchester context</h3>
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

      {/* Applications */}
      <section aria-labelledby="applications-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="applications-heading" eyebrow="Applications">Practical AI applications</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Each of these depends on three things: data of good enough quality, testing on real cases before launch, and a clear point where people review or decide.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {APPLICATIONS.map((a) => (
              <li key={a.title} className="flex flex-col rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{a.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{a.text}</p>
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-white px-4 py-3 text-xs leading-relaxed text-gray-700 ring-1 ring-[#5EEAD4]/60">
                  <RiShieldCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F94]" />
                  <span><span className="font-bold uppercase tracking-wider text-[#0F9F94]">Keep in mind: </span>{a.note}</span>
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
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
          <div>
            <SectionHeading id="integration-heading" eyebrow="Integration">Connecting AI with existing business systems</SectionHeading>
            <p className={`mt-5 ${P}`}>{INTEGRATION.intro}</p>
            <p className={`mt-4 ${P}`}><RichText text={INTEGRATION.after} /></p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {INTEGRATION.approaches.map((a) => (
              <li key={a.title} className={`rounded-2xl border border-gray-100 bg-white p-5 ${a.title === "Custom connectors" ? "sm:col-span-2" : ""}`}>
                <h3 className="text-base font-bold text-[#1a1a1a]">{a.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Process"
        title="Our AI development process"
        intro="Six stages with a clear output and a decision point after each one."
        steps={STEPS}
        checkLabel="Avoids"
      />

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className="border-t border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why ClickMasters">Why choose ClickMasters?</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Good AI projects are mostly good software projects: clear requirements, careful integration and honest evaluation. That is where we put our effort.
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
            We work the same way <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">across the UK</Link>, including for businesses that also operate in <Link href="/locations/london" className="font-medium text-[#AF00E8] hover:underline">London</Link>.
          </p>
        </div>
      </section>

      <FaqSection
        title="Frequently asked questions"
        intro="About AI development for Manchester businesses and how we work remotely."
        faqs={FAQS}
      />

      <FinalCta
        title="Talk to us about"
        titleAccent="your AI project"
        body={{
          text: "Share the problem, the systems and data involved, and how you measure the process today. We will suggest a practical next step, from a feasibility check on sample data to [[link]].",
          link: { anchor: "custom AI development", href: "/services/ai-services/custom-ai-development" },
        }}
        bring={["The problem and who it affects", "Systems and data involved", "How you measure it today"]}
        primaryCta={{ label: "Get a free consultation", href: "/contact" }}
        secondaryCta={{ label: "All UK locations", href: "/locations" }}
      />
    </>
  );
}
