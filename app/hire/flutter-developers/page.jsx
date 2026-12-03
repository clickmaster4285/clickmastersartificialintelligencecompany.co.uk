// /hire/flutter-developers: Hire Flutter Developers page.
// Content: ./content.ts (from the Hire Flutter Developers SEO pack). Fully server-rendered.
// This real folder takes precedence over the app/hire/[slug] placeholder route.
import {
  RiArrowDownLine, RiArrowLeftRightLine, RiBankLine, RiBuilding2Line, RiChat3Line, RiCheckLine, RiCodeBoxLine,
  RiDeviceLine, RiFlutterFill, RiGraduationCapLine, RiHeartPulseLine, RiHome4Line, RiInformationLine,
  RiLightbulbLine, RiNodeTree, RiPaletteLine, RiPlugLine, RiQuestionAnswerLine, RiRoadMapLine, RiShieldCheckLine,
  RiShoppingCart2Line, RiSmartphoneLine, RiSpeedUpLine, RiStackLine, RiStore2Line, RiTaskLine, RiTeamLine,
  RiTestTubeLine, RiTruckLine, RiUserHeartLine, RiUserLine, RiUserStarLine, RiExchangeLine,
} from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import ScopingCallBlock from "../../Components/ScopingCallBlock";
import { Lead, Logos, MidCta } from "../../Components/HirePageParts";
import { IconTile, SectionHeading, WRAP } from "../../Components/ServicePageUI";
import {
  ComparisonTable, FaqSection, FinalCta, IconCardGrid, RichText, ServiceHero, faqPageJsonLd,
} from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  ASSESSMENT, BUILD, BUSINESS, COMPARISON, CONTACT_HREF, ECOSYSTEM, ENGAGEMENT, FAQS, FINAL_CTA, HERO, INDUSTRIES,
  INTEGRATIONS, PATH, QUALITY, RELEASE, SCHEMA_SERVICE, SEO, SKILLS, SPECIALISATIONS, WHY, WORKFLOW,
} from "./content";
import { relatedLinks } from "../../lib/internal-links";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Hire Developers", path: "/hire" },
  { name: "Hire Flutter Developers", path: PATH },
];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  mobile: RiSmartphoneLine, code: RiCodeBoxLine, ui: RiPaletteLine, api: RiPlugLine, fullstack: RiStackLine,
  enterprise: RiBuilding2Line, flutter: RiFlutterFill, state: RiExchangeLine, test: RiTestTubeLine,
  speed: RiSpeedUpLine, shield: RiShieldCheckLine,
  developer: RiUserLine, dedicated: RiUserStarLine, team: RiTeamLine, project: RiTaskLine,
  health: RiHeartPulseLine, finance: RiBankLine, edtech: RiGraduationCapLine, cart: RiShoppingCart2Line,
  property: RiHome4Line, logistics: RiTruckLine, travel: RiRoadMapLine,
  users: RiUserHeartLine, architecture: RiNodeTree, devices: RiDeviceLine, chat: RiChat3Line, flex: RiArrowLeftRightLine,
};
const withIcons = (items) => items.map((it) => ({ ...it, icon: ICONS[it.icon] }));

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const SERIF = { fontFamily: "Garamond, serif" };
const FAINT = "border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24";
const PLAIN = "bg-white py-16 lg:py-24";

/** Text with `code` spans and [anchor](/path) links. */
function Rich({ text }) {
  return text.split(/(`[^`]+`)/).map((part, i) =>
    part.startsWith("`")
      ? <code key={i} className="rounded bg-[#f3eef7] px-1 py-0.5 font-mono text-[0.9em] text-[#7a1fa2]">{part.slice(1, -1)}</code>
      : <RichText key={i} text={part} />,
  );
}

/** Table rows whose cells (after the row header) may contain links. */
const linkedRows = (rows) => rows.map((row) => row.map((cell, i) => (i === 0 ? cell : <RichText key={i} text={cell} />)));

