// /technologies/flutter: Flutter Development Services.
// Content: ./content.ts (from the Flutter Technology SEO pack). Fully server-rendered.
// This real folder takes precedence over the app/technologies/[slug] placeholder route.
import Link from "next/link";
import {
  RiApps2Line, RiArrowDownLine, RiArrowRightLine, RiBankCardLine, RiBankLine, RiBarChart2Line, RiBuilding2Line,
  RiCalendarCheckLine, RiChat3Line, RiCheckLine, RiCloseCircleLine, RiCloudLine, RiCodeSSlashLine,
  RiComputerLine, RiCpuLine, RiCustomerService2Line, RiDatabase2Line, RiErrorWarningLine, RiFlutterFill,
  RiGlobalLine, RiGraduationCapLine, RiHeartPulseLine, RiHome4Line, RiInformationLine, RiLayoutGridLine,
  RiLoopLeftLine, RiNodeTree, RiPaletteLine, RiPlugLine, RiPuzzle2Line, RiRadarLine, RiRefreshLine,
  RiRobot2Line, RiRocket2Line, RiRouteLine, RiScales3Line, RiServerLine, RiSettings3Line, RiShieldKeyholeLine,
  RiShoppingBag3Line, RiShuffleLine, RiSignalTowerLine, RiSmartphoneLine, RiSparkling2Line, RiSpeedUpLine,
  RiStackLine, RiTeamLine, RiTestTubeLine, RiTimerFlashLine, RiToolsLine, RiTruckLine, RiWheelchairLine,
} from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import ScopingCallBlock from "../../Components/ScopingCallBlock";
import TechLogoGroups from "../../Components/TechLogoGroups";
import { IconTile, SectionHeading, WRAP } from "../../Components/ServicePageUI";
import {
  ComparisonTable, FaqSection, FinalCta, IconCardGrid, ProcessGrid, RichText, ServiceHero, faqPageJsonLd,
} from "../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../lib/site";
import {
  AI, ARCHITECTURE, COMPARISON, EXPLAINED, FAQS, FINAL_CTA, FIT, HERO, HERO_FLOW, INDUSTRIES, INTEGRATIONS,
  MID_CTA_1, MID_CTA_2, PATH, PLATFORMS, PROCESS, QUALITY, SCHEMA_SERVICE, SEO, SERVICES, WHY,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Technologies", path: "/technologies" },
  { name: "Flutter", path: PATH },
];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  flutter: RiFlutterFill, dart: RiCodeSSlashLine, widgets: RiLayoutGridLine, layers: RiStackLine,
  reload: RiTimerFlashLine, compile: RiCpuLine, native: RiSmartphoneLine, custom: RiSettings3Line,
  enterprise: RiBuilding2Line, saas: RiApps2Line, desktop: RiComputerLine, modernise: RiRefreshLine,
  support: RiCustomerService2Line, design: RiPaletteLine, device: RiSmartphoneLine, lifecycle: RiLoopLeftLine,
  testing: RiTestTubeLine, release: RiRocket2Line, state: RiShuffleLine, di: RiPuzzle2Line,
  navigation: RiRouteLine, errors: RiErrorWarningLine, api: RiPlugLine, backend: RiServerLine,
  data: RiDatabase2Line, auth: RiShieldKeyholeLine, firebase: RiCloudLine, payments: RiBankCardLine,
  performance: RiSpeedUpLine, a11y: RiWheelchairLine, monitor: RiRadarLine, sparkle: RiSparkling2Line,
  plug: RiPlugLine, agent: RiRobot2Line, chat: RiChat3Line, realtime: RiSignalTowerLine,
  analytics: RiBarChart2Line, health: RiHeartPulseLine, finance: RiBankLine, retail: RiShoppingBag3Line,
  logistics: RiTruckLine, education: RiGraduationCapLine, property: RiHome4Line, workforce: RiTeamLine,
  system: RiNodeTree, honest: RiScales3Line, delivery: RiCalendarCheckLine, maintain: RiToolsLine,
};
const withIcons = (items) => items.map((it) => ({ ...it, icon: ICONS[it.icon] }));

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const SERIF = { fontFamily: "Garamond, serif" };
const CODE = "rounded bg-[#f3e8fa] px-1 py-0.5 font-mono text-[0.88em] text-[#6b1a8f]";

/** **bold**, *italic* and `code` markers, with [anchor](/path) links in the plain parts. */
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-[#1a1a1a]"><Rich text={part.slice(2, -2)} /></strong>;
    if (part.startsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    if (part.startsWith("`")) return <code key={i} className={CODE}>{part.slice(1, -1)}</code>;
    return <RichText key={i} text={part} />;
  });
}

