// /hire/react-developers: Hire React Developers page.
// Content: ./content.ts (from the Hire React Developers SEO pack). Fully server-rendered.
// This real folder takes precedence over the app/hire/[slug] placeholder route.
import {
  RiAccountCircleLine, RiArrowDownLine, RiArrowLeftRightLine, RiBookOpenLine, RiBuilding2Line, RiChat3Line,
  RiCheckLine, RiCodeBoxLine, RiContactsBook2Line, RiDashboard3Line, RiGitBranchLine, RiGitMergeLine,
  RiInformationLine, RiLayoutGridLine, RiLayoutLine, RiListCheck2, RiNextjsLine, RiNodeTree, RiPaletteLine,
  RiPlugLine, RiQuestionAnswerLine, RiReactjsLine, RiRefreshLine, RiRocket2Line, RiShieldCheckLine,
  RiShoppingCart2Line, RiSparkling2Line, RiStackLine, RiTaskLine, RiTeamLine, RiTestTubeLine, RiUserAddLine,
  RiUserHeartLine, RiUserLine, RiUserStarLine,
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
  ASSESSMENT, BUILD, CONTACT_HREF, ECOSYSTEM, ENGAGEMENT, EXISTING, FAQS, FINAL_CTA, HERO, PATH, QUALITY, SCENARIOS,
  SCHEMA_SERVICE, SEO, SKILLS, SPECIALISATIONS, VS_NEXT, WHY, WORKFLOW,
} from "./content";
import { relatedLinks } from "../../lib/internal-links";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Hire Developers", path: "/hire" },
  { name: "Hire React Developers", path: PATH },
];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  frontend: RiLayoutLine, typescript: RiCodeBoxLine, nextjs: RiNextjsLine, ui: RiPaletteLine, fullstack: RiStackLine,
  enterprise: RiBuilding2Line, react: RiReactjsLine, architecture: RiNodeTree, api: RiPlugLine, test: RiTestTubeLine,
  rocket: RiRocket2Line, saas: RiLayoutGridLine, crm: RiContactsBook2Line, cart: RiShoppingCart2Line,
  portal: RiAccountCircleLine, dashboard: RiDashboard3Line, ai: RiSparkling2Line, modernise: RiRefreshLine,
  developer: RiUserLine, dedicated: RiUserStarLine, team: RiTeamLine, project: RiTaskLine,
  onboard: RiUserAddLine, repo: RiGitBranchLine, standards: RiListCheck2, docs: RiBookOpenLine, chat: RiChat3Line,
  review: RiGitMergeLine, users: RiUserHeartLine, shield: RiShieldCheckLine, flex: RiArrowLeftRightLine,
};
const withIcons = (items) => items.map((it) => ({ ...it, icon: ICONS[it.icon] }));

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const SERIF = { fontFamily: "Garamond, serif" };
const FAINT = "border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24";
const PLAIN = "bg-white py-16 lg:py-24";
const H3_SERIF = "text-[22px] font-bold leading-snug text-[#1a1a1a] lg:text-2xl";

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

/** Hero figure: a React + TypeScript interface built from components, connected through a typed API to your backend. */
function ReactDiagram() {
  const components = ["<Layout />", "<Filters />", "<DataTable />", "<Chart />", "<Form />", "<AuthGuard />"];
  return (
    <div role="img" aria-label={HERO.figureAlt} className="text-sm">
      <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] p-4 text-white">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9c2ff]">
          <RiReactjsLine aria-hidden="true" className="h-4 w-4" />React + TypeScript interface
        </p>
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {components.map((c) => (
            <li key={c} className="rounded-md bg-white/10 px-2 py-1.5 text-center font-mono text-[11px]">{c}</li>
          ))}
        </ul>
        <p className="mt-3 text-center text-[11px] text-gray-300">Reusable components · state · tests</p>
      </div>
      <div aria-hidden="true" className="flex justify-center py-2 text-[#AF00E8]/60"><RiArrowDownLine className="h-5 w-5" /></div>
      <p className="flex items-center justify-center gap-2 rounded-xl bg-[#faf5fd] px-3 py-2.5 text-[12.5px] font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20">
        <RiPlugLine aria-hidden="true" className="h-4 w-4" />Typed REST or GraphQL API contract
      </p>
      <div aria-hidden="true" className="flex justify-center py-2 text-[#AF00E8]/60"><RiArrowDownLine className="h-5 w-5" /></div>
      <ul className="grid grid-cols-3 gap-2 text-center text-[12px] font-semibold text-[#0b6f68]">
        {["Node.js", "Python", "Laravel"].map((b) => (
          <li key={b} className="rounded-xl bg-[#f1fbf9] px-2 py-2.5 ring-1 ring-[#0F9F94]/20">{b}</li>
        ))}
      </ul>
    </div>
  );
}

