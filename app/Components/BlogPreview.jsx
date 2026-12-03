import Image from "next/image";
import Link from "next/link";
import SmartLink from "./SmartLink";
import { GUIDE_CARDS } from "../resources/guides/_data/cards";

/*
 * Section L: guides and upcoming articles.
 *
 * SEO topical map implementation (3 Dec 2026, audit roadmap R15): this section used to be
 * headed "Latest ... Insights" while listing three articles that are not published, which
 * presented unpublished work as available. It now shows real, published guides first and
 * lists the planned blog topics under an explicit "coming soon" label, without links.
 *
 * When an article is published at /resources/blog/<slug>, set its `href` below and add the
 * path to EXTRA_LIVE_PATHS in lib/home-links.ts; SmartLink then renders it as a link.
 */
const FEATURED_GUIDE_SLUGS = ["how-to-prepare-for-ai-adoption", "how-to-build-a-saas-mvp", "monolith-vs-microservices"];

// Guide cards from the guides library (content type "guide"; image, category, reading time).
// Blog posts are never mixed in here: upcoming blog topics are listed separately below.
const GUIDES = FEATURED_GUIDE_SLUGS.map((slug) => GUIDE_CARDS.find((a) => a.slug === slug)).filter(Boolean);

const UPCOMING = [
  { title: "Scaling System Architecture From MVP to Large User Bases", href: "/resources/blog/scaling-system-architecture" },
  { title: "Sprint-Based Agile Delivery for On-Time Software Releases", href: "/resources/blog/sprint-based-agile-delivery" },
  { title: "Enterprise Cyber Security and GDPR Compliance for Software Projects", href: "/resources/blog/enterprise-security-gdpr" },
];

export default function BlogPreview() {
  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="w-full max-w-[1728px] mx-auto bg-white py-16 lg:py-24 px-6 lg:px-[130px]"
    >
      <h2
        id="insights-heading"
        className="mb-12 font-bold text-[30px] leading-[40px] lg:text-[42px] lg:leading-[52px] text-[#333333]"
        style={{ fontFamily: "Garamond, serif" }}
      >
        Practical AI and Software Development{" "}
        <span className="italic font-normal text-[#A000DF]">Guides</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {GUIDES.map((g) => (
          <article
            key={g.slug}
            className="group relative flex flex-col overflow-hidden rounded-[28px] border border-gray-100 bg-white transition-all duration-300 focus-within:ring-2 focus-within:ring-[#A000DF] hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(160,0,223,0.5)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12]">
              {g.image && (
                <Image
                  src={g.image.src}
                  alt={g.image.alt}
                  width={g.image.width}
                  height={g.image.height}
                  sizes="(min-width: 1280px) 440px, (min-width: 768px) 31vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
              )}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#7a1fa2] shadow-sm">
                {g.categoryTitle}
              </span>
              {g.readingMinutes && (
                <span className="absolute bottom-4 right-4 rounded-full bg-black/55 px-2.5 py-1 text-[12px] font-medium text-white">
                  {g.readingMinutes} min read
                </span>
              )}
            </div>
            <div aria-hidden="true" className="h-1 w-full bg-gradient-to-r from-[#A000DF] to-[#e0218a] opacity-80" />
            <div className="flex flex-1 flex-col p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">{g.typeLabel}</p>
              <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-[#1a1a1a]">
                <Link href={g.href} className="after:absolute after:inset-0 focus:outline-none group-hover:text-[#A000DF]">
                  {g.title}
                </Link>
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-gray-600">{g.excerpt}</p>
              <span aria-hidden="true" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#A000DF]">
                Read the guide <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-[#faf9f7] p-6 lg:p-8">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Coming soon to the blog (not yet published)</h3>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {UPCOMING.map((p) => (
            <li key={p.title} className="text-[15px] font-semibold leading-snug text-[#1a1a1a]">
              <SmartLink href={p.href} className="hover:text-[#A000DF]">
                {p.title}
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
        <Link href="/resources/guides" className="text-sm font-medium text-[#A000DF] underline hover:opacity-80">
          Browse all software and AI guides
        </Link>
        <Link href="/resources/blog" className="text-sm font-medium text-[#A000DF] underline hover:opacity-80">
          Visit the blog
        </Link>
      </div>
    </section>
  );
}