function FlowArrow() {
  return (
    <div aria-hidden="true" className="flex justify-center py-1.5 text-[#AF00E8]/60">
      <RiArrowDownLine className="h-5 w-5" />
    </div>
  );
}

/** Hero diagram: one Dart codebase → Android, iOS, web, desktop, plus the platform-specific layer. */
function CodebaseDiagram() {
  return (
    <div role="img" aria-label={HERO.figureAlt} className="text-sm">
      <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12] px-4 py-3 text-white">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9c2ff]">
          <RiFlutterFill aria-hidden="true" className="h-4 w-4" />{HERO_FLOW.codebase}
        </p>
        <ul className="mt-2 grid grid-cols-2 gap-1.5">
          {HERO_FLOW.shared.map((s) => (
            <li key={s} className="rounded-md bg-white/10 px-2 py-1.5 text-[11.5px] font-semibold">{s}</li>
          ))}
        </ul>
      </div>
      <FlowArrow />
      <ul className="grid grid-cols-4 gap-2">
        {HERO_FLOW.targets.map((t, i) => {
          const Icon = [RiSmartphoneLine, RiSmartphoneLine, RiGlobalLine, RiComputerLine][i];
          return (
            <li key={t} className="flex flex-col items-center gap-1.5 rounded-xl bg-[#f1fbf9] px-1 py-3 text-center text-[12px] font-semibold text-[#0b6f68] ring-1 ring-[#0F9F94]/20">
              <Icon aria-hidden="true" className="h-5 w-5" />{t}
            </li>
          );
        })}
      </ul>
      <p className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#fffaeb] px-3 py-2.5 text-center text-[12px] font-semibold text-[#8a6400] ring-1 ring-[#E3A600]/30">
        <RiSettings3Line aria-hidden="true" className="h-4 w-4 shrink-0" />{HERO_FLOW.platform}
      </p>
    </div>
  );
}

function TickList({ items, className = "", icon: Icon = RiCheckLine, tone = "text-[#AF00E8]" }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((it) => (
        <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
          <Icon aria-hidden="true" className={`mt-0.5 h-4 w-4 shrink-0 ${tone}`} />
          <span><Rich text={it} /></span>
        </li>
      ))}
    </ul>
  );
}

/** Card with icon, heading, and optional paragraphs, list and closing line. */
function DetailCard({ item, bg = "bg-white" }) {
  return (
    <li className={`flex flex-col rounded-2xl border border-gray-100 p-6 sm:p-7 ${bg}`}>
      <div className="flex items-center gap-3">
        <IconTile icon={ICONS[item.icon]} size="sm" />
        <h3 className="text-lg font-bold text-[#1a1a1a]">{item.title}</h3>
      </div>
      {item.text && <p className="mt-4 text-sm leading-relaxed text-gray-600"><Rich text={item.text} /></p>}
      {item.paragraphs?.map((p) => <p key={p.slice(0, 24)} className="mt-4 text-sm leading-relaxed text-gray-600"><Rich text={p} /></p>)}
      {item.list && <TickList items={item.list} className="mt-4" />}
      {item.after && <p className="mt-4 text-sm leading-relaxed text-gray-600"><Rich text={item.after} /></p>}
    </li>
  );
}

function Note({ children, className = "" }) {
  return (
    <p className={`flex max-w-4xl gap-3 rounded-2xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-gray-700 ring-1 ring-[#AF00E8]/15 ${className}`}>
      <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />
      <span>{children}</span>
    </p>
  );
}

/** Mid-page prompt with a contact button (navigation CTA, not a contextual link). */
function MidCta({ text, label }) {
  return (
    <aside className="bg-white px-5 pb-4 sm:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-4 rounded-2xl bg-gradient-to-r from-[#2a0b3a] to-[#1a0d24] px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="max-w-2xl text-[15px] leading-relaxed text-gray-200">{text}</p>
        <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#AF00E8] hover:bg-[#f7effa]">
          {label}<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </aside>
  );
}

