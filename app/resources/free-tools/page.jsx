// /resources/free-tools: the Free Tools & Calculators hub.
// Copy: ./content.ts. Tools: ./_data/tools.js (only working tools are listed; counts are
// calculated). Tool pages: ./[slug]/page.jsx.
import Link from "next/link";
import { RiArrowRightLine } from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { IconTile, SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FaqSection, FinalCta, ServiceHero, faqPageJsonLd } from "../../Components/ServicePageSections";
import { collectionPageJsonLd, detailPageMetadata } from "../../lib/site";
import { FAQS, HERO, HOW_TO_USE, PATH, RELATED_GUIDES, SEO, UNDERSTANDING } from "./content";
import { FEATURED_TOOLS, TOOLS, TOOL_CATEGORIES, findTool, toolPath } from "./_data/tools";
import { TOOL_ICONS } from "./_components/tool-icons";
import { relatedLinks } from "../../lib/internal-links";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Resources", path: "/resources" },
  { name: "Free Tools & Calculators", path: PATH },
];

const SERIF = { fontFamily: "Garamond, serif" };
const TEXT_LINK = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";

function ToolCard({ tool }) {
  return (
    <li className="group relative flex flex-col rounded-3xl border border-gray-100 bg-white p-6 transition-colors hover:border-[#AF00E8]/30">
      <IconTile icon={TOOL_ICONS[tool.icon]} size="sm" />
      <h3 className="mt-4 text-lg font-bold leading-snug text-[#1a1a1a]">
        {/* The whole card is clickable through this link's ::after overlay. */}
        <Link href={toolPath(tool)} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">{tool.title}</Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{tool.intro}</p>
      <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8]">
        Use the tool<RiArrowRightLine className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </li>
  );
}

/** Hero figure: the promises every tool keeps. */
function Promises() {
  return (
    <div>
      <p className="text-4xl font-bold text-[#1a1a1a]" style={SERIF}>{TOOLS.length} <span className="text-lg font-semibold text-gray-600">working tools</span></p>
      <ul className="mt-5 space-y-2.5 text-sm text-gray-700">
        {["Free, no sign-up or email", "Runs in your browser; nothing is sent or stored", "Formulas and assumptions shown on every tool", "Estimates for planning, not quotes"].map((t) => (
          <li key={t} className="flex gap-2.5"><span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AF00E8]" />{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default function FreeToolsHub() {
  const categories = TOOL_CATEGORIES.map((c) => ({ ...c, tools: TOOLS.filter((t) => t.category === c.key) })).filter((c) => c.tools.length > 0);
  const featured = FEATURED_TOOLS.map(findTool).filter(Boolean);

  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          path: PATH,
          name: `${SEO.title} | ClickMasters`,
          description: SEO.description,
          crumbs: CRUMBS,
          listName: "Free tools and calculators",
          items: TOOLS.map((t) => ({ name: t.title, path: toolPath(t) })),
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
        primaryCta={{ label: "Explore Free Tools", href: "#tools" }}
        secondaryCta={{ label: "How the Tools Work", href: "#how-to-use" }}
        figureLabel="What you can expect"
        figure={<Promises />}
      />

      {/* ───────────── Tools by category ───────────── */}
      <section id="tools" aria-labelledby="tools-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="tools-heading" eyebrow={`${categories.length} categories`}>Browse by Category</SectionHeading>
          </div>
          <div className="mt-12 space-y-14">
            {categories.map((c) => (
              <div key={c.key} id={c.key} className="scroll-mt-28">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-[24px] font-bold text-[#1a1a1a]" style={SERIF}>{c.title}</h3>
                  <p className="text-sm text-gray-500">{c.tools.length} tool{c.tools.length === 1 ? "" : "s"} available</p>
                </div>
                <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-gray-600">{c.text}</p>
                <ul className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {c.tools.map((t) => <ToolCard key={t.slug} tool={t} />)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Featured ───────────── */}
      <section id="featured" aria-labelledby="featured-heading" className="scroll-mt-28 border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="featured-heading" eyebrow="Start here">Featured Tools</SectionHeading>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((t) => <ToolCard key={t.slug} tool={t} />)}
          </ul>
        </div>
      </section>

      {/* ───────────── How to use + understanding results ───────────── */}
      <section id="how-to-use" aria-labelledby="how-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={`${WRAP} grid gap-14 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading id="how-heading" eyebrow="Five steps">{HOW_TO_USE.title}</SectionHeading>
            <ol className="mt-8 space-y-4">
              {HOW_TO_USE.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-sm font-bold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20">{i + 1}</span>
                  <p className="pt-1 text-[15px] leading-relaxed text-gray-700"><strong className="font-semibold text-[#1a1a1a]">{s.title}</strong> {s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div id="understanding" className="scroll-mt-28">
            <SectionHeading id="understanding-heading" eyebrow="Read results carefully">{UNDERSTANDING.title}</SectionHeading>
            <ul className="mt-8 space-y-3">
              {UNDERSTANDING.points.map(([t, d]) => (
                <li key={t} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-4 text-[15px] leading-relaxed text-gray-700">
                  <strong className="font-semibold text-[#1a1a1a]">{t}</strong> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Related guides ───────────── */}
      <section aria-labelledby="guides-heading" className="bg-white pb-16">
        <div className={WRAP}>
          <div className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 sm:p-8">
            <h2 id="guides-heading" className="text-[22px] font-bold text-[#1a1a1a]" style={SERIF}>Related Guides</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {RELATED_GUIDES.map((l) => <li key={l.href}><Link href={l.href} className={TEXT_LINK}>{l.label}</Link></li>)}
            </ul>
            <Link href="/resources/guides" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
              All guides<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection title="Frequently Asked Questions" faqs={FAQS} />

      <FinalCta
        links={relatedLinks("/resources/free-tools")}
        title="Want to Go Beyond"
        titleAccent="an Estimate?"
        body={{ text: "Talk to us about your project. Bring your results and a short description, and we will suggest a sensible next step." }}
        primaryCta={{ label: "Talk to Us About Your Project", href: "/contact" }}
        secondaryCta={{ label: "Explore All Resources", href: "/resources" }}
      />
    </>
  );
}
