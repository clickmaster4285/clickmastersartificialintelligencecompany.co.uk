// /resources/guides: the guides library hub (content type "guide" only).
// The Guides Library pack supplied the topic inventory and the first eight guides but no
// hub copy; the copy below follows the case studies hub. Entries: ./_data/entries.ts
// (only published guides are listed). Detail pages: ./[slug]/page.jsx.
// Blog / guides separation (3 Dec 2026, blog-guides-separation-2026/): featured guides,
// image cards with search and filters (shared ContentExplorer) moved here from the blog hub.
// Cards: ./_data/cards.ts. Blog posts are never listed here; the blog is linked explicitly.
import Image from "next/image";
import Link from "next/link";
import {
  RiArrowRightLine, RiBrainLine, RiCalendarLine, RiCloudLine, RiCodeBoxLine, RiGlobalLine, RiNodeTree,
  RiQuillPenLine, RiRefreshLine, RiSmartphoneLine, RiStackLine, RiTimeLine,
} from "../../Components/icons";

import ContentExplorer from "../../Components/ContentExplorer";
import { accentOf } from "../../Components/contentAccents";
import { FEATURED_GUIDES, GUIDE_CARDS, GUIDE_CATEGORY_SECTIONS } from "./_data/cards";

import JsonLd from "../../Components/JsonLd";
import { IconTile, SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FinalCta, ServiceHero } from "../../Components/ServicePageSections";
import { collectionPageJsonLd, detailPageMetadata } from "../../lib/site";
import { GUIDES, GUIDE_CLUSTERS, GUIDE_TYPE_LABEL, PUBLISHED_GUIDES, findPublishedGuide, guidePath } from "./_data/entries";
import { relatedLinks } from "../../lib/internal-links";
import { isGuideArticleComplete } from "./_data/articles";

const PATH = "/resources/guides";

const SEO = {
  title: "Software Development and AI Guides for UK Businesses",
  description:
    "Free step-by-step and decision guides for UK businesses: requirements, API design, SaaS MVPs, databases, architecture, RAG applications and AI readiness.",
};

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Resources", path: "/resources" },
  { name: "Guides", path: PATH },
];

const ICONS = {
  ai: RiBrainLine, code: RiCodeBoxLine, web: RiGlobalLine, mobile: RiSmartphoneLine, saas: RiStackLine,
  cloud: RiCloudLine, architecture: RiNodeTree, transform: RiRefreshLine,
};

const SERIF = { fontFamily: "Garamond, serif" };
const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const TEXT_LINK = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";

/** Guides that cover the subjects of the first planned whitepapers most deeply. */
const DEEPEST = ["how-to-build-a-rag-application", "how-to-prepare-for-ai-adoption"];

const RELATED = [
  { label: "Resources hub", href: "/resources" },
  { label: "Case studies and use cases", href: "/resources/case-studies" },
  { label: "Blog (editorial articles)", href: "/resources/blog" },
  { label: "Glossary", href: "/resources/glossary" },
  { label: "Free tools", href: "/resources/free-tools" },
  { label: "Services", href: "/services" },
];

function TypeChip({ type }) {
  return (
    <span className="inline-flex w-fit items-center rounded-full bg-[#faf5fd] px-2.5 py-0.5 text-[11px] font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20">
      {GUIDE_TYPE_LABEL[type]}
    </span>
  );
}

/** Hero figure: what is published so far, calculated from the data. */
function LibraryStatus() {
  const planned = GUIDES.length - PUBLISHED_GUIDES.length;
  const byType = Object.keys(GUIDE_TYPE_LABEL)
    .map((t) => [t, PUBLISHED_GUIDES.filter((g) => g.type === t).length])
    .filter(([, n]) => n > 0);
  return (
    <dl className="space-y-3 text-sm">
      <div className="flex items-baseline justify-between gap-4 border-b border-gray-100 pb-3">
        <dt className="text-gray-600">Guides published</dt>
        <dd className="text-2xl font-bold text-[#1a1a1a]">{PUBLISHED_GUIDES.length}</dd>
      </div>
      {byType.map(([t, n]) => (
        <div key={t} className="flex items-center justify-between gap-4">
          <dt><TypeChip type={t} /></dt>
          <dd className="font-semibold text-gray-800">{n}</dd>
        </div>
      ))}
      <div className="flex items-baseline justify-between gap-4 border-t border-gray-100 pt-3">
        <dt className="text-gray-600">More guides in preparation</dt>
        <dd className="font-semibold text-gray-800">{planned}</dd>
      </div>
      <div className="flex items-baseline justify-between gap-4">
        <dt className="text-gray-600">Whitepapers published</dt>
        <dd className="font-semibold text-gray-800">None yet</dd>
      </div>
    </dl>
  );
}