export default function FlutterTechnologyPage() {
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
      <JsonLd data={faqPageJsonLd(FAQS)} />

      <ServiceHero
        crumbs={CRUMBS.map((c) => ({ name: c.name, href: c.path }))}
        eyebrow={HERO.eyebrow}
        title={HERO.title}
        titleAccent={HERO.titleAccent}
        lead={HERO.lead}
        audience={HERO.audience}
        primaryCta={{ label: "Discuss Your Flutter Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Development Services", href: "/services" }}
        stats={HERO.stats}
        figureLabel="One codebase, several platforms"
        figure={<CodebaseDiagram />}
        figcaption="Illustrative architecture, not a client project."
      />

      <ScopingCallBlock path={PATH} service="Flutter development" />

      {/* ───────────── 1. Explained ───────────── */}
      <section aria-labelledby="explained-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="explained-heading" eyebrow="Flutter and Dart">{EXPLAINED.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{EXPLAINED.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {EXPLAINED.items.map((it) => <DetailCard key={it.title} item={it} bg="bg-[#faf9f7]" />)}
          </ul>
        </div>
      </section>

      {/* ───────────── 2. Fit ───────────── */}
      <section aria-labelledby="fit-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="fit-heading" eyebrow="An honest view">{FIT.title}</SectionHeading>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-[#f1fbf9] p-6 ring-1 ring-[#0F9F94]/20 sm:p-8">
              <h3 className="text-[22px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{FIT.good.title}</h3>
              <TickList items={FIT.good.items} className="mt-5" tone="text-[#0F9F94]" />
            </div>
            <div className="rounded-2xl bg-[#fffaeb] p-6 ring-1 ring-[#E3A600]/25 sm:p-8">
              <h3 className="text-[22px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{FIT.other.title}</h3>
              <TickList items={FIT.other.items} className="mt-5" icon={RiCloseCircleLine} tone="text-[#B58300]" />
            </div>
          </div>
          <p className="mt-6 text-[15px] font-semibold text-gray-800">{FIT.outro}</p>
        </div>
      </section>

      {/* ───────────── 3. Services ───────────── */}
      <section id="services" aria-labelledby="services-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="What we deliver">{SERVICES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{SERVICES.intro}</p>
          </div>
          <ol className="mt-10 grid gap-5 lg:grid-cols-2">
            {SERVICES.items.map((s, i) => (
              <li key={s.id} id={s.id} className="scroll-mt-28 flex flex-col rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <IconTile icon={ICONS[s.icon]} />
                    <h3 className="text-[22px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{s.title}</h3>
                  </div>
                  <span aria-hidden="true" className="text-[28px] font-bold leading-none text-transparent [-webkit-text-stroke:1.2px_#AF00E8]" style={SERIF}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className={`mt-4 ${P}`}><Rich text={s.text} /></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── 4. Android and iOS ───────────── */}
      <section aria-labelledby="platforms-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="platforms-heading" eyebrow="Two stores, one codebase">{PLATFORMS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}><Rich text={PLATFORMS.intro} /></p>
          </div>

          <div className="mt-10 rounded-3xl border border-gray-100 bg-white p-6 sm:p-8">
            <h3 className="text-[22px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{PLATFORMS.shared.title}</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl bg-[#f1fbf9] p-5 ring-1 ring-[#0F9F94]/20">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0b6f68]">Shared</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {PLATFORMS.shared.shared.map((s) => <li key={s} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 ring-1 ring-[#0F9F94]/20">{s}</li>)}
                </ul>
              </div>
              <div className="rounded-2xl bg-[#fffaeb] p-5 ring-1 ring-[#E3A600]/25">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8a6400]">Platform-specific</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {PLATFORMS.shared.specific.map((s) => <li key={s} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 ring-1 ring-[#E3A600]/25">{s}</li>)}
                </ul>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-600">{PLATFORMS.shared.note}</p>
          </div>

          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {PLATFORMS.items.map((it) => <DetailCard key={it.title} item={it} />)}
          </ul>
        </div>
      </section>

      {/* ───────────── 5. Architecture ───────────── */}
      <section aria-labelledby="architecture-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="architecture-heading" eyebrow="Built to change">{ARCHITECTURE.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{ARCHITECTURE.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {ARCHITECTURE.items.map((it) => <DetailCard key={it.title} item={it} bg="bg-[#faf9f7]" />)}
          </ul>
        </div>
      </section>

      <MidCta text={MID_CTA_1.text} label={MID_CTA_1.label} />

      {/* ───────────── 6. Integrations ───────────── */}
      <section aria-labelledby="integrations-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="integrations-heading" eyebrow="The app is part of a system">{INTEGRATIONS.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{INTEGRATIONS.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {INTEGRATIONS.items.map((it) => <DetailCard key={it.title} item={it} />)}
          </ul>
          <div className="mt-10">
            <TechLogoGroups groups={[{ title: "Technologies we pair with Flutter", items: INTEGRATIONS.logos }]} />
          </div>
        </div>
      </section>

      {/* ───────────── 7. Performance, security, testing ───────────── */}
      <section aria-labelledby="quality-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="quality-heading" eyebrow="Quality on every device">{QUALITY.title}</SectionHeading>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {QUALITY.groups.map((g) => (
              <div key={g.title} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[g.icon]} size="sm" />
                  <h3 className="text-lg font-bold text-[#1a1a1a]">{g.title}</h3>
                </div>
                {g.intro && <p className="mt-4 text-sm leading-relaxed text-gray-600">{g.intro}</p>}
                <TickList items={g.items} className="mt-4" />
                {g.after && <p className="mt-4 text-sm leading-relaxed text-gray-600">{g.after}</p>}
              </div>
            ))}
          </div>
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {QUALITY.extras.map((it) => <DetailCard key={it.title} item={it} bg="bg-[#faf9f7]" />)}
          </ul>
        </div>
      </section>

      {/* ───────────── 8. AI and real-time ───────────── */}
      <section aria-labelledby="ai-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="ai-heading" eyebrow="Making AI usable on the move" dark>{AI.title}</SectionHeading>
          </div>
          <p className="mt-8 flex max-w-4xl gap-3 rounded-2xl bg-white/[0.06] px-5 py-4 text-sm leading-relaxed text-gray-200 ring-1 ring-white/10 [&_strong]:text-white">
            <RiShieldKeyholeLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />
            <span><Rich text={AI.division} /></span>
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AI.items.map((it) => (
              <li key={it.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <IconTile icon={ICONS[it.icon]} dark />
                <h3 className="mt-4 text-lg font-bold text-white">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
                  <RichText text={it.text} className="font-medium text-white underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]" />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── 9. Industries ───────────── */}
      <section aria-labelledby="industries-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="industries-heading" eyebrow="Where Flutter fits">{INDUSTRIES.title}</SectionHeading>
            <Note className="mt-5 italic">{INDUSTRIES.note}</Note>
          </div>
          <div className="mt-10">
            <IconCardGrid items={withIcons(INDUSTRIES.items)} columns="sm:grid-cols-2 lg:grid-cols-4" />
          </div>
        </div>
      </section>

      {/* ───────────── 10. Comparison ───────────── */}
      <section aria-labelledby="comparison-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="comparison-heading" eyebrow="Choosing the right technology">{COMPARISON.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{COMPARISON.intro}</p>
          </div>
          <div className="mt-10">
            <ComparisonTable
              labelledBy="comparison-heading"
              headers={COMPARISON.headers.map((label) => ({ label }))}
              rows={COMPARISON.rows}
              minWidth="min-w-[900px]"
            />
          </div>
          <p className={`mt-6 max-w-4xl ${P}`}><Rich text={COMPARISON.outro} /></p>
        </div>
      </section>

      <div className="pt-12">
        <MidCta text={MID_CTA_2.text} label={MID_CTA_2.label} />
      </div>

      {/* ───────────── 11. Process ───────────── */}
      <ProcessGrid
        headingId="process-heading"
        eyebrow="Ten stages, scaled to scope"
        title={PROCESS.title}
        intro={PROCESS.intro}
        columns="md:grid-cols-2 lg:grid-cols-5"
        steps={PROCESS.steps.map((s) => ({ title: s.title, rows: [{ label: "What happens", text: s.text }] }))}
      />

      {/* ───────────── 12. Why ClickMasters ───────────── */}
      <section aria-labelledby="why-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="The whole system, not just the app" dark>{WHY.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base"><RichText text={WHY.intro} className="font-medium text-white underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]" /></p>
          </div>
          <div className="mt-12">
            <IconCardGrid items={withIcons(WHY.items)} dark columns="sm:grid-cols-2 lg:grid-cols-3" />
          </div>
        </div>
      </section>

      {/* ───────────── 13. FAQ ───────────── */}
      <FaqSection
        title="Flutter Development Services: Frequently Asked Questions"
        intro="Android and iOS, enterprise and SaaS use, Flutter vs React Native, web and desktop, integrations, upgrades and cost, answered plainly."
        faqs={FAQS}
      />

      {/* ───────────── 14. Final CTA ───────────── */}
      <FinalCta
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        bring={FINAL_CTA.bring}
        primaryCta={{ label: "Discuss Your Flutter Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Development Services", href: "/services" }}
      />
    </>
  );
}
