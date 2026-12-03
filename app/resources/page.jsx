// /resources: the Resources hub.
// Content: ./content.ts (from the Resources Hub SEO pack). Fully server-rendered.
// The full glossary is a real page at /resources/glossary; this hub shows a preview.
import Link from "next/link";
import {
  RiArrowRightLine, RiArticleLine, RiBook2Line, RiBookOpenLine, RiBrainLine, RiCheckLine, RiCodeBoxLine,
  RiDeviceLine, RiFileChartLine, RiLayout4Line, RiLightbulbLine, RiQuestionAnswerLine, RiRoadMapLine,
  RiScales3Line, RiShakeHandsLine, RiTimeLine, RiToolsLine,
} from "../Components/icons";

import JsonLd from "../Components/JsonLd";
import { IconTile, SectionHeading, WRAP } from "../Components/ServicePageUI";
import { FaqSection, FinalCta, RichText, ServiceHero, faqPageJsonLd } from "../Components/ServicePageSections";
import { collectionPageJsonLd, detailPageMetadata } from "../lib/site";
import { UPCOMING_TOPICS } from "../lib/blog-topics";
import {
  BLOG, CATEGORIES, FAQS, FEATURED, FINAL_CTA, GLOSSARY, GUIDES, HERO, HOW_TO_USE, OTHER_ANSWERS, PATH,
  RESOURCE_LIST, SEO, STATUS_LABEL,
} from "./content";

export const metadata = detailPageMetadata({ path: PATH, ...SEO });

const CRUMBS = [{ name: "Resources", path: PATH }];

// All icons are decorative (headings carry the meaning).
const ICONS = {
  cases: RiFileChartLine, blog: RiArticleLine, guides: RiBookOpenLine, tools: RiToolsLine, templates: RiLayout4Line,
  glossary: RiBook2Line, faq: RiQuestionAnswerLine, understand: RiLightbulbLine, compare: RiScales3Line,
  plan: RiRoadMapLine, ai: RiBrainLine, code: RiCodeBoxLine, devices: RiDeviceLine, partner: RiShakeHandsLine,
};

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";
const SERIF = { fontFamily: "Garamond, serif" };
const FAINT = "border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24";
const PLAIN = "bg-white py-16 lg:py-24";

const STATUS_STYLE = {
  available: "bg-[#f1fbf9] text-[#0b6f68] ring-[#0F9F94]/25",
  preparing: "bg-[#fffaeb] text-[#8a6400] ring-[#E3A600]/30",
  planned: "bg-gray-100 text-gray-600 ring-gray-200",
};

