// Server-rendered page for one Free Tools Hub tool (/resources/free-tools/<slug>).
// Each route folder (e.g. ../../ai-automation-roi-calculator/page.tsx) passes its own client
// tool component as `children`, so a page ships only the JavaScript for its own tool.
// Copy, method, FAQs and links come from ../../_data/hub-tools.ts.
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { RiArrowLeftLine, RiArrowRightLine, RiLockLine } from "../../../../Components/icons";
import Breadcrumbs from "../../../../Components/Breadcrumbs";
import JsonLd from "../../../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../../../Components/ServicePageUI";
import { FaqSection, FinalCta, faqPageJsonLd } from "../../../../Components/ServicePageSections";
import { detailPageJsonLd, detailPageMetadata } from "../../../../lib/site";
import { HUB_CATEGORIES, HUB_TOOLS, TOOLS_BASE, findHubTool, hubToolPath, type HubToolId } from "../../_data/hub-tools";

const SERIF = { fontFamily: "Garamond, serif" };
const LINK = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";

function tool(id: HubToolId) {
  const t = findHubTool(id);
  if (!t) throw new Error(`Unknown hub tool: ${id}`);
  return t;
}

/** Full title as shown in search: the layout adds " | ClickMasters" unless the tool opts out. */
const fullTitle = (t: { page: { seoTitle: string; absoluteTitle?: boolean } }) => (t.page.absoluteTitle ? t.page.seoTitle : `${t.page.seoTitle} | ClickMasters`);

export function toolPageMetadata(id: HubToolId): Metadata {
  const t = tool(id);
  const m = detailPageMetadata({ path: hubToolPath(t), title: t.page.seoTitle, description: t.page.description, ogTitle: fullTitle(t) });
  return t.page.absoluteTitle ? { ...m, title: { absolute: t.page.seoTitle } } : m;
}

