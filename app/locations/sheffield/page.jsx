// /locations/sheffield
// Content: ./content.ts. Same section components and visual language as the other live city
// pages, with Sheffield and South Yorkshire content (manufacturing-heritage angle, four use-case
// groups, an integration table and a remote-working section). Reuses manufacturing photography
// already in the project. This real folder takes precedence over the app/locations/[slug]
// placeholder route; its nav status in app/config/navigation.ts is "live", so it is indexed and
// listed in the sitemap. Remote delivery only: no Sheffield office, staff, clients or projects
// are claimed.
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
  CONTEXT, CRUMBS, EXAMPLE, FAQS, HERO, IMAGES, INDUSTRIES, INTEGRATION, INTRO, JOURNEY, PATH, REMOTE, SEO, SERVICES,
  STEPS, USE_CASE_GROUPS, USE_CASES_NOTE, WHY, WHY_EXPLORING,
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

export default function SheffieldPage() {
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
        primaryCta={{ label: "Book a consultation", href: "/contact" }}
        secondaryCta={{ label: "Custom AI development", href: "/services/aiservices/custom-ai-development" }}
        afterCtas={
          <p className="mt-5 flex items-center gap-2 text-sm text-gray-500">
            <RiMapPinLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
            <span>Delivered remotely as part of our <Link href="/locations" className={TEXT_LINK}>UK-wide AI development service</Link>.</span>
          </p>
        }
        figureLabel="From the shop floor to the back office"
        figure={<HeroFigure />}
        figcaption={IMAGES.hero.caption}
      />

      {/* Introduction */}
      <section aria-labelledby="intro-heading" className="border-b border-[#9b1fe0]/10 bg-white py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="intro-heading" eyebrow="Introduction">AI development for Sheffield and South Yorkshire businesses</SectionHeading>
            <p className={`mt-5 ${P}`}>{INTRO.text}</p>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {INTRO.points.map((p) => (
              <li key={p.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why exploring AI */}
      <section aria-labelledby="why-exploring-heading" className="bg-[#0d0a12] py-16 text-white lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <SectionHeading id="why-exploring-heading" eyebrow="Context" dark>Why Sheffield businesses are exploring AI development</SectionHeading>
            <p className="text-[15px] leading-relaxed text-gray-300">{WHY_EXPLORING.intro}</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_EXPLORING.drivers.map((d) => (
              <li key={d.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="text-lg font-bold">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{d.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-bold">Sheffield and South Yorkshire context</h3>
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

      {/* Industries */}
      <section aria-labelledby="industries-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="industries-heading" eyebrow="Industries">AI solutions for Sheffield&apos;s key industries</SectionHeading>
            <p className={`mt-5 ${P}`}>Illustrative applications for the sectors Sheffield is known for. They describe what AI could do, not projects ClickMasters has delivered locally.</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((s) => (
              <li key={s.title} className="flex flex-col rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  {s.href ? <Link href={s.href} className="hover:text-[#AF00E8]">{s.title}</Link> : s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Use cases */}
      <section aria-labelledby="use-cases-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <SectionHeading id="use-cases-heading" eyebrow="Use cases">Practical AI use cases for Sheffield businesses</SectionHeading>
              <p className={`mt-5 ${P}`}>{USE_CASES_NOTE}</p>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <Image src={IMAGES.inspection.src} alt={IMAGES.inspection.alt} width={IMAGES.inspection.width} height={IMAGES.inspection.height} sizes="(max-width: 1024px) 100vw, 35vw" className="h-auto w-full" />
            </div>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {USE_CASE_GROUPS.map((g) => (
              <article key={g.title} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 lg:p-8">
                <h3 className="text-xl font-bold text-[#1a1a1a]">{g.title}</h3>
                <ul className="mt-4 grid flex-1 gap-2.5 sm:grid-cols-2">
                  {g.items.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                      {i}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-xl bg-[#faf5fd] px-4 py-3 text-xs leading-relaxed text-gray-700">
                  <span className="font-bold uppercase tracking-wider text-[#7a1fa2]">Keep in mind: </span>{g.note}
                </p>
                <Link href={g.link.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#AF00E8] hover:underline">
                  {g.link.label}
                  <RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 max-w-4xl rounded-2xl bg-white p-6 ring-1 ring-[#AF00E8]/15 sm:p-8">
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

      {/* Services */}
      <section aria-labelledby="services-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="Services">Custom AI development and integration services</SectionHeading>
            <p className={`mt-5 ${P}`}>Each service has its own page. Most projects combine a few of them as they move from an idea to a maintained system.</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => <LinkCard key={s.title} {...s} />)}
          </ul>
          <h3 className="mt-14 text-xl font-bold text-[#1a1a1a]">From opportunity to maintained solution</h3>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {JOURNEY.map((j, i) => (
              <li key={j.stage} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-5">
                <span aria-hidden="true" className="font-mono text-xs font-bold text-[#AF00E8]">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-1.5 font-bold text-[#1a1a1a]">{j.stage}</h4>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{j.text}</p>
                <p className="mt-2 text-xs text-gray-500">{j.service}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Process"
        title="Our AI development and implementation process"
        intro="Six stages, each ending with something you can review and a decision about the next step."
        steps={STEPS}
        checkLabel="Avoids"
      />

      {/* Integration */}
      <section aria-labelledby="integration-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="integration-heading" eyebrow="Integration">Integrating AI with existing business systems</SectionHeading>
            <p className={`mt-5 ${P}`}>{INTEGRATION.intro}</p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="integration-heading"
              headers={INTEGRATION.headers.map((label) => ({ label }))}
              rows={INTEGRATION.rows}
            />
          </div>
          <p className={`mt-8 max-w-3xl ${P}`}>{INTEGRATION.principles} <RichText text={INTEGRATION.after} /></p>
        </div>
      </section>

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why ClickMasters">Why choose ClickMasters?</SectionHeading>
            <p className={`mt-5 ${P}`}>We treat AI as engineering: defined requirements, careful integration, testing on real cases and support after launch.</p>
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

      {/* Remote working */}
      <section aria-labelledby="remote-heading" className="bg-[#0d0a12] py-16 text-white lg:py-20">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading id="remote-heading" eyebrow="Remote delivery" dark>Working with Sheffield businesses remotely across the UK</SectionHeading>
              <p className="mt-5 text-[15px] leading-relaxed text-gray-300">{REMOTE.intro}</p>
              <p className="mt-5 text-[15px] leading-relaxed text-gray-300">
                See <Link href="/locations" className={DARK_LINK}>all the UK locations we serve</Link> for how the same team supports businesses in other cities.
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
        intro="About AI development for Sheffield and South Yorkshire businesses."
        faqs={FAQS}
      />

      <FinalCta
        title="Discuss your AI project"
        titleAccent="with our team"
        body={{
          text: "Tell us what you want to improve, the systems involved and your timescale. We will suggest a practical first step, from a feasibility check on sample data to scoped [[link]].",
          link: { anchor: "custom AI development", href: "/services/aiservices/custom-ai-development" },
        }}
        bring={["The process or problem", "Systems and data involved", "Your timescale"]}
        primaryCta={{ label: "Book a free consultation", href: "/contact" }}
        secondaryCta={{ label: "All UK locations", href: "/locations" }}
      />
    </>
  );
}
