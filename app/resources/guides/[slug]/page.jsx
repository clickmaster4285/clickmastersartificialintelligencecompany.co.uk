// /resources/guides/<slug>: one in-depth guide.
// Data: ../_data/entries.ts (inventory, status) and ../_data/articles.ts (page text).
// Only published guides are generated; any other slug is a 404 (the noindex placeholder
// for /resources/guides itself was replaced by ../page.jsx).
//
// Drafts (status "draft" in entries.ts, 3 Dec 2026): generated ONLY under `next dev`, rendered
// with noindex, a draft banner and dashed placeholder boxes, and without Article/FAQ JSON-LD.
// Production builds never generate them, so the URL is a 404 until the guide is published.
// Optional blocks (FAQ, related services, related articles) render only when an article
// supplies the matching fields, so existing guides are unchanged.
//
// Incomplete guides (status "published" but text not yet written, see isGuideArticleComplete):
// listed and reachable, but noindex, no Article/FAQ JSON-LD and no sitemap entry. Public
// visitors see a short "being written" notice; the writer's placeholders show only in dev.
//
// Optional per-article extras (3 Dec 2026, first used by custom-software-vs-off-the-shelf-software):
// `toc` short labels, `mobileToc` (collapsible list under lg), `heroImage` (the guide's
// card image in the header), `download` (a real file in public/, size read at build time;
// a missing file fails the build) and `cta.link` (inline link in the final CTA body).
import { statSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import ArticleByline from "../../../Components/ArticleByline";
import { notFound } from "next/navigation";
import { RiArrowLeftLine, RiArrowRightLine, RiDownload2Line, RiInformationLine } from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import Markdown, { Inline } from "../../../Components/LibraryMarkdown";
import { WRAP } from "../../../Components/ServicePageUI";
import { FinalCta, faqPageJsonLd } from "../../../Components/ServicePageSections";
import { absoluteUrl, caseStudyJsonLd, detailPageMetadata } from "../../../lib/site";
import { GUIDE_ARTICLES, isGuideArticleComplete } from "../_data/articles";
import {
  DRAFT_GUIDES, GUIDES_BASE, PUBLISHED_GUIDES, findDraftGuide, findPublishedGuide, guideClusterOf, guidePath,
  isLiveGuideHref,
} from "../_data/entries";
// Guide-only card data (content type "guide"): related items never include blog posts.
import { GUIDE_CARDS, guideCategoryOf } from "../_data/cards";
import { isLiveCaseStudyHref } from "../../case-studies/_data/entries";

export const dynamicParams = false;

/** Drafts are previewable only in local development. */
const PREVIEW_DRAFTS = process.env.NODE_ENV === "development";

export function generateStaticParams() {
  const guides = PREVIEW_DRAFTS ? [...PUBLISHED_GUIDES, ...DRAFT_GUIDES] : PUBLISHED_GUIDES;
  return guides.filter((g) => GUIDE_ARTICLES[g.slug]).map((g) => ({ slug: g.slug }));
}

function load(slug) {
  const guide = findPublishedGuide(slug) ?? (PREVIEW_DRAFTS ? findDraftGuide(slug) : undefined);
  const article = guide && GUIDE_ARTICLES[slug];
  return guide && article
    ? { guide, article, isDraft: guide.status !== "published", isComplete: isGuideArticleComplete(slug) }
    : null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = load(slug);
  if (!found) return {};
  const meta = detailPageMetadata({ path: guidePath(found.guide), title: found.guide.seoTitle, description: found.guide.description });
  // Share image (16 Dec 2026): the guide's card image, when it has one (same file as the hub card).
  const image = GUIDE_CARDS.find((c) => c.slug === slug)?.image;
  if (image) {
    meta.openGraph = { ...meta.openGraph, images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] };
    meta.twitter = { ...meta.twitter, images: [image.src] };
  }
  if (!found.isDraft && found.isComplete) return meta;
  const noindex = { index: false, follow: true, googleBot: { index: false, follow: true } };
  if (!found.isDraft) return { ...meta, robots: noindex };
  return { ...meta, title: `[Draft] ${found.guide.seoTitle}`, robots: { index: false, follow: false, googleBot: { index: false, follow: false } } };
}

