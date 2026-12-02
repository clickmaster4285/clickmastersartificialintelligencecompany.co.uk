// /resources/free-tools/<slug>: one working tool.
// The heading, intro, formulas, limitations and links are server-rendered (crawlable);
// the form and results are a client component. Only working tools are generated; any
// other slug (including the planned tools) is a 404.
import Link from "next/link";
import { notFound } from "next/navigation";
import { RiArrowLeftLine, RiArrowRightLine, RiLockLine } from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import { WRAP } from "../../../Components/ServicePageUI";
import { FinalCta } from "../../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../../lib/site";
import ToolForm from "../_components/ToolForm";
import { TOOL_ICONS } from "../_components/tool-icons";
import { TOOLS, TOOLS_BASE, TOOL_CATEGORIES, findTool, toolPath } from "../_data/tools";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = findTool(slug);
  if (!tool) return {};
  return detailPageMetadata({ path: toolPath(tool), title: tool.seoTitle, description: tool.description });
}

const SERIF = { fontFamily: "Garamond, serif" };
const LINK = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";

export default async function ToolPage({ params }) {
  const { slug } = await params;
  const tool = findTool(slug);
  if (!tool) notFound();
  const path = toolPath(tool);
  const category = TOOL_CATEGORIES.find((c) => c.key === tool.category);
  const others = TOOLS.filter((t) => t.category === tool.category && t.slug !== tool.slug);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Tools", path: TOOLS_BASE },
    { name: tool.title, path },
  ];
  const Icon = TOOL_ICONS[tool.icon];

  return (
    <>
      <JsonLd data={detailPageJsonLd({ path, name: `${tool.seoTitle} | ClickMasters`, description: tool.description, crumbs })} />

      {/* ───────────── Header ───────────── */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-[#9b1fe0]/15 bg-[#faf9f7]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#AF00E8]/10 blur-3xl" />
        <div className={`${WRAP} relative py-12 lg:py-14`}>
          <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.path }))} schema={false} />
          <div className="mt-6 max-w-3xl">
            <Link href={`${TOOLS_BASE}#${tool.category}`} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:ring-[#AF00E8]/50">
              <Icon aria-hidden="true" className="h-3.5 w-3.5" />{category.title}
            </Link>
            <h1 id="hero-heading" className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[44px] sm:leading-[50px]" style={SERIF}>
              {tool.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">{tool.intro}</p>
            <p className="mt-3 text-sm text-gray-600"><strong className="font-semibold text-gray-800">Who it is for:</strong> {tool.who}</p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-gray-500">
              <RiLockLine aria-hidden="true" className="h-4 w-4 text-[#0F9F94]" />
              Free, no sign-up. Runs in your browser: nothing you enter is sent or stored.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── Tool + method ───────────── */}
      <div className={`${WRAP} grid gap-10 py-12 lg:grid-cols-[1fr_340px] lg:gap-12 lg:py-16`}>
        <div className="min-w-0">
          <h2 className="sr-only">Use the tool</h2>
          <ToolForm slug={tool.slug} />
        </div>

        <aside className="space-y-5">
          <section aria-labelledby="method-heading" className="rounded-3xl border border-gray-200 bg-white p-6">
            <h2 id="method-heading" className="text-lg font-bold text-[#1a1a1a]">How it is calculated</h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-gray-700">
              {tool.formulas.map((f) => <li key={f} className="border-l-2 border-[#AF00E8]/30 pl-3">{f}</li>)}
            </ul>
          </section>
          <section aria-labelledby="limits-heading" className="rounded-3xl border border-gray-200 bg-white p-6">
            <h2 id="limits-heading" className="text-lg font-bold text-[#1a1a1a]">Assumptions and limitations</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700 marker:text-[#AF00E8]">
              {tool.limits.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </section>
          <section aria-labelledby="related-heading" className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6">
            <h2 id="related-heading" className="text-lg font-bold text-[#1a1a1a]">Related resources</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {tool.links.map(([label, href]) => <li key={href}><Link href={href} className={LINK}>{label}</Link></li>)}
            </ul>
            {others.length > 0 && (
              <>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-gray-500">More {category.title.toLowerCase()} tools</p>
                <ul className="mt-2 space-y-2 text-sm">
                  {others.map((t) => (
                    <li key={t.slug}>
                      <Link href={toolPath(t)} className="group inline-flex items-center gap-1.5 font-semibold text-[#1a1a1a] hover:text-[#7a1fa2]">
                        {t.title}<RiArrowRightLine aria-hidden="true" className="h-3.5 w-3.5 text-[#AF00E8]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <Link href={TOOLS_BASE} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
              <RiArrowLeftLine aria-hidden="true" className="h-4 w-4" />All free tools
            </Link>
          </section>
        </aside>
      </div>

      <FinalCta
        title="Want to Go Beyond"
        titleAccent="an Estimate?"
        body={{ text: "Talk to us about your project. Bring your results and a short description, and we will suggest a sensible next step." }}
        primaryCta={{ label: "Talk to Us About Your Project", href: "/contact" }}
        secondaryCta={{ label: "More Free Tools", href: TOOLS_BASE }}
      />
    </>
  );
}
