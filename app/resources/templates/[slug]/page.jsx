// /resources/templates/<slug>: one downloadable template.
// Pack section 5: H1 and introduction, who it is for, what is included, how to use it, a
// preview of its structure, format/size/download, related resources and 2–3 FAQs.
// The preview lists the file's own sections or sheets (the pack's Excel PDF exports were
// unusable as images and no Word previews exist yet). Only templates with a file are
// generated; any other slug, including planned resources and UI kits, is a 404.
import Link from "next/link";
import { notFound } from "next/navigation";
import { RiArrowLeftLine, RiArrowRightLine, RiCheckLine } from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import { WRAP } from "../../../Components/ServicePageUI";
import { FaqSection, FinalCta } from "../../../Components/ServicePageSections";
import { detailPageMetadata, templateJsonLd } from "../../../lib/site";
import { DownloadLink, FORMAT_ICONS, FormatChip } from "../_components/TemplateParts";
import {
  FORMATS, TEMPLATES, TEMPLATES_BASE, TEMPLATES_UPDATED, TEMPLATE_CATEGORIES, findTemplate, templatePath,
} from "../_data/templates";
import { fileSize } from "../_lib/files";

export const dynamicParams = false;

// Templates with their own static route (a static segment wins over [slug]).
const OWN_ROUTE = new Set(["software-requirements-specification-template", "software-project-scope-document-template", "software-architecture-document-template", "api-documentation-template", "test-case-and-defect-log-template", "mvp-development-planning-template", "product-roadmap-template", "feature-prioritisation-rice-template", "user-persona-template", "product-launch-checklist", "ai-project-requirements-template", "ai-agent-specification-template", "rag-application-architecture-planning-template", "ai-project-evaluation-checklist"]);

export function generateStaticParams() {
  return TEMPLATES.filter((t) => !OWN_ROUTE.has(t.slug)).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const t = findTemplate(slug);
  if (!t) return {};
  return detailPageMetadata({ path: templatePath(t), title: t.seoTitle, description: t.description });
}

const SERIF = { fontFamily: "Garamond, serif" };
const LINK = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";

/** Pack section 5 FAQs, adapted to the file format. Plain text. */
function faqsFor(t) {
  const f = FORMATS[t.format];
  const faqs = [
    { q: "Can I use this template for commercial projects?", a: ["Yes. It is free to use, copy and adapt, including commercially, with no attribution required. It is provided as is and is general guidance, not legal, financial or professional advice."] },
    { q: "Which software opens it?", a: [`It is a ${f.label} file. It opens in ${f.opensIn}`] },
  ];
  if (t.format === "xlsx") {
    faqs.push({ q: "Do the formulas work in Google Sheets?", a: ["The workbook uses standard functions such as COUNTIF, COUNTA, IF, IFERROR, ISNUMBER and RANK, and its formulas were tested in Microsoft Excel. We have not yet tested them in Google Sheets, so check the calculated cells after importing."] });
  } else if (t.format === "docx") {
    faqs.push({ q: "What are the purple notes in the document?", a: ["Guidance notes. They explain what to write in each section. Replace or delete them as you complete the document."] });
  } else {
    faqs.push({ q: "Should I use this or an OpenAPI specification?", a: ["Both, if you can. Generate the endpoint reference from your OpenAPI description and keep this document for what a specification cannot hold: getting started, authentication, errors, limits and change policy."] });
  }
  return faqs;
}

