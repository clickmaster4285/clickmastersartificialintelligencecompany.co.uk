// app/resources/blog/page.jsx: editorial insights hub.
// Blog hub SEO implementation (3 Dec 2026, blog-hub-seo-implementation-2026/).
// Copy and data: ./content.ts (articles are the published guides; nothing is hard-coded).
// Search and category filtering: ./BlogExplorer.jsx (client component; server renders all links).
//
// Earlier history kept for reference: the "Featured Whitepapers" block offered documents
// that do not exist and was replaced on 3 Dec 2026 (SEO topical map implementation).
// When blog-only posts are written, add them to the ARTICLES source in ./content.ts
// with a real route; do not list planned topics as articles.
import Image from "next/image";
import Link from "next/link";
import {
  RiArrowRightLine, RiArticleLine, RiBookOpenLine, RiBuilding2Line, RiCalendarLine, RiCodeSSlashLine, RiMailLine,
  RiNodeTree, RiSparkling2Line, RiTimeLine,
} from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { jsonLdFor, metadataFor } from "../../lib/seo-pages";
import { CONTACT } from "../../lib/site";
import { UPCOMING_TOPICS } from "../../lib/blog-topics";
import BlogExplorer from "./BlogExplorer";
import { ARTICLES, CATEGORY_SECTIONS, FEATURED, HERO, SERVICE_BRIDGE } from "./content";

export const metadata = metadataFor("blog");

const CATEGORY_ICONS = {
  "software-development": RiCodeSSlashLine,
  "artificial-intelligence": RiSparkling2Line,
  "business-technology": RiBuilding2Line,
  "engineering-architecture": RiNodeTree,
};

const SERIF = { fontFamily: "Garamond, serif" };
const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const mailto = (subject) => `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;

/** Date and calculated reading time (only shown when the data exists). */
function Meta({ a, dark = false }) {
  const tone = dark ? "text-gray-300" : "text-gray-500";
  return (
    <p className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] ${tone}`}>
      {a.publishedLabel && (
        <span className="inline-flex items-center gap-1.5">
          <RiCalendarLine aria-hidden="true" className="h-3.5 w-3.5" />
          <time dateTime={a.published}>{a.publishedLabel}</time>
        </span>
      )}
      {a.readingMinutes && (
        <span className="inline-flex items-center gap-1.5">
          <RiTimeLine aria-hidden="true" className="h-3.5 w-3.5" />{a.readingMinutes} min read
        </span>
      )}
    </p>
  );
}

function Kicker({ a, dark = false }) {
  return (
    <p className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em]">
      <span className={dark ? "text-[#e9c2ff]" : "text-[#AF00E8]"}>{a.categoryTitle}</span>
      <span aria-hidden="true" className={dark ? "text-white/30" : "text-gray-300"}>•</span>
      <span className={dark ? "text-gray-300" : "text-gray-500"}>{a.typeLabel}</span>
    </p>
  );
}

