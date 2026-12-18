// /resources/blog/<slug>: blog article detail page (content type "blog" only).
// One static page per record in ../_data/articles.ts (the single source; cards on the hub
// are derived from the same records in ../_data/posts.ts). Unknown slugs return 404.
// Related content: other BLOG posts only; guides appear solely in a separately labelled
// "From the guides library" block. JSON-LD: BlogPosting + BreadcrumbList (+ FAQPage when a
// post has visible FAQs).
//
// Optional per-post extras (3 Dec 2026, first used by why-uk-businesses-invest-in-custom-
// software-development): `toc` short labels, `mobileToc`, `faqs`, `download` (a real file in
// public/, size read at build time; a missing file fails the build) and `cta`. The intro is
// rendered as Markdown so it can carry links; plain-text intros render as before.
import { statSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import ArticleByline from "../../../Components/ArticleByline";
import { notFound } from "next/navigation";
import {
  RiArrowLeftLine, RiArrowRightLine, RiBookOpenLine, RiCalendarLine, RiCheckboxCircleLine, RiDownload2Line, RiRefreshLine, RiTimeLine,
} from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import Markdown, { Inline } from "../../../Components/LibraryMarkdown";
import { WRAP } from "../../../Components/ServicePageUI";
import { FinalCta, faqPageJsonLd } from "../../../Components/ServicePageSections";
import { accentOf } from "../../../Components/contentAccents";
import { formatLongDate } from "../../../lib/content-cards";
import { absoluteUrl, caseStudyJsonLd, detailPageMetadata } from "../../../lib/site";
import { findPublishedGuide, guidePath } from "../../guides/_data/entries";
import { BLOG_ARTICLES } from "../_data/articles";
import { BLOG_BASE, BLOG_CATEGORIES, BLOG_POSTS, blogPath, blogReadingMinutes, blogWordCount, findBlogArticle } from "../_data/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = findBlogArticle(slug);
  if (!a) return {};
  const meta = detailPageMetadata({ path: blogPath(a), title: a.seoTitle, description: a.metaDescription ?? a.excerpt });
  if (a.absoluteTitle) meta.title = { absolute: a.seoTitle };
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: a.published,
      modifiedTime: a.updated ?? a.published,
      images: [{ url: a.image.src, width: 1200, height: 675, alt: a.image.alt }],
    },
    twitter: { ...meta.twitter, images: [a.image.src] },
  };
}

const SERIF = { fontFamily: "Garamond, serif" };
const PROSE = "space-y-4 text-[15px] leading-relaxed text-gray-700 lg:text-base";
const TOC_LINK = "-ml-px block border-l-2 border-transparent pl-4 text-gray-600 hover:border-[#AF00E8] hover:text-[#1a1a1a]";

