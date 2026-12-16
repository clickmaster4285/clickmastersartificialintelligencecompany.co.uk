// /locations/edinburgh
// Content: ./content.ts. Same section components and visual language as the other live city
// pages, with Edinburgh content (financial services, life sciences and tourism focus, use cases
// grouped by what they do, a readiness check and an integration "layers" view). This real folder
// takes precedence over the app/locations/[slug] placeholder route; its nav status in
// app/config/navigation.ts is "live", so it is indexed and listed in the sitemap.
// Remote delivery only: no Edinburgh office, branch, staff, clients or projects are claimed.
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine, RiInformationLine, RiMapPinLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FaqSection, FinalCta, ProcessGrid, RichText, ServiceHero, faqPageJsonLd } from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  CONTEXT, CRUMBS, EXAMPLE, FAQS, HERO, INTEGRATION, PATH, READINESS, SECTORS, SEO, SERVICES, STEPS, USE_CASE_GROUPS, WHY,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const DARK_LINK = "underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]";

function HeroFigure() {
  return (
    <div className="space-y-3">
      {READINESS.map((r) => (
        <div key={r.title} className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3.5">
          <RiCheckLine aria-hidden="true" className="h-5 w-5 shrink-0 text-[#AF00E8]" />
          <span className="text-sm font-semibold text-[#1a1a1a]">{r.title}</span>
        </div>
      ))}
      <p className="px-1 text-xs leading-relaxed text-gray-500">Checked on every project before anything goes live.</p>
    </div>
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

export default function EdinburghPage() {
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
            <span>Part of our <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">UK-wide AI development service</Link>. No Edinburgh office or branch is claimed.</span>
          </p>
        }
        figureLabel="Four checks before go-live"
        figure={<HeroFigure />}
      />

      {/* Services */}
      <section aria-labelledby="services-heading" className="border-b border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="Services">AI development services for Edinburgh businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Each service is delivered remotely and has its own page with more detail. If you are not sure which you need, strategy consulting is usually the right first conversation.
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
            <SectionHeading id="sectors-heading" eyebrow="Edinburgh sectors" dark>AI opportunities across Edinburgh&apos;s business sectors</SectionHeading>
            <p className="text-[15px] leading-relaxed text-gray-300">
              Edinburgh is Scotland&apos;s capital and a major centre for financial services, with strong technology, life sciences, university and tourism sectors. The examples below are typical cases, not descriptions of ClickMasters projects.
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
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">The challenge</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-300">{s.challenge}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">AI that could help</p>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-gray-300">{s.ai}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-bold">Edinburgh context</h3>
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
            <SectionHeading id="use-cases-heading" eyebrow="Use cases">Practical AI use cases for Edinburgh businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Most practical AI falls into three groups: understanding documents and data, answering and routing questions, and automating work across systems.
            </p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {USE_CASE_GROUPS.map((g) => (
              <div key={g.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7a1fa2]">{g.title}</p>
                <ul className="mt-4 space-y-5">
                  {g.items.map((u) => (
                    <li key={u.title}>
                      <h3 className="text-base font-bold text-[#1a1a1a]">{u.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{u.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h3 className="mt-14 text-xl font-bold text-[#1a1a1a]">Four things to get right on every use case</h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {READINESS.map((r, i) => (
              <li key={r.title} className="rounded-2xl border border-[#AF00E8]/15 bg-white p-6">
                <span aria-hidden="true" className="font-mono text-xs font-bold text-[#AF00E8]">0{i + 1}</span>
                <h4 className="mt-2 text-base font-bold text-[#1a1a1a]">{r.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{r.text}</p>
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
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <SectionHeading id="integration-heading" eyebrow="Integration">AI integration with existing business systems</SectionHeading>
              <p className={`mt-5 ${P}`}>{INTEGRATION.intro}</p>
              <p className={`mt-6 ${P}`}><RichText text={INTEGRATION.after} /></p>
            </div>
            <ol className="space-y-3">
              {INTEGRATION.layers.map((l, i) => (
                <li key={l.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#AF00E8] to-[#7c00c9] text-sm font-bold text-white">{i + 1}</span>
                  <div>
                    <h3 className="text-base font-bold text-[#1a1a1a]">{l.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{l.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Process"
        title="Our AI development process"
        intro="Six stages, each producing something you can review before committing to the next."
        steps={STEPS}
        checkLabel="Avoids"
      />

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className="border-t border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why ClickMasters">Why choose ClickMasters for AI development?</SectionHeading>
            <p className={`mt-5 ${P}`}>
              We start from your business requirements and build only what they justify, then make sure it fits your systems and keeps working once people rely on it.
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
            Working across Scotland and the rest of the UK? See <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">all the locations we serve</Link>, including <Link href="/locations/glasgow" className="font-medium text-[#AF00E8] hover:underline">Glasgow</Link>.
          </p>
        </div>
      </section>

      <FaqSection
        title="Frequently asked questions"
        intro="About AI development for Edinburgh organisations."
        faqs={FAQS}
      />

      <FinalCta
        title="Talk to us about"
        titleAccent="your AI project"
        body={{
          text: "Share the problem, the systems and data involved, and any deadlines or privacy constraints. We will suggest a practical next step, from a feasibility check on sample data to scoped [[link]].",
          link: { anchor: "custom AI development", href: "/services/ai-services/custom-ai-development" },
        }}
        bring={["The problem and how it is measured", "Systems and data involved", "Privacy or regulatory constraints"]}
        primaryCta={{ label: "Get a free consultation", href: "/contact" }}
        secondaryCta={{ label: "All UK locations", href: "/locations" }}
      />
    </>
  );
}
