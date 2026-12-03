// /resources/case-studies: the case studies and use cases library hub.
// Copy: ./content.ts. Entries: ./_data/entries.ts (only published entries are listed).
// Detail pages: ./[slug]/page.jsx.
import Image from "next/image";
import Link from "next/link";
import {
  RiArrowRightLine, RiBrainLine, RiBuilding2Line, RiCloudLine, RiCodeBoxLine, RiGlobalLine, RiRefreshLine,
  RiSmartphoneLine, RiStackLine,
} from "../../Components/icons";

import JsonLd from "../../Components/JsonLd";
import { IconTile, SectionHeading, WRAP } from "../../Components/ServicePageUI";
import { FinalCta, ServiceHero } from "../../Components/ServicePageSections";
import { collectionPageJsonLd, detailPageMetadata } from "../../lib/site";
import { APPROACH, EXAMPLE_TYPES, FEATURED_SLUGS, HERO, LABELS, PATH, RELATED, SEO } from "./content";
import { CLASSIFICATION_LABEL, CLUSTERS, ENTRIES, PUBLISHED, entryPath, findPublished } from "./_data/entries";
import { relatedLinks } from "../../lib/internal-links";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [
  { name: "Resources", path: "/resources" },
  { name: "Case Studies", path: PATH },
];

const ICONS = {
  ai: RiBrainLine, code: RiCodeBoxLine, web: RiGlobalLine, mobile: RiSmartphoneLine, saas: RiStackLine,
  industry: RiBuilding2Line, cloud: RiCloudLine, transform: RiRefreshLine,
};

const SERIF = { fontFamily: "Garamond, serif" };
const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";

const BADGE_STYLE = {
  client: "bg-[#f1fbf9] text-[#0b6f68] ring-[#0F9F94]/25",
  "illustrative-existing": "bg-[#faf5fd] text-[#7a1fa2] ring-[#AF00E8]/20",
  illustrative: "bg-[#faf5fd] text-[#7a1fa2] ring-[#AF00E8]/20",
};