/** Dashed box marking content still to be written (drafts only). */
function Placeholder({ label, brief }) {
  return (
    <div role="note" className="rounded-2xl border-2 border-dashed border-[#E3A600]/60 bg-[#fffaeb] p-5 text-sm leading-relaxed text-[#5c4300]">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8a6400]">Content placeholder · {label}</p>
      <p className="mt-2">{brief}</p>
    </div>
  );
}

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const SERIF = { fontFamily: "Garamond, serif" };
const PROSE = "space-y-4 text-[15px] leading-relaxed text-gray-700 lg:text-base";
const TOC_LINK = "-ml-px block border-l-2 border-transparent pl-4 text-gray-600 hover:border-[#AF00E8] hover:text-[#1a1a1a]";
const isLive = (href) => isLiveCaseStudyHref(href) && isLiveGuideHref(href);

/** Size of a downloadable file in public/, e.g. "212 KB". Throws if missing (no broken downloads). */
function publicFileSize(href) {
  const bytes = statSync(join(process.cwd(), "public", ...href.split("/").filter(Boolean))).size;
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/** Download link for the guide's PDF version. */
function DownloadButton({ download, variant = "solid" }) {
  const solid = "bg-[#AF00E8] text-white hover:bg-[#9100c2]";
  const outline = "bg-white text-[#7a1fa2] ring-1 ring-[#AF00E8]/30 hover:ring-[#AF00E8]/60";
  return (
    <a
      href={download.href}
      download={download.fileName}
      type="application/pdf"
      className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${variant === "solid" ? solid : outline}`}
    >
      <RiDownload2Line aria-hidden="true" className="h-4 w-4" />
      {download.label}
      <span className="font-normal opacity-80">(PDF, {download.size})</span>
    </a>
  );
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const found = load(slug);
  if (!found) notFound();
  const { guide, article, isDraft, isComplete } = found;
  // Writer placeholders: drafts, or incomplete guides viewed under `next dev`.
  const showPlaceholders = isDraft || (!isComplete && PREVIEW_DRAFTS);
  // Public view of an incomplete guide: hide the empty sections entirely.
  const hideEmptyBody = !isComplete && !showPlaceholders;
  const path = guidePath(guide);
  const cluster = guideClusterOf(guide.cluster);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Guides", path: GUIDES_BASE },
    { name: article.crumb, path },
  ];
  const sections = article.sections
    .map((s) => ({ ...s, id: s.id ?? slugify(s.title) }))
    .filter((s) => !hideEmptyBody || s.md);
  const faqs = article.faqs ?? [];
  const showFaq = faqs.length > 0 || (showPlaceholders && article.faqPlaceholder);
  const services = article.relatedServices ?? [];
  // Related articles: published guides in the same blog category (same data and images as /resources/blog).
  const guideCategory = guideCategoryOf(guide);
  const relatedArticles = article.relatedServices
    ? GUIDE_CARDS.filter((a) => a.categoryId === guideCategory?.id && a.slug !== guide.slug).slice(0, 3)
    : [];
  // Related guides and case studies appear only once published; other groups as written.
  const related = article.related
    .map((g) => ({ ...g, links: g.links.filter((l) => isLive(l.href)) }))
    .filter((g) => g.links.length > 0);
  // "Planning X? Talk to us about Y" → title "Planning X?", body "Talk to us about Y."
  const [ctaTitle, ...ctaRest] = article.cta.text.split("? ");
  const ctaText = ctaRest.length ? `${ctaRest.join("? ")}.` : "Tell us what you are planning.";
  const download = article.download ? { ...article.download, size: publicFileSize(article.download.href) } : null;
  const heroImage = article.heroImage ? GUIDE_CARDS.find((a) => a.slug === guide.slug)?.image : null;
  const articleLd = caseStudyJsonLd({
    path,
    headline: guide.title,
    description: guide.description,
    about: cluster.title,
    datePublished: guide.published,
    dateModified: guide.updated ?? guide.published,
    crumbs,
    author: guide.author,
  });
  // Featured image on the Article node (16 Dec 2026): the guide's card image, when it has one.
  const cardImage = GUIDE_CARDS.find((a) => a.slug === guide.slug)?.image;
  if (cardImage) {
    articleLd["@graph"][0] = {
      ...articleLd["@graph"][0],
      image: { "@type": "ImageObject", url: absoluteUrl(cardImage.src), width: cardImage.width, height: cardImage.height },
    };
  }
  const tocItems = [
    ...sections.map((s) => ({ href: `#${s.id}`, label: s.toc ?? s.title })),
    ...(showFaq ? [{ href: "#faq", label: "Frequently asked questions" }] : []),
    ...(services.length > 0 ? [{ href: "#related-services", label: "Related services" }] : []),
    { href: "#related-resources", label: "Related resources" },
  ];

  return (
    <>
      {!isDraft && isComplete && <JsonLd data={articleLd} />}
      {!isDraft && isComplete && faqs.length > 0 && <JsonLd data={faqPageJsonLd(faqs)} />}

      {isDraft && (
        <div role="status" className="border-b border-[#E3A600]/40 bg-[#fff3cc] px-6 py-3 text-center text-sm font-semibold text-[#5c4300]">
          <RiInformationLine aria-hidden="true" className="-mt-0.5 mr-1.5 inline h-4 w-4" />
          Draft preview (local development only): not published, noindex, not listed on the blog or in the sitemap.
        </div>
      )}
      {!isDraft && !isComplete && PREVIEW_DRAFTS && (
        <div role="status" className="border-b border-[#E3A600]/40 bg-[#fff3cc] px-6 py-3 text-center text-sm font-semibold text-[#5c4300]">
          <RiInformationLine aria-hidden="true" className="-mt-0.5 mr-1.5 inline h-4 w-4" />
          Listed on the blog, text still being written: noindex, not in the sitemap, no Article schema. Placeholders show only in local development.
        </div>
      )}

      {/* ───────────── Header ───────────── */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-[#9b1fe0]/15 bg-[#faf9f7]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#AF00E8]/10 blur-3xl" />
        <div className={`${WRAP} relative py-12 lg:py-16`}>
          <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.path }))} schema={false} />
          <div className={heroImage ? "mt-6 grid gap-10 xl:grid-cols-[minmax(0,1fr)_380px] xl:items-start" : undefined}>
          <div className={heroImage ? "max-w-4xl" : "mt-6 max-w-4xl"}>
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
            {article.audience && (
              <p className="mt-4 text-sm text-gray-600"><strong className="font-semibold text-gray-800">Written for:</strong> {article.audience}</p>
            )}
            {article.notes.map((n) => (
              <div key={n} role="note" className="mt-5 flex gap-3 rounded-2xl border border-[#E3A600]/40 bg-[#fffaeb] p-4 text-sm leading-relaxed text-[#5c4300]">
                <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#b07f00]" />
                <p><Inline text={n} /></p>
              </div>
            ))}
            {article.intro ? (
              <div className={`mt-6 ${PROSE} lg:text-[17px]`}><Markdown md={article.intro} /></div>
            ) : (
              showPlaceholders && article.introPlaceholder && <div className="mt-6"><Placeholder label="Introduction" brief={article.introPlaceholder} /></div>
            )}
            {hideEmptyBody && (
              <div role="note" className="mt-6 flex gap-3 rounded-2xl border border-[#AF00E8]/20 bg-white p-5 text-[15px] leading-relaxed text-gray-700">
                <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />
                <p>
                  This article is being written and the full comparison will be published here soon. In the meantime, our{" "}
                  <Link href="/services/software-development/custom-software-development" className="font-medium text-[#7a1fa2] underline underline-offset-4">custom software development</Link>{" "}
                  page explains when a bespoke system makes sense, and the related resources below cover planning and costs.
                </p>
              </div>
            )}
            {guide.published && (
              <p className="mt-6 text-xs text-gray-500">
                Published {formatDate(guide.published)}
                {guide.updated && guide.updated !== guide.published && <> · Updated {formatDate(guide.updated)}</>}
                {" · "}<ArticleByline author={guide.author} />
              </p>
            )}
            {(download || article.mobileToc) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {download && <DownloadButton download={download} />}
                {article.mobileToc && sections[0] && (
                  <a href={`#${sections[0].id}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-gray-700 ring-1 ring-gray-200 hover:ring-[#AF00E8]/40">
                    Start reading<RiArrowRightLine aria-hidden="true" className="h-4 w-4 rotate-90" />
                  </a>
                )}
              </div>
            )}
          </div>
          {heroImage && (
            <figure className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white shadow-[0_24px_50px_-30px_rgba(122,31,162,0.5)] xl:mt-12">
              <Image src={heroImage.src} alt={heroImage.alt} fill priority sizes="(min-width: 1280px) 380px, (min-width: 768px) 80vw, 100vw" className="object-cover" />
            </figure>
          )}
          </div>
        </div>
      </section>

      {/* ───────────── Body ───────────── */}
      <div className={`${WRAP} grid gap-10 py-14 lg:grid-cols-[240px_1fr] lg:gap-16 lg:py-20`}>
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">On this page</p>
            <ol className="mt-4 space-y-2 border-l border-gray-200 text-sm">
              {tocItems.map((t) => <li key={t.href}><a href={t.href} className={TOC_LINK}>{t.label}</a></li>)}
            </ol>
            {download && (
              <a href={download.href} download={download.fileName} type="application/pdf" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
                <RiDownload2Line aria-hidden="true" className="h-4 w-4" />Download PDF<span className="sr-only"> version of this guide</span> ({download.size})
              </a>
            )}
          </div>
        </nav>

        <article className="min-w-0 max-w-3xl">
          {article.mobileToc && (
            <details className="mb-10 rounded-2xl border border-gray-200 bg-[#faf9f7] p-5 lg:hidden">
              <summary className="cursor-pointer text-sm font-bold uppercase tracking-wider text-gray-600">On this page</summary>
              <nav aria-label="On this page (mobile)">
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm marker:text-[#7a1fa2]">
                  {tocItems.map((t) => <li key={t.href}><a href={t.href} className="text-gray-700 underline-offset-4 hover:text-[#7a1fa2] hover:underline">{t.label}</a></li>)}
                </ol>
              </nav>
            </details>
          )}
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="scroll-mt-28 border-b border-gray-100 py-10 first:pt-0">
              <h2 id={`${s.id}-heading`} className="text-[26px] font-bold leading-tight text-[#1a1a1a] lg:text-[30px]" style={SERIF}>{s.title}</h2>
              {s.md ? (
                <div className={`mt-5 ${PROSE}`}><Markdown md={s.md} /></div>
              ) : (
                showPlaceholders && s.placeholder && <div className="mt-5"><Placeholder label={s.title} brief={s.placeholder} /></div>
              )}
              {s.image && (
                <figure className="mt-10">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-[#1a0d24] shadow-[0_24px_50px_-30px_rgba(122,31,162,0.5)] ring-1 ring-black/5">
                    <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover" />
                  </div>
                  {s.image.caption && (
                    <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-gray-500">{s.image.caption}</figcaption>
                  )}
                </figure>
              )}
            </section>
          ))}

          {download && (
            <aside aria-labelledby="download-heading" className="mt-10 flex flex-col gap-5 rounded-3xl border border-[#AF00E8]/20 bg-[#faf5fd] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <h2 id="download-heading" className="text-[22px] font-bold leading-tight text-[#1a1a1a]" style={SERIF}>Take this guide with you</h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-600">{download.text}</p>
              </div>
              <div className="shrink-0"><DownloadButton download={download} /></div>
            </aside>
          )}

          {showFaq && (
            <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-28 border-b border-gray-100 py-10">
              <h2 id="faq-heading" className="text-[26px] font-bold leading-tight text-[#1a1a1a] lg:text-[30px]" style={SERIF}>Frequently asked questions</h2>
              {faqs.length > 0 ? (
                <div className="mt-5 divide-y divide-gray-100 rounded-2xl border border-gray-100">
                  {faqs.map((f) => (
                    <details key={f.q} className="group p-5">
                      <summary className="cursor-pointer list-none font-semibold text-[#1a1a1a] marker:hidden group-open:text-[#7a1fa2]">{f.q}</summary>
                      <div className={`mt-3 ${PROSE}`}>{f.a.map((p) => <p key={p.slice(0, 32)}><Inline text={p} /></p>)}</div>
                    </details>
                  ))}
                </div>
              ) : (
                <div className="mt-5"><Placeholder label="FAQ" brief={article.faqPlaceholder} /></div>
              )}
            </section>
          )}

          {services.length > 0 && (
            <section id="related-services" aria-labelledby="services-heading" className="scroll-mt-28 py-10">
              <h2 id="services-heading" className="text-[26px] font-bold leading-tight text-[#1a1a1a] lg:text-[30px]" style={SERIF}>Related services</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {services.map((sv) => (
                  <li key={sv.href}>
                    <Link href={sv.href} className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-5 transition-colors hover:border-[#AF00E8]/40 hover:bg-[#faf5fd]">
                      <span className="flex items-center gap-1.5 font-semibold text-[#1a1a1a] group-hover:text-[#7a1fa2]">
                        {sv.label}<RiArrowRightLine aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                      <span className="mt-1 text-sm leading-relaxed text-gray-600">{sv.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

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

          {relatedArticles.length > 0 && (
            <section aria-labelledby="related-articles-heading" className="mt-12">
              <h2 id="related-articles-heading" className="text-[26px] font-bold leading-tight text-[#1a1a1a] lg:text-[30px]" style={SERIF}>
                More {guideCategory.title} Guides
              </h2>
              <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {relatedArticles.map((a) => (
                  <li key={a.slug}>
                    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white transition-shadow focus-within:ring-2 focus-within:ring-[#AF00E8] hover:shadow-[0_24px_50px_-30px_rgba(122,31,162,0.5)]">
                      {a.image && (
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <Image src={a.image.src} alt={a.image.alt} fill sizes="(min-width: 1280px) 260px, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.05]" />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#AF00E8]">{a.typeLabel}</p>
                        <h3 className="mt-2 font-bold leading-snug text-[#1a1a1a]">
                          <Link href={a.href} className="after:absolute after:inset-0 focus:outline-none group-hover:text-[#7a1fa2]">{a.title}</Link>
                        </h3>
                        {a.readingMinutes && <p className="mt-auto pt-3 text-[13px] text-gray-500">{a.readingMinutes} min read</p>}
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </div>

      <FinalCta
        title={ctaRest.length ? `${ctaTitle}?` : ctaTitle}
        body={article.cta.link ? { text: `${ctaText} You can also read [[link]].`, link: article.cta.link } : { text: ctaText }}
        primaryCta={{ label: "Discuss Your Project", href: article.cta.href }}
        secondaryCta={{ label: "More Guides", href: GUIDES_BASE }}
      />
    </>
  );
}