/** A checked list of [term, text] items. */
function TermList({ items, sep = "", columns = "md:grid-cols-2" }) {
  return (
    <ul className={`grid gap-3 ${columns}`}>
      {items.map(([term, text]) => (
        <li key={term} className="flex gap-2.5 rounded-2xl border border-gray-100 bg-white p-4 text-sm leading-relaxed text-gray-700">
          <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
          <span><Lead term={term} text={text} sep={sep} /></span>
        </li>
      ))}
    </ul>
  );
}

/** A tinted call-out with a bold lead-in. */
function Callout({ icon: Icon = RiInformationLine, lead, children }) {
  return (
    <p className="mt-6 flex max-w-4xl gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
      <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />
      <span><strong className="font-semibold text-[#1a1a1a]">{lead} </strong>{children}</span>
    </p>
  );
}

/** Hero figure: one Dart codebase of widgets, shipped to Android and iOS, talking to a secure backend API. */
function FlutterDiagram() {
  const widgets = ["Screens", "Widgets", "State", "Repositories", "Services", "Tests"];
  return (
    <div role="img" aria-label={HERO.figureAlt} className="text-sm">
      <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] p-4 text-white">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9c2ff]">
          <RiFlutterFill aria-hidden="true" className="h-4 w-4" />Shared Flutter + Dart codebase
        </p>
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {widgets.map((w) => (
            <li key={w} className="rounded-md bg-white/10 px-2 py-1.5 text-center font-mono text-[11px]">{w}</li>
          ))}
        </ul>
      </div>
      <div aria-hidden="true" className="flex justify-center py-2 text-[#AF00E8]/60"><RiArrowDownLine className="h-5 w-5" /></div>
      <ul className="grid grid-cols-2 gap-2 text-center text-[12.5px] font-semibold text-[#7a1fa2]">
        {[["Android", "Play Console"], ["iOS", "TestFlight · App Store"]].map(([os, store]) => (
          <li key={os} className="flex flex-col items-center gap-1 rounded-xl bg-[#faf5fd] px-2 py-3 ring-1 ring-[#AF00E8]/20">
            <RiSmartphoneLine aria-hidden="true" className="h-5 w-5" />{os}
            <span className="text-[11px] font-normal text-gray-500">{store}</span>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="flex justify-center py-2 text-[#AF00E8]/60"><RiArrowDownLine className="h-5 w-5" /></div>
      <p className="flex items-center justify-center gap-2 rounded-xl bg-[#f1fbf9] px-3 py-2.5 text-[12.5px] font-semibold text-[#0b6f68] ring-1 ring-[#0F9F94]/20">
        <RiPlugLine aria-hidden="true" className="h-4 w-4" />Secure backend API · auth · push · payments
      </p>
    </div>
  );
}

export default function HireFlutterDevelopers() {
  return (
    <>
      <JsonLd
        data={detailPageJsonLd({
          path: PATH,
          name: `${SEO.title} | ClickMasters`,
          description: SEO.description,
          crumbs: CRUMBS,
          service: SCHEMA_SERVICE,
        })}
      />
      <JsonLd data={faqPageJsonLd(FAQS)} />

      <ServiceHero
        crumbs={CRUMBS.map((c) => ({ name: c.name, href: c.path }))}
        eyebrow={HERO.eyebrow}
        title={HERO.title}
        titleAccent={HERO.titleAccent}
        lead={HERO.lead}
        audience={HERO.audience}
        stats={HERO.stats}
        primaryCta={{ label: "Hire Flutter Developers", href: CONTACT_HREF }}
        secondaryCta={{ label: "Discuss Your Mobile App Project", href: "#specialisations" }}
        figureLabel="One codebase, two platforms, one backend"
        figure={<FlutterDiagram />}
        figcaption="Illustrative architecture. Your developer works with the stack you already have."
      />

      <ScopingCallBlock path={PATH} service="hiring Flutter developers" />

      {/* ───────────── What they build ───────────── */}
      <section id="what-they-build" aria-labelledby="build-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="build-heading" eyebrow="Thirteen app types">{BUILD.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{BUILD.intro}</p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="build-heading"
              headers={BUILD.headers.map((label) => ({ label }))}
              rows={linkedRows(BUILD.rows)}
              minWidth="min-w-[900px]"
            />
          </div>
          <p className={`mt-6 ${P}`}><RichText text={BUILD.handoff} /></p>
        </div>
      </section>

      {/* ───────────── Specialisations ───────────── */}
      <section id="specialisations" aria-labelledby="spec-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="spec-heading" eyebrow="Six profiles">{SPECIALISATIONS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SPECIALISATIONS.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {SPECIALISATIONS.items.map((s) => (
              <li key={s.id} id={s.id} className="flex scroll-mt-28 flex-col rounded-3xl border border-gray-100 bg-white p-6">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[s.icon]} />
                  <h3 className="text-[20px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{s.title}</h3>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-600"><RichText text={s.text} /></p>
                <dl className="mt-5 space-y-3 border-t border-gray-100 pt-4 text-[13.5px] leading-relaxed">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#0F9F94]">Choose when</dt>
                    <dd className="mt-0.5 text-gray-700"><RichText text={s.choose} /></dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#7a1fa2]">Look for</dt>
                    <dd className="mt-0.5 text-gray-700"><RichText text={s.lookFor} /></dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          <MidCta href={CONTACT_HREF} cta={SPECIALISATIONS.cta} />
        </div>
      </section>

      {/* ───────────── Flutter vs React Native vs native ───────────── */}
      <section id="comparison" aria-labelledby="comparison-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <SectionHeading id="comparison-heading" eyebrow="A hiring decision, not just a technology one">{COMPARISON.title}</SectionHeading>
              <p className={`mt-5 ${P}`}>{COMPARISON.intro}</p>
            </div>
            <Logos names={["Flutter", "React Native", "Kotlin", "Swift"]} />
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="comparison-heading"
              headers={[
                { label: "Aspect" },
                { label: COMPARISON.headers[1], dot: "#AF00E8" },
                { label: COMPARISON.headers[2], dot: "#5EEAD4" },
                { label: COMPARISON.headers[3], dot: "#E3A600" },
              ]}
              rows={COMPARISON.rows}
              minWidth="min-w-[860px]"
            />
          </div>
          <div className="mt-8 rounded-2xl bg-[#faf5fd] px-6 py-5 ring-1 ring-[#AF00E8]/15">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#7a1fa2]">
              <RiLightbulbLine aria-hidden="true" className="h-5 w-5" />Hiring takeaways
            </h3>
            <ul className="mt-3 space-y-2.5">
              {COMPARISON.takeaways.map((t) => (
                <li key={t} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                  <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />{t}
                </li>
              ))}
            </ul>
          </div>
          <p className={`mt-6 ${P}`}><RichText text={COMPARISON.more} /></p>
        </div>
      </section>

      {/* ───────────── Skills ───────────── */}
      <section id="skills" aria-labelledby="skills-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="skills-heading" eyebrow="Six skill groups">{SKILLS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SKILLS.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SKILLS.groups.map((g) => (
              <li key={g.title} className="rounded-3xl border border-gray-100 bg-white p-6">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[g.icon]} size="sm" />
                  <h3 className="text-lg font-bold text-[#1a1a1a]">{g.title}</h3>
                </div>
                {g.text ? (
                  <p className="mt-4 text-sm leading-relaxed text-gray-700"><Rich text={g.text} /></p>
                ) : (
                  <ul className="mt-4 space-y-2.5">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                        <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                        <span><Rich text={it} /></span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Ecosystem ───────────── */}
      <section id="ecosystem" aria-labelledby="eco-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="eco-heading" eyebrow="Project-dependent tools">{ECOSYSTEM.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ECOSYSTEM.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {ECOSYSTEM.groups.map((g) => (
              <li key={g.area} className="rounded-3xl border border-gray-100 bg-[#faf9f7] p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#7a1fa2]">{g.area}</h3>
                  {g.logos && <Logos names={g.logos} />}
                </div>
                <dl className="mt-4 space-y-3">
                  {g.items.map(([tech, purpose]) => (
                    <div key={tech}>
                      <dt className="text-sm font-bold text-[#1a1a1a]"><Rich text={tech} /></dt>
                      <dd className="mt-0.5 text-sm leading-relaxed text-gray-600"><RichText text={purpose} /></dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Assessment ───────────── */}
      <section id="assessment" aria-labelledby="assessment-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionHeading id="assessment-heading" eyebrow="Eight interview questions">{ASSESSMENT.title}</SectionHeading>
              <p className={`mt-5 ${P}`}>{ASSESSMENT.intro}</p>
              <p className="mt-6 flex gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
                <RiUserStarLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{ASSESSMENT.outro}
              </p>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2">
              {ASSESSMENT.items.map((q, i) => (
                <li key={q.q} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-5">
                  <div className="flex items-start gap-3">
                    <RiQuestionAnswerLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />
                    <p className="font-bold leading-snug text-[#1a1a1a]"><span className="sr-only">Question {i + 1}: </span>{q.q}</p>
                  </div>
                  <p className="mt-2 pl-8 text-sm leading-relaxed text-gray-600"><Rich text={q.look} /></p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────────── Business and enterprise ───────────── */}
      <section id="business" aria-labelledby="business-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="business-heading" eyebrow="Reliable in real working conditions">{BUSINESS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{BUSINESS.intro}</p>
          </div>
          <div className="mt-10">
            <TermList items={BUSINESS.items} columns="md:grid-cols-2 lg:grid-cols-3" />
          </div>
          <Callout icon={RiShieldCheckLine} lead="What your developer must get right:">{BUSINESS.mustGet}</Callout>
        </div>
      </section>

      {/* ───────────── Integrations ───────────── */}
      <section id="integrations" aria-labelledby="integrations-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <SectionHeading id="integrations-heading" eyebrow="The app is the visible part">{INTEGRATIONS.title}</SectionHeading>
              <p className={`mt-5 ${P}`}>{INTEGRATIONS.intro}</p>
            </div>
            <Logos names={["Node.js", "PostgreSQL", "MongoDB", "Firebase"]} />
          </div>
          <div className="mt-10">
            <TermList items={INTEGRATIONS.items} />
          </div>
          <Callout icon={RiShieldCheckLine} lead="Security principles throughout:">{INTEGRATIONS.security}</Callout>
          <p className={`mt-6 ${P}`}><RichText text={INTEGRATIONS.web} /></p>
        </div>
      </section>

      {/* ───────────── Performance, security, testing ───────────── */}
      <section id="quality" aria-labelledby="quality-heading" className="relative scroll-mt-28 overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="quality-heading" eyebrow="No framework guarantees it" dark>{QUALITY.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{QUALITY.intro}</p>
          </div>
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {QUALITY.groups.map((g) => {
              const Icon = ICONS[g.icon];
              return (
                <li key={g.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <h3 className="flex items-center gap-2.5 text-lg font-bold text-white">
                    <Icon aria-hidden="true" className="h-5 w-5 text-[#5EEAD4]" />{g.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-gray-300">
                        <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
                        <span>{it.split(/(`[^`]+`)/).map((part, i) =>
                          part.startsWith("`")
                            ? <code key={i} className="rounded bg-white/10 px-1 py-0.5 font-mono text-[0.9em] text-[#e9c2ff]">{part.slice(1, -1)}</code>
                            : part,
                        )}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ───────────── Release ───────────── */}
      <section id="release" aria-labelledby="release-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="release-heading" eyebrow="Ten stages">{RELEASE.title}</SectionHeading>
          </div>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {RELEASE.steps.map(([term, text], i) => (
              <li key={term} className="flex flex-col rounded-2xl border border-gray-100 bg-[#faf9f7] p-5">
                <div className="flex items-center">
                  <span aria-hidden="true" className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="step-line" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  <strong className="block font-bold leading-snug text-[#1a1a1a]">{term.replace(/[,:.]$/, "")}</strong>
                  {text && <span className="mt-1 block">{text.charAt(0).toUpperCase() + text.slice(1)}</span>}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex max-w-4xl gap-3 rounded-2xl bg-[#f1fbf9] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#0F9F94]/20">
            <RiStore2Line aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#0F9F94]" />{RELEASE.note}
          </p>
        </div>
      </section>

      {/* ───────────── Engagement ───────────── */}
      <section id="engagement" aria-labelledby="engagement-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="engagement-heading" eyebrow="Four options">{ENGAGEMENT.title}</SectionHeading>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {ENGAGEMENT.items.map((m, i) => {
              const dark = i === 1;
              return (
                <li key={m.title} className={`flex flex-col rounded-3xl p-6 ${dark ? "bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] text-white" : "border border-gray-100 bg-white"}`}>
                  <IconTile icon={ICONS[m.icon]} dark={dark} />
                  <h3 className={`mt-5 text-[21px] font-bold leading-snug ${dark ? "text-white" : "text-[#1a1a1a]"}`} style={SERIF}>{m.title}</h3>
                  <p className={`mt-3 flex-1 text-sm leading-relaxed ${dark ? "text-gray-300" : "text-gray-600"}`}><RichText text={m.text} /></p>
                  <p className={`mt-5 border-t pt-4 text-[13px] leading-relaxed ${dark ? "border-white/10 text-gray-300" : "border-gray-200 text-gray-700"}`}>
                    <span className={`block text-[11px] font-bold uppercase tracking-wider ${dark ? "text-[#5EEAD4]" : "text-[#0F9F94]"}`}>Suits</span>
                    {m.suits}
                  </p>
                </li>
              );
            })}
          </ul>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="engagement-heading"
              headers={[
                { label: "Aspect" },
                { label: ENGAGEMENT.headers[1], dot: "#5EEAD4" },
                { label: ENGAGEMENT.headers[2], dot: "#AF00E8" },
                { label: ENGAGEMENT.headers[3], dot: "#0F9F94" },
                { label: ENGAGEMENT.headers[4], dot: "#E3A600" },
              ]}
              rows={ENGAGEMENT.rows}
              minWidth="min-w-[760px]"
            />
          </div>
          <p className="mt-5 flex max-w-4xl gap-3 text-sm leading-relaxed text-gray-600">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />
            <span><RichText text={ENGAGEMENT.note} /></span>
          </p>
          <MidCta href={CONTACT_HREF} cta={ENGAGEMENT.cta} />
        </div>
      </section>

      {/* ───────────── Workflow ───────────── */}
      <section id="workflow" aria-labelledby="workflow-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="workflow-heading" eyebrow="Nine steps">{WORKFLOW.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{WORKFLOW.intro}</p>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {WORKFLOW.steps.map((s, i) => (
              <li key={s.title} className="flex flex-col rounded-2xl border border-gray-100 bg-[#faf9f7] p-5">
                <div className="flex items-center">
                  <span aria-hidden="true" className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="step-line" />
                </div>
                <h3 className="mt-4 font-bold leading-snug text-[#1a1a1a]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.text}</p>
              </li>
            ))}
          </ol>
          <Callout icon={RiTeamLine} lead="Working with you:">{WORKFLOW.withYou}</Callout>
        </div>
      </section>

      {/* ───────────── Industries ───────────── */}
      <section id="industries" aria-labelledby="industries-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="industries-heading" eyebrow="Eight sectors">{INDUSTRIES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{INDUSTRIES.intro}</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.items.map((s) => (
              <li key={s.title} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-5">
                <IconTile icon={ICONS[s.icon]} size="sm" />
                <h3 className="mt-3 font-bold leading-snug text-[#1a1a1a]">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600"><RichText text={s.text} /></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Why ClickMasters ───────────── */}
      <section id="why-clickmasters" aria-labelledby="why-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Why us">{WHY.title}</SectionHeading>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(WHY.items)} columns="sm:grid-cols-2 lg:grid-cols-4" />
          </div>
          <p className={`mt-8 ${P}`}><RichText text={WHY.about} /></p>
        </div>
      </section>

      <FaqSection
        title="Hiring Flutter Developers: Frequently Asked Questions"
        intro="Skills, Android and iOS, Flutter vs React Native, backends, offline, testing and what to prepare, answered plainly."
        faqs={FAQS}
      />

      <FinalCta
        links={relatedLinks("/hire/flutter-developers")}
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Hire Flutter Developers", href: CONTACT_HREF }}
        secondaryCta={{ label: "Explore all hiring models", href: "/hire" }}
      />
    </>
  );
}
