// /locations/cardiff
// Content: ./content.ts. Same section components and visual language as the other live city
// pages, with Cardiff and South Wales content (sectors in three clusters, use cases with data and
// decision owner, a Welsh-language note, engagement options and a four-stage integration flow).
// Reuses finance and enterprise-SaaS photography already in the project. This real folder takes
// precedence over the app/locations/[slug] placeholder route; its nav status in
// app/config/navigation.ts is "live", so it is indexed and listed in the sitemap. Remote delivery
// only: no Cardiff office, staff, clients or projects are claimed.
import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine, RiInformationLine, RiMapPinLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FaqSection, FinalCta, ProcessGrid, RichText, ServiceHero, faqPageJsonLd } from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  CLUSTERS, CRUMBS, ENGAGEMENTS, EXAMPLE, FAQS, FLOW, HERO, IMAGES, INTRO, PATH, REMOTE, SEO, SERVICES, STEPS, USE_CASES,
  WELSH_NOTE, WHY, WHY_EXPLORING,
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

export default function CardiffPage() {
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
        primaryCta={{ label: "Request a consultation", href: "/contact" }}
        secondaryCta={{ label: "Explore custom AI development", href: "/services/ai-services/custom-ai-development" }}
        afterCtas={
          <p className="mt-5 flex items-center gap-2 text-sm text-gray-500">
            <RiMapPinLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
            <span>Delivered remotely, like every city on our <Link href="/locations" className={TEXT_LINK}>UK locations page</Link>.</span>
          </p>
        }
        figureLabel="Turning data into useful software"
        figure={<HeroFigure />}
        figcaption={IMAGES.hero.caption}
      />

      {/* Introduction */}
      <section aria-labelledby="intro-heading" className="border-b border-[#9b1fe0]/10 bg-white py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="intro-heading" eyebrow="Introduction">{INTRO.heading}</SectionHeading>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {INTRO.paragraphs.map((p) => <p key={p.slice(0, 24)} className={P}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* Why exploring */}
      <section aria-labelledby="why-exploring-heading" className="bg-[#0d0a12] py-16 text-white lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <SectionHeading id="why-exploring-heading" eyebrow="Context" dark>Why Cardiff businesses are exploring AI development</SectionHeading>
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
            <h3 className="text-lg font-bold">Cardiff and South East Wales context</h3>
            <ul className="mt-4 grid gap-5 text-sm leading-relaxed text-gray-300 lg:grid-cols-2">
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
            <SectionHeading id="industries-heading" eyebrow="Industries">AI opportunities across Cardiff&apos;s key industries</SectionHeading>
            <p className={`mt-5 ${P}`}>Nine sectors in three groups. Each line describes what AI could do; none describes a ClickMasters project in Cardiff.</p>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {CLUSTERS.map((c) => (
              <div key={c.name} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-6 lg:p-7">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#7a1fa2]">{c.name}</h3>
                <ul className="mt-4 space-y-5">
                  {c.sectors.map((s) => (
                    <li key={s.title}>
                      <h4 className="font-bold text-[#1a1a1a]">
                        {s.href ? <Link href={s.href} className="hover:text-[#AF00E8]">{s.title}</Link> : s.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{s.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section aria-labelledby="use-cases-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="use-cases-heading" eyebrow="Use cases">Practical AI use cases for Cardiff organisations</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Potential applications, the data they usually rely on and who keeps the final say. Outcomes depend on your data and processes and are tested in a pilot rather than assumed.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {USE_CASES.map((u) => (
              <article key={u.sector} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{u.sector}</h3>
                <ul className="mt-4 flex-1 space-y-2">
                  {u.items.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                      {i}
                    </li>
                  ))}
                </ul>
                <dl className="mt-5 space-y-3 border-t border-gray-100 pt-4 text-xs leading-relaxed">
                  <div>
                    <dt className="font-bold uppercase tracking-wider text-gray-500">Data involved</dt>
                    <dd className="mt-0.5 text-gray-700">{u.data}</dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase tracking-wider text-[#7a1fa2]">Decision owner</dt>
                    <dd className="mt-0.5 text-gray-700">{u.owner}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-2xl bg-[#1a1022] p-6 text-white sm:p-8">
              <h3 className="text-lg font-bold">{WELSH_NOTE.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-300">{WELSH_NOTE.text}</p>
            </div>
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
          </div>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <SectionHeading id="services-heading" eyebrow="Services">Custom AI development services</SectionHeading>
              <p className={`mt-5 ${P}`}>
                Our AI software development covers the full path: assessing requirements, planning the solution, custom development, integration, testing and implementation. Pick the services you need; each links to a detailed page.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <Image src={IMAGES.code.src} alt={IMAGES.code.alt} width={IMAGES.code.width} height={IMAGES.code.height} sizes="(max-width: 1024px) 100vw, 35vw" className="h-auto w-full" />
            </div>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => <LinkCard key={s.title} {...s} />)}
          </ul>
          <h3 className="mt-14 text-xl font-bold text-[#1a1a1a]">Ways to work with us</h3>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENTS.map((e, i) => (
              <li key={e.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-5">
                <span aria-hidden="true" className="font-mono text-xs font-bold text-[#AF00E8]">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-1.5 font-bold text-[#1a1a1a]">{e.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{e.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Integration */}
      <section aria-labelledby="integration-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="integration-heading" eyebrow="Integration">AI integration with existing business systems</SectionHeading>
            <p className={`mt-5 ${P}`}>{FLOW.intro}</p>
          </div>
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {FLOW.stages.map((s, i) => (
              <li key={s.title} className="relative flex flex-col rounded-2xl border border-gray-100 bg-white p-6">
                <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f7effa] text-sm font-bold text-[#AF00E8]">{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-[#1a1a1a]">{s.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-gray-600">{s.text}</p>
                <p className="mt-4 rounded-xl bg-[#faf5fd] p-3 text-xs leading-relaxed text-gray-700">
                  <span className="font-bold uppercase tracking-wider text-[#7a1fa2]">Safeguard: </span>{s.guard}
                </p>
                {i < FLOW.stages.length - 1 && (
                  <RiArrowRightLine aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 rounded-full bg-white p-1 text-[#AF00E8] shadow lg:block" />
                )}
              </li>
            ))}
          </ol>
          <p className={`mt-8 max-w-3xl ${P}`}><RichText text={FLOW.after} /></p>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Process"
        title="Our AI development process"
        intro="Six stages, each ending with an output you can check before we continue."
        steps={STEPS}
        checkLabel="Avoids"
      />

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className="border-t border-[#9b1fe0]/10 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why ClickMasters">Why choose ClickMasters?</SectionHeading>
            <p className={`mt-5 ${P}`}>Sound engineering and honest advice, aimed at AI that keeps working after launch.</p>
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
              <SectionHeading id="remote-heading" eyebrow="Remote delivery" dark>Remote AI development support across Cardiff and the UK</SectionHeading>
              <p className="mt-5 text-[15px] leading-relaxed text-gray-300">{REMOTE.intro}</p>
              <p className="mt-5 text-[15px] leading-relaxed text-gray-300">
                Visit <Link href="/locations" className={DARK_LINK}>our UK locations hub</Link> for the other cities we support.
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
        intro="About AI development for Cardiff and South Wales businesses."
        faqs={FAQS}
      />

      <FinalCta
        title="Plan your next AI project"
        titleAccent="with our engineers"
        body={{
          text: "Tell us about the process you want to improve and the systems behind it. We will propose a realistic first step, from a feasibility check to [[link]].",
          link: { anchor: "AI agents development", href: "/services/ai-services/ai-agent-development" },
        }}
        bring={["What you want to improve", "The systems and data involved", "When you hope to start"]}
        primaryCta={{ label: "Request a free consultation", href: "/contact" }}
        secondaryCta={{ label: "All UK locations", href: "/locations" }}
      />
    </>
  );
}
