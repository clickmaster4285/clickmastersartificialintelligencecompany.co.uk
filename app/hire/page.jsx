// /hire: Hire Developers pillar page.
// Content: ./content.ts (from the Hire Developers Pillar SEO pack). Fully server-rendered.
// /hire/* sub-pages: real folders (e.g. ./ai-developers) or placeholders (app/hire/[slug]); link each from here once live.
import {
  RiArrowDownLine, RiBrainLine, RiBriefcaseLine, RiBugLine, RiBuilding2Line, RiCheckLine,
  RiCheckboxCircleLine, RiCloudLine, RiCodeBoxLine, RiCodeSSlashLine, RiCompass3Line, RiContactsBook2Line,
  RiCopyrightLine, RiDatabase2Line, RiExchangeLine, RiExpandUpDownLine, RiEyeLine, RiFileEditLine, RiFileShield2Line,
  RiFlowChart, RiGitBranchLine, RiGlobalLine, RiGraduationCapLine, RiHandCoinLine, RiHeartPulseLine, RiHome4Line,
  RiInformationLine, RiKeyLine, RiLayoutGridLine, RiLayoutLine, RiListCheck2, RiLockLine,
  RiMoneyPoundCircleLine, RiNodeTree, RiPaletteLine, RiPlugLine, RiPresentationLine, RiPuzzle2Line, RiRefreshLine,
  RiRoadMapLine, RiRocket2Line, RiServerLine, RiShieldCheckLine, RiShieldUserLine, RiShoppingCart2Line,
  RiSmartphoneLine, RiSparkling2Line, RiStackLine, RiTaskLine, RiTeamLine, RiToolsLine, RiTruckLine, RiUserLine,
} from "../Components/icons";

import JsonLd from "../Components/JsonLd";
import ScopingCallBlock from "../Components/ScopingCallBlock";
import { Lead, Logos, MidCta } from "../Components/HirePageParts";
import { IconTile, SectionHeading, WRAP } from "../Components/ServicePageUI";
import {
  ComparisonTable, FaqSection, FinalCta, IconCardGrid, RichText, ServiceHero, faqPageJsonLd,
} from "../Components/ServicePageSections";
import { absoluteUrl, detailPageJsonLd, detailPageMetadata } from "../lib/site";
import {
  COLLAB, CONTACT_HREF, EXPERTISE, EXTERNAL, FAQS, FINAL_CTA, HERO, INDUSTRIES, MODELS, PATH, PROCESS, PROJECTS,
  ROLES, SCHEMA_SERVICE, SECURITY, SEO, STANDARDS, TECH, WHY,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [{ name: "Hire Developers", path: PATH }];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  tech: RiStackLine, complexity: RiNodeTree, capacity: RiExpandUpDownLine, architecture: RiCompass3Line,
  lifecycle: RiRoadMapLine, maintain: RiToolsLine,
  frontend: RiLayoutLine, backend: RiServerLine, fullstack: RiStackLine, mobile: RiSmartphoneLine, ai: RiSparkling2Line,
  ml: RiBrainLine, cloud: RiCloudLine, database: RiDatabase2Line,
  custom: RiPuzzle2Line, saas: RiLayoutGridLine, rocket: RiRocket2Line, enterprise: RiBuilding2Line,
  crm: RiContactsBook2Line, cart: RiShoppingCart2Line, web: RiGlobalLine, api: RiPlugLine, automation: RiFlowChart,
  modernise: RiRefreshLine,
  developer: RiUserLine, team: RiTeamLine, project: RiTaskLine,
  devs: RiCodeSSlashLine, product: RiListCheck2, design: RiPaletteLine, qa: RiBugLine, stakeholders: RiPresentationLine,
  repo: RiGitBranchLine, least: RiShieldUserLine, key: RiKeyLine, data: RiFileShield2Line, confidential: RiLockLine,
  nda: RiFileEditLine, ip: RiCopyrightLine, oss: RiCodeBoxLine, handover: RiExchangeLine,
  health: RiHeartPulseLine, finance: RiMoneyPoundCircleLine, education: RiGraduationCapLine, truck: RiTruckLine,
  home: RiHome4Line, briefcase: RiBriefcaseLine,
  stack: RiStackLine, fit: RiCheckboxCircleLine, visible: RiEyeLine, commercial: RiHandCoinLine,
  standards: RiShieldCheckLine,
};
const withIcons = (items) => items.map((it) => ({ ...it, icon: ICONS[it.icon] }));

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const SERIF = { fontFamily: "Garamond, serif" };
const FAINT = "border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24";
const PLAIN = "bg-white py-16 lg:py-24";

/** ItemList of the eight role sections (anchors on this page), from hire-pillar-schema.json. */
const ROLES_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${absoluteUrl(PATH)}#roles`,
  name: "Developer roles",
  itemListElement: ROLES.items.map((r, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: r.title,
    url: `${absoluteUrl(PATH)}#${r.id}`,
  })),
};

