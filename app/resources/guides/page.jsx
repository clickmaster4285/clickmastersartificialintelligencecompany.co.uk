// /resources/guides: the Guides & Whitepapers library hub.
// The Guides Library pack supplied the topic inventory and the first eight guides but no
// hub copy; the copy below follows the case studies hub. Entries: ./_data/entries.ts
// (only published guides are listed). Detail pages: ./[slug]/page.jsx.
import Link from "next/link";
import {
  RiArrowRightLine, RiBrainLine, RiCloudLine, RiCodeBoxLine, RiGlobalLine, RiNodeTree, RiRefreshLine,
  RiSmartphoneLine, RiStackLine,
} from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { IconTile, SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FinalCta, ServiceHero } from "../../Components/ServicePageSections";
import { collectionPageJsonLd, detailPageMetadata } from "../../lib/site";
import { GUIDES, GUIDE_CLUSTERS, GUIDE_TYPE_LABEL, PUBLISHED_GUIDES, findPublishedGuide, guidePath } from "./_data/entries";
import { relatedLinks } from "../../lib/internal-links";

const PATH = "/resources/guides";

const SEO = {
  title: "Software Development & AI Guides",
  description:
    "Practical guides to planning and building software and AI: RAG applications, requirements, API design, SaaS MVPs, databases, architecture and AI readiness.",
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
  { label: "Blog", href: "/resources/blog" },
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
          items: PUBLISHED_GUIDES.map((g) => ({ name: g.title, path: guidePath(g) })),
        })}
      />

      <ServiceHero
        crumbs={CRUMBS.map((c) => ({ name: c.name, href: c.path }))}
        eyebrow="Guides & Whitepapers"
        title="Software Development & AI"
        titleAccent="Guides"
        lead="Practical guides to planning, building and running software and AI systems. Each one explains the decisions that matter, the trade-offs and the common mistakes, and links to the standards and official documentation it relies on."
        audience="Written for business owners, product managers, technical leads and developers. Every guide says at the top who it is for."
        primaryCta={{ label: "Browse by Topic", href: "#topics" }}
        secondaryCta={{ label: "See All Guides", href: "#all-guides" }}
        figureLabel="What is here today"
        figure={<LibraryStatus />}
      />

      {/* ───────────── Topics ───────────── */}
      <section id="topics" aria-labelledby="topics-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="topics-heading" eyebrow="Eight topics">Browse Guides by Topic</SectionHeading>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {byCluster.map((c) => (
              <li key={c.key} className="flex flex-col rounded-3xl border border-gray-100 bg-[#faf9f7] p-6">
                <IconTile icon={ICONS[c.icon]} size="sm" />
                <h3 className="mt-4 text-lg font-bold leading-snug text-[#1a1a1a]">{c.title}</h3>
                <ul className="mt-3 flex-1 space-y-2 text-sm leading-relaxed">
                  {c.guides.map((g) => (
                    <li key={g.slug}><Link href={guidePath(g)} className={TEXT_LINK}>{g.title}</Link></li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-gray-200 pt-4 text-sm">
                  {c.guides.length > 0 ? (
                    <Link href={`#${c.key}`} className="inline-flex items-center gap-1.5 font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
                      {c.guides.length} published<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
                    </Link>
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
            <p className={`mt-5 ${P}`}>Grouped by topic. New guides are added here as they are written and reviewed.</p>
          </div>
          <div className="mt-12 space-y-12">
            {byCluster.filter((c) => c.guides.length > 0).map((c) => (
              <div key={c.key} id={c.key} className="scroll-mt-28">
                <h3 className="flex items-center gap-3 text-[22px] font-bold text-[#1a1a1a]" style={SERIF}>
                  <IconTile icon={ICONS[c.icon]} size="sm" />{c.title}
                </h3>
                <ul className="mt-5 divide-y divide-gray-100 rounded-3xl border border-gray-100 bg-white">
                  {c.guides.map((g) => (
                    <li key={g.slug} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:p-6">
                      <div>
                        <Link href={guidePath(g)} className="text-base font-semibold text-[#1a1a1a] underline decoration-[#AF00E8]/30 underline-offset-4 hover:decoration-[#AF00E8]">
                          {g.title}
                        </Link>
                        <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{g.description}</p>
                      </div>
                      <TypeChip type={g.type} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