export default function Blog() {
  const [lead, ...more] = FEATURED;
  const explorerCategories = CATEGORY_SECTIONS.map(({ id, title }) => ({ id, title }));

  return (
    <>
      <JsonLd data={jsonLdFor("blog", { itemList: ARTICLES.map((a) => ({ name: a.title, path: a.href })) })} />

      {/* ───────────── Editorial hero ───────────── */}
      <section aria-labelledby="blog-title" className="relative overflow-hidden bg-[#faf9f7] pb-16 pt-10 lg:pb-20 lg:pt-14">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#AF00E8]/10 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500">
              <li><Link href="/" className="hover:text-[#7a1fa2] hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/resources" className="hover:text-[#7a1fa2] hover:underline">Resources</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-gray-700">Blog</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#AF00E8]">{HERO.eyebrow}</p>
              <h1 id="blog-title" className="mt-4 text-[34px] font-bold leading-[1.1] text-[#1a1a1a] sm:text-5xl lg:text-[56px]" style={SERIF}>
                {HERO.title} <span className="italic text-[#A000DF]">{HERO.titleAccent}</span>
              </h1>
              <p className={`mt-6 max-w-2xl ${P}`}>{HERO.lead}</p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-500">{HERO.support}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#latest" className="inline-flex items-center gap-2 rounded-lg bg-[#A000DF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8a00c0]">
                  Browse all {ARTICLES.length} articles<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
                </a>
                <Link href="/resources/guides" className="inline-flex items-center gap-2 rounded-lg border border-[#AF00E8]/30 bg-white px-5 py-3 text-sm font-semibold text-[#7a1fa2] hover:border-[#AF00E8]">
                  <RiBookOpenLine aria-hidden="true" className="h-4 w-4" />Guides library
                </Link>
              </div>
            </div>

            {/* Topic navigation (in-page anchors; no category routes exist) */}
            <nav aria-labelledby="topics-nav-heading" className="rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(122,31,162,0.5)] sm:p-7">
              <h2 id="topics-nav-heading" className="text-xs font-bold uppercase tracking-[0.16em] text-gray-500">Browse by topic</h2>
              <ul className="mt-4 divide-y divide-gray-100">
                {CATEGORY_SECTIONS.map((c) => {
                  const Icon = CATEGORY_ICONS[c.id] ?? RiArticleLine;
                  return (
                    <li key={c.id}>
                      <a href={`#${c.id}`} className="group flex items-center gap-3 py-3.5">
                        <span aria-hidden="true" className="icon-tile icon-tile--sm"><Icon className="h-4 w-4" /></span>
                        <span className="flex-1">
                          <span className="block font-semibold text-[#1a1a1a] group-hover:text-[#7a1fa2]">{c.title}</span>
                          <span className="block text-[13px] text-gray-500">{c.articles.length} published {c.articles.length === 1 ? "article" : "articles"}</span>
                        </span>
                        <RiArrowRightLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8] transition-transform group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 border-t border-gray-100 pt-4 text-[13px] leading-relaxed text-gray-500">
                New to a term? The <Link href="/resources/glossary" className="font-medium text-[#7a1fa2] underline underline-offset-4">software and AI glossary</Link> explains it in plain English.
              </p>
            </nav>
          </div>
        </div>
      </section>

      {/* ───────────── Featured insights ───────────── */}
      {lead && (
        <section aria-labelledby="featured-heading" className="bg-white py-16 lg:py-20">
          <div className={WRAP}>
            <SectionHeading id="featured-heading" eyebrow="Start here">Featured Insights</SectionHeading>
            <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <article className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] p-7 text-white sm:p-10">
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#AF00E8]/30 blur-3xl" />
                <div className="relative">
                  <Kicker a={lead} dark />
                  <h3 className="mt-4 text-[28px] font-bold leading-tight sm:text-[34px]" style={SERIF}>
                    <Link href={lead.href} className="after:absolute after:inset-0 focus:outline-none group-hover:text-[#f3dcff]">{lead.title}</Link>
                  </h3>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-gray-300">{lead.excerpt}</p>
                </div>
                <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4">
                  <Meta a={lead} dark />
                  <span aria-hidden="true" className="inline-flex items-center gap-2 text-sm font-semibold text-[#e9c2ff]">
                    Read the article<RiArrowRightLine className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
              <ul className="grid gap-5">
                {more.map((a) => (
                  <li key={a.slug}>
                    <article className="group relative flex h-full flex-col rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 transition-colors focus-within:ring-2 focus-within:ring-[#AF00E8] hover:border-[#AF00E8]/30 sm:p-7">
                      <Kicker a={a} />
                      <h3 className="mt-3 text-xl font-bold leading-snug text-[#1a1a1a]" style={SERIF}>
                        <Link href={a.href} className="after:absolute after:inset-0 after:rounded-3xl focus:outline-none group-hover:text-[#7a1fa2]">{a.title}</Link>
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{a.excerpt}</p>
                      <div className="mt-4"><Meta a={a} /></div>
                    </article>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ───────────── Explore by topic ───────────── */}
      <section aria-labelledby="topics-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="topics-heading" eyebrow={`${CATEGORY_SECTIONS.length} topics`}>Explore Insights by Topic</SectionHeading>
            <p className={`mt-5 ${P}`}>Each topic lists only articles that are published today. More are being written; see the topics in preparation further down.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {CATEGORY_SECTIONS.map((c) => {
              const Icon = CATEGORY_ICONS[c.id] ?? RiArticleLine;
              return (
                <section key={c.id} id={c.id} aria-labelledby={`${c.id}-heading`} className="scroll-mt-28 rounded-3xl border border-gray-100 bg-white p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="icon-tile"><Icon className="h-5 w-5" /></span>
                    <h3 id={`${c.id}-heading`} className="text-[22px] font-bold text-[#1a1a1a]" style={SERIF}>{c.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{c.description}</p>
                  <ul className="mt-5 space-y-3">
                    {c.articles.map((a) => (
                      <li key={a.slug} className="rounded-xl bg-[#faf9f7] px-4 py-3 ring-1 ring-gray-100">
                        <Link href={a.href} className="font-semibold text-[#1a1a1a] underline decoration-[#AF00E8]/30 underline-offset-4 hover:decoration-[#AF00E8]">{a.title}</Link>
                        <p className="mt-1 text-[13px] text-gray-500">
                          {a.typeLabel}{a.readingMinutes ? ` · ${a.readingMinutes} min read` : ""}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────── Latest articles: search + filter ───────────── */}
      <section id="latest" aria-labelledby="latest-heading" className="scroll-mt-28 bg-white py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="latest-heading" eyebrow="Newest first">Latest Articles</SectionHeading>
            <p className={`mt-5 ${P}`}>Search by keyword or filter by topic. Every result opens a published article.</p>
          </div>
          <div className="mt-10">
            <BlogExplorer articles={ARTICLES} categories={explorerCategories} />
          </div>
        </div>
      </section>

      {/* ───────────── Research → service pages ───────────── */}
      <section aria-labelledby="bridge-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="bridge-heading" eyebrow="When you are ready" dark>{SERVICE_BRIDGE.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{SERVICE_BRIDGE.intro}</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORY_SECTIONS.map((c) => (
              <div key={c.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="font-bold text-white">{c.title}</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {c.services.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="group inline-flex items-center gap-1.5 text-gray-300 hover:text-[#e9c2ff]">
                        {s.label}<RiArrowRightLine aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── In preparation (planned, not published) ───────────── */}
      <section aria-labelledby="preparing-heading" className="bg-[#faf9f7] py-16 lg:py-20">
        <div className={`${WRAP} grid items-center gap-10 md:grid-cols-2`}>
          <Image
            src="/assets/Blogs/image0.webp"
            alt="Glowing digital data network stretching towards the horizon"
            width={750}
            height={450}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-3xl object-cover ring-1 ring-black/5"
          />
          <div>
            <SectionHeading id="preparing-heading" eyebrow="Not yet published">Articles In Preparation</SectionHeading>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              Our engineers are writing articles on the topics clients ask about most. These are planned, so they are not linked yet:
            </p>
            <ul className="mt-4 space-y-2">
              {UPCOMING_TOPICS.map((topic) => (
                <li key={topic} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-0.5 text-[#A000DF]">◆</span>
                  <span className="text-sm text-gray-700">{topic}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-white p-5 ring-1 ring-gray-100 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-relaxed text-gray-600">Want to know when new articles are published?</p>
              <a href={mailto("Notify me about new articles")} className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#A000DF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#8a00c0]">
                <RiMailLine aria-hidden="true" className="h-4 w-4" />Notify me by email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── CTA ───────────── */}
      <section aria-labelledby="cta-heading" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 id="cta-heading" className="text-3xl font-bold text-[#1a1a1a] md:text-4xl" style={SERIF}>
            Need Answers <span className="italic text-[#A000DF]">Sooner?</span>
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-gray-600 md:text-base">
            Speak with our engineers about architecture, AI models, security or delivery. We usually respond {CONTACT.responseTime}.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <Link href="/contact" className="rounded-lg bg-[#A000DF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8a00c0]">
              Contact Our Team
            </Link>
            <Link href="/services" className="text-sm font-semibold text-[#A000DF] hover:underline">Explore Our Services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
