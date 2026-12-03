// /hire/staff-augmentation: IT Staff Augmentation page.
// Content: ./content.ts (from the IT Staff Augmentation SEO pack). Fully server-rendered.
// This real folder takes precedence over the app/hire/[slug] placeholder route.
import {
  RiAddLine, RiArrowLeftRightLine, RiBarChart2Line, RiBookOpenLine, RiBrainLine, RiBuilding2Line, RiCalendarCheckLine,
  RiChat3Line, RiCheckLine, RiCloseCircleLine, RiCloudLine, RiCodeBoxLine, RiDatabase2Line, RiFileTextLine,
  RiFlowChart, RiGitBranchLine, RiGitMergeLine, RiInformationLine, RiLayoutGridLine, RiLayoutLine, RiListCheck2,
  RiMegaphoneLine, RiPaletteLine, RiRefreshLine, RiRocket2Line, RiServerLine, RiShieldCheckLine,
  RiSmartphoneLine, RiStackLine, RiTaskLine, RiTeamLine, RiTestTubeLine, RiUserSearchLine, RiUserSettingsLine,
  RiUserStarLine, RiVideoChatLine,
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
  BENEFITS, BUSINESS_TYPES, COMPARISON, CONTACT_HREF, FAQS, FINAL_CTA, HERO, PARTNER, PATH, PROCESS, SCHEMA_SERVICE,
  SECURITY, SEO, SPECIALISTS, TECHNOLOGY, WHAT_IS, WHEN, WHY, WORKING,
} from "./content";
import { relatedLinks } from "../../lib/internal-links";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Hire Developers", path: "/hire" },
  { name: "IT Staff Augmentation", path: PATH },
];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  frontend: RiLayoutLine, backend: RiServerLine, fullstack: RiStackLine, mobile: RiSmartphoneLine, ai: RiBrainLine,
  cloud: RiCloudLine, database: RiDatabase2Line, test: RiTestTubeLine, ui: RiPaletteLine,
  workflow: RiFlowChart, lead: RiUserSettingsLine, sprint: RiCalendarCheckLine, standup: RiVideoChatLine,
  tasks: RiTaskLine, standards: RiListCheck2, repo: RiGitBranchLine, review: RiGitMergeLine, docs: RiBookOpenLine,
  chat: RiChat3Line, rocket: RiRocket2Line, growth: RiBarChart2Line, enterprise: RiBuilding2Line,
  agency: RiMegaphoneLine, saas: RiLayoutGridLine, modernise: RiRefreshLine, team: RiTeamLine,
  match: RiUserSearchLine, code: RiCodeBoxLine, flex: RiArrowLeftRightLine, contract: RiFileTextLine, stack: RiStackLine,
};
const withIcons = (items) => items.map((it) => ({ ...it, icon: ICONS[it.icon] }));

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const SERIF = { fontFamily: "Garamond, serif" };
const FAINT = "border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24";
const PLAIN = "bg-white py-16 lg:py-24";
const H3_SERIF = "text-[22px] font-bold leading-snug text-[#1a1a1a] lg:text-2xl";
const TONE = {
  purple: "border-[#AF00E8]/25 bg-[#faf5fd] text-[#7a1fa2]",
  teal: "border-[#0F9F94]/25 bg-[#f1fbf9] text-[#0b6f68]",
  amber: "border-[#E3A600]/30 bg-[#fffaeb] text-[#8a6400]",
};

/** Table rows whose cells (after the row header) may contain links. */
const linkedRows = (rows) => rows.map((row) => row.map((cell, i) => (i === 0 ? cell : <RichText key={i} text={cell} />)));