function StatusChip({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${STATUS_STYLE[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}

/** A text link with an arrow. Hash links (#guides) stay on this page. */
function ArrowLink({ href, children, className = "" }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2] ${className}`}>
      {children}
      <RiArrowRightLine aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Hero figure: the seven categories and their honest status. */
function ResourceMap() {
  return (
    <div role="img" aria-label={HERO.figureAlt}>
      <ul className="space-y-2">
        {CATEGORIES.items.map((c) => {
          const Icon = ICONS[c.icon];
          return (
            <li key={c.id} className="flex items-center justify-between gap-3 rounded-xl bg-[#faf9f7] px-3.5 py-2.5 ring-1 ring-gray-100">
              <span className="flex items-center gap-2.5 text-sm font-semibold text-[#1a1a1a]">
                <Icon aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />{c.title}
              </span>
              <StatusChip status={c.status} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function ResourcesHub() {
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          path: PATH,
          name: `${SEO.title} | ClickMasters`,
          description: SEO.description,
          crumbs: CRUMBS,
          listName: RESOURCE_LIST.name,
          items: RESOURCE_LIST.items,
        })}
      />
      <JsonLd data={faqPageJsonLd(FAQS)} />

      <ServiceHero
        crumbs={CRUMBS.map((c) => ({ name: c.name, href: c.path }))}
        eyebrow={HERO.eyebrow}
        title={HERO.title}
        titleAccent={HERO.titleAccent}
        lead={HERO.lead}
        audience={HERO.audience}
        primaryCta={{ label: "Explore Resources", href: "#categories" }}
        secondaryCta={{ label: "Jump to the guides", href: "#guides" }}
        figureLabel="What is here today"
        figure={<ResourceMap />}
        figcaption="We list only resources that exist. Planned items are marked as such."
      />

      {/* ───────────── How to use ───────────── */}
      <section id="how-to-use" aria-labelledby="how-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="how-heading" eyebrow="Three stages">{HOW_TO_USE.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{HOW_TO_USE.intro}</p>
          </div>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {HOW_TO_USE.stages.map((s, i) => (
              <li key={s.title} className="flex flex-col rounded-3xl border border-gray-100 bg-[#faf9f7] p-6">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[s.icon]} size="sm" />
                  <span aria-hidden="true" className="text-xs font-bold uppercase tracking-wider text-[#7a1fa2]">Stage {i + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600"><RichText text={s.text} /></p>
              </li>
            ))}
          </ol>
          <p className={`mt-8 max-w-4xl ${P}`}>{HOW_TO_USE.outro}</p>
        </div>
      </section>

      {/* ───────────── Categories ───────────── */}
      <section id="categories" aria-labelledby="categories-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="categories-heading" eyebrow="Seven categories">{CATEGORIES.title}</SectionHeading>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {CATEGORIES.items.map((c) => (
              <li
                key={c.id}
                className={`flex flex-col rounded-3xl border p-6 ${c.status === "planned" ? "border-dashed border-gray-300 bg-white/60" : "border-gray-100 bg-white"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <IconTile icon={ICONS[c.icon]} />
                  <StatusChip status={c.status} />
                </div>
                <h3 className="mt-5 text-[21px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{c.title}</h3>
                <p className="mt-2 text-sm font-semibold text-gray-800">{c.lead}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600"><RichText text={c.text} /></p>
                {c.link && (
                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <ArrowLink href={c.link.href}>{c.link.label}</ArrowLink>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Featured guides ───────────── */}
      <section id="featured" aria-labelledby="featured-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="featured-heading" eyebrow="Start here">{FEATURED.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{FEATURED.intro}</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {FEATURED.items.map((g) => (
              <li key={g.href} className="group relative flex flex-col rounded-3xl border border-gray-100 bg-[#faf9f7] p-6 transition-colors hover:border-[#AF00E8]/30 hover:bg-[#faf5fd]">
                <span className="w-fit rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#7a1fa2] ring-1 ring-[#AF00E8]/15">{g.type}</span>
                <h3 className="mt-4 text-[20px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>
                  {/* The whole card is clickable through this link's ::after overlay. */}
                  <Link href={g.href} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">{g.title}</Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                  <span className="font-semibold text-gray-800">What you will learn: </span>{g.learn}
                </p>
                <span aria-hidden="true" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8]">
                  Read the guide<RiArrowRightLine className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Guides by topic ───────────── */}
      <section id="guides" aria-labelledby="guides-heading" className={`scroll-mt-28 ${FAINT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="guides-heading" eyebrow="Four topics">{GUIDES.title}</SectionHeading>
            <p className={`mt-5 ${P}`}>{GUIDES.intro}</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {GUIDES.topics.map((t) => (
              <div key={t.title} className="flex flex-col rounded-3xl border border-gray-100 bg-white p-6">
                <div className="flex items-center gap-3">
                  <IconTile icon={ICONS[t.icon]} size="sm" />
                  <h3 className="text-lg font-bold text-[#1a1a1a]">{t.title}</h3>
                </div>
                <ul className="mt-5 flex-1 space-y-3">
                  {t.items.map((g) => (
                    <li key={g.href} className="flex gap-2.5 text-sm leading-relaxed text-gray-600">
                      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                      <span>
                        <Link href={g.href} className="font-semibold text-[#1a1a1a] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]">{g.label}</Link>
                        {g.text && <>: {g.text}</>}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-gray-100 pt-4 text-sm leading-relaxed text-gray-600"><RichText text={t.more} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Blog ───────────── */}
      <section id="blog" aria-labelledby="blog-heading" className={`scroll-mt-28 ${PLAIN}`}>
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <SectionHeading id="blog-heading" eyebrow="Articles in preparation">{BLOG.title}</SectionHeading>
              <p className={`mt-5 ${P}`}>{BLOG.intro}</p>
              <ArrowLink href={BLOG.link.href} className="mt-6">{BLOG.link.label}</ArrowLink>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {UPCOMING_TOPICS.map((t) => (
                <li key={t} className="flex gap-3 rounded-2xl border border-dashed border-gray-300 bg-[#faf9f7] p-4 text-sm font-medium leading-relaxed text-gray-800">
                  <RiTimeLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#b07f00]" />{t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Glossary preview ───────────── */}
      <section id="glossary" aria-labelledby="glossary-heading" className="relative scroll-mt-28 overflow-hidden bg-[#0d0a12] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#AF00E8]/20 blur-3xl" />
        <div className={`${WRAP} relative`}>
          <div className="max-w-3xl">
            <SectionHeading id="glossary-heading" eyebrow="Plain English" dark>{GLOSSARY.title}</SectionHeading>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-300 lg:text-base">{GLOSSARY.intro}</p>
          </div>
          <dl className="mt-10 grid gap-3 md:grid-cols-2">
            {GLOSSARY.terms.map((g) => (
              <div key={g.term} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <dt className="font-bold text-white">{g.term}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-gray-300">
                  <RichText text={g.text} className="font-medium text-white underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]" />
                </dd>
              </div>
            ))}
          </dl>
          <Link href={GLOSSARY.link.href} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-[#AF00E8] underline-offset-4 hover:text-[#e9c2ff]">
            {GLOSSARY.link.label}
            <RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <FaqSection
        title="Frequently Asked Questions"
        intro="Questions about these resources. Answers on costs, timelines and specific technologies are linked below rather than repeated here."
        faqs={FAQS}
      />

      {/* Continues the FAQ section: pointers to Q&A sections on other pages. */}
      <section aria-labelledby="other-answers-heading" className="bg-[#faf9f7] pb-16 lg:pb-24">
        <div className={WRAP}>
          <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8">
            <h3 id="other-answers-heading" className="text-[22px] font-bold leading-snug text-[#1a1a1a]" style={SERIF}>{OTHER_ANSWERS.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{OTHER_ANSWERS.intro}</p>
            <ul className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {OTHER_ANSWERS.items.map(([term, text]) => (
                <li key={term} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                  <RiQuestionAnswerLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                  <span><strong className="font-semibold text-[#1a1a1a]">{term}</strong> <RichText text={text} /></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FinalCta
        title={FINAL_CTA.title}
        titleAccent={FINAL_CTA.titleAccent}
        body={FINAL_CTA.body}
        links={FINAL_CTA.explore}
        primaryCta={{ label: "Discuss Your Software Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Services", href: "/services" }}
      />
    </>
  );
}
