// /locations/nottingham
// Content: ./content.ts. Same section components and visual language as the other live city
// pages, with Nottingham and East Midlands content (a "which service fits" table, use cases with
// a suggested first pilot, an integration checklist and a product-data example). Reuses ecommerce
// photography already in the project. This real folder takes precedence over the
// app/locations/[slug] placeholder route; its nav status in app/config/navigation.ts is "live",
// so it is indexed and listed in the sitemap. Remote delivery only: no Nottingham office, staff,
// clients or projects are claimed.
import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine, RiInformationLine, RiMapPinLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import {
  ComparisonTable, FaqSection, FinalCta, ProcessGrid, RichText, ServiceHero, faqPageJsonLd,
} from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  CRUMBS, EXAMPLE, FAQS, FIT, HERO, HOW_WE_HELP, IMAGES, INDUSTRIES, INTEGRATION, INTRO, PATH, REMOTE, SEO, SERVICES, STEPS,
  USE_CASES, WHY, WHY_EXPLORING,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const DARK_LINK = "underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]";
const TEXT_LINK = "font-medium text-[#AF00E8] hover:underline";

function HeroFigure() {
  const img = IMAGES.hero;
  return (
    <div className="overflow-hidden rounded-xl">
      <Image src={img.src} alt={img.alt} width={img.width} height={img.height} priority sizes="(max-width: 1024px) 100vw, 40vw" className="h-auto w-full" />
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

export default function NottinghamPage() {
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
        primaryCta={{ label: "Book a free consultation", href: "/contact" }}
        secondaryCta={{ label: "Our AI development services", href: "/services/ai-services/ai-development" }}
        afterCtas={
          <p className="mt-5 flex items-center gap-2 text-sm text-gray-500">
            <RiMapPinLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
            <span>Remote delivery, as for all <Link href="/locations" className={TEXT_LINK}>the UK locations we cover</Link>.</span>
          </p>
        }
        figureLabel="Where AI meets everyday operations"
        figure={<HeroFigure />}
        figcaption={IMAGES.hero.caption}
      />

      {/* Introduction */}
      <section aria-labelledby="intro-heading" className="border-b border-[#9b1fe0]/10 bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-center`}>
          <div>
            <SectionHeading id="intro-heading" eyebrow="Introduction">{INTRO.heading}</SectionHeading>
            <p className={`mt-5 ${P}`}>{INTRO.text}</p>
          </div>
          <dl className="divide-y divide-gray-100 rounded-2xl border border-gray-100 bg-[#faf9f7]">
            {INTRO.facts.map((f) => (
              <div key={f.label} className="px-6 py-4">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#7a1fa2]">{f.label}</dt>
                <dd className="mt-1 font-bold text-[#1a1a1a]">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Why exploring */}
      <section aria-labelledby="why-exploring-heading" className="bg-[#0d0a12] py-16 text-white lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <SectionHeading id="why-exploring-heading" eyebrow="Context" dark>Why Nottingham businesses are exploring AI development</SectionHeading>
            <p className="text-[15px] leading-relaxed text-gray-300">{WHY_EXPLORING.intro}</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_EXPLORING.reasons.map((d) => (
              <li key={d.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="text-lg font-bold">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{d.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-bold">Nottingham and East Midlands context</h3>
            <ul className="mt-4 grid gap-5 text-sm leading-relaxed text-gray-300 lg:grid-cols-3">
              {WHY_EXPLORING.context.map((c) => (
                <li key={c.link.href}>
                  {c.text} <a href={c.link.href} className={DARK_LINK}>{c.link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="industries-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="industries-heading" eyebrow="Industries">AI opportunities across Nottingham&apos;s key industries</SectionHeading>
            <p className={`mt-5 ${P}`}>Areas where AI solutions could help Nottingham organisations. They are examples of what is possible, not a list of local projects.</p>
          </div>
          <ul className="mt-12 grid gap-x-10 gap-y-2 md:grid-cols-2">
            {INDUSTRIES.map((s, i) => (
              <li key={s.title} className="flex gap-4 border-b border-gray-100 py-5">
                <span aria-hidden="true" className="font-mono text-sm font-bold text-[#AF00E8]">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-bold text-[#1a1a1a]">
                    {s.href ? <Link href={s.href} className="hover:text-[#AF00E8]">{s.title}</Link> : s.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Use cases */}
      <section aria-labelledby="use-cases-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="use-cases-heading" eyebrow="Use cases">Practical AI use cases for Nottingham businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Potential applications, each with a sensible first pilot. Whether any of them suits you depends on your data and processes, so results are measured rather than promised.
            </p>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {USE_CASES.map((u, idx) => (
              <article key={u.sector} className={`flex flex-col rounded-2xl border border-gray-100 bg-white p-6 lg:p-8 ${idx === USE_CASES.length - 1 ? "lg:col-span-2" : ""}`}>
                <h3 className="text-xl font-bold text-[#1a1a1a]">{u.sector}</h3>
                <ul className={`mt-4 grid gap-2.5 sm:grid-cols-2 ${idx === USE_CASES.length - 1 ? "lg:grid-cols-4" : ""}`}>
                  {u.items.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                      {i}
                    </li>
                  ))}
                </ul>
                <dl className={`mt-5 grid gap-3 text-sm ${idx === USE_CASES.length - 1 ? "lg:grid-cols-2" : ""}`}>
                  <div className="rounded-xl bg-[#faf5fd] p-4">
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#7a1fa2]">A first pilot could be</dt>
                    <dd className="mt-1 leading-relaxed text-gray-700">{u.pilot}</dd>
                  </div>
                  <div className="rounded-xl border border-gray-100 p-4">
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Human oversight</dt>
                    <dd className="mt-1 leading-relaxed text-gray-700">{u.caution}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div className="rounded-2xl bg-white p-6 ring-1 ring-[#AF00E8]/15 sm:p-8">
              <h3 className="flex items-start gap-2 text-lg font-bold text-[#1a1a1a]">
                <RiInformationLine aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#AF00E8]" />
                {EXAMPLE.title}
              </h3>
              <p className="mt-2 text-sm font-semibold text-[#4b1d63]">{EXAMPLE.intro}</p>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-gray-700">
                {EXAMPLE.points.map((p) => <li key={p.slice(0, 32)}>{p}</li>)}
              </ol>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <Image src={IMAGES.catalogue.src} alt={IMAGES.catalogue.alt} width={IMAGES.catalogue.width} height={IMAGES.catalogue.height} sizes="(max-width: 1024px) 100vw, 35vw" className="h-auto w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="Services">Custom AI development services</SectionHeading>
            <p className={`mt-5 ${P}`}>Our AI software development work spans eight services. Each has its own page with more detail.</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => <LinkCard key={s.title} {...s} />)}
          </ul>

          <h3 id="fit-heading" className="mt-16 text-xl font-bold text-[#1a1a1a]">Which service fits your situation?</h3>
          <div className="mt-6">
            <ComparisonTable labelledBy="fit-heading" headers={FIT.headers.map((label) => ({ label }))} rows={FIT.rows} />
          </div>

          <h3 className="mt-14 text-xl font-bold text-[#1a1a1a]">How we help: assess, plan, develop, integrate, test</h3>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_WE_HELP.map((h, i) => (
              <li key={h.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-5">
                <span aria-hidden="true" className="font-mono text-xs font-bold text-[#AF00E8]">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-1.5 font-bold text-[#1a1a1a]">{h.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{h.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Integration */}
      <section aria-labelledby="integration-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionHeading id="integration-heading" eyebrow="Integration">AI integration with existing systems</SectionHeading>
              <p className={`mt-5 ${P}`}>{INTEGRATION.intro}</p>
              <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-[#7a1fa2]">Systems we commonly connect</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {INTEGRATION.systems.map((s) => (
                  <li key={s} className="rounded-full border border-[#AF00E8]/20 bg-white px-3 py-1 text-sm text-gray-700">{s}</li>
                ))}
              </ul>
              <p className={`mt-8 ${P}`}><RichText text={INTEGRATION.after} /></p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1a1a1a]">Our integration checklist</h3>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {INTEGRATION.checklist.map((c) => (
                  <li key={c.title} className="rounded-2xl border border-gray-100 bg-white p-5">
                    <h4 className="flex items-center gap-2 font-bold text-[#1a1a1a]">
                      <RiCheckLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
                      {c.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{c.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Process"
        title="Our AI development process"
        intro="Six stages, each with a deliverable you can review before the next begins."
        steps={STEPS}
        checkLabel="Prevents"
      />

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className="border-t border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why ClickMasters">Why choose ClickMasters?</SectionHeading>
            <p className={`mt-5 ${P}`}>We aim for AI solutions that are useful on day one and still dependable a year later.</p>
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
        </div>
      </section>

      {/* Remote support */}
      <section aria-labelledby="remote-heading" className="bg-[#0d0a12] py-16 text-white lg:py-20">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading id="remote-heading" eyebrow="Remote delivery" dark>Remote AI development support across Nottingham and the UK</SectionHeading>
              <p className="mt-5 text-[15px] leading-relaxed text-gray-300">{REMOTE.intro}</p>
              <p className="mt-5 text-[15px] leading-relaxed text-gray-300">
                Our <Link href="/locations" className={DARK_LINK}>locations overview</Link> lists the other UK cities we work with.
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {REMOTE.points.map((r) => (
                <li key={r.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <h3 className="font-bold">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection
        title="Frequently asked questions"
        intro="About AI development for Nottingham and East Midlands businesses."
        faqs={FAQS}
      />

      <FinalCta
        title="Start your Nottingham AI project"
        titleAccent="with a conversation"
        body={{
          text: "Share the problem you want to solve and the systems around it. We will come back with a practical next step, from a quick feasibility check to scoped [[link]].",
          link: { anchor: "AI automation", href: "/services/ai-services/ai-automation" },
        }}
        bring={["A short description of the problem", "The systems and data involved", "Your preferred timescale"]}
        primaryCta={{ label: "Book a free consultation", href: "/contact" }}
        secondaryCta={{ label: "All UK locations", href: "/locations" }}
      />
    </>
  );
}
