import Link from "next/link";
import SmartLink from "./SmartLink";
import { PUBLISHED_GUIDES, guidePath } from "../resources/guides/_data/entries";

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

const GUIDES = FEATURED_GUIDE_SLUGS.map((slug) => PUBLISHED_GUIDES.find((g) => g.slug === slug)).filter(Boolean);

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
          <article key={g.slug} className="border-t-2 border-[#A000DF] pt-6">
            <h3 className="font-serif font-bold text-xl text-[#1a1a1a] leading-snug mb-3">
              <Link href={guidePath(g)} className="hover:text-[#A000DF]">
                {g.title}
              </Link>
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">{g.description}</p>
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
