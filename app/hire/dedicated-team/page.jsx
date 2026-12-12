// /hire/dedicated-team: Hire a Dedicated Development Team page.
// Content: ./content.ts (from the Hire Dedicated Team SEO pack). Fully server-rendered.
// This real folder takes precedence over the app/hire/[slug] placeholder route.
import {
  RiArrowDownLine, RiArrowLeftRightLine, RiBookOpenLine, RiBriefcaseLine, RiBuilding2Line, RiCheckLine,
  RiCheckboxCircleLine, RiCloseCircleLine, RiCloudLine, RiCodeSSlashLine, RiCompass3Line, RiCopyrightLine,
  RiDatabase2Line, RiExchangeLine, RiFileShield2Line, RiFocus3Line, RiGitBranchLine, RiGlobalLine,
  RiGraduationCapLine, RiHeartPulseLine, RiHome4Line, RiInformationLine, RiKeyLine, RiLayoutGridLine, RiLayoutLine,
  RiLightbulbLine, RiLockLine, RiMoneyPoundCircleLine, RiPaletteLine, RiRefreshLine, RiRoadMapLine, RiServerLine,
  RiShakeHandsLine, RiShieldCheckLine, RiShieldUserLine, RiShoppingCart2Line, RiSmartphoneLine, RiSparkling2Line,
  RiStackLine, RiTeamLine, RiTestTubeLine, RiToolsLine, RiTruckLine, RiUserSettingsLine, RiUserStarLine,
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
  COLLAB, COMPARISON, CONTACT_HREF, FAQS, FINAL_CTA, HERO, INDUSTRIES, PATH, PROCESS, ROLES, SCHEMA_SERVICE, SECURITY,
  SEO, TEAM_TYPES, TECH, WHAT_IS, WHY, WORK,
} from "./content";
import { relatedLinks } from "../../lib/internal-links";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Hire Developers", path: "/hire" },
  { name: "Dedicated Development Team", path: PATH },
];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  target: RiFocus3Line, dedicated: RiUserStarLine, roles: RiUserSettingsLine, tools: RiToolsLine,
  integrate: RiShakeHandsLine, flex: RiArrowLeftRightLine,
  delivery: RiRoadMapLine, design: RiPaletteLine, engineering: RiCodeSSlashLine,
  web: RiGlobalLine, mobile: RiSmartphoneLine, stack: RiStackLine, saas: RiLayoutGridLine, ai: RiSparkling2Line,
  enterprise: RiBuilding2Line, cloud: RiCloudLine, modernise: RiRefreshLine,
  frontend: RiLayoutLine, backend: RiServerLine, database: RiDatabase2Line,
  lock: RiLockLine, least: RiShieldUserLine, changes: RiExchangeLine, repo: RiGitBranchLine, key: RiKeyLine,
  data: RiFileShield2Line, test: RiTestTubeLine, handover: RiBookOpenLine, ip: RiCopyrightLine,
  health: RiHeartPulseLine, finance: RiMoneyPoundCircleLine, education: RiGraduationCapLine, cart: RiShoppingCart2Line,
  home: RiHome4Line, truck: RiTruckLine, briefcase: RiBriefcaseLine,
  business: RiLightbulbLine, fit: RiCheckboxCircleLine, architecture: RiCompass3Line,
};
const withIcons = (items) => items.map((it) => ({ ...it, icon: ICONS[it.icon] }));

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const SERIF = { fontFamily: "Garamond, serif" };
const FAINT = "border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24";
const PLAIN = "bg-white py-16 lg:py-24";
const H3_SERIF = "text-[22px] font-bold leading-snug text-[#1a1a1a] lg:text-2xl";

const TONES = {
  purple: "bg-[#faf5fd] ring-[#AF00E8]/15 text-[#7a1fa2]",
  teal: "bg-[#f1fbf9] ring-[#0F9F94]/20 text-[#0b6f68]",
  sun: "bg-[#fffaeb] ring-[#E3A600]/25 text-[#8a6400]",
  grey: "bg-[#faf9f7] ring-gray-200 text-gray-700",
};

