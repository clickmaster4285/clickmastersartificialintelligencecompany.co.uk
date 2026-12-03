// app/resources/blog/page.jsx: editorial blog hub (content type "blog" only).
// Blog / guides separation (3 Dec 2026, blog-guides-separation-2026/): guides are no longer
// listed here; they live on /resources/guides. Data: ./content.ts → ./_data/posts.ts.
// While BLOG_POSTS is empty the page shows an honest empty state; featured, latest, search
// and filters render automatically once posts exist (shared ContentExplorer component).
import Image from "next/image";
import Link from "next/link";
import {
  RiArrowRightLine, RiBookOpenLine, RiBuilding2Line, RiCodeSSlashLine, RiMailLine, RiQuillPenLine,
  RiRadarLine, RiSparkling2Line,
} from "../../Components/icons";

import ContentExplorer from "../../Components/ContentExplorer";
import JsonLd from "../../Components/JsonLd";
import { accentOf } from "../../Components/contentAccents";
import { SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { UPCOMING_TOPICS } from "../../lib/blog-topics";
import { jsonLdFor, metadataFor } from "../../lib/seo-pages";
import { CONTACT } from "../../lib/site";
import { GUIDE_CARDS } from "../guides/_data/cards";
import {
  BLOG_CATEGORIES, BLOG_CATEGORY_SECTIONS, BLOG_POSTS, COVERAGE, EMPTY_STATE, FEATURED_POSTS, GUIDES_CALLOUT, HERO,
  SERVICE_BRIDGE,
} from "./content";

export const metadata = metadataFor("blog");

const THEME_ICONS = {
  "ai-trends": RiSparkling2Line,
  "business-technology-insights": RiBuilding2Line,
  "software-industry": RiCodeSSlashLine,
  "emerging-technology": RiRadarLine,
};

const SERIF = { fontFamily: "Garamond, serif" };
const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const mailto = (subject) => `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;

export default function Blog() {
  const hasPosts = BLOG_POSTS.length > 0;
  const listedPosts = BLOG_POSTS.filter((p) => p.complete);

  return (
    <>
      {/* CollectionPage + BreadcrumbList; ItemList only when there are posts to list. */}
      <JsonLd
        data={jsonLdFor(
          "blog",
          listedPosts.length ? { itemList: listedPosts.map((p) => ({ name: p.title, path: p.href })) } : {},
        )}
      />

      {/* ───────────── Hero ───────────── */}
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
                {hasPosts ? (
                  <a href="#latest" className="inline-flex items-center gap-2 rounded-lg bg-[#A000DF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8a00c0]">
                    Latest articles<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
                  </a>
                ) : (
                  <a href={mailto("Notify me about new blog articles")} className="inline-flex items-center gap-2 rounded-lg bg-[#A000DF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8a00c0]">
                    <RiMailLine aria-hidden="true" className="h-4 w-4" />Notify me of new articles
                  </a>
                )}
                <Link href="/resources/guides" className="inline-flex items-center gap-2 rounded-lg border border-[#AF00E8]/30 bg-white px-5 py-3 text-sm font-semibold text-[#7a1fa2] hover:border-[#AF00E8]">
                  <RiBookOpenLine aria-hidden="true" className="h-4 w-4" />Guides library
                </Link>
              </div>
            </div>

            {/* Explicitly labelled cross-section link to the guides hub (no guide cards here). */}
            <aside aria-labelledby="guides-callout-heading" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] p-7 text-white shadow-[0_24px_60px_-40px_rgba(122,31,162,0.7)] sm:p-8">
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#AF00E8]/30 blur-3xl" />
              <p className="relative text-[11px] font-bold uppercase tracking-[0.16em] text-[#e9c2ff]">{GUIDES_CALLOUT.eyebrow}</p>
              <h2 id="guides-callout-heading" className="relative mt-3 text-[26px] font-bold leading-tight" style={SERIF}>{GUIDES_CALLOUT.title}</h2>
              <p className="relative mt-3 text-sm leading-relaxed text-gray-300">{GUIDES_CALLOUT.text}</p>
              <p className="relative mt-4 text-sm font-semibold text-white">{GUIDE_CARDS.length} guides in the library</p>
              <Link href={GUIDES_CALLOUT.cta.href} className="relative mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#7a1fa2] transition-colors hover:bg-[#f3dcff]">
                {GUIDES_CALLOUT.cta.label}<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {hasPosts ? (
        <>
          {/* ───────────── Featured posts (blog only) ───────────── */}
          {FEATURED_POSTS.length > 0 && (
            <section aria-labelledby="featured-heading" className="bg-white py-16 lg:py-20">
              <div className={WRAP}>
                <SectionHeading id="featured-heading" eyebrow="Editor's picks">Featured Articles</SectionHeading>
                <ul className="mt-10 grid gap-5 md:grid-cols-3">
                  {FEATURED_POSTS.map((p) => (
                    <li key={p.slug} className="rounded-3xl border border-gray-100 bg-[#faf9f7] p-6">
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#AF00E8]">{p.categoryTitle}</p>
                      <h3 className="mt-2 text-xl font-bold leading-snug text-[#1a1a1a]" style={SERIF}>
                        <Link href={p.href} className="hover:text-[#7a1fa2]">{p.title}</Link>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-600">{p.excerpt}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* ───────────── Latest posts: search + filter (blog only) ───────────── */}
          <section id="latest" aria-labelledby="latest-heading" className="relative scroll-mt-28 overflow-hidden bg-gradient-to-b from-[#faf5fd] via-white to-[#fff8ec] py-16 lg:py-24">
            <div className={`${WRAP} relative`}>
              <SectionHeading id="latest-heading" eyebrow="Newest first">Latest Articles</SectionHeading>
              <div className="mt-10">
                <ContentExplorer
                  items={BLOG_POSTS}
                  categories={BLOG_CATEGORY_SECTIONS.map(({ id, title }) => ({ id, title }))}
                  noun="articles"
                  readLabel="Read Article"
                  placeholder="Search blog articles"
                  emptyLinks={[{ label: "the guides library", href: "/resources/guides" }]}
                />
              </div>
            </div>
          </section>
        </>
      ) : (
        /* ───────────── Empty state ───────────── */
        <section aria-labelledby="empty-heading" className="bg-white py-16 lg:py-20">
          <div className={WRAP}>
            <div className="mx-auto max-w-3xl rounded-3xl border-2 border-dashed border-[#AF00E8]/25 bg-[#faf5fd]/60 px-6 py-12 text-center sm:px-12">
              <span aria-hidden="true" className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-[#AF00E8] shadow-sm ring-1 ring-[#AF00E8]/15">
                <RiQuillPenLine className="h-7 w-7" />
              </span>
              <h2 id="empty-heading" className="mt-5 text-[28px] font-bold leading-tight text-[#1a1a1a]" style={SERIF}>{EMPTY_STATE.title}</h2>
              <p className={`mx-auto mt-4 max-w-2xl ${P}`}>{EMPTY_STATE.text}</p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/resources/guides" className="inline-flex items-center gap-2 rounded-lg bg-[#A000DF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#8a00c0]">
                  Read the published guides<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
                </Link>
                <a href={mailto("Notify me about new blog articles")} className="inline-flex items-center gap-2 rounded-lg border border-[#AF00E8]/30 bg-white px-5 py-3 text-sm font-semibold text-[#7a1fa2] hover:border-[#AF00E8]">
                  <RiMailLine aria-hidden="true" className="h-4 w-4" />Notify me by email
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ───────────── Editorial themes ───────────── */}
      <section aria-labelledby="coverage-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="coverage-heading" eyebrow="Editorial themes">{COVERAGE.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{COVERAGE.intro}</p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BLOG_CATEGORIES.map((c) => {
              const Icon = THEME_ICONS[c.id] ?? RiQuillPenLine;
              const count = BLOG_POSTS.filter((p) => p.categoryId === c.id).length;
              return (
                <li key={c.id} className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6">
                  <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accentOf(c.id).bar}`} />
                  <span aria-hidden="true" className="icon-tile"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-[#1a1a1a]">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{c.description}</p>
                  <p className="mt-4 text-[13px] font-medium text-gray-500">
                    {count > 0 ? `${count} published ${count === 1 ? "article" : "articles"}` : "First articles in preparation"}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ───────────── In preparation (planned, not published) ───────────── */}
      <section aria-labelledby="preparing-heading" className="bg-white py-16 lg:py-20">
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
              Topics our team is writing about. They are planned, so they are not linked yet:
            </p>
            <ul className="mt-4 space-y-2">
              {UPCOMING_TOPICS.map((topic) => (
                <li key={topic} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-0.5 text-[#A000DF]">◆</span>
                  <span className="text-sm text-gray-700">{topic}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-[#faf9f7] p-5 ring-1 ring-gray-100 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-relaxed text-gray-600">Want to know when new articles are published?</p>
              <a href={mailto("Notify me about new blog articles")} className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#A000DF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#8a00c0]">
                <RiMailLine aria-hidden="true" className="h-4 w-4" />Notify me by email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Service pages (contextual, not a sales band) ───────────── */}
      <section aria-labelledby="bridge-heading" className="relative overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center`}>
          <div>
            <SectionHeading id="bridge-heading" eyebrow="When you are ready" dark>{SERVICE_BRIDGE.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{SERVICE_BRIDGE.intro}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {SERVICE_BRIDGE.links.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-semibold text-gray-200 transition-colors hover:border-[#e9c2ff]/40 hover:text-white">
                  {s.label}<RiArrowRightLine aria-hidden="true" className="h-4 w-4 text-[#e9c2ff] transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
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