/** Plain-text FAQ answers may contain [anchor](/path) links (as in the site's other FAQ data). */
/** `guide`: optional extra educational sections, shown after "How to use" and "How the tool works". */
export default function ToolPage({ id, children, guide }: { id: HubToolId; children: ReactNode; guide?: ReactNode }) {
  const t = tool(id);
  const path = hubToolPath(t);
  const category = HUB_CATEGORIES.find((c) => c.key === t.category)!;
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Tools", path: TOOLS_BASE },
    { name: t.title, path },
  ];
  const related = t.page.related.map((r) => tool(r));

  return (
    <>
      <JsonLd data={detailPageJsonLd({ path, name: fullTitle(t), description: t.page.description, crumbs })} />
      <JsonLd data={faqPageJsonLd(t.page.faqs)} />

      {/* ───────────── Header ───────────── */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-[#9b1fe0]/15 bg-[#faf9f7]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#AF00E8]/10 blur-3xl" />
        <div className={`${WRAP} relative py-12 lg:py-14`}>
          <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.path }))} schema={false} />
          <div className="mt-6 max-w-3xl">
            <Link href={`${TOOLS_BASE}#tools`} className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:ring-[#AF00E8]/50">
              {category.title} tools
            </Link>
            <h1 id="hero-heading" className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[44px] sm:leading-[50px]" style={SERIF}>
              {t.page.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">{t.detail.intro}</p>
            {t.page.lead?.map((p) => <p key={p} className="mt-4 text-base leading-relaxed text-gray-700 lg:text-[17px]">{p}</p>)}
            <p className="mt-3 text-sm text-gray-600"><strong className="font-semibold text-gray-800">Who it is for:</strong> {t.detail.audience}</p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-gray-500">
              <RiLockLine aria-hidden="true" className="h-4 w-4 text-[#0F9F94]" />
              Free, no sign-up. Runs in your browser: what you enter is not sent to us or stored.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── Tool + quick reference ───────────── */}
      <section aria-labelledby="tool-heading" className={`${WRAP} grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12 lg:py-16`}>
        <div className="min-w-0">
          <h2 id="tool-heading" className="mb-6 text-[26px] font-bold leading-tight text-[#1a1a1a] sm:text-[30px]" style={SERIF}>{t.page.toolHeading}</h2>
          {children}
        </div>
        <aside className="space-y-5" aria-label={`About the ${t.title}`}>
          <div className="rounded-3xl border border-gray-200 bg-[#fcfbfa] p-6">
            <p className="text-base font-bold text-[#1a1a1a]">What you need</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-gray-700 marker:text-[#AF00E8]">
              {t.detail.inputs.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl border border-gray-200 bg-white p-6">
            <p className="text-base font-bold text-[#1a1a1a]">What you get</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-gray-700 marker:text-[#AF00E8]">
              {t.detail.results.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <Link href={TOOLS_BASE} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
            <RiArrowLeftLine aria-hidden="true" className="h-4 w-4" />All free tools
          </Link>
        </aside>
      </section>

      {/* ───────────── How to use + how it works ───────────── */}
      <section aria-labelledby="how-to-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading id="how-to-heading" eyebrow="Step by step">How to Use the {t.title}</SectionHeading>
            <ol className="mt-8 space-y-4">
              {t.page.steps.map((s, i) => (
                <li key={s} className="flex gap-4 text-[15px] leading-relaxed text-gray-700">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#AF00E8] text-sm font-bold text-white">{i + 1}</span>
                  <span className="pt-1">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeading id="method-heading" eyebrow="Transparent method">How the Tool Works</SectionHeading>
            <ul className="mt-8 space-y-3 text-[15px] leading-relaxed text-gray-700">
              {t.method.map((m) => <li key={m} className="border-l-2 border-[#AF00E8]/30 pl-4">{m}</li>)}
            </ul>
            <p className="mt-6 text-[15px] leading-relaxed text-gray-700"><strong className="font-semibold text-[#1a1a1a]">How the result helps:</strong> {t.detail.use}</p>
          </div>
        </div>
      </section>

      {guide}

      {/* ───────────── Limitations ───────────── */}
      <section aria-labelledby="limits-heading" className="bg-white py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="limits-heading" eyebrow="Use results wisely">Limitations and Assumptions</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-700 lg:text-base">{t.detail.limits}</p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-gray-700 marker:text-[#AF00E8]">
              {t.page.assumptions.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection headingId="faq-heading" title="Frequently Asked Questions" intro={null} faqs={t.page.faqs} />

      {/* ───────────── Related tools and links ───────────── */}
      <section aria-labelledby="related-heading" className="bg-white py-16 lg:py-20">
        <div className={WRAP}>
          <SectionHeading id="related-heading" eyebrow="Keep going">Related Free Tools</SectionHeading>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {related.map((r) => (
              <li key={r.id} className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white transition-colors focus-within:ring-2 focus-within:ring-[#AF00E8] hover:border-[#AF00E8]/40">
                <div className="relative h-36">
                  <Image src={r.image.src} alt={r.image.alt} fill sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold leading-snug text-[#1a1a1a]">
                    {/* The whole card is clickable through this link's ::after overlay. */}
                    <Link href={hubToolPath(r)} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">{r.title}</Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{r.summary}</p>
                  <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8]">
                    Launch tool<RiArrowRightLine className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </li>
            ))}
          </ul>
          {t.links?.length ? (
            <div className="mt-10 max-w-3xl rounded-3xl border border-gray-200 bg-[#faf9f7] p-6">
              <p className="text-base font-bold text-[#1a1a1a]">Take it further</p>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-gray-700">
                {t.links.map((l) => <li key={l.href}>{l.before}<Link href={l.href} className={LINK}>{l.anchor}</Link>{l.after}</li>)}
              </ul>
            </div>
          ) : null}
          <p className="mt-8 text-sm text-gray-600">
            Browse all {HUB_TOOLS.length} tools in the <Link href={TOOLS_BASE} className={LINK}>free AI and business tools directory</Link>.
          </p>
        </div>
      </section>

      <FinalCta
        title="Want to Go Beyond"
        titleAccent="an Estimate?"
        body={{ text: "Talk to us about your project. Bring your results and a short description, and we will suggest a sensible next step." }}
        primaryCta={{ label: "Talk to Us About Your Project", href: "/contact" }}
        secondaryCta={{ label: "More Free Tools", href: TOOLS_BASE }}
        bring={null}
        links={null}
      />
    </>
  );
}