/** Hero figure: your team and lead, with augmented professionals joining the same backlog, repo and sprint. */
function TeamDiagram() {
  return (
    <div role="img" aria-label={HERO.figureAlt} className="text-sm">
      <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] p-4 text-white">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9c2ff]">
          <RiUserSettingsLine aria-hidden="true" className="h-4 w-4" />Your technical lead sets direction
        </p>
        <ul className="mt-3 grid grid-cols-3 gap-2 text-center text-[11.5px]">
          {["Your developer", "Your developer", "Your QA"].map((r, i) => (
            <li key={i} className="rounded-md bg-white/10 px-2 py-1.5">{r}</li>
          ))}
        </ul>
        <div aria-hidden="true" className="my-2 flex items-center gap-2 text-[11px] text-[#5EEAD4]">
          <span className="h-px flex-1 bg-[#5EEAD4]/30" /><RiAddLine className="h-4 w-4" />joined by<span className="h-px flex-1 bg-[#5EEAD4]/30" />
        </div>
        <ul className="grid grid-cols-2 gap-2 text-center text-[11.5px] font-semibold">
          {["Augmented React developer", "Augmented DevOps engineer"].map((r) => (
            <li key={r} className="rounded-md bg-[#5EEAD4]/15 px-2 py-1.5 text-[#c9fbf3] ring-1 ring-[#5EEAD4]/30">{r}</li>
          ))}
        </ul>
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-2 text-center text-[12px] font-semibold text-[#7a1fa2] sm:grid-cols-4">
        {["One backlog", "Your repositories", "Your sprints", "Your reviews"].map((b) => (
          <li key={b} className="rounded-xl bg-[#faf5fd] px-2 py-2.5 ring-1 ring-[#AF00E8]/20">{b}</li>
        ))}
      </ul>
    </div>
  );
}