function Badge({ classification }) {
  return (
    <span className={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${BADGE_STYLE[classification]}`}>
      {CLASSIFICATION_LABEL[classification]}
    </span>
  );
}

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Hero figure: how to read the labels, and what is published so far (from the data). */
function LabelGuide() {
  const planned = ENTRIES.length - PUBLISHED.length;
  return (
    <div>
      <dl className="space-y-4">
        {LABELS.map((l) => (
          <div key={l.classification}>
            <dt><Badge classification={l.classification} /></dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-gray-600">{l.text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 border-t border-gray-100 pt-4 text-sm text-gray-700">
        <strong className="font-semibold text-[#1a1a1a]">{PUBLISHED.length} published</strong>, {planned} more in preparation.
      </p>
    </div>
  );
}

function EntryCard({ entry, headingLevel: H = "h3" }) {
  return (
    <li className="group relative flex flex-col rounded-3xl border border-gray-100 bg-white p-6 transition-colors hover:border-[#AF00E8]/30">
      <Badge classification={entry.classification} />
      <H className="mt-4 text-[20px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>
        {/* The whole card is clickable through this link's ::after overlay. */}
        <Link href={entryPath(entry)} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">{entry.title}</Link>
      </H>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">{entry.description}</p>
      <p className="mt-4 text-xs text-gray-500">
        Industry: {entry.industry} · Updated {formatDate(entry.updated ?? entry.published)}
      </p>
      <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8]">
        Read the case study<RiArrowRightLine className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </li>
  );
}

export default function CaseStudiesHub() {
  const featured = FEATURED_SLUGS.map(findPublished).filter(Boolean);
  const byCluster = CLUSTERS.map((c) => ({ ...c, entries: PUBLISHED.filter((e) => e.cluster === c.key) }));

  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          path: PATH,
          name: `${SEO.title} | ClickMasters`,
          description: SEO.description,
          crumbs: CRUMBS,
          listName: "Published case studies and use cases",
          items: PUBLISHED.map((e) => ({ name: e.title, path: entryPath(e) })),
        })}
      />

      <ServiceHero
        crumbs={CRUMBS.map((c) => ({ name: c.name, href: c.path }))}
        eyebrow={HERO.eyebrow}
        title={HERO.title}
        titleAccent={HERO.titleAccent}
        lead={HERO.lead}
        audience={HERO.audience}
        primaryCta={{ label: "Browse by Category", href: "#categories" }}
        secondaryCta={{ label: "See All Case Studies", href: "#archive" }}
        figureLabel="How to read the labels"
        figure={<LabelGuide />}
      />

      {/* ───────────── Categories ───────────── */}
      <section id="categories" aria-labelledby="categories-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="categories-heading" eyebrow="Eight categories">Browse by Category</SectionHeading>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {byCluster.map((c) => (
              <li key={c.key} className="flex flex-col rounded-3xl border border-gray-100 bg-[#faf9f7] p-6">
                <IconTile icon={ICONS[c.icon]} size="sm" />
                <h3 className="mt-4 text-lg font-bold leading-snug text-[#1a1a1a]">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{c.text}</p>
                <p className="mt-4 border-t border-gray-200 pt-4 text-sm">
                  {c.entries.length > 0 ? (
                    <Link href={`#${c.key}`} className="inline-flex items-center gap-1.5 font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
                      {c.entries.length} published<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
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

      {/* ───────────── Featured ───────────── */}
      <section id="featured" aria-labelledby="featured-heading" className="scroll-mt-28 border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="featured-heading" eyebrow="Start here">Featured</SectionHeading>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((e) => <EntryCard key={e.slug} entry={e} />)}
          </ul>
        </div>
      </section>

      {/* ───────────── Archive ───────────── */}
      <section id="archive" aria-labelledby="archive-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="archive-heading" eyebrow="The library">All Case Studies and Use Cases</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Grouped by category. New entries are added here as they are written and reviewed.
            </p>
          </div>
          <div className="mt-12 space-y-12">
            {byCluster.filter((c) => c.entries.length > 0).map((c) => (
              <div key={c.key} id={c.key} className="scroll-mt-28">
                <h3 className="flex items-center gap-3 text-[22px] font-bold text-[#1a1a1a]" style={SERIF}>
                  <IconTile icon={ICONS[c.icon]} size="sm" />{c.title}
                </h3>
                <ul className="mt-5 divide-y divide-gray-100 rounded-3xl border border-gray-100">
                  {c.entries.map((e) => (
                    <li key={e.slug} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:p-6">
                      <div>
                        <Link href={entryPath(e)} className="text-base font-semibold text-[#1a1a1a] underline decoration-[#AF00E8]/30 underline-offset-4 hover:decoration-[#AF00E8]">
                          {e.title}
                        </Link>
                        <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{e.description}</p>
                        <p className="mt-2 text-xs text-gray-500">Industry: {e.industry} · Updated {formatDate(e.updated ?? e.published)}</p>
                      </div>
                      <Badge classification={e.classification} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Example project types (no pages yet) ───────────── */}
      <section id="example-types" aria-labelledby="examples-heading" className="scroll-mt-28 border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="examples-heading" eyebrow="Write-ups in preparation">More Example Project Types</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Kinds of AI projects ClickMasters designs and builds. These are illustrative examples, not named client
              results; each will get a full page in this library once it is written.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {EXAMPLE_TYPES.map((x) => (
              <li key={x.id} className="flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white">
                <Image src={x.image} alt={x.alt} width={468} height={240} sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" className="h-[200px] w-full object-contain" />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge classification="illustrative-existing" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">{x.tag}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{x.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{x.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Approach ───────────── */}
      <section id="approach" aria-labelledby="approach-heading" className="scroll-mt-28 bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="approach-heading" eyebrow="Three stages">{APPROACH.title}</SectionHeading>
          </div>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {APPROACH.steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-gray-100 bg-[#faf9f7] p-6">
                <span aria-hidden="true" className="text-xs font-bold uppercase tracking-wider text-[#7a1fa2]">Stage {i + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-[#1a1a1a]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Related resources ───────────── */}
      <section aria-labelledby="related-heading" className="bg-white pb-4">
        <div className={WRAP}>
          <div className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 sm:p-8">
            <h2 id="related-heading" className="text-[22px] font-bold text-[#1a1a1a]" style={SERIF}>Related Resources</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {RELATED.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FinalCta
        links={relatedLinks("/resources/case-studies")}
        title="Have a Similar"
        titleAccent="Challenge?"
        body={{ text: "Discuss your project with us: the problem, the systems involved and what a good outcome looks like." }}
        primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Services", href: "/services" }}
      />
    </>
  );
}
