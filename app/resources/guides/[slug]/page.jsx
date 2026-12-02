// /resources/guides/<slug>: one in-depth guide.
// Data: ../_data/entries.ts (inventory, status) and ../_data/articles.ts (page text).
// Only published guides are generated; any other slug is a 404 (the noindex placeholder
// for /resources/guides itself was replaced by ../page.jsx).
import Link from "next/link";
import { notFound } from "next/navigation";
import { RiArrowLeftLine, RiInformationLine } from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import Markdown, { Inline } from "../../../Components/LibraryMarkdown";
import { WRAP } from "../../../Components/ServicePageUI";
import { FinalCta } from "../../../Components/ServicePageSections";
import { caseStudyJsonLd, detailPageMetadata } from "../../../lib/site";
import { GUIDE_ARTICLES } from "../_data/articles";
import {
  GUIDES_BASE, PUBLISHED_GUIDES, findPublishedGuide, guideClusterOf, guidePath, isLiveGuideHref,
} from "../_data/entries";
import { isLiveCaseStudyHref } from "../../case-studies/_data/entries";

export const dynamicParams = false;

export function generateStaticParams() {
  return PUBLISHED_GUIDES.filter((g) => GUIDE_ARTICLES[g.slug]).map((g) => ({ slug: g.slug }));
}

function load(slug) {
  const guide = findPublishedGuide(slug);
  const article = guide && GUIDE_ARTICLES[slug];
  return guide && article ? { guide, article } : null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = load(slug);
  if (!found) return {};
  return detailPageMetadata({ path: guidePath(found.guide), title: found.guide.seoTitle, description: found.guide.description });
}

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const SERIF = { fontFamily: "Garamond, serif" };
const PROSE = "space-y-4 text-[15px] leading-relaxed text-gray-700 lg:text-base";
const TOC_LINK = "-ml-px block border-l-2 border-transparent pl-4 text-gray-600 hover:border-[#AF00E8] hover:text-[#1a1a1a]";
const isLive = (href) => isLiveCaseStudyHref(href) && isLiveGuideHref(href);

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const found = load(slug);
  if (!found) notFound();
  const { guide, article } = found;
  const path = guidePath(guide);
  const cluster = guideClusterOf(guide.cluster);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Guides", path: GUIDES_BASE },
    { name: article.crumb, path },
  ];
  const sections = article.sections.map((s) => ({ ...s, id: slugify(s.title) }));
  // Related guides and case studies appear only once published; other groups as written.
  const related = article.related
    .map((g) => ({ ...g, links: g.links.filter((l) => isLive(l.href)) }))
    .filter((g) => g.links.length > 0);
  // "Planning X? Talk to us about Y" → title "Planning X?", body "Talk to us about Y."
  const [ctaTitle, ...ctaRest] = article.cta.text.split("? ");

  return (
    <>
      <JsonLd
        data={caseStudyJsonLd({
          path,
          headline: guide.title,
          description: guide.description,
          about: cluster.title,
          datePublished: guide.published,
          dateModified: guide.updated ?? guide.published,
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
              <li className="inline-flex rounded-full bg-[#AF00E8] px-3 py-1 text-white">{article.typeLabel}</li>
              <li>
                <Link href={`${GUIDES_BASE}#${guide.cluster}`} className="inline-flex rounded-full bg-white px-3 py-1 text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:ring-[#AF00E8]/50">
                  {cluster.title}
                </Link>
              </li>
            </ul>
            <h1
              id="hero-heading"
              className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[42px] sm:leading-[48px] xl:text-[50px] xl:leading-[56px]"
              style={SERIF}
            >
              {guide.title}
            </h1>
            <p className="mt-4 text-sm text-gray-600"><strong className="font-semibold text-gray-800">Written for:</strong> {article.audience}</p>
            {article.notes.map((n) => (
              <div key={n} role="note" className="mt-5 flex gap-3 rounded-2xl border border-[#E3A600]/40 bg-[#fffaeb] p-4 text-sm leading-relaxed text-[#5c4300]">
                <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#b07f00]" />
                <p><Inline text={n} /></p>
              </div>
            ))}
            <div className={`mt-6 ${PROSE} lg:text-[17px]`}><Markdown md={article.intro} /></div>
            <p className="mt-6 text-xs text-gray-500">
              Published {formatDate(guide.published)}
              {guide.updated && guide.updated !== guide.published && <> · Updated {formatDate(guide.updated)}</>}
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── Body ───────────── */}
      <div className={`${WRAP} grid gap-10 py-14 lg:grid-cols-[240px_1fr] lg:gap-16 lg:py-20`}>
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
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
            {article.references && (
              <p className="mt-6 border-t border-gray-200 pt-5 text-sm leading-relaxed text-gray-600"><Inline text={article.references} /></p>
            )}
            {article.footnotes.map((f) => <p key={f} className="mt-3 text-sm text-gray-600"><Inline text={f} /></p>)}
            <Link href={GUIDES_BASE} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
              <RiArrowLeftLine aria-hidden="true" className="h-4 w-4" />All guides
            </Link>
          </section>
        </article>
      </div>

      <FinalCta
        title={ctaRest.length ? `${ctaTitle}?` : ctaTitle}
        body={{ text: ctaRest.length ? `${ctaRest.join("? ")}.` : "Tell us what you are planning." }}
        primaryCta={{ label: "Discuss Your Project", href: article.cta.href }}
        secondaryCta={{ label: "More Guides", href: GUIDES_BASE }}
      />
    </>
  );
}