export default function GuidesHub() {
  const byCluster = GUIDE_CLUSTERS.map((c) => ({ ...c, guides: PUBLISHED_GUIDES.filter((g) => g.cluster === c.key) }));
  const deepest = DEEPEST.map(findPublishedGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          path: PATH,
          name: `${SEO.title} | ClickMasters`,
          description: SEO.description,
          crumbs: CRUMBS,
          listName: "Published guides",
          // Guides still being written are noindex, so they are left out of the ItemList.
          items: PUBLISHED_GUIDES.filter((g) => isGuideArticleComplete(g.slug)).map((g) => ({ name: g.title, path: guidePath(g) })),
        })}
      />

      <ServiceHero
        crumbs={CRUMBS.map((c) => ({ name: c.name, href: c.path }))}
        eyebrow="Guides Library"
        title="Software Development and AI"
        titleAccent="Guides"
        lead="Practical guides for UK businesses planning, building and running software and AI systems. Each one explains the decisions that matter, the trade-offs and the common mistakes, and links to the standards and official documentation it relies on."
        audience="Written for business owners, product managers, technical leads and developers. Every guide says at the top who it is for."
        primaryCta={{ label: "Search All Guides", href: "#all-guides" }}
        secondaryCta={{ label: "Browse by Topic", href: "#topics" }}
        figureLabel="What is here today"
        figure={<LibraryStatus />}
      />

      {GUIDE_CARDS.length === 0 && (
        <section aria-labelledby="empty-heading" className="bg-white py-16">
          <div className={`${WRAP} text-center`}>
            <h2 id="empty-heading" className="text-[28px] font-bold text-[#1a1a1a]" style={SERIF}>No guides have been published yet</h2>
            <p className={`mx-auto mt-4 max-w-2xl ${P}`}>The first guides are being written and reviewed. They will be listed here when they are ready.</p>
          </div>
        </section>
      )}

      {/* ───────────── Featured guides ───────────── */}
      {FEATURED_GUIDES.length > 0 && (
        <section aria-labelledby="featured-heading" className="bg-white pt-16 lg:pt-24">
          <div className={WRAP}>
            <div className="max-w-3xl">
              <SectionHeading id="featured-heading" eyebrow="Start here">Featured Guides</SectionHeading>
            </div>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {FEATURED_GUIDES.map((g) => {
                const acc = accentOf(g.categoryId);
                return (
                  <li key={g.slug}>
                    <article className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-gray-100 bg-white transition-all duration-300 focus-within:ring-2 focus-within:ring-[#AF00E8] hover:-translate-y-1 ${acc.glow}`}>
                      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12]">
                        {g.image && (
                          <Image src={g.image.src} alt={g.image.alt} width={g.image.width} height={g.image.height}
                            sizes="(min-width: 1280px) 400px, (min-width: 768px) 31vw, 100vw"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]" />
                        )}
                        <span className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] ${acc.pill}`}>
                          <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${acc.dot}`} />{g.categoryTitle}
                        </span>
                      </div>
                      <div aria-hidden="true" className={`h-1 w-full bg-gradient-to-r ${acc.bar} opacity-80`} />
                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">{g.typeLabel}</p>
                        <h3 className="mt-2 text-[21px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>
                          <Link href={g.href} className="after:absolute after:inset-0 focus:outline-none group-hover:text-[#7a1fa2]">{g.title}</Link>
                        </h3>
                        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600">{g.excerpt}</p>
                        <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-gray-100 pt-4 text-[13px] text-gray-500">
                          {g.publishedLabel && (
                            <span className="inline-flex items-center gap-1.5"><RiCalendarLine aria-hidden="true" className="h-3.5 w-3.5" /><time dateTime={g.published}>{g.publishedLabel}</time></span>
                          )}
                          {g.readingMinutes && (
                            <span className="inline-flex items-center gap-1.5"><RiTimeLine aria-hidden="true" className="h-3.5 w-3.5" />{g.readingMinutes} min read</span>
                          )}
                          <span aria-hidden="true" className="ml-auto font-semibold text-[#7a1fa2]">Read Guide →</span>
                        </p>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* ───────────── Topics ───────────── */}
      <section id="topics" aria-labelledby="topics-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="topics-heading" eyebrow="Eight topics">Browse Guides by Topic</SectionHeading>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {byCluster.map((c) => (
              <li key={c.key} id={c.key} className="flex scroll-mt-28 flex-col rounded-3xl border border-gray-100 bg-[#faf9f7] p-6">
                <IconTile icon={ICONS[c.icon]} size="sm" />
                <h3 className="mt-4 text-lg font-bold leading-snug text-[#1a1a1a]">{c.title}</h3>
                <ul className="mt-3 flex-1 space-y-2 text-sm leading-relaxed">
                  {c.guides.map((g) => (
                    <li key={g.slug}><Link href={guidePath(g)} className={TEXT_LINK}>{g.title}</Link></li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-gray-200 pt-4 text-sm">
                  {c.guides.length > 0 ? (
                    <span className="font-semibold text-gray-700">{c.guides.length} published</span>
                  ) : (
                    <span className="text-gray-500">In preparation</span>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── All guides ───────────── */}
      <section id="all-guides" aria-labelledby="all-heading" className="scroll-mt-28 border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="all-heading" eyebrow="The library">All Guides</SectionHeading>
            <p className={`mt-5 ${P}`}>Search by keyword or filter by category. Newest first; new guides are added here as they are written and reviewed.</p>
          </div>
          <div className="mt-10">
            <ContentExplorer
              items={GUIDE_CARDS}
              categories={GUIDE_CATEGORY_SECTIONS.map(({ id, title }) => ({ id, title }))}
              noun="guides"
              readLabel="Read Guide"
              placeholder="Search guides, e.g. API, SaaS, RAG"
              emptyLinks={[{ label: "the glossary", href: "/resources/glossary" }, { label: "the blog", href: "/resources/blog" }]}
            />
          </div>
        </div>
      </section>

      {/* ───────────── Blog (labelled cross-link; blog posts are not listed here) ───────────── */}
      <section aria-labelledby="blog-link-heading" className="bg-white pt-16 lg:pt-24">
        <div className={WRAP}>
          <div className="flex flex-col gap-5 rounded-3xl bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex items-start gap-4">
              <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#e9c2ff]"><RiQuillPenLine className="h-6 w-6" /></span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e9c2ff]">Separate section: the blog</p>
                <h2 id="blog-link-heading" className="mt-2 text-[24px] font-bold leading-tight" style={SERIF}>Looking for commentary rather than step-by-step help?</h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-300">The ClickMasters blog is for editorial articles on AI trends, business technology and the software industry.</p>
              </div>
            </div>
            <Link href="/resources/blog" className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f3dcff] sm:self-center">
              Visit the blog<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── Whitepapers ───────────── */}
      <section id="whitepapers" aria-labelledby="whitepapers-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-8 rounded-3xl border border-dashed border-gray-300 bg-[#faf9f7] p-6 sm:p-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
            <div>
              <SectionHeading id="whitepapers-heading" eyebrow="In preparation">Whitepapers</SectionHeading>
              <p className={`mt-5 ${P}`}>
                We have not published any whitepapers yet. When we do, they will be listed here, free to read, with their
                sources cited. Until then, these guides go deepest on enterprise AI:
              </p>
            </div>
            <ul className="space-y-3 self-center">
              {deepest.map((g) => (
                <li key={g.slug} className="rounded-2xl border border-gray-200 bg-white p-5">
                  <Link href={guidePath(g)} className="font-semibold text-[#1a1a1a] underline decoration-[#AF00E8]/30 underline-offset-4 hover:decoration-[#AF00E8]">{g.title}</Link>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{g.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Related resources ───────────── */}
      <section aria-labelledby="related-heading" className="bg-white pb-4">
        <div className={WRAP}>
          <div className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 sm:p-8">
            <h2 id="related-heading" className="text-[22px] font-bold text-[#1a1a1a]" style={SERIF}>Related Resources</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {RELATED.map((l) => <li key={l.href}><Link href={l.href} className={TEXT_LINK}>{l.label}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>

      <FinalCta
        links={relatedLinks("/resources/guides")}
        title="Planning a Project and Want"
        titleAccent="a Second Opinion?"
        body={{ text: "Tell us what you are building and where you are stuck. We will talk through the options with you." }}
        primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Services", href: "/services" }}
      />
    </>
  );
}
