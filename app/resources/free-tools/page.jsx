// /resources/free-tools: the Free Tools directory.
// Copy: ./content.ts. The eight tools: ./_data/hub-tools.ts; each has its own page at
// /resources/free-tools/<slug> (route folders beside this file, rendered by
// ./_components/hub/ToolPage.tsx). The ten older calculators: ./_data/tools.js, served by
// ./[slug]/page.jsx and listed under "More Free Calculators".
//
// This page lists and explains the tools; it does not load any of them.
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { IconTile, SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FaqSection, FinalCta, ServiceHero, faqPageJsonLd } from "../../Components/ServicePageSections";
import { collectionPageJsonLd, detailPageMetadata } from "../../lib/site";
import { relatedLinks } from "../../lib/internal-links";
import {
  AUDIENCES, CHOOSE, FAQS, HERO, HOW_TO_USE, LIMITATIONS, MORE_TOOLS_SECTION, MORE_TOOL_LABELS, PATH, PROMISES, SEO, TOOLS_SECTION,
} from "./content";
import { HUB_CATEGORIES, HUB_TOOLS, findHubTool, hubToolPath } from "./_data/hub-tools";
import { TOOLS, toolPath } from "./_data/tools";
import { TOOL_ICONS } from "./_components/tool-icons";
import ToolsHub from "./_components/hub/ToolsHub";

export const metadata = detailPageMetadata({
  path: PATH,
  ...SEO,
  ogTitle: `${SEO.title} | ClickMasters`,
});

const CRUMBS = [
  { name: "Resources", path: "/resources" },
  { name: "Free Tools", path: PATH },
];

const TEXT_LINK = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";

/** Link to a tool's own page. */
function ToolLink({ id, className = TEXT_LINK, children }) {
  const t = findHubTool(id);
  return <Link href={hubToolPath(t)} className={className}>{children ?? t.title}</Link>;
}

/** Hero panel: the categories and what every tool promises. */
function HeroPanel() {
  return (
    <div>
      <ul className="space-y-3">
        {HUB_CATEGORIES.map((c) => {
          const tools = HUB_TOOLS.filter((t) => t.category === c.key);
          return (
            <li key={c.key} className="rounded-2xl border border-gray-100 bg-[#fcfbfa] px-4 py-3">
              <p className="flex items-baseline justify-between gap-3">
                <span className="font-semibold text-[#1a1a1a]">{c.title}</span>
                <span className="text-xs text-gray-500">{tools.length} tool{tools.length === 1 ? "" : "s"}</span>
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-gray-600">{tools.map((t) => t.title).join(" · ")}</p>
            </li>
          );
        })}
      </ul>
      <ul className="mt-5 space-y-2 text-sm text-gray-700">
        {PROMISES.map((p) => (
          <li key={p} className="flex gap-2.5"><RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F94]" />{p}</li>
        ))}
      </ul>
    </div>
  );
}