export default function HireReactDevelopers() {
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
        primaryCta={{ label: "Hire React Developers", href: CONTACT_HREF }}
        secondaryCta={{ label: "Discuss Your React Project", href: "#engagement" }}
        figureLabel="Interface, API and backend, connected"
        figure={<ReactDiagram />}
        figcaption="Illustrative architecture. Your developer works with the stack you already have."
      />

      <ScopingCallBlock path={PATH} service="hiring React developers" />

      {/* ───────────── What they build ───────────── */}
      <section id="what-they-build" aria-labelledby="build-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="build-heading" eyebrow="Twelve application types">{BUILD.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{BUILD.intro}</p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="build-heading"
              headers={BUILD.headers.map((label) => ({ label }))}
              rows={linkedRows(BUILD.rows)}
              minWidth="min-w-[820px]"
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
                    <dd className="mt-0.5 text-gray-700">{s.choose}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#7a1fa2]">Look for</dt>
                    <dd className="mt-0.5 text-gray-700"><Rich text={s.lookFor} /></dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          <MidCta href={CONTACT_HREF} cta={SPECIALISATIONS.cta} />
        </div>
      </section>

      {/* ───────────── React vs Next.js ───────────── */}
      <section id="react-vs-nextjs" aria-labelledby="vs-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <SectionHeading id="vs-heading" eyebrow="A hiring question, not just a technology one">{VS_NEXT.title}</SectionHeading>
              <p className={`mt-5 ${P}`}>{VS_NEXT.intro}</p>
            </div>
            <Logos names={["React", "Next.js"]} />
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="vs-heading"
              headers={[{ label: "Aspect" }, { label: VS_NEXT.headers[1], dot: "#5EEAD4" }, { label: VS_NEXT.headers[2], dot: "#AF00E8" }]}
              rows={VS_NEXT.rows}
              minWidth="min-w-[720px]"
            />
          </div>
          <p className="mt-6 flex max-w-4xl gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />
            <span><strong className="font-semibold text-[#1a1a1a]">Hiring takeaway: </strong><RichText text={VS_NEXT.takeaway} /></span>
          </p>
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
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                      <span><Rich text={it} /></span>
                    </li>
                  ))}
                </ul>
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
                      <dt className="text-sm font-bold text-[#1a1a1a]">{tech}</dt>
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
                  <p className="mt-2 pl-8 text-sm leading-relaxed text-gray-600">{q.look}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────────── Scenarios ───────────── */}
      <section id="scenarios" aria-labelledby="scenarios-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="scenarios-heading" eyebrow="By requirement">{SCENARIOS.title}</SectionHeading>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SCENARIOS.items.map((s) => (
              <li key={s.title} className="flex flex-col rounded-2xl border border-gray-100 bg-[#faf9f7] p-5">
                <IconTile icon={ICONS[s.icon]} size="sm" />
                <h3 className="mt-3 font-bold leading-snug text-[#1a1a1a]">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600"><RichText text={s.text} /></p>
              </li>
            ))}
          </ul>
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
        </div>
      </section>

      {/* ───────────── Workflow ───────────── */}
      <section id="workflow" aria-labelledby="workflow-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="workflow-heading" eyebrow="Eight steps">{WORKFLOW.title}</SectionHeading>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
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
          <p className={`mt-8 max-w-4xl ${P}`}>{WORKFLOW.outro}</p>
          <MidCta href={CONTACT_HREF} cta={WORKFLOW.cta} />
        </div>
      </section>

      {/* ───────────── Quality ───────────── */}
      <section id="quality" aria-labelledby="quality-heading" className="relative scroll-mt-28 overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="quality-heading" eyebrow="Measure first" dark>{QUALITY.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{QUALITY.intro}</p>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {QUALITY.items.map(([term, text]) => (
              <li key={term} className="flex gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-relaxed text-gray-300">
                <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
                <span><strong className="font-semibold text-white">{term}{/^(Responsive|Semantic|Browser)/.test(term) ? "" : ":"}</strong> {text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-gray-300">
            <RichText text={QUALITY.more} className="font-medium text-white underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]" />
          </p>
        </div>
      </section>

      {/* ───────────── Existing application and team ───────────── */}
      <section id="existing" aria-labelledby="existing-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="existing-heading" eyebrow="Joining what you already have">{EXISTING.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{EXISTING.intro}</p>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {EXISTING.items.map(([term, text]) => (
              <li key={term} className="flex gap-2.5 rounded-2xl border border-gray-100 bg-white p-4 text-sm leading-relaxed text-gray-700">
                <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                <span><Lead term={term} text={text} sep="" /></span>
              </li>
            ))}
          </ul>
          <h3 className={`mt-14 ${H3_SERIF}`} style={SERIF}>{EXISTING.joinTitle}</h3>
          <div className="mt-6">
            <IconCardGrid items={withIcons(EXISTING.join)} columns="sm:grid-cols-2 lg:grid-cols-3" compact />
          </div>
          <p className="mt-6 flex max-w-4xl gap-3 text-sm leading-relaxed text-gray-600">
            <RiShieldCheckLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#0F9F94]" />{EXISTING.confidentiality}
          </p>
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
        title="Hiring React Developers: Frequently Asked Questions"
        intro="Skills, React vs Next.js, TypeScript, backends, existing apps, performance and what to prepare, answered plainly."
        faqs={FAQS}
      />

      <FinalCta
        links={relatedLinks("/hire/react-developers")}
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Hire React Developers", href: CONTACT_HREF }}
        secondaryCta={{ label: "Explore all hiring models", href: "/hire" }}
      />
    </>
  );
}
