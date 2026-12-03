// /hire/ai-developers: Hire AI Developers page.
// Content: ./content.ts (from the Hire AI Developers SEO pack). Fully server-rendered.
// This real folder takes precedence over the app/hire/[slug] placeholder route.
import {
  RiArrowDownLine, RiBrainLine, RiBuilding2Line, RiChat3Line, RiCodeSSlashLine, RiCompass3Line,
  RiContactsBook2Line, RiCopyrightLine, RiCustomerService2Line, RiDatabase2Line, RiErrorWarningLine, RiExchangeLine,
  RiFileSearchLine, RiFileTextLine, RiFlowChart, RiGlobalLine, RiGraduationCapLine, RiHeartPulseLine, RiHome4Line,
  RiInformationLine, RiLayoutGridLine, RiLineChartLine, RiLockLine, RiMagicLine, RiMoneyPoundCircleLine, RiPlugLine,
  RiQuestionAnswerLine, RiRadarLine, RiRobot2Line, RiRocket2Line, RiSearchEyeLine, RiShieldCheckLine,
  RiShieldKeyholeLine, RiShoppingCart2Line, RiSparkling2Line, RiTaskLine, RiTeamLine, RiTestTubeLine,
  RiThumbUpLine, RiTruckLine, RiUserFollowLine, RiUserLine, RiUserStarLine, RiBookOpenLine, RiCloudLine,
  RiListCheck2,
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
  ASSESSMENT, CONTACT_HREF, ENGAGEMENT, FAQS, FINAL_CTA, GOVERNANCE, HERO, INDUSTRIES, PATH, PROCESS, PROJECTS, ROLES,
  SCHEMA_SERVICE, SEO, TECH, WHY,
} from "./content";
import { relatedLinks } from "../../lib/internal-links";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Hire Developers", path: "/hire" },
  { name: "Hire AI Developers", path: PATH },
];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  software: RiCodeSSlashLine, genai: RiMagicLine, llm: RiSparkling2Line, agent: RiRobot2Line, rag: RiFileSearchLine,
  ml: RiBrainLine, nlp: RiChat3Line,
  code: RiCodeSSlashLine, flow: RiFlowChart, database: RiDatabase2Line, cloud: RiCloudLine,
  web: RiGlobalLine, assistant: RiQuestionAnswerLine, document: RiFileTextLine, predict: RiLineChartLine,
  recommend: RiThumbUpLine, crm: RiContactsBook2Line, saas: RiLayoutGridLine, support: RiCustomerService2Line,
  developer: RiUserLine, dedicated: RiUserStarLine, team: RiTeamLine, project: RiTaskLine,
  privacy: RiShieldKeyholeLine, api: RiPlugLine, lock: RiLockLine, evaluate: RiTestTubeLine, human: RiUserFollowLine,
  warning: RiErrorWarningLine, monitor: RiRadarLine, docs: RiBookOpenLine, ip: RiCopyrightLine,
  health: RiHeartPulseLine, finance: RiMoneyPoundCircleLine, education: RiGraduationCapLine, cart: RiShoppingCart2Line,
  home: RiHome4Line, truck: RiTruckLine, enterprise: RiBuilding2Line,
  requirements: RiSearchEyeLine, architecture: RiCompass3Line, chat: RiChat3Line, rocket: RiRocket2Line,
  flex: RiExchangeLine,
};
const withIcons = (items) => items.map((it) => ({ ...it, icon: ICONS[it.icon] }));

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const SERIF = { fontFamily: "Garamond, serif" };
const FAINT = "border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24";
const PLAIN = "bg-white py-16 lg:py-24";
const H3_SERIF = "text-[22px] font-bold leading-snug text-[#1a1a1a] lg:text-2xl";