/** A two-column responsibility card. */
function RespColumn({ label, items, tone, icon: Icon }) {
  return (
    <div className={`rounded-3xl border p-6 ${TONE[tone]}`}>
      <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
        <Icon aria-hidden="true" className="h-5 w-5" />{label}
      </h4>
      <ul className="mt-4 space-y-2.5">
        {items.map((it) => (
          <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
            <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />{it}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function StaffAugmentation() {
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
        primaryCta={{ label: "Extend Your Development Team", href: CONTACT_HREF }}
        secondaryCta={{ label: "Discuss Your Staffing Requirements", href: "#specialists" }}
        figureLabel="Your team, extended"
        figure={<TeamDiagram />}
        figcaption="Illustrative. Roles and numbers depend on the gap you need to fill."
      />

      <ScopingCallBlock path={PATH} service="IT staff augmentation" />

      {/* ───────────── What is it ───────────── */}
      <section id="what-is" aria-labelledby="what-is-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <SectionHeading id="what-is-heading" eyebrow="Team extension, explained">{WHAT_IS.title}</SectionHeading>
              <p className={`mt-5 ${P}`}>{WHAT_IS.intro}</p>
              <p className="mt-6 flex gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
                <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{WHAT_IS.engaged}
              </p>
            </div>
            <div className="rounded-3xl border border-gray-100 bg-[#faf9f7] p-6">
              <p className="font-bold text-[#1a1a1a]">{WHAT_IS.practiceLead}</p>
              <ul className="mt-4 space-y-2.5">
                {WHAT_IS.practice.map((it) => (
                  <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                    <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />{it}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3 id="responsibilities" className={`mt-16 scroll-mt-28 ${H3_SERIF}`} style={SERIF}>{WHAT_IS.respTitle}</h3>
          <p className={`mt-3 max-w-3xl ${P}`}>{WHAT_IS.respIntro}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <RespColumn label={WHAT_IS.client.label} items={WHAT_IS.client.items} tone="purple" icon={RiUserSettingsLine} />
            <RespColumn label={WHAT_IS.provider.label} items={WHAT_IS.provider.items} tone="teal" icon={RiUserSearchLine} />
          </div>
          <p className={`mt-6 max-w-4xl ${P}`}><RichText text={WHAT_IS.respNote} /></p>
        </div>
      </section>

      {/* ───────────── When it fits ───────────── */}
      <section id="when" aria-labelledby="when-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="when-heading" eyebrow="Honest fit">{WHEN.title}</SectionHeading>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="text-lg font-bold text-[#1a1a1a]">{WHEN.fitTitle}</h3>
              <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                {WHEN.fit.map(([term, text], i) => (
                  <li key={term} className="flex gap-3 rounded-2xl border border-gray-100 bg-white p-4 text-sm leading-relaxed text-gray-700">
                    <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#AF00E8]/10 text-xs font-bold text-[#7a1fa2]">{i + 1}</span>
                    <span><Lead term={term} text={text} sep="" /></span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="h-fit rounded-3xl bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] p-6 text-white lg:sticky lg:top-28">
              <h3 className="text-lg font-bold">{WHEN.notFitTitle}</h3>
              <ul className="mt-5 space-y-3">
                {WHEN.notFit.map((it) => (
                  <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-gray-300">
                    <RiCloseCircleLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#ff9db0]" />{it}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-relaxed text-gray-300">
                <RichText text={WHEN.notFitNote} className="font-medium text-white underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]" />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Specialists ───────────── */}
      <section id="specialists" aria-labelledby="specialists-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="specialists-heading" eyebrow="Nine specialist groups">{SPECIALISTS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SPECIALISTS.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {SPECIALISTS.items.map((s) => (
              <li key={s.id} id={s.id} className="flex scroll-mt-28 flex-col rounded-3xl border border-gray-100 bg-[#faf9f7] p-6">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[s.icon]} />
                  <h3 className="text-[20px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{s.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-gray-600"><RichText text={s.text} /></p>
              </li>
            ))}
          </ul>
          <MidCta href={CONTACT_HREF} cta={SPECIALISTS.cta} />
        </div>
      </section>

      {/* ───────────── Technology ───────────── */}
      <section id="technology" aria-labelledby="technology-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <SectionHeading id="technology-heading" eyebrow="Add what your team lacks">{TECHNOLOGY.title}</SectionHeading>
              <p className={`mt-5 ${P}`}>{TECHNOLOGY.intro}</p>
            </div>
            <Logos names={TECHNOLOGY.logos} />
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="technology-heading"
              headers={TECHNOLOGY.headers.map((label) => ({ label }))}
              rows={linkedRows(TECHNOLOGY.rows)}
              minWidth="min-w-[760px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── Process ───────────── */}
      <section id="process" aria-labelledby="process-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="process-heading" eyebrow="Seven steps">{PROCESS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{PROCESS.intro}</p>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {PROCESS.steps.map((s, i) => (
              <li key={s.title} className="flex flex-col rounded-2xl border border-gray-100 bg-[#faf9f7] p-5">
                <div className="flex items-center">
                  <span aria-hidden="true" className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="step-line" />
                </div>
                <h3 className="mt-4 font-bold leading-snug text-[#1a1a1a]"><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Working with your team ───────────── */}
      <section id="working-together" aria-labelledby="working-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="working-heading" eyebrow="Part of your team, not a separate group">{WORKING.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{WORKING.intro}</p>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {WORKING.items.map((it) => {
              const Icon = ICONS[it.icon];
              return (
                <li key={it.term} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-4 text-sm leading-relaxed text-gray-700">
                  <Icon aria-hidden="true" className="h-5 w-5 text-[#AF00E8]" />
                  <span className="mt-3"><Lead term={it.term} text={it.text} sep="" /></span>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 flex max-w-4xl gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
            <RiUserStarLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{WORKING.note}
          </p>
        </div>
      </section>

      {/* ───────────── Comparison ───────────── */}
      <section id="comparison" aria-labelledby="comparison-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="comparison-heading" eyebrow="Who directs, who is accountable">{COMPARISON.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{COMPARISON.intro}</p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="comparison-heading"
              headers={[
                { label: "Aspect" },
                { label: COMPARISON.headers[1], dot: "#AF00E8" },
                { label: COMPARISON.headers[2], dot: "#0F9F94" },
                { label: COMPARISON.headers[3], dot: "#E3A600" },
              ]}
              rows={COMPARISON.rows}
              minWidth="min-w-[820px]"
            />
          </div>
          <h3 className={`mt-12 ${H3_SERIF}`} style={SERIF}>Choosing between them</h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {COMPARISON.choose.map((c) => (
              <li key={c.term} className={`rounded-2xl border p-5 ${TONE[c.tone]}`}>
                <p className="text-sm font-bold uppercase tracking-wider">{c.term}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-700"><RichText text={c.text} /></p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 max-w-4xl ${P}`}><RichText text={COMPARISON.note} /></p>
          <p className={`mt-4 max-w-4xl ${P}`}>{COMPARISON.outsourced}</p>
          <MidCta href={CONTACT_HREF} cta={COMPARISON.cta} />
        </div>
      </section>

      {/* ───────────── Benefits and limits ───────────── */}
      <section id="benefits" aria-labelledby="benefits-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="benefits-heading" eyebrow="Benefits and limits">{BENEFITS.title}</SectionHeading>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="text-lg font-bold text-[#1a1a1a]">{BENEFITS.canTitle}</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {BENEFITS.can.map(([term, text]) => (
                  <li key={term} className="flex gap-2.5 rounded-2xl border border-gray-100 bg-white p-4 text-sm leading-relaxed text-gray-700">
                    <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                    <span><Lead term={term} text={text} sep="" /></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="h-fit rounded-3xl border border-[#E3A600]/30 bg-[#fffaeb] p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold text-[#1a1a1a]">
                <RiInformationLine aria-hidden="true" className="h-5 w-5 text-[#b07f00]" />{BENEFITS.notTitle}
              </h3>
              {BENEFITS.not.map((p) => (
                <p key={p.slice(0, 24)} className="mt-4 text-sm leading-relaxed text-gray-700">{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Security ───────────── */}
      <section id="security" aria-labelledby="security-heading" className="relative scroll-mt-28 overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="security-heading" eyebrow="Agreed before access" dark>{SECURITY.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{SECURITY.intro}</p>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {SECURITY.items.map(([term, text]) => (
              <li key={term} className="flex gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-relaxed text-gray-300">
                <RiShieldCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
                <span><strong className="font-semibold text-white">{term}</strong> {text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 flex max-w-4xl gap-3 text-sm leading-relaxed text-gray-400">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />{SECURITY.disclaimer}
          </p>
        </div>
      </section>

      {/* ───────────── Business types ───────────── */}
      <section id="business-types" aria-labelledby="business-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="business-heading" eyebrow="Six situations">{BUSINESS_TYPES.title}</SectionHeading>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {BUSINESS_TYPES.items.map((b) => (
              <li key={b.title} className="flex flex-col rounded-3xl border border-gray-100 bg-[#faf9f7] p-6">
                <IconTile icon={ICONS[b.icon]} size="sm" />
                <h3 className="mt-4 text-lg font-bold leading-snug text-[#1a1a1a]">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600"><RichText text={b.text} /></p>
              </li>
            ))}
          </ul>
          <p className={`mt-8 max-w-4xl ${P}`}>{BUSINESS_TYPES.note}</p>
        </div>
      </section>

      {/* ───────────── Choosing a partner ───────────── */}
      <section id="choosing-a-partner" aria-labelledby="partner-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <SectionHeading id="partner-heading" eyebrow="Seven checks">{PARTNER.title}</SectionHeading>
              <p className={`mt-5 ${P}`}>{PARTNER.intro}</p>
              <p className="mt-6 flex gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
                <RiUserStarLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{PARTNER.outro}
              </p>
            </div>
            <ol className="space-y-3">
              {PARTNER.items.map(([term, text], i) => (
                <li key={term} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 text-sm leading-relaxed text-gray-700">
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#AF00E8] text-xs font-bold text-white">{i + 1}</span>
                  <span><Lead term={term} text={text} sep="" /></span>
                </li>
              ))}
            </ol>
          </div>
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
        title="IT Staff Augmentation: Frequently Asked Questions"
        intro="Definitions, responsibilities, roles, comparisons with outsourcing and dedicated teams, security and what to prepare, answered plainly."
        faqs={FAQS}
      />

      <FinalCta
        links={relatedLinks("/hire/staff-augmentation")}
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Extend Your Development Team", href: CONTACT_HREF }}
        secondaryCta={{ label: "Explore all hiring models", href: "/hire" }}
      />
    </>
  );
}