export default async function TemplatePage({ params }) {
  const { slug } = await params;
  const t = findTemplate(slug);
  if (!t) notFound();
  const path = templatePath(t);
  const category = TEMPLATE_CATEGORIES.find((c) => c.key === t.category);
  const others = TEMPLATES.filter((o) => o.category === t.category && o.slug !== t.slug);
  const format = FORMATS[t.format];
  const FormatIcon = FORMAT_ICONS[t.format];
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: t.title, path },
  ];
  const isSheets = t.format === "xlsx";

  return (
    <>
      <JsonLd
        data={templateJsonLd({
          path, name: t.title, description: t.description, encodingFormat: format.mime,
          license: `${TEMPLATES_BASE}#licence`, dateModified: TEMPLATES_UPDATED, crumbs,
        })}
      />

      {/* ───────────── Header + download ───────────── */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-[#9b1fe0]/15 bg-[#faf9f7]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#AF00E8]/10 blur-3xl" />
        <div className={`${WRAP} relative grid gap-10 py-12 lg:grid-cols-[1fr_340px] lg:items-end lg:gap-12 lg:py-14`}>
          <div className="max-w-3xl">
            <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.path }))} schema={false} />
            <Link href={`${TEMPLATES_BASE}#${t.category}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:ring-[#AF00E8]/50">
              {category.title}
            </Link>
            <h1 id="hero-heading" className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[44px] sm:leading-[50px]" style={SERIF}>
              {t.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">{t.about}</p>
            <p className="mt-3 text-sm text-gray-600"><strong className="font-semibold text-gray-800">Who it is for:</strong> {t.who}</p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#faf5fd] text-[#AF00E8] ring-1 ring-[#AF00E8]/20">
                <FormatIcon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="text-sm">
                <span className="block font-semibold text-[#1a1a1a]">{format.label}</span>
                <span className="text-gray-600">{fileSize(t.file)} · Version 1.0, December 2026</span>
              </span>
            </p>
            <DownloadLink
              template={t}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#AF00E8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b1fe0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]"
            >
              Download the template<span className="sr-only"> ({format.short}, {fileSize(t.file)})</span>
            </DownloadLink>
            <p className="mt-3 text-center text-xs text-gray-500">Free, no sign-up. Commercial use allowed (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-[#7a1fa2]">licence</Link>).</p>
          </div>
        </div>
      </section>

      {/* ───────────── Contents + how to use ───────────── */}
      <div className={`${WRAP} grid gap-10 py-12 lg:grid-cols-[1fr_340px] lg:gap-12 lg:py-16`}>
        <div className="min-w-0 space-y-12">
          <section aria-labelledby="included-heading">
            <h2 id="included-heading" className="text-[26px] font-bold text-[#1a1a1a]" style={SERIF}>What Is Included</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-700">{t.includes}</p>
            <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-gray-500">{isSheets ? "Sheets in the workbook" : "Sections in the file"}</h3>
            <ol className={`mt-3 ${isSheets ? "space-y-3" : "grid gap-2 sm:grid-cols-2"}`}>
              {t.contents.map((c) => (
                <li key={c.name} className="rounded-2xl border border-gray-100 bg-[#faf9f7] px-4 py-3 text-[15px] text-gray-700">
                  <span className="font-semibold text-[#1a1a1a]">{c.name}</span>
                  {c.text && <span className="mt-0.5 block text-sm text-gray-600">{c.text}</span>}
                </li>
              ))}
            </ol>
            {!isSheets && t.format === "docx" && (
              <p className="mt-3 text-sm text-gray-500">The document opens with an “About this template” section and a table for the document name, owner and version.</p>
            )}
          </section>

          {t.fill && (
            <section aria-labelledby="fill-heading">
              <h2 id="fill-heading" className="text-[26px] font-bold text-[#1a1a1a]" style={SERIF}>{t.fill.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-gray-700">{t.fill.intro}</p>
              <ul className="mt-5 space-y-2.5">
                {t.fill.items.map((it) => (
                  <li key={it.term} className="flex gap-2.5 text-[15px] leading-relaxed text-gray-700">
                    <RiCheckLine aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#AF00E8]" />
                    <span><strong className="font-semibold text-[#1a1a1a]">{it.term}</strong> {it.text}</span>
                  </li>
                ))}
              </ul>
              {t.fill.outro && <p className="mt-5 text-[15px] leading-relaxed text-gray-700">{t.fill.outro}</p>}
            </section>
          )}

          <section aria-labelledby="how-heading">
            <h2 id="how-heading" className="text-[26px] font-bold text-[#1a1a1a]" style={SERIF}>How to Use It</h2>
            <ol className="mt-5 space-y-3">
              {t.steps.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-xs font-bold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20">{i + 1}</span>
                  <p className="pt-0.5 text-[15px] leading-relaxed text-gray-700">{s}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 flex gap-2.5 text-sm text-gray-600">
              <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F94]" />
              {isSheets
                ? "Calculated cells update automatically. Formulas keep working when you add rows within the provided ranges."
                : "Delete sections that do not apply and add any your organisation needs."}
            </p>
          </section>
        </div>

        <aside className="space-y-5">
          <section aria-labelledby="related-heading" className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6">
            <h2 id="related-heading" className="text-lg font-bold text-[#1a1a1a]">Related resources</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {t.related.map((l) => <li key={l.href}><Link href={l.href} className={LINK}>{l.label}</Link></li>)}
            </ul>
            {others.length > 0 && (
              <>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-gray-500">More {category.title.toLowerCase()}</p>
                <ul className="mt-2 space-y-2 text-sm">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link href={templatePath(o)} className="group inline-flex items-center gap-1.5 font-semibold text-[#1a1a1a] hover:text-[#7a1fa2]">
                        {o.title}<RiArrowRightLine aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#AF00E8]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <Link href={TEMPLATES_BASE} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
              <RiArrowLeftLine aria-hidden="true" className="h-4 w-4" />All free templates
            </Link>
          </section>
          <div className="rounded-3xl border border-gray-200 bg-white p-6">
            <FormatChip template={t} />
            <p className="mt-3 text-sm text-gray-600">{t.description}</p>
            <DownloadLink template={t} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
              Download<span className="sr-only"> {t.title}</span>
            </DownloadLink>
          </div>
        </aside>
      </div>

      <FaqSection title="Questions About This Template" faqs={faqsFor(t)} />

      <FinalCta
        title="Need Help Putting a Plan"
        titleAccent="into Practice?"
        body={{ text: "If you are planning custom software, a SaaS product or an AI solution, we can help you turn these documents into a working product." }}
        primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryCta={{ label: "More Free Templates", href: TEMPLATES_BASE }}
      />
    </>
  );
}