/** Size of a downloadable file in public/, e.g. "180 KB". Throws if missing (no broken downloads). */
function publicFileSize(href) {
  const bytes = statSync(join(process.cwd(), "public", ...href.split("/").filter(Boolean))).size;
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function DownloadButton({ download }) {
  return (
    <a
      href={download.href}
      download={download.fileName}
      type="application/pdf"
      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#AF00E8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9100c2]"
    >
      <RiDownload2Line aria-hidden="true" className="h-4 w-4" />
      {download.label}
      <span className="font-normal opacity-80">(PDF, {download.size})</span>
    </a>
  );
}

function Figure({ image, priority = false, sizes }) {
  return (
    <figure>
      <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-[#1a0d24] shadow-[0_24px_50px_-30px_rgba(122,31,162,0.5)] ring-1 ring-black/5">
        <Image src={image.src} alt={image.alt} fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
      {image.caption && <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-gray-500">{image.caption}</figcaption>}
    </figure>
  );
}

/**
 * "### Question" + answer paragraphs → [{ q, a: [plain paragraph, …] }] for FAQPage JSON-LD.
 * Emphasis and code markers are removed; links are reduced to their anchor by faqPageJsonLd.
 */
function faqsFromMarkdown(md) {
  const parts = md.split(/^###[ \t]+(.+)$/m);
  const out = [];
  for (let i = 1; i < parts.length; i += 2) {
    const a = parts[i + 1]
      .trim()
      .split(/\n{2,}/)
      .map((p) => p.replace(/\s*\n\s*/g, " ").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1").trim())
      .filter(Boolean);
    if (a.length > 0) out.push({ q: parts[i].trim(), a });
  }
  return out;
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const a = findBlogArticle(slug);
  if (!a) notFound();

  const path = blogPath(a);
  const category = BLOG_CATEGORIES.find((c) => c.id === a.categoryId);
  const acc = accentOf(a.categoryId);
  const minutes = blogReadingMinutes(a);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Blog", path: BLOG_BASE },
    { name: a.title, path },
  ];
  // Guides are linked only when published, and always under their own label.
  const guides = a.relatedGuides
    .map((g) => ({ ...g, guide: findPublishedGuide(g.href.split("/").pop()) }))
    .filter((g) => g.guide)
    .map((g) => ({ label: g.guide.title, href: guidePath(g.guide), description: g.guide.description }));
  // More from the blog: other blog posts only, same category first.
  const more = BLOG_POSTS.filter((p) => p.slug !== a.slug)
    .sort((x, y) => Number(y.categoryId === a.categoryId) - Number(x.categoryId === a.categoryId))
    .slice(0, 3);

  const ld = caseStudyJsonLd({
    path,
    headline: a.title,
    description: a.metaDescription ?? a.excerpt,
    about: category?.title ?? "Business technology",
    datePublished: a.published,
    dateModified: a.updated ?? a.published,
    crumbs,
    author: a.author,
  });
  ld["@graph"][0] = {
    ...ld["@graph"][0],
    "@type": "BlogPosting",
    // Every blog hero is exported at 1200 x 675 (the size the Open Graph tags declare).
    image: { "@type": "ImageObject", url: absoluteUrl(a.image.src), width: 1200, height: 675 },
    articleSection: category?.title,
    wordCount: blogWordCount(a),
    ...(a.about ? { about: a.about.map((t) => ({ "@type": "Thing", ...t })) } : {}),
  };
  const faqs = a.faqs ?? [];
  // FAQPage JSON-LD from a visible "### Question" section, when the post has no FAQ block.
  const sectionFaqs = faqs.length === 0 && a.faqSchemaSection
    ? faqsFromMarkdown(a.sections.find((s) => s.id === a.faqSchemaSection)?.md ?? "")
    : [];
  const download = a.download ? { ...a.download, size: publicFileSize(a.download.href) } : null;
  const tocItems = [
    ...a.sections.map((s) => ({ href: `#${s.id}`, label: s.toc ?? s.title })),
    ...(faqs.length > 0 ? [{ href: "#faq", label: "FAQs" }] : []),
  ];

  return (
    <>
      <JsonLd data={ld} />
      {faqs.length > 0 && <JsonLd data={faqPageJsonLd(faqs)} />}
      {sectionFaqs.length > 0 && <JsonLd data={faqPageJsonLd(sectionFaqs)} />}

      {/* ───────────── Header ───────────── */}
      <section aria-labelledby="article-title" className="relative overflow-hidden border-b border-[#9b1fe0]/15 bg-[#faf9f7]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#AF00E8]/10 blur-3xl" />
        <div className={`${WRAP} relative py-10 lg:py-14`}>
          <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.path }))} schema={false} />
          <div className="mt-6 max-w-4xl">
            <p className="flex flex-wrap items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em]">
              <span className="rounded-full bg-[#AF00E8] px-3 py-1 text-white">Blog</span>
              <span className={`inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 ring-1 ring-gray-200 ${acc.pill}`}>
                <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${acc.dot}`} />{category?.title}
              </span>
              <span className="text-gray-500">{a.typeLabel}</span>
            </p>
            <h1 id="article-title" className="mt-5 text-[34px] font-bold leading-[1.12] text-[#1a1a1a] sm:text-[44px] lg:text-[52px]" style={SERIF}>
              {a.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-gray-700 lg:text-[18px]">{a.excerpt}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
              <span className="inline-flex items-center gap-1.5"><RiCalendarLine aria-hidden="true" className="h-4 w-4" />Published <time dateTime={a.published}>{formatLongDate(a.published)}</time></span>
              {a.updated && a.updated !== a.published && (
                <span className="inline-flex items-center gap-1.5"><RiRefreshLine aria-hidden="true" className="h-4 w-4" />Updated <time dateTime={a.updated}>{formatLongDate(a.updated)}</time></span>
              )}
              <span className="inline-flex items-center gap-1.5"><RiTimeLine aria-hidden="true" className="h-4 w-4" />{minutes} min read</span>
              <ArticleByline author={a.author} />
            </p>
            {download && <div className="mt-6"><DownloadButton download={download} /></div>}
          </div>
          <div className="mt-10 max-w-5xl">
            <Figure image={a.image} priority sizes="(min-width: 1280px) 1024px, 100vw" />
          </div>
        </div>
      </section>

      {/* ───────────── Body ───────────── */}
      <div className={`${WRAP} grid gap-12 py-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:py-16 xl:gap-16`}>
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">On this page</p>
            <ul className="mt-4 space-y-2.5 border-l border-gray-200 text-sm">
              {tocItems.map((t) => <li key={t.href}><a href={t.href} className={TOC_LINK}>{t.label}</a></li>)}
            </ul>
            {download && (
              <a href={download.href} download={download.fileName} type="application/pdf" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
                <RiDownload2Line aria-hidden="true" className="h-4 w-4" />Download PDF<span className="sr-only"> version of this article</span> ({download.size})
              </a>
            )}
          </div>
        </nav>

        <article className="min-w-0 max-w-3xl">
          {a.mobileToc && (
            <details className="mb-8 rounded-2xl border border-gray-200 bg-[#faf9f7] p-5 lg:hidden">
              <summary className="cursor-pointer text-sm font-bold uppercase tracking-wider text-gray-600">On this page</summary>
              <nav aria-label="On this page (mobile)">
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm marker:text-[#7a1fa2]">
                  {tocItems.map((t) => <li key={t.href}><a href={t.href} className="text-gray-700 underline-offset-4 hover:text-[#7a1fa2] hover:underline">{t.label}</a></li>)}
                </ol>
              </nav>
            </details>
          )}
          <div className="space-y-4 text-[17px] leading-relaxed text-gray-800 lg:text-[18px]"><Markdown md={a.intro} /></div>

          <aside aria-labelledby="brief-heading" className="mt-8 rounded-3xl border border-[#AF00E8]/15 bg-[#faf5fd] p-6 sm:p-7">
            <h2 id="brief-heading" className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#7a1fa2]">In brief</h2>
            <ul className="mt-4 space-y-3">
              {a.summary.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-gray-700">
                  <RiCheckboxCircleLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#AF00E8]" />{t}
                </li>
              ))}
            </ul>
          </aside>

          {a.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="scroll-mt-28 border-b border-gray-100 py-10">
              <h2 id={`${s.id}-heading`} className="text-[26px] font-bold leading-tight text-[#1a1a1a] lg:text-[30px]" style={SERIF}>{s.title}</h2>
              <div className={`mt-5 ${PROSE}`}><Markdown md={s.md} /></div>
              {s.image && <div className="mt-10"><Figure image={s.image} sizes="(min-width: 1024px) 760px, 100vw" /></div>}
            </section>
          ))}

          {faqs.length > 0 && (
            <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-28 border-b border-gray-100 py-10">
              <h2 id="faq-heading" className="text-[26px] font-bold leading-tight text-[#1a1a1a] lg:text-[30px]" style={SERIF}>Frequently Asked Questions</h2>
              <div className="mt-5 divide-y divide-gray-100 rounded-2xl border border-gray-100">
                {faqs.map((f) => (
                  <details key={f.q} className="group p-5">
                    <summary className="cursor-pointer list-none font-semibold text-[#1a1a1a] marker:hidden group-open:text-[#7a1fa2]">{f.q}</summary>
                    <div className={`mt-3 ${PROSE}`}>{f.a.map((p) => <p key={p.slice(0, 32)}><Inline text={p} /></p>)}</div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {download && (
            <aside aria-labelledby="download-heading" className="mt-10 flex flex-col gap-5 rounded-3xl border border-[#AF00E8]/20 bg-[#faf5fd] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <h2 id="download-heading" className="text-[22px] font-bold leading-tight text-[#1a1a1a]" style={SERIF}>Save or share this article</h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-600">{download.text}</p>
              </div>
              <div className="shrink-0"><DownloadButton download={download} /></div>
            </aside>
          )}

          {/* Services: contextual next steps */}
          <section aria-labelledby="services-heading" className="py-10">
            <h2 id="services-heading" className="text-[26px] font-bold leading-tight text-[#1a1a1a]" style={SERIF}>Related Services</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {a.relatedServices.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 transition-colors hover:border-[#AF00E8]/50">
                    <span className="font-semibold text-[#1a1a1a] group-hover:text-[#7a1fa2]">{s.label}</span>
                    <span className="mt-1.5 flex-1 text-sm leading-relaxed text-gray-600">{s.text}</span>
                    <RiArrowRightLine aria-hidden="true" className="mt-3 h-4 w-4 text-[#AF00E8] transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Guides: separately labelled, never presented as blog posts */}
          {guides.length > 0 && (
            <aside aria-labelledby="guides-heading" className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 sm:p-8">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">
                <RiBookOpenLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />From the guides library
              </p>
              <h2 id="guides-heading" className="mt-2 text-[22px] font-bold text-[#1a1a1a]" style={SERIF}>Practical Guides on This Topic</h2>
              <ul className="mt-4 space-y-3">
                {guides.map((g) => (
                  <li key={g.href}>
                    <Link href={g.href} className="font-semibold text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]">{g.label}</Link>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{g.description}</p>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <p className="mt-10">
            <Link href={BLOG_BASE} className="inline-flex items-center gap-2 text-sm font-semibold text-[#7a1fa2] hover:text-[#AF00E8]">
              <RiArrowLeftLine aria-hidden="true" className="h-4 w-4" />All blog articles
            </Link>
          </p>
        </article>
      </div>

      {/* ───────────── More from the blog (blog posts only) ───────────── */}
      {more.length > 0 && (
        <section aria-labelledby="more-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-14 lg:py-20">
          <div className={WRAP}>
            <h2 id="more-heading" className="text-[28px] font-bold text-[#1a1a1a] lg:text-[34px]" style={SERIF}>More From the Blog</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => {
                const pa = accentOf(p.categoryId);
                return (
                  <li key={p.slug}>
                    <article className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-gray-100 bg-white transition-all duration-300 focus-within:ring-2 focus-within:ring-[#AF00E8] hover:-translate-y-1 ${pa.glow}`}>
                      <div className="relative aspect-[16/10] overflow-hidden">
                        {p.image && <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.05]" />}
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <p className={`text-[11px] font-bold uppercase tracking-[0.12em] ${pa.pill}`}>{p.categoryTitle}</p>
                        <h3 className="mt-2 text-xl font-bold leading-snug text-[#1a1a1a]" style={SERIF}>
                          <Link href={p.href} className="after:absolute after:inset-0 focus:outline-none group-hover:text-[#7a1fa2]">{p.title}</Link>
                        </h3>
                        <p className="mt-auto pt-4 text-[13px] text-gray-500">{p.publishedLabel} · {p.readingMinutes} min read</p>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <FinalCta
        title="Thinking About What This"
        titleAccent="Means for Your Business?"
        body={a.cta
          ? (a.cta.link ? { text: `${a.cta.text} You can also read [[link]].`, link: a.cta.link } : { text: a.cta.text })
          : { text: "Tell us how your systems and processes work today. We will give you an honest view of the options, including when not to build." }}
        primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryCta={{ label: "More Blog Articles", href: BLOG_BASE }}
      />
    </>
  );
}