/** Hero figure: seven AI specialisations → arrow → four ways to engage them. */
function AiHireDiagram() {
  return (
    <div role="img" aria-label={HERO.figureAlt} className="text-sm">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">AI specialisations</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {ROLES.items.map((r) => {
          const Icon = ICONS[r.icon];
          return (
            <li key={r.id} className="flex items-center gap-1.5 rounded-xl border border-gray-100 bg-[#faf9f7] px-3 py-2 text-[12.5px] font-semibold text-gray-700">
              <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#AF00E8]" />{r.short}
            </li>
          );
        })}
      </ul>
      <div aria-hidden="true" className="flex justify-center py-2 text-[#AF00E8]/60">
        <RiArrowDownLine className="h-5 w-5" />
      </div>
      <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] p-4 text-white">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9c2ff]">Engaged as</p>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {ENGAGEMENT.items.map((m) => {
            const Icon = ICONS[m.icon];
            return (
              <li key={m.title} className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-[12px] font-semibold leading-tight">
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#5EEAD4]" />{m.title.replace("Multidisciplinary ", "")}
              </li>
            );
          })}
        </ul>
      </div>
      <ul className="mt-3 grid grid-cols-3 gap-2 text-center text-[11.5px] font-semibold text-[#0b6f68]">
        {["Evaluation", "Security", "Human review"].map((t) => (
          <li key={t} className="flex items-center justify-center gap-1.5 rounded-xl bg-[#f1fbf9] px-2 py-2 ring-1 ring-[#0F9F94]/20">
            <RiShieldCheckLine aria-hidden="true" className="h-3.5 w-3.5" />{t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HireAiDevelopers() {
  return (
    <>
      <JsonLd
        data={detailPageJsonLd({
          path: PATH,
          name: SEO.title + " | ClickMasters",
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
        audience={<RichText text={HERO.audience} />}
        stats={HERO.stats}
        primaryCta={{ label: "Discuss Your AI Development Requirements", href: CONTACT_HREF }}
        secondaryCta={{ label: "Explore AI Developer Roles", href: "#specialisations" }}
        figureLabel="The right AI skills, engaged your way"
        figure={<AiHireDiagram />}
        figcaption="Specialisms and model are recommended after discovery; suitability and availability are confirmed before anything is agreed."
      />

      <ScopingCallBlock path={PATH} service="hiring AI developers" />

      {/* ───────────── Specialisations ───────────── */}
      <section id="specialisations" aria-labelledby="roles-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="roles-heading" eyebrow="Seven specialisations">{ROLES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ROLES.intro}</p>
          </div>
          <nav aria-label="AI developer specialisations" className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {ROLES.items.map((r) => (
                <li key={r.id}>
                  <a href={`#${r.id}`} className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-gray-700 ring-1 ring-gray-200 hover:text-[#AF00E8] hover:ring-[#AF00E8]/40">
                    {r.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="mt-10 grid gap-5 lg:grid-cols-2">
            {ROLES.items.map((r) => (
              <li key={r.id} id={r.id} className="flex scroll-mt-28 flex-col rounded-3xl border border-gray-100 bg-white p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[r.icon]} />
                  <h3 className="text-[22px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{r.title}</h3>
                </div>
                <p className={`mt-4 ${P}`}>{r.text}</p>
                <dl className="mt-5 flex-1 space-y-3 text-sm leading-relaxed">
                  {[["Responsibilities", r.responsibilities], ["Use when", r.useWhen]].map(([label, text]) => (
                    <div key={label} className="grid gap-1 sm:grid-cols-[130px_1fr] sm:gap-4">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#7a1fa2] sm:pt-0.5">{label}</dt>
                      <dd className="text-gray-700">{text}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 rounded-xl bg-[#fffaeb] px-4 py-3 text-[13px] leading-relaxed text-gray-700 ring-1 ring-[#E3A600]/25">
                  <span className="font-bold text-[#8a6400]">{r.noteLabel}: </span>{r.note}
                </p>
                <p className="mt-5 text-sm text-gray-600"><RichText text={r.more} /></p>
              </li>
            ))}
            <li className="flex gap-3 rounded-3xl bg-[#0d0a12] p-6 text-sm leading-relaxed text-gray-300 sm:p-8 lg:items-center">
              <RiSearchEyeLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#e9c2ff]" />
              <span><strong className="text-white">Computer vision: </strong>{ROLES.visionNote}</span>
            </li>
          </ul>
          <MidCta href={CONTACT_HREF} cta={ROLES.cta} />
        </div>
      </section>

      {/* ───────────── Technology ───────────── */}
      <section id="technology" aria-labelledby="tech-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="tech-heading" eyebrow="Chosen to fit the requirement">{TECH.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{TECH.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TECH.groups.map((g) => (
              <li key={g.title} className="flex flex-col rounded-3xl border border-gray-100 bg-[#faf9f7] p-6">
                <div className="flex items-start justify-between gap-3">
                  <IconTile icon={ICONS[g.icon]} size="sm" />
                  {g.logos && <Logos names={g.logos} />}
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug text-[#1a1a1a]">{g.title}</h3>
                <ul className="mt-3 space-y-2.5">
                  {g.items.map(([term, text]) => (
                    <li key={term} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AF00E8]" />
                      <span><Lead term={term} text={text} /></span>
                    </li>
                  ))}
                </ul>
                {g.note && <p className="mt-4 text-[13px] italic leading-relaxed text-gray-500">{g.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Projects ───────────── */}
      <section id="projects" aria-labelledby="projects-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="projects-heading" eyebrow="Twelve project types">{PROJECTS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{PROJECTS.intro}</p>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {PROJECTS.items.map((p, i) => (
              <li key={p.title} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[p.icon]} size="sm" />
                  <h3 className="font-bold leading-snug text-[#1a1a1a]">
                    <span className="text-[#AF00E8]">{i + 1}.</span> {p.title}
                  </h3>
                </div>
                <dl className="mt-4 space-y-2.5 text-sm leading-relaxed">
                  {Object.entries(PROJECTS.labels).map(([key, label]) => (
                    <div key={key}>
                      <dt className={`text-[11px] font-bold uppercase tracking-wider ${key === "application" ? "text-[#0F9F94]" : "text-gray-500"}`}>{label}</dt>
                      <dd className="mt-0.5 text-gray-700"><RichText text={p[key]} /></dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Engagement ───────────── */}
      <section id="engagement" aria-labelledby="engagement-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="engagement-heading" eyebrow="Engagement options">{ENGAGEMENT.title}</SectionHeading>
            <p className={`mt-5 ${P}`}><RichText text={ENGAGEMENT.intro} /></p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {ENGAGEMENT.items.map((m, i) => {
              const dark = i === 2;
              return (
                <li key={m.title} className={`flex flex-col rounded-3xl p-6 ${dark ? "bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] text-white" : "border border-gray-100 bg-[#faf9f7]"}`}>
                  <div className="flex items-center justify-between gap-2">
                    <IconTile icon={ICONS[m.icon]} dark={dark} />
                    <span className={`rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider ${dark ? "bg-white/10 text-[#e9c2ff]" : "bg-white text-[#7a1fa2] ring-1 ring-[#AF00E8]/15"}`}>{m.tag}</span>
                  </div>
                  <h3 className={`mt-5 text-[21px] font-bold leading-snug ${dark ? "text-white" : "text-[#1a1a1a]"}`} style={SERIF}>{m.title}</h3>
                  <p className={`mt-3 flex-1 text-sm leading-relaxed ${dark ? "text-gray-300" : "text-gray-600"}`}>
                    <RichText text={m.text} className={dark ? "font-medium text-white underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]" : undefined} />
                  </p>
                  <dl className={`mt-5 space-y-3 border-t pt-4 text-[13px] leading-relaxed ${dark ? "border-white/10 text-gray-300" : "border-gray-200 text-gray-700"}`}>
                    {[["Best for", m.bestFor], ["You provide", m.provide]].map(([label, text]) => (
                      <div key={label}>
                        <dt className={`text-[11px] font-bold uppercase tracking-wider ${dark ? "text-[#5EEAD4]" : "text-[#0F9F94]"}`}>{label}</dt>
                        <dd className="mt-0.5">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              );
            })}
          </ul>

          <h3 id="compare-heading" className={`mt-14 ${H3_SERIF}`} style={SERIF}>{ENGAGEMENT.compareTitle}</h3>
          <div className="mt-5">
            <ComparisonTable
              labelledBy="compare-heading"
              headers={[
                { label: "Aspect" },
                { label: ENGAGEMENT.headers[1], dot: "#5EEAD4" },
                { label: ENGAGEMENT.headers[2], dot: "#0F9F94" },
                { label: ENGAGEMENT.headers[3], dot: "#AF00E8" },
                { label: ENGAGEMENT.headers[4], dot: "#E3A600" },
              ]}
              rows={ENGAGEMENT.rows}
              minWidth="min-w-[880px]"
            />
          </div>
          <p className="mt-5 flex max-w-4xl gap-3 text-sm leading-relaxed text-gray-600">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{ENGAGEMENT.note}
          </p>
          <MidCta href={CONTACT_HREF} cta={ENGAGEMENT.cta} />
        </div>
      </section>

      {/* ───────────── Assessment ───────────── */}
      <section id="assessment" aria-labelledby="assessment-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionHeading id="assessment-heading" eyebrow="A buyer's checklist">{ASSESSMENT.title}</SectionHeading>
              <p className={`mt-5 ${P}`}>{ASSESSMENT.intro}</p>
              <p className="mt-6 flex gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
                <RiUserStarLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{ASSESSMENT.outro}
              </p>
            </div>
            <ol className="space-y-3">
              {ASSESSMENT.items.map((q, i) => (
                <li key={q.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5">
                  <span aria-hidden="true" className="text-[26px] font-bold leading-none text-transparent [-webkit-text-stroke:1.2px_#AF00E8]" style={SERIF}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-bold leading-snug text-[#1a1a1a]">{q.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{q.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────────── Process ───────────── */}
      <section id="process" aria-labelledby="process-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="process-heading" eyebrow="Eight steps">{PROCESS.title}</SectionHeading>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {PROCESS.steps.map((s, i) => (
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
          <p className="mt-8 flex max-w-4xl gap-3 rounded-2xl bg-[#f1fbf9] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#0F9F94]/20">
            <RiListCheck2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#0F9F94]" />
            <span><strong className="font-semibold text-[#1a1a1a]">Your role: </strong>{PROCESS.yourRole}</span>
          </p>
          <MidCta href={CONTACT_HREF} cta={PROCESS.cta} />
        </div>
      </section>

      {/* ───────────── Governance ───────────── */}
      <section id="governance" aria-labelledby="governance-heading" className="relative scroll-mt-28 overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="governance-heading" eyebrow="Designed in, not added at the end" dark>{GOVERNANCE.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{GOVERNANCE.intro}</p>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(GOVERNANCE.items)} dark columns="sm:grid-cols-2 lg:grid-cols-3" compact />
          </div>
          <p className="mt-6 flex max-w-4xl gap-3 rounded-2xl bg-white/[0.04] px-5 py-4 text-[13px] leading-relaxed text-gray-400 ring-1 ring-white/10">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />{GOVERNANCE.disclaimer}
          </p>
          <MidCta href={CONTACT_HREF} cta={GOVERNANCE.cta} dark />
        </div>
      </section>

      {/* ───────────── Industries ───────────── */}
      <section id="industries" aria-labelledby="industries-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="industries-heading" eyebrow="Sector context">{INDUSTRIES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{INDUSTRIES.intro}</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.items.map((ind) => (
              <li key={ind.title} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-5">
                <IconTile icon={ICONS[ind.icon]} size="sm" />
                <h3 className="mt-3 font-bold text-[#1a1a1a]">{ind.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600"><RichText text={ind.text} /></p>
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
        title="Hiring AI Developers: Frequently Asked Questions"
        intro="Roles, skills, engagement models, security, integration and what to prepare, answered plainly."
        faqs={FAQS}
      />

      <FinalCta
        links={relatedLinks("/hire/ai-developers")}
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Discuss Your AI Development Requirements", href: CONTACT_HREF }}
        secondaryCta={{ label: "Explore all hiring models", href: "/hire" }}
      />
    </>
  );
}
