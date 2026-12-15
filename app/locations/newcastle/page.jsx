// /locations/newcastle
// Content: ./content.ts. Same section components and visual language as the other live city
// pages, with Newcastle and North East content (an "autonomy levels" integration model, use cases
// with a "where people stay in charge" column, a "how we help" sequence and a remote-support
// section). This real folder takes precedence over the app/locations/[slug] placeholder route;
// its nav status in app/config/navigation.ts is "live", so it is indexed and listed in the
// sitemap. Remote delivery only: no Newcastle office, staff, clients or projects are claimed.
import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine, RiInformationLine, RiMapPinLine, RiUserLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FaqSection, FinalCta, ProcessGrid, RichText, ServiceHero, faqPageJsonLd } from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  AUTONOMY, CRUMBS, EXAMPLE, FAQS, FIRST_CALL, HERO, HOW_WE_HELP, INDUSTRIES, INTRO, PATH, REMOTE, SEO, SERVICES, STEPS,
  TEAM_IMAGE, USE_CASE_GROUPS, WHY, WHY_EXPLORING,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const DARK_LINK = "underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]";
const TEXT_LINK = "font-medium text-[#AF00E8] hover:underline";

function HeroFigure() {
  return (
    <ol className="space-y-3">
      {FIRST_CALL.map((q, i) => (
        <li key={q} className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-3.5">
          <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f7effa] text-xs font-bold text-[#AF00E8]">{i + 1}</span>
          <span className="text-sm font-medium text-[#1a1a1a]">{q}</span>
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

export default function NewcastlePage() {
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
        primaryCta={{ label: "Arrange a consultation", href: "/contact" }}
        secondaryCta={{ label: "AI strategy consulting", href: "/services/aiservices/ai-consulting-strategy" }}
        afterCtas={
          <p className="mt-5 flex items-center gap-2 text-sm text-gray-500">
            <RiMapPinLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
            <span>One of the <Link href="/locations" className={TEXT_LINK}>UK locations we support remotely</Link>.</span>
          </p>
        }
        figureLabel="Questions we ask in the first call"
        figure={<HeroFigure />}
      />

      {/* Introduction */}
      <section aria-labelledby="intro-heading" className="border-b border-[#9b1fe0]/10 bg-white py-16 lg:py-20">
        <div className={`${WRAP} max-w-4xl`}>
          <SectionHeading id="intro-heading" eyebrow="Introduction">{INTRO.heading}</SectionHeading>
          {INTRO.paragraphs.map((p) => <p key={p.slice(0, 24)} className={`mt-5 ${P}`}>{p}</p>)}
        </div>
      </section>

      {/* Why exploring */}
      <section aria-labelledby="why-exploring-heading" className="bg-[#0d0a12] py-16 text-white lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <SectionHeading id="why-exploring-heading" eyebrow="Context" dark>Why Newcastle businesses are exploring AI solutions</SectionHeading>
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
            <h3 className="text-lg font-bold">North East England context</h3>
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
            <SectionHeading id="industries-heading" eyebrow="Industries">AI opportunities across Newcastle&apos;s key industries</SectionHeading>
            <p className={`mt-5 ${P}`}>Where AI could add value in the sectors that shape the city&apos;s economy. These are possibilities, not projects ClickMasters has delivered in Newcastle.</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((s) => (
              <li key={s.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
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
          <div className="max-w-3xl">
            <SectionHeading id="use-cases-heading" eyebrow="Use cases">Practical AI use cases by sector</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Possible applications, each paired with where qualified people stay in charge. Results depend on your data and processes and are measured during a pilot, never assumed.
            </p>
          </div>
          <div className="mt-12 divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-100 bg-white">
            {USE_CASE_GROUPS.map((g) => (
              <article key={g.sector} className="grid gap-5 p-6 lg:grid-cols-[0.8fr_1.4fr_1fr] lg:gap-8 lg:p-8">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{g.sector}</h3>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {g.apps.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-sm text-gray-700">
                      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                      {a}
                    </li>
                  ))}
                </ul>
                <p className="flex items-start gap-2 rounded-xl bg-[#faf5fd] p-4 text-xs leading-relaxed text-gray-700">
                  <RiUserLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#7a1fa2]" />
                  <span><span className="font-bold uppercase tracking-wider text-[#7a1fa2]">People in charge: </span>{g.people}</span>
                </p>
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
            <SectionHeading id="services-heading" eyebrow="Services">Custom AI development services</SectionHeading>
            <p className={`mt-5 ${P}`}>Choose a single service or combine several. Each card links to the full service description.</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => <LinkCard key={s.title} {...s} />)}
          </ul>
          <div className="mt-14 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <h3 className="text-xl font-bold text-[#1a1a1a]">How we help, from requirement to tested system</h3>
              <ol className="mt-6 space-y-3">
                {HOW_WE_HELP.map((h, i) => (
                  <li key={h.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-[#faf9f7] p-4">
                    <span aria-hidden="true" className="font-mono text-sm font-bold text-[#AF00E8]">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h4 className="font-bold text-[#1a1a1a]">{h.title}</h4>
                      <p className="mt-0.5 text-sm leading-relaxed text-gray-600">{h.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <figure>
              <Image src={TEAM_IMAGE.src} alt={TEAM_IMAGE.alt} width={TEAM_IMAGE.width} height={TEAM_IMAGE.height} sizes="(max-width: 1024px) 100vw, 474px" className="h-auto w-full rounded-2xl" />
              <figcaption className="mt-2 text-xs text-gray-500">Illustrative image.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Integration */}
      <section aria-labelledby="integration-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="integration-heading" eyebrow="Integration">AI integration with existing business systems</SectionHeading>
            <p className={`mt-5 ${P}`}>{AUTONOMY.intro}</p>
          </div>
          <ol className="mt-12 grid gap-4 lg:grid-cols-3">
            {AUTONOMY.levels.map((l, i) => (
              <li key={l.level} className={`flex flex-col rounded-2xl p-6 sm:p-8 ${i === 2 ? "bg-[#1a1022] text-white" : "border border-gray-100 bg-white"}`}>
                <p className={`text-[11px] font-semibold uppercase tracking-wider ${i === 2 ? "text-[#e9c2ff]" : "text-[#7a1fa2]"}`}>{l.level}</p>
                <h3 className={`mt-1 text-xl font-bold ${i === 2 ? "" : "text-[#1a1a1a]"}`}>{l.title}</h3>
                <p className={`mt-2 flex-1 text-sm leading-relaxed ${i === 2 ? "text-gray-300" : "text-gray-600"}`}>{l.text}</p>
                <ul className={`mt-5 space-y-1.5 border-t pt-4 text-sm ${i === 2 ? "border-white/10 text-gray-200" : "border-gray-100 text-gray-700"}`}>
                  {l.techniques.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <RiCheckLine aria-hidden="true" className={`mt-0.5 h-4 w-4 shrink-0 ${i === 2 ? "text-[#e9c2ff]" : "text-[#AF00E8]"}`} />
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className={`mt-8 max-w-3xl ${P}`}><RichText text={AUTONOMY.after} /></p>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Process"
        title="Our AI development process"
        intro="Six stages with a reviewable result at each, so decisions are based on evidence."
        steps={STEPS}
        checkLabel="Guards against"
      />

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className="border-t border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why ClickMasters">Why choose ClickMasters for AI software development?</SectionHeading>
            <p className={`mt-5 ${P}`}>Our focus is AI that holds up in daily use: scoped carefully, connected properly and given only the authority it has earned.</p>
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
              <SectionHeading id="remote-heading" eyebrow="Remote delivery" dark>Remote AI development support across Newcastle and the UK</SectionHeading>
              <p className="mt-5 text-[15px] leading-relaxed text-gray-300">{REMOTE.intro}</p>
              <p className="mt-5 text-[15px] leading-relaxed text-gray-300">
                Browse <Link href="/locations" className={DARK_LINK}>our UK locations page</Link> to see the other cities we support.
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
        intro="About AI development for Newcastle upon Tyne and North East organisations."
        faqs={FAQS}
      />

      <FinalCta
        title="Talk through your AI idea"
        titleAccent="with an engineer"
        body={{
          text: "Describe the task you want to improve and the systems behind it. We will suggest a sensible first step, whether that is a feasibility check on sample data or scoped [[link]].",
          link: { anchor: "custom AI development", href: "/services/aiservices/custom-ai-development" },
        }}
        bring={["The task or decision to improve", "The systems and data involved", "Your timescale"]}
        primaryCta={{ label: "Arrange a free consultation", href: "/contact" }}
        secondaryCta={{ label: "All UK locations", href: "/locations" }}
      />
    </>
  );
}
