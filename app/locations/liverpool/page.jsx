// /locations/liverpool
// Content: ./content.ts. Same section components and visual language as the other live city
// pages, with Liverpool content (six sector cards with specific applications, structured use
// cases, an integration "connections and safeguards" layout). This real folder takes precedence
// over the app/locations/[slug] placeholder route; its nav status in app/config/navigation.ts is
// "live", so it is indexed and listed in the sitemap.
// Remote delivery only: no Liverpool office, branch, staff, clients or projects are claimed.
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine, RiInformationLine, RiMapPinLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FaqSection, FinalCta, ProcessGrid, RichText, ServiceHero, faqPageJsonLd } from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  CONTEXT, CRUMBS, EXAMPLE, FAQS, HERO, INTEGRATION, PATH, SECTORS, SEO, SERVICES, START_OPTIONS, STEPS, USE_CASES, WHY,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const DARK_LINK = "underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]";

const CASE_FIELDS = [
  ["problem", "Business problem"],
  ["approach", "Possible AI approach"],
  ["data", "Data and integrations"],
  ["review", "Human review"],
  ["value", "Potential value"],
];

function HeroFigure() {
  return (
    <ul className="space-y-3">
      {START_OPTIONS.map((o) => (
        <li key={o.title} className="rounded-xl border border-gray-100 bg-white p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-[#1a1a1a]">
            <RiArrowRightLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
            {o.title}
          </p>
          <p className="mt-1 pl-6 text-xs leading-relaxed text-gray-500">{o.text}</p>
        </li>
      ))}
    </ul>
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

export default function LiverpoolPage() {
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
            <span>Part of our <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">UK-wide AI development service</Link>. No Liverpool office or branch is claimed.</span>
          </p>
        }
        figureLabel="Three ways to start"
        figure={<HeroFigure />}
      />

      {/* Services */}
      <section aria-labelledby="services-heading" className="border-b border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="Services">AI development services for Liverpool businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Eight services, one remote team. Follow any card for the full scope; if you are unsure where to begin, the strategy consultation is designed for exactly that.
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
            <SectionHeading id="sectors-heading" eyebrow="Liverpool sectors" dark>AI solutions for Liverpool&apos;s key business sectors</SectionHeading>
            <p className="text-[15px] leading-relaxed text-gray-300">
              The Liverpool City Region combines one of the UK&apos;s major ports with recognised strengths in health and life sciences, advanced manufacturing, digital and creative industries, professional services and clean energy. The applications below are typical examples, not ClickMasters projects.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((s) => (
              <li key={s.title} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="text-lg font-bold">
                  {s.href ? (
                    <Link href={s.href} className="hover:text-[#e9c2ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{s.title}</Link>
                  ) : s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{s.intro}</p>
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {s.apps.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-sm text-gray-200">
                      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#e9c2ff]" />
                      {a}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-bold">Liverpool City Region context</h3>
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
            <SectionHeading id="use-cases-heading" eyebrow="Use cases">Practical AI use cases</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Six use cases, each broken down into the problem, a possible approach, what it needs, who checks the output and the value it could bring. Actual results depend on your data and processes and are measured during a pilot.
            </p>
          </div>
          <div className="mt-12 space-y-4">
            {USE_CASES.map((u, i) => (
              <article key={u.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-6 lg:p-8">
                <h3 className="flex items-baseline gap-3 text-lg font-bold text-[#1a1a1a]">
                  <span aria-hidden="true" className="font-mono text-sm text-[#AF00E8]">{String(i + 1).padStart(2, "0")}</span>
                  {u.title}
                </h3>
                <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {CASE_FIELDS.map(([key, label]) => (
                    <div key={key}>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#7a1fa2]">{label}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-gray-700">{u[key]}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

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
          <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#1a1a1a]">Systems we connect to</h3>
              <ul className="mt-5 space-y-4">
                {INTEGRATION.connections.map((c) => (
                  <li key={c.title} className="border-l-2 border-[#AF00E8]/40 pl-4">
                    <p className="text-sm font-semibold text-[#1a1a1a]">{c.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-gray-600">{c.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-[#1a1022] p-6 text-white sm:p-8">
              <h3 className="text-lg font-bold">Safeguards built into every integration</h3>
              <ol className="mt-5 grid gap-4 sm:grid-cols-2">
                {INTEGRATION.safeguards.map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#AF00E8] text-xs font-bold">{i + 1}</span>
                    <div>
                      <p className="text-sm font-semibold">{s.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-gray-300">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <p className={`mt-8 max-w-3xl ${P}`}><RichText text={INTEGRATION.after} /></p>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Process"
        title="Our AI development process"
        intro="Six stages, each closing with an output you can inspect and a decision on whether to continue."
        steps={STEPS}
        checkLabel="Avoids"
      />

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className="border-t border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why ClickMasters">Why choose ClickMasters for AI development?</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Useful AI is mostly good software engineering: clear requirements, solid integration and careful rollout. That is where we put our effort.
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
            Operating beyond Merseyside? See <Link href="/locations" className="font-medium text-[#AF00E8] hover:underline">every UK location we serve</Link>.
          </p>
        </div>
      </section>

      <FaqSection
        title="Frequently asked questions"
        intro="About AI development for Liverpool City Region organisations."
        faqs={FAQS}
      />

      <FinalCta
        title="Start an AI project"
        titleAccent="in Liverpool"
        body={{
          text: "Share what you want to improve and the systems involved. We will recommend a first step that fits, from a feasibility check on sample data to fully scoped [[link]].",
          link: { anchor: "custom AI development", href: "/services/ai-services/custom-ai-development" },
        }}
        bring={["The process you want to improve", "The systems and data behind it", "Your timescale"]}
        primaryCta={{ label: "Get a free consultation", href: "/contact" }}
        secondaryCta={{ label: "All UK locations", href: "/locations" }}
      />
    </>
  );
}