function TechHeading({ id, title, logos }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h3 id={id} className="text-[22px] font-bold leading-snug text-[#1a1a1a] lg:text-2xl" style={SERIF}>{title}</h3>
      {logos && <Logos names={logos} />}
    </div>
  );
}

/** Hero figure: eight roles → arrow → three engagement models. */
function HireDiagram() {
  return (
    <div role="img" aria-label={HERO.figureAlt} className="text-sm">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">Roles you can add</p>
      <ul className="mt-2 grid grid-cols-2 gap-2">
        {ROLES.items.map((r) => {
          const Icon = ICONS[r.icon];
          return (
            <li key={r.id} className="flex items-center gap-2 rounded-xl border border-gray-100 bg-[#faf9f7] px-3 py-2 text-[12.5px] font-semibold text-gray-700">
              <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#AF00E8]" />
              {r.title.replace(/ Developers$| Engineers$/, "")}
            </li>
          );
        })}
      </ul>
      <div aria-hidden="true" className="flex justify-center py-2 text-[#AF00E8]/60">
        <RiArrowDownLine className="h-5 w-5" />
      </div>
      <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] p-4 text-white">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9c2ff]">Engaged the way that suits you</p>
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {MODELS.items.map((m) => {
            const Icon = ICONS[m.icon];
            return (
              <li key={m.title} className="flex flex-col items-center gap-1.5 rounded-xl bg-white/10 px-2 py-3 text-center text-[11.5px] font-semibold leading-tight">
                <Icon aria-hidden="true" className="h-5 w-5 text-[#5EEAD4]" />
                {m.title.replace(" Development", "")}
              </li>
            );
          })}
        </ul>
      </div>
      <p className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#f1fbf9] px-3 py-2.5 text-[12.5px] font-semibold text-[#0b6f68] ring-1 ring-[#0F9F94]/20">
        <RiShieldCheckLine aria-hidden="true" className="h-4 w-4" />Agreed in writing before work starts
      </p>
    </div>
  );
}

