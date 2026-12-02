// /resources/case-studies/<slug>: one case study or illustrative scenario.
// Data: ../_data/entries.ts (inventory, status) and ../_data/articles.ts (page text).
// Only published entries are generated; any other slug is a 404.
import Link from "next/link";
import { notFound } from "next/navigation";
import { RiArrowRightLine, RiInformationLine } from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import { WRAP } from "../../../Components/ServicePageUI";
import { FinalCta } from "../../../Components/ServicePageSections";
import { caseStudyJsonLd, detailPageMetadata } from "../../../lib/site";
import Markdown, { Inline } from "../../../Components/LibraryMarkdown";
import { ARTICLES } from "../_data/articles";
import { BASE, CLASSIFICATION_LABEL, PUBLISHED, clusterOf, entryPath, findPublished, isLiveCaseStudyHref } from "../_data/entries";

export const dynamicParams = false;

export function generateStaticParams() {
  return PUBLISHED.filter((e) => ARTICLES[e.slug]).map((e) => ({ slug: e.slug }));
}

function load(slug) {
  const entry = findPublished(slug);
  const article = entry && ARTICLES[slug];
  return entry && article ? { entry, article } : null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = load(slug);
  if (!found) return {};
  return detailPageMetadata({ path: entryPath(found.entry), title: found.entry.seoTitle, description: found.entry.description });
}

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const SERIF = { fontFamily: "Garamond, serif" };
const PROSE = "space-y-4 text-[15px] leading-relaxed text-gray-700 lg:text-base";
const TOC_LINK = "-ml-px block border-l-2 border-transparent pl-4 text-gray-600 hover:border-[#AF00E8] hover:text-[#1a1a1a]";

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const found = load(slug);
  if (!found) notFound();
  const { entry, article } = found;
  const path = entryPath(entry);
  const cluster = clusterOf(entry.cluster);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Case Studies", path: BASE },
    { name: article.crumb, path },
  ];
  const sections = article.sections.map((s) => ({ ...s, id: slugify(s.title) }));
  // Related case studies appear only once published (pack section 13); other groups as written.
  const related = article.related
    .map((g) => ({ ...g, links: g.links.filter((l) => isLiveCaseStudyHref(l.href)) }))
    .filter((g) => g.links.length > 0);
  // "Planning X? Discuss Y with us" → title "Planning X?", body "Discuss Y with us."
  const [ctaTitle, ...ctaRest] = article.cta.text.split("? ");

  return (
    <>
      <JsonLd
        data={caseStudyJsonLd({
          path,
          headline: entry.title,
          description: entry.description,
          about: cluster.title,
          datePublished: entry.published,
          dateModified: entry.updated ?? entry.published,
          crumbs,
        })}
      />

      {/* ───────────── Header ───────────── */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-[#9b1fe0]/15 bg-[#faf9f7]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#AF00E8]/10 blur-3xl" />
        <div className={`${WRAP} relative py-12 lg:py-16`}>
          <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.path }))} schema={false} />
          <div className="mt-6 max-w-4xl">
            <ul className="flex flex-wrap gap-2 text-xs font-semibold">
              <li>
                <Link href={`${BASE}#${entry.cluster}`} className="inline-flex rounded-full bg-white px-3 py-1 text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:ring-[#AF00E8]/50">
                  {cluster.title}
                </Link>
              </li>
              <li className="inline-flex rounded-full bg-white px-3 py-1 text-gray-700 ring-1 ring-gray-200">Industry: {article.industryLabel}</li>
            </ul>
            <h1
              id="hero-heading"
              className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[42px] sm:leading-[48px] xl:text-[50px] xl:leading-[56px]"
              style={SERIF}
            >
              {entry.title}
            </h1>
            <div role="note" className="mt-6 flex gap-3 rounded-2xl border border-[#E3A600]/40 bg-[#fffaeb] p-4 text-sm leading-relaxed text-[#5c4300]">
              <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#b07f00]" />
              <p><strong className="font-semibold">{CLASSIFICATION_LABEL[entry.classification]}.</strong> {article.banner}</p>
            </div>
            <div className={`mt-6 ${PROSE} lg:text-[17px]`}><Markdown md={article.intro} /></div>
            <p className="mt-6 text-xs text-gray-500">
              Published {formatDate(entry.published)}
              {entry.updated && entry.updated !== entry.published && <> · Updated {formatDate(entry.updated)}</>}
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── Body ───────────── */}
      <div className={`${WRAP} grid gap-10 py-14 lg:grid-cols-[240px_1fr] lg:gap-16 lg:py-20`}>
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">On this page</p>
            <ol className="mt-4 space-y-2 border-l border-gray-200 text-sm">
              {sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className={TOC_LINK}>{s.title}</a></li>
              ))}
              <li><a href="#related-resources" className={TOC_LINK}>Related resources</a></li>
            </ol>
          </div>
        </nav>

        <article className="min-w-0 max-w-3xl">
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="scroll-mt-28 border-b border-gray-100 py-10 first:pt-0">
              <h2 id={`${s.id}-heading`} className="text-[26px] font-bold leading-tight text-[#1a1a1a] lg:text-[30px]" style={SERIF}>{s.title}</h2>
              <div className={`mt-5 ${PROSE}`}><Markdown md={s.md} /></div>
            </section>
          ))}

          <section id="related-resources" aria-labelledby="related-heading" className="mt-10 scroll-mt-28 rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 sm:p-8">
            <h2 id="related-heading" className="text-[24px] font-bold text-[#1a1a1a]" style={SERIF}>Related resources</h2>
            <dl className="mt-5 space-y-4 text-sm">
              {related.map((g) => (
                <div key={g.label}>
                  <dt className="font-semibold text-[#1a1a1a]">{g.label}</dt>
                  <dd className="mt-1.5">
                    <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                      {g.links.map((l) => <li key={l.href}><Inline text={`[${l.label}](${l.href})`} /></li>)}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
            <Link href={BASE} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
              <RiArrowRightLine aria-hidden="true" className="h-4 w-4 rotate-180" />All case studies and use cases
            </Link>
          </section>
        </article>
      </div>

      <FinalCta
        title={ctaRest.length ? `${ctaTitle}?` : ctaTitle}
        body={{ text: ctaRest.length ? `${ctaRest.join("? ")}.` : "Tell us what you are planning." }}
        primaryCta={{ label: "Discuss Your Project", href: article.cta.href }}
        secondaryCta={{ label: "More Case Studies", href: BASE }}
      />
    </>
  );
}