export default function FreeToolsHub() {
  const moreTools = TOOLS.map((t) => ({ ...t, ...(MORE_TOOL_LABELS[t.slug] ?? {}) }));

  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          path: PATH,
          name: `${SEO.title} | ClickMasters`,
          description: SEO.description,
          crumbs: CRUMBS,
          listName: "Free AI, SEO and business tools",
          items: [
            ...HUB_TOOLS.map((t) => ({ name: t.title, path: hubToolPath(t) })),
            ...moreTools.map((t) => ({ name: t.title, path: toolPath(t) })),
          ],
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
        primaryCta={{ label: "Explore the Free Tools", href: "#tools" }}
        secondaryCta={{ label: "Which Tool Should You Use?", href: "#choose-a-tool" }}
        figureLabel={`${HUB_TOOLS.length} tools in ${HUB_CATEGORIES.length} categories`}
        figure={<HeroPanel />}
      />

      {/* ───────────── The eight tools (directory) ───────────── */}
      <section id="tools" aria-labelledby="tools-heading" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="tools-heading" eyebrow={TOOLS_SECTION.eyebrow}>{TOOLS_SECTION.title}</SectionHeading>
            <p className="mt-4 text-[15px] leading-relaxed text-gray-600 lg:text-base">{TOOLS_SECTION.intro}</p>
          </div>
          <ToolsHub />
        </div>
      </section>

      {/* ───────────── How to use ───────────── */}
      <section id="how-to-use" aria-labelledby="how-to-use-heading" className="scroll-mt-24 border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="how-to-use-heading" eyebrow={HOW_TO_USE.eyebrow}>{HOW_TO_USE.title}</SectionHeading>
            <p className="mt-4 text-[15px] leading-relaxed text-gray-600 lg:text-base">{HOW_TO_USE.intro}</p>
          </div>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {HOW_TO_USE.steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-gray-200 bg-white p-6">
                <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#AF00E8] text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Choosing a tool ───────────── */}
      <section id="choose-a-tool" aria-labelledby="choose-heading" className="scroll-mt-24 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="choose-heading" eyebrow={CHOOSE.eyebrow}>{CHOOSE.title}</SectionHeading>
            <p className="mt-4 text-[15px] leading-relaxed text-gray-600 lg:text-base">{CHOOSE.intro}</p>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {CHOOSE.items.map((c) => (
              <li key={c.tool} className="flex flex-col justify-between gap-2 rounded-2xl border border-gray-200 bg-[#fcfbfa] px-5 py-4 xl:flex-row xl:items-center">
                <span className="text-[15px] text-gray-700">{c.need}</span>
                <ToolLink id={c.tool} className="inline-flex items-center gap-1.5 xl:shrink-0 text-sm font-semibold text-[#7a1fa2] hover:text-[#AF00E8]">
                  {findHubTool(c.tool).title}<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
                </ToolLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Audiences ───────────── */}
      <section id="who-its-for" aria-labelledby="who-heading" className="scroll-mt-24 border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="who-heading" eyebrow={AUDIENCES.eyebrow}>{AUDIENCES.title}</SectionHeading>
            <p className="mt-4 text-[15px] leading-relaxed text-gray-600 lg:text-base">{AUDIENCES.intro}</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {AUDIENCES.items.map((a) => (
              <div key={a.title} className="flex flex-col rounded-3xl border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{a.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{a.text}</p>
                <p className="mt-4 border-t border-gray-100 pt-3 text-xs font-semibold uppercase tracking-[0.1em] text-gray-500">Useful tools</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {a.tools.map((id) => <li key={id}><ToolLink id={id} /></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Limitations ───────────── */}
      <section id="limitations" aria-labelledby="limitations-heading" className="scroll-mt-24 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="limitations-heading" eyebrow={LIMITATIONS.eyebrow}>{LIMITATIONS.title}</SectionHeading>
            <p className="mt-4 text-[15px] leading-relaxed text-gray-600 lg:text-base">{LIMITATIONS.intro}</p>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {LIMITATIONS.points.map((p) => (
              <li key={p.title} className="rounded-2xl border border-gray-200 bg-[#fcfbfa] p-5 text-sm leading-relaxed text-gray-700">
                <strong className="block text-[15px] font-semibold text-[#1a1a1a]">{p.title}</strong>
                <span className="mt-1 block">{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Dedicated calculator pages ───────────── */}
      <section id="more-calculators" aria-labelledby="more-heading" className="scroll-mt-24 border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="more-heading" eyebrow={MORE_TOOLS_SECTION.eyebrow}>{MORE_TOOLS_SECTION.title}</SectionHeading>
            <p className="mt-4 text-[15px] leading-relaxed text-gray-600 lg:text-base">{MORE_TOOLS_SECTION.intro}</p>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {moreTools.map((t) => (
              <li key={t.slug} className="group relative flex flex-col rounded-3xl border border-gray-200/80 bg-white p-6 transition-colors focus-within:ring-2 focus-within:ring-[#AF00E8] hover:border-[#AF00E8]/40">
                <IconTile icon={TOOL_ICONS[t.icon]} size="sm" />
                <h3 className="mt-4 text-lg font-bold leading-snug text-[#1a1a1a]">
                  {/* The whole card is clickable through this link's ::after overlay. */}
                  <Link href={toolPath(t)} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">{t.title}</Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{t.intro}</p>
                <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8]">
                  Open calculator<RiArrowRightLine className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection title="Frequently Asked Questions" faqs={FAQS} />

      <FinalCta
        links={relatedLinks(PATH)}
        title="Ready to Move"
        titleAccent="Beyond the Estimate?"
        body={{ text: "Bring your readiness score, ROI estimate or project outline to a conversation with our team, and we will suggest a sensible next step for your business." }}
        primaryCta={{ label: "Talk to Us About Your Project", href: "/contact" }}
        secondaryCta={{ label: "Explore All Resources", href: "/resources" }}
      />
    </>
  );
}