export default function HirePillar() {
  return (
    <>
      <JsonLd
        data={detailPageJsonLd({
          path: PATH,
          name: SEO.ogTitle,
          description: SEO.description,
          crumbs: CRUMBS,
          service: SCHEMA_SERVICE,
        })}
      />
      <JsonLd data={ROLES_JSON_LD} />
      <JsonLd data={faqPageJsonLd(FAQS)} />

      <ServiceHero
        crumbs={CRUMBS.map((c) => ({ name: c.name, href: c.path }))}
        eyebrow={HERO.eyebrow}
        title={HERO.title}
        titleAccent={HERO.titleAccent}
        lead={HERO.lead}
        audience={HERO.audience}
        primaryCta={{ label: "Discuss Your Project", href: CONTACT_HREF }}
        secondaryCta={{ label: "Explore Developer Expertise", href: "#roles" }}
        stats={HERO.stats}
        figureLabel="From the right roles to the right model"
        figure={<HireDiagram />}
        figcaption="Roles and model are recommended after discovery; suitability and availability are confirmed before anything is agreed."
      />

      <ScopingCallBlock path={PATH} service="hiring developers" />

      {/* ───────────── Find the right expertise ───────────── */}
      <section aria-labelledby="expertise-heading" className={PLAIN}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="expertise-heading" eyebrow="Before you hire">{EXPERTISE.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{EXPERTISE.intro}</p>
          </div>
          <h3 className="mt-12 text-[22px] font-bold text-[#1a1a1a] lg:text-2xl" style={SERIF}>{EXPERTISE.questionsTitle}</h3>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERTISE.questions.map((q, i) => (
              <li key={q.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-5">
                <div className="flex items-center justify-between">
                  <IconTile icon={ICONS[q.icon]} size="sm" />
                  <span aria-hidden="true" className="text-[26px] font-bold leading-none text-transparent [-webkit-text-stroke:1.2px_#AF00E8]" style={SERIF}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-3 font-bold leading-snug text-[#1a1a1a]">{q.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{q.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex max-w-4xl gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />
            <span><RichText text={EXPERTISE.handoff} /></span>
          </p>
        </div>
      </section>

      {/* ───────────── Roles ───────────── */}
      <section id="roles" aria-labelledby="roles-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="roles-heading" eyebrow="Eight roles">{ROLES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ROLES.intro}</p>
          </div>
          <nav aria-label="Developer roles" className="mt-8">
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
                  {[
                    ["Typical responsibilities", r.responsibilities],
                    ["Technologies", r.technologies],
                    ["Suitable projects", r.projects],
                    ["Business scenario", r.scenario],
                  ].map(([label, text]) => (
                    <div key={label} className="grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-4">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#7a1fa2] sm:pt-0.5">{label}</dt>
                      <dd className="text-gray-700">{text}</dd>
                    </div>
                  ))}
                </dl>
                {r.consider && (
                  <p className="mt-5 rounded-xl bg-[#fffaeb] px-4 py-3 text-[13px] leading-relaxed text-gray-700 ring-1 ring-[#E3A600]/25">
                    <span className="font-bold text-[#8a6400]">Consider: </span>{r.consider}
                  </p>
                )}
                {r.more && <p className="mt-5 text-sm text-gray-600"><RichText text={r.more} /></p>}
              </li>
            ))}
          </ul>
          <MidCta href={CONTACT_HREF} cta={ROLES.cta} />
        </div>
      </section>

      {/* ───────────── Technology ───────────── */}
      <section id="technology" aria-labelledby="tech-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="tech-heading" eyebrow="Strengths and limitations">{TECH.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{TECH.intro}</p>
          </div>

          {[TECH.frontend, TECH.backend].map((g, gi) => (
            <div key={g.title} className="mt-12">
              <TechHeading id={`tech-table-${gi}`} title={g.title} logos={g.logos} />
              <div className="mt-5">
                <ComparisonTable
                  labelledBy={`tech-table-${gi}`}
                  headers={g.headers.map((label) => ({ label }))}
                  rows={g.rows}
                  minWidth="min-w-[820px]"
                />
              </div>
              <p className="mt-4 text-sm text-gray-600"><RichText text={g.links} /></p>
            </div>
          ))}

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8">
              <TechHeading title={TECH.mobile.title} logos={TECH.mobile.logos} />
              <p className={`mt-4 ${P}`}><RichText text={TECH.mobile.text} /></p>
            </div>
            <div className="rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8">
              <TechHeading title={TECH.cloud.title} logos={TECH.cloud.logos} />
              <p className={`mt-4 ${P}`}><RichText text={TECH.cloud.text} /></p>
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
            <div className="rounded-3xl bg-[#0d0a12] p-6 text-white sm:p-8">
              <div className="flex items-center gap-3">
                <IconTile icon={RiSparkling2Line} dark />
                <h3 className="text-[22px] font-bold leading-snug lg:text-2xl" style={SERIF}>{TECH.ai.title}</h3>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">{TECH.ai.intro}</p>
              <ul className="mt-4 space-y-3">
                {TECH.ai.items.map(([term, text]) => (
                  <li key={term} className="flex gap-2.5 text-sm leading-relaxed text-gray-300">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e9c2ff]" />
                    <span>
                      <strong className="font-semibold text-white">{term}:</strong>{" "}
                      <RichText text={text} className="font-medium text-white underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]" />
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl bg-white/[0.06] px-4 py-3 text-[13px] leading-relaxed text-gray-300 ring-1 ring-white/10">
                <strong className="text-white">Limitations to weigh: </strong>{TECH.ai.limits}
              </p>
            </div>
            <div className="rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8">
              <TechHeading title={TECH.databases.title} />
              <div className="mt-4"><Logos names={TECH.databases.logos} /></div>
              <ul className="mt-5 space-y-3">
                {TECH.databases.items.map(([term, text]) => (
                  <li key={term} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AF00E8]" />
                    <span><Lead term={term} text={text} /></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Project types ───────────── */}
      <section aria-labelledby="projects-heading" className={FAINT}>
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
                      <dt className={`text-[11px] font-bold uppercase tracking-wider ${key === "model" ? "text-[#0F9F94]" : "text-gray-500"}`}>{label}</dt>
                      <dd className="mt-0.5 text-gray-700"><RichText text={p[key]} /></dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Engagement models ───────────── */}
      <section aria-labelledby="models-heading" className={PLAIN}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="models-heading" eyebrow="Engagement models">{MODELS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{MODELS.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {MODELS.items.map((m, i) => (
              <li
                key={m.title}
                className={`flex flex-col rounded-3xl p-6 sm:p-8 ${i === 1 ? "bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] text-white" : "border border-gray-100 bg-[#faf9f7]"}`}
              >
                <div className="flex items-center justify-between">
                  <IconTile icon={ICONS[m.icon]} dark={i === 1} />
                  <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${i === 1 ? "bg-white/10 text-[#e9c2ff]" : "bg-white text-[#7a1fa2] ring-1 ring-[#AF00E8]/15"}`}>
                    {m.tag}
                  </span>
                </div>
                <h3 className={`mt-5 text-[24px] font-bold leading-snug ${i === 1 ? "text-white" : "text-[#1a1a1a]"}`} style={SERIF}>{m.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${i === 1 ? "text-gray-300" : "text-gray-600"}`}>
                  <RichText text={m.text} className={i === 1 ? "font-medium text-white underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]" : undefined} />
                </p>
              </li>
            ))}
          </ul>

          <h3 id="compare-heading" className="mt-14 text-[22px] font-bold text-[#1a1a1a] lg:text-2xl" style={SERIF}>{MODELS.compareTitle}</h3>
          <div className="mt-5">
            <ComparisonTable
              labelledBy="compare-heading"
              headers={[
                { label: "Aspect" },
                { label: MODELS.headers[1], dot: "#5EEAD4" },
                { label: MODELS.headers[2], dot: "#AF00E8" },
                { label: MODELS.headers[3], dot: "#E3A600" },
              ]}
              rows={MODELS.rows}
              minWidth="min-w-[820px]"
            />
          </div>
          <p className={`mt-6 max-w-4xl ${P}`}>{MODELS.outro}</p>
          <MidCta href={CONTACT_HREF} cta={MODELS.cta} />
        </div>
      </section>

      {/* ───────────── External expertise ───────────── */}
      <section aria-labelledby="external-heading" className={FAINT}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="external-heading" eyebrow="An honest view">{EXTERNAL.title}</SectionHeading>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-100 sm:p-8">
              <h3 className="text-lg font-bold text-[#1a1a1a]">{EXTERNAL.gainTitle}</h3>
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {EXTERNAL.gains.map(([term, text]) => (
                  <li key={term} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                    <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                    <span><Lead term={term} text={text} sep="" /></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-[#fffaeb] p-6 ring-1 ring-[#E3A600]/25 sm:p-8">
              <h3 className="text-lg font-bold text-[#1a1a1a]">{EXTERNAL.askTitle}</h3>
              <p className="mt-4 text-sm leading-relaxed text-gray-700">{EXTERNAL.ask}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Process ───────────── */}
      <section aria-labelledby="process-heading" className={PLAIN}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="process-heading" eyebrow="Ten steps">{PROCESS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{PROCESS.intro}</p>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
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
          <MidCta href={CONTACT_HREF} cta={PROCESS.cta} />
        </div>
      </section>

      {/* ───────────── Engineering standards ───────────── */}
      <section aria-labelledby="standards-heading" className={FAINT}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="standards-heading" eyebrow="How we work">{STANDARDS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{STANDARDS.intro}</p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="standards-heading"
              headers={STANDARDS.headers.map((label) => ({ label }))}
              rows={STANDARDS.rows}
              minWidth="min-w-[760px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── Working alongside your team ───────────── */}
      <section id="working-together" aria-labelledby="collab-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="collab-heading" eyebrow="Team extension">{COLLAB.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{COLLAB.intro}</p>
          </div>
          <h3 className="mt-12 text-[22px] font-bold text-[#1a1a1a] lg:text-2xl" style={SERIF}>{COLLAB.withTitle}</h3>
          <div className="mt-6">
            <IconCardGrid items={withIcons(COLLAB.with)} columns="sm:grid-cols-2 lg:grid-cols-3" compact />
          </div>
          <div className="mt-10 rounded-3xl bg-[#faf5fd] p-6 ring-1 ring-[#AF00E8]/15 sm:p-8">
            <h3 className="text-[22px] font-bold text-[#1a1a1a] lg:text-2xl" style={SERIF}>{COLLAB.dailyTitle}</h3>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {COLLAB.daily.map(([term, text]) => (
                <li key={term} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                  <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                  <span><Lead term={term} text={text} /></span>
                </li>
              ))}
            </ul>
          </div>
          <p className={`mt-6 max-w-4xl ${P}`}><RichText text={COLLAB.outro} /></p>
        </div>
      </section>

      {/* ───────────── Security, confidentiality and IP ───────────── */}
      <section aria-labelledby="security-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="security-heading" eyebrow="Your code, data and plans" dark>{SECURITY.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{SECURITY.intro}</p>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(SECURITY.items)} dark columns="sm:grid-cols-2 lg:grid-cols-3" compact />
          </div>
          <p className="mt-6 flex max-w-4xl gap-3 rounded-2xl bg-white/[0.04] px-5 py-4 text-[13px] leading-relaxed text-gray-400 ring-1 ring-white/10">
            <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" />{SECURITY.disclaimer}
          </p>
          <MidCta href={CONTACT_HREF} cta={SECURITY.cta} dark />
        </div>
      </section>

      {/* ───────────── Industries ───────────── */}
      <section aria-labelledby="industries-heading" className={FAINT}>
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
      <section aria-labelledby="why-heading" className={PLAIN}>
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
        title="Hiring Software Developers: Frequently Asked Questions"
        intro="Engagement models, technologies, working with your team, IP, duration and cost, answered plainly."
        faqs={FAQS}
      />

      <FinalCta
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Discuss Your Project", href: CONTACT_HREF }}
        secondaryCta={{ label: "Contact ClickMasters", href: "/contact" }}
      />
    </>
  );
}