/** Hero figure: your product owner sets direction → the dedicated team → your product. */
function TeamDiagram() {
  const team = [
    ["Technical lead", false], ["Frontend", false], ["Backend", false], ["QA", false], ["DevOps", true], ["UI/UX", true],
  ];
  return (
    <div role="img" aria-label={HERO.figureAlt} className="text-sm">
      <p className="flex items-center justify-center gap-2 rounded-xl bg-[#fffaeb] px-3 py-3 text-[13px] font-semibold text-[#8a6400] ring-1 ring-[#E3A600]/30">
        <RiUserStarLine aria-hidden="true" className="h-4 w-4" />Your product owner sets priorities
      </p>
      <div aria-hidden="true" className="flex justify-center py-2 text-[#AF00E8]/60"><RiArrowDownLine className="h-5 w-5" /></div>
      <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] p-4 text-white">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9c2ff]">
          <RiTeamLine aria-hidden="true" className="h-3.5 w-3.5" />Your dedicated team
        </p>
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {team.map(([name, partTime]) => (
            <li key={name} className="rounded-lg bg-white/10 px-2 py-2 text-center text-[11.5px] font-semibold leading-tight">
              {name}
              {partTime && <span className="mt-0.5 block text-[10px] font-normal text-gray-300">part-time</span>}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-center text-[11px] text-gray-300">Two-week sprints · code review · progress reviews</p>
      </div>
      <div aria-hidden="true" className="flex justify-center py-2 text-[#AF00E8]/60"><RiArrowDownLine className="h-5 w-5" /></div>
      <p className="flex items-center justify-center gap-2 rounded-xl bg-[#f1fbf9] px-3 py-3 text-[13px] font-semibold text-[#0b6f68] ring-1 ring-[#0F9F94]/20">
        <RiShieldCheckLine aria-hidden="true" className="h-4 w-4" />Your product, evolving release by release
      </p>
    </div>
  );
}

export default function HireDedicatedTeam() {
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
        primaryCta={{ label: "Discuss Your Team Requirements", href: CONTACT_HREF }}
        secondaryCta={{ label: "Explore Our Development Capabilities", href: "/services/software-development" }}
        figureLabel="You set direction, the team delivers"
        figure={<TeamDiagram />}
        figcaption="Typical team shape. Roles and allocation are proposed after we understand your product."
      />

      <ScopingCallBlock path={PATH} service="a dedicated development team" />

      {/* ───────────── What is ───────────── */}
      <section id="what-is" aria-labelledby="what-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="what-heading" eyebrow="The model">{WHAT_IS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{WHAT_IS.intro}</p>
            <p className="mt-4 text-[15px] font-semibold text-[#1a1a1a]">{WHAT_IS.listIntro}</p>
          </div>
          <div className="mt-8">
            <IconCardGrid items={withIcons(WHAT_IS.items)} columns="sm:grid-cols-2 lg:grid-cols-3" />
          </div>
          <p className="mt-6 flex max-w-4xl gap-3 text-sm leading-relaxed text-gray-600">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{WHAT_IS.outro}
          </p>

          <h3 id="fit" className={`mt-14 scroll-mt-28 ${H3_SERIF}`} style={SERIF}>{WHAT_IS.fitTitle}</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-[#f1fbf9] p-6 ring-1 ring-[#0F9F94]/20 sm:p-8">
              <p className="text-lg font-bold text-[#1a1a1a]">{WHAT_IS.fitYesTitle}</p>
              <ul className="mt-4 space-y-2.5">
                {WHAT_IS.fitYes.map((it) => (
                  <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                    <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F94]" />{it}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-[#fffaeb] p-6 ring-1 ring-[#E3A600]/25 sm:p-8">
              <p className="text-lg font-bold text-[#1a1a1a]">{WHAT_IS.fitNoTitle}</p>
              <ul className="mt-4 space-y-2.5">
                {WHAT_IS.fitNo.map((it) => (
                  <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                    <RiCloseCircleLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B58300]" />{it}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className={`mt-6 ${P}`}><RichText text={WHAT_IS.fitLink} /></p>
        </div>
      </section>

      {/* ───────────── Roles ───────────── */}
      <section id="roles" aria-labelledby="roles-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="roles-heading" eyebrow="Possible roles">{ROLES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ROLES.intro}</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-5">
              {ROLES.groups.slice(0, 2).map((g) => (
                <RoleGroup key={g.title} group={g} />
              ))}
            </div>
            <RoleGroup group={ROLES.groups[2]} />
          </div>

          <h3 id="team-shapes" className={`mt-14 scroll-mt-28 ${H3_SERIF}`} style={SERIF}>{ROLES.shapesTitle}</h3>
          <p className={`mt-3 max-w-3xl ${P}`}>{ROLES.shapesIntro}</p>
          <div className="mt-6">
            <ComparisonTable
              labelledBy="team-shapes"
              headers={ROLES.shapesHeaders.map((label) => ({ label }))}
              rows={ROLES.shapes}
              minWidth="min-w-[640px]"
            />
          </div>
          <MidCta href={CONTACT_HREF} cta={ROLES.cta} />
        </div>
      </section>

      {/* ───────────── Team types ───────────── */}
      <section id="team-types" aria-labelledby="types-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="types-heading" eyebrow="Eight team types">{TEAM_TYPES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{TEAM_TYPES.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {TEAM_TYPES.items.map((t) => (
              <li key={t.title} className="flex flex-col rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[t.icon]} />
                  <h3 className="text-[20px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{t.title}</h3>
                </div>
                <dl className="mt-5 space-y-3 text-sm leading-relaxed">
                  {Object.entries(TEAM_TYPES.labels).map(([key, label]) => (
                    <div key={key} className="grid gap-1 sm:grid-cols-[130px_1fr] sm:gap-4">
                      <dt className={`text-[11px] font-bold uppercase tracking-wider sm:pt-0.5 ${key === "suits" ? "text-[#0F9F94]" : "text-[#7a1fa2]"}`}>{label}</dt>
                      <dd className="text-gray-700"><RichText text={t[key]} /></dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Technology ───────────── */}
      <section id="technology" aria-labelledby="tech-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="tech-heading" eyebrow="Chosen to fit your product">{TECH.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{TECH.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TECH.groups.map((g) => (
              <li key={g.title} className="flex flex-col rounded-3xl border border-gray-100 bg-white p-6">
                <div className="flex items-start justify-between gap-3">
                  <IconTile icon={ICONS[g.icon]} size="sm" />
                  {g.logos && <Logos names={g.logos} />}
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">{g.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600"><RichText text={g.text} /></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── What a team can work on ───────────── */}
      <section id="work" aria-labelledby="work-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="work-heading" eyebrow="Typical scenarios">{WORK.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{WORK.intro}</p>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {WORK.items.map(([term, text]) => (
              <li key={term} className="flex gap-2.5 rounded-2xl border border-gray-100 bg-[#faf9f7] p-4 text-sm leading-relaxed text-gray-700">
                <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                <span><Lead term={term} text={text} /></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Process ───────────── */}
      <section id="process" aria-labelledby="process-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="process-heading" eyebrow="Seven steps">{PROCESS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{PROCESS.intro}</p>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.steps.map((s, i) => (
              <li key={s.title} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-5">
                <div className="flex items-center">
                  <span aria-hidden="true" className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="step-line" />
                </div>
                <h3 className="mt-4 font-bold leading-snug text-[#1a1a1a]">Step {i + 1} – {s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.text}</p>
              </li>
            ))}
          </ol>
          <MidCta href={CONTACT_HREF} cta={PROCESS.cta} />
        </div>
      </section>

      {/* ───────────── Collaboration ───────────── */}
      <section id="collaboration" aria-labelledby="collab-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="collab-heading" eyebrow="You stay in control">{COLLAB.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{COLLAB.intro}</p>
          </div>
          <h3 id="responsibilities" className={`mt-12 scroll-mt-28 ${H3_SERIF}`} style={SERIF}>{COLLAB.decidesTitle}</h3>
          <div className="mt-6">
            <ComparisonTable
              labelledBy="responsibilities"
              headers={[
                { label: COLLAB.decidesHeaders[0] },
                { label: COLLAB.decidesHeaders[1], dot: "#E3A600" },
                { label: COLLAB.decidesHeaders[2], dot: "#AF00E8" },
              ]}
              rows={COLLAB.decides}
              minWidth="min-w-[680px]"
            />
          </div>
          <p className="mt-4 flex max-w-4xl gap-3 text-sm leading-relaxed text-gray-600">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{COLLAB.decidesNote}
          </p>

          <div id="rhythm" className="mt-12 scroll-mt-28 rounded-3xl bg-[#faf5fd] p-6 ring-1 ring-[#AF00E8]/15 sm:p-8">
            <h3 className={H3_SERIF} style={SERIF}>{COLLAB.rhythmTitle}</h3>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {COLLAB.rhythm.map(([term, text]) => (
                <li key={term} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                  <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                  <span><Lead term={term} text={text} /></span>
                </li>
              ))}
            </ul>
          </div>
          <p className={`mt-6 ${P}`}><RichText text={COLLAB.more} /></p>
        </div>
      </section>

      {/* ───────────── Comparison ───────────── */}
      <section id="comparison" aria-labelledby="compare-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="compare-heading" eyebrow="An honest comparison">{COMPARISON.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{COMPARISON.intro}</p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="compare-heading"
              headers={[
                { label: "Aspect" },
                { label: COMPARISON.headers[1], dot: "#AF00E8" },
                { label: COMPARISON.headers[2], dot: "#0F9F94" },
                { label: COMPARISON.headers[3], dot: "#E3A600" },
                { label: COMPARISON.headers[4], dot: "#9ca3af" },
              ]}
              rows={COMPARISON.rows}
              minWidth="min-w-[900px]"
            />
          </div>
          <h3 className="mt-10 text-lg font-bold text-[#1a1a1a]">{COMPARISON.summaryTitle}</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {COMPARISON.summary.map((s) => (
              <li key={s.term} className={`rounded-2xl p-5 ring-1 ${TONES[s.tone]}`}>
                <p className="text-[11px] font-bold uppercase tracking-wider">{s.term}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-700"><RichText text={s.text} /></p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 max-w-4xl ${P}`}>{COMPARISON.outro}</p>
          <MidCta href={CONTACT_HREF} cta={COMPARISON.cta} />
        </div>
      </section>

      {/* ───────────── Security ───────────── */}
      <section id="security" aria-labelledby="security-heading" className="relative scroll-mt-28 overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="security-heading" eyebrow="Clear from day one" dark>{SECURITY.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{SECURITY.intro}</p>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(SECURITY.items)} dark columns="sm:grid-cols-2 lg:grid-cols-3" compact />
          </div>
          <p className="mt-6 flex max-w-4xl gap-3 rounded-2xl bg-white/[0.04] px-5 py-4 text-[13px] leading-relaxed text-gray-400 ring-1 ring-white/10">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />{SECURITY.disclaimer}
          </p>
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
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.items.map((it) => (
              <li key={it.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-6">
                <IconTile icon={ICONS[it.icon]} />
                <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600"><RichText text={it.text} /></p>
              </li>
            ))}
          </ul>
          <p className={`mt-8 ${P}`}><RichText text={WHY.about} /></p>
        </div>
      </section>

      <FaqSection
        title="Dedicated Development Team: Frequently Asked Questions"
        intro="What a dedicated team is, when it fits, roles, control, quality, IP and what to prepare, answered plainly."
        faqs={FAQS}
      />

      <FinalCta
        links={relatedLinks("/hire/dedicated-team")}
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Discuss Your Team Requirements", href: CONTACT_HREF }}
        secondaryCta={{ label: "Compare all hiring models", href: "/hire" }}
      />
    </>
  );
}

/** A card listing one group of possible team roles. */
function RoleGroup({ group }) {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <IconTile icon={ICONS[group.icon]} />
        <h3 className={H3_SERIF} style={SERIF}>{group.title}</h3>
      </div>
      <ul className="mt-5 space-y-3">
        {group.items.map(([term, text]) => (
          <li key={term} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AF00E8]" />
            <span><Lead term={term} text={text} /></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
