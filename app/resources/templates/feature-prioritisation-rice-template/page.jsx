// /resources/templates/feature-prioritisation-rice-template
// Dedicated, long-form page for the RICE scoring workbook (Dec 2026 SEO task, British English).
// A static segment takes precedence over ../[slug], which skips this slug. The download is the
// shared DownloadLink (Excel only). Copy lives in ./content.ts.
import Link from "next/link";
import {
  RiArrowRightLine, RiArrowRightUpLine, RiCheckLine, RiCloseLine, RiTable2,
} from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import { WRAP, SectionHeading, BODY_LINK } from "../../../Components/ServicePageUI";
import { FaqSection, FinalCta, faqPageJsonLd } from "../../../Components/ServicePageSections";
import { absoluteUrl, detailPageMetadata, templateJsonLd } from "../../../lib/site";
import { DownloadLink, TemplateCover } from "../_components/TemplateParts";
import { FORMATS, TEMPLATES_BASE, TEMPLATES_UPDATED, findTemplate, templatePath } from "../_data/templates";
import { fileSize } from "../_lib/files";
import {
  AUDIENCES, COMPARE, EXAMPLE_ROWS, FACTORS, FACTOR_DETAIL, FAQS, INTERPRET, MISTAKES, RELATED, RICE_SEO, SERVICES,
  SIMPLE_CALC, STEPS, TOC, WORKBOOK,
} from "./content";

const SLUG = "feature-prioritisation-rice-template";
const t = findTemplate(SLUG);
const PATH = templatePath(t);

export const metadata = detailPageMetadata({
  path: PATH, title: RICE_SEO.title, description: RICE_SEO.description, ogTitle: RICE_SEO.ogTitle,
});

const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const H3 = "text-lg font-bold text-[#1a1a1a]";
const SECTION = "scroll-mt-24 py-14 lg:py-20";
const ALT = "border-y border-gray-100 bg-[#faf9f7]";
const BTN_PRIMARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#AF00E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b1fe0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";

function DataTable({ caption, headers, rows, minWidth = "min-w-[640px]", numericFrom = 99 }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 bg-white" tabIndex={0} role="region" aria-label={caption}>
      <table className={`w-full ${minWidth} border-collapse text-left text-sm`}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-[#faf5fd] text-[#1a1a1a]">
            {headers.map((h, i) => <th key={h} scope="col" className={`px-4 py-3 font-semibold ${i >= numericFrom ? "text-right" : ""}`}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-gray-100 align-top">
              {row.map((cell, i) => i === 0
                ? <th key={i} scope="row" className="px-4 py-3 font-semibold text-gray-900">{cell}</th>
                : <td key={i} className={`px-4 py-3 text-gray-700 ${i >= numericFrom ? "text-right tabular-nums" : ""}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The RICE formula, readable at every width. */
function Formula({ className = "" }) {
  return (
    <div className={`rounded-3xl border border-[#AF00E8]/20 bg-white p-6 text-center ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">RICE score</p>
      <p className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xl font-bold text-[#1a1a1a] sm:text-2xl" aria-label="RICE score equals reach times impact times confidence, divided by effort">
        <span aria-hidden="true">(</span>
        <span aria-hidden="true" className="text-[#7a1fa2]">Reach</span><span aria-hidden="true">×</span>
        <span aria-hidden="true" className="text-[#7a1fa2]">Impact</span><span aria-hidden="true">×</span>
        <span aria-hidden="true" className="text-[#7a1fa2]">Confidence</span>
        <span aria-hidden="true">)</span><span aria-hidden="true">÷</span>
        <span aria-hidden="true" className="text-[#0F9F94]">Effort</span>
      </p>
    </div>
  );
}

export default function RiceTemplatePage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: RICE_SEO.h1, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: RICE_SEO.description, encodingFormat: format.mime,
    license: `${TEMPLATES_BASE}#licence`, dateModified: TEMPLATES_UPDATED, crumbs,
  });
  const url = absoluteUrl(PATH);
  const jsonLd = {
    ...base,
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${RICE_SEO.title} | ClickMasters`,
        description: RICE_SEO.description,
        inLanguage: "en-GB",
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#document` },
        dateModified: TEMPLATES_UPDATED,
      },
      ...base["@graph"],
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={faqPageJsonLd(FAQS)} />

      {/* ───────────── Hero + download ───────────── */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-[#9b1fe0]/15 bg-[#faf9f7]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#AF00E8]/10 blur-3xl" />
        <div className={`${WRAP} relative grid gap-10 py-12 lg:grid-cols-[1fr_380px] lg:items-center lg:gap-14 lg:py-16`}>
          <div className="max-w-3xl">
            <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.path }))} schema={false} />
            <Link href={`${TEMPLATES_BASE}#${t.category}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:ring-[#AF00E8]/50">
              SaaS &amp; Startup Templates
            </Link>
            <h1 id="hero-heading" className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[46px] sm:leading-[52px]" style={{ fontFamily: "Garamond, serif" }}>
              {RICE_SEO.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              Every product team has more feature ideas than time. This feature prioritisation RICE template helps you compare them
              on the same basis: how many people each idea reaches, how much it helps them, how confident you are, and how much
              effort it takes. It is for product managers, founders and development teams who want prioritisation decisions that
              are consistent, explainable and open to challenge.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
              Enter four estimates and the assumptions behind them; the Excel workbook calculates each RICE score, ranks the list
              and summarises the top 10.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Template (Excel)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <a href="#calculate" className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-[#AF00E8]/30 bg-white px-6 py-3 text-sm font-semibold text-[#7a1fa2] hover:border-[#AF00E8]/60">
                How the score works<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs text-gray-500">
              {format.label}, {size} · Free, no sign-up · Commercial use allowed (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-[#7a1fa2]">licence</Link>)
            </p>
          </div>

          <figure className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <div className="relative aspect-[16/10]">
              <TemplateCover template={t} sizes="(min-width: 1024px) 380px, 90vw" priority />
            </div>
            <figcaption className="space-y-3 p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#1a1a1a]">
                <RiTable2 aria-hidden="true" className="h-5 w-5 text-[#AF00E8]" />
                What’s in the workbook
              </p>
              <ul className="grid grid-cols-3 gap-2 text-center">
                {[["Auto", "score and rank"], ["200", "feature rows"], ["Top 10", "summary"]].map(([n, l]) => (
                  <li key={l} className="rounded-xl bg-[#faf5fd] px-2 py-2">
                    <span className="block text-lg font-bold text-[#7a1fa2]">{n}</span>
                    <span className="text-[11px] text-gray-600">{l}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500">Version 2.0 (UK edition), December 2026. Opens in {format.opensIn.replace(/\.$/, "")}.</p>
            </figcaption>
          </figure>
        </div>

        <nav aria-label="On this page" className="relative border-t border-[#9b1fe0]/10 bg-white/70">
          <ul className={`${WRAP} flex gap-2 overflow-x-auto py-3 text-sm`}>
            {TOC.map((s) => (
              <li key={s.id} className="shrink-0">
                <a href={`#${s.id}`} className="inline-flex min-h-9 items-center rounded-full px-3 font-medium text-gray-700 hover:bg-[#faf5fd] hover:text-[#7a1fa2]">{s.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* ───────────── What is RICE ───────────── */}
      <section id="what-is" aria-labelledby="what-is-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="what-is-heading" eyebrow="The basics">What Is the RICE Prioritisation Framework?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              RICE is a scoring model for product feature prioritisation. It turns four estimates into a single number, so that
              very different ideas, such as a quick usability fix and a large integration, can be compared on the same terms.
              Before scoring, agree one measurement period for reach (for example per quarter), one effort unit and one set of
              scales, and use them for every feature in the exercise.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FACTORS.map((f) => (
              <li key={f.name} className="rounded-2xl border border-gray-200 bg-white p-5">
                <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#faf5fd] text-lg font-bold text-[#7a1fa2]">{f.letter}</span>
                <h3 className="mt-3 font-bold text-[#1a1a1a]">{f.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-700">{f.q}</p>
                <p className="mt-2 text-xs text-gray-500">{f.unit}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Calculate ───────────── */}
      <section id="calculate" aria-labelledby="calc-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-14`}>
          <div>
            <SectionHeading id="calc-heading" eyebrow="RICE score calculator">How to Calculate a RICE Score</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Multiply reach, impact and confidence to estimate the total benefit, then divide by effort to get benefit per unit of
              work. Reach and impact increase the score; low confidence reduces it in proportion to your uncertainty; high effort
              reduces it because the same benefit costs more to deliver.
            </p>
            <Formula className="mt-6" />
          </div>
          <div className="rounded-3xl border border-gray-200 bg-white p-6">
            <h3 className={H3}>Example calculation</h3>
            <p className="mt-1 text-xs text-gray-500">Example figures for a single feature.</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {[["Reach", `${SIMPLE_CALC.reach} users per quarter`], ["Impact", `${SIMPLE_CALC.impact} (medium)`], ["Confidence", SIMPLE_CALC.confidence], ["Effort", `${SIMPLE_CALC.effort} person-weeks`]].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-[#faf9f7] px-3 py-2"><dt className="text-xs text-gray-500">{k}</dt><dd className="font-semibold text-[#1a1a1a]">{v}</dd></div>
              ))}
            </dl>
            <ol className="mt-5 space-y-2 text-sm text-gray-700">
              <li>1. {SIMPLE_CALC.reach} × {SIMPLE_CALC.impact} × 0.8 = <strong className="text-[#1a1a1a]">{SIMPLE_CALC.product}</strong></li>
              <li>2. {SIMPLE_CALC.product} ÷ {SIMPLE_CALC.effort} = <strong className="text-[#1a1a1a]">{SIMPLE_CALC.score}</strong></li>
            </ol>
            <p className="mt-4 rounded-xl bg-[#faf5fd] px-4 py-3 text-sm font-semibold text-[#7a1fa2]">RICE score: {SIMPLE_CALC.score}</p>
          </div>
        </div>
      </section>

      {/* ───────────── Factors ───────────── */}
      <section id="factors" aria-labelledby="factors-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="factors-heading" eyebrow="Reach, impact, confidence, effort">Understanding the Four RICE Factors</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Exact scales vary between organisations, and that is fine, provided they stay the same within one comparison. Write
              down the assumption behind every estimate: it makes scores easier to challenge and quicker to update when new
              evidence arrives. The template has a column for each.
            </p>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {FACTOR_DETAIL.map((f) => (
              <article key={f.name} className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className={H3}>{f.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">{f.how}</p>
                <p className="mt-3 flex items-start gap-2 rounded-xl bg-[#fff7ed] px-3 py-2 text-sm text-gray-700">
                  <RiCloseLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#c2410c]" />
                  <span><strong className="text-[#1a1a1a]">Common mistake:</strong> {f.mistake}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── How to use ───────────── */}
      <section id="how-to" aria-labelledby="how-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="how-heading" eyebrow="Step by step">How to Use This RICE Template</SectionHeading>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-sm font-bold text-[#7a1fa2] ring-1 ring-[#AF00E8]/25">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a]">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-700">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="space-y-5 self-start lg:sticky lg:top-24">
            <div className="rounded-3xl bg-[#1a1022] p-6 text-white">
              <p className="text-sm font-semibold">Scores calculate automatically</p>
              <p className="mt-2 text-sm text-gray-300">Eight example features show how it works.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Template<span className="sr-only"> (Excel, {size})</span>
              </DownloadLink>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className={H3}>After scoring</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Agreed priorities feed your{" "}
                <Link href="/resources/templates/product-roadmap-template" className={BODY_LINK}>product roadmap</Link>, where they
                are placed in Now, Next or Later.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── Example ───────────── */}
      <section id="example" aria-labelledby="example-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="example-heading" eyebrow="Example">RICE Score Example for Software Product Features</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Three features for a B2B software product, scored with reach per quarter and effort in person-weeks. These
              figures also appear in the template’s example rows.
            </p>
          </div>
          <DataTable
            caption="RICE scores for three software features"
            headers={["Feature", "Reach", "Impact", "Confidence", "Effort", "Calculation", "RICE score", "Rank"]}
            rows={EXAMPLE_ROWS}
            minWidth="min-w-[820px]"
            numericFrom={6}
          />
          <p className={`mt-6 max-w-3xl ${P}`}>
            Improved onboarding scores highest, closely followed by automated notifications, which reaches more people but helps
            each one less. The reporting dashboard scores lowest mainly because confidence is only 50% and effort is high. Under
            these assumptions onboarding has the strongest case, but that does not automatically mean it is built first: the two
            leading scores are close enough to treat as a tie, and the dashboard’s score may change once customer interviews
            raise confidence.
          </p>
        </div>
      </section>

      {/* ───────────── Interpret ───────────── */}
      <section id="interpret" aria-labelledby="interpret-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="interpret-heading" eyebrow="Making decisions">How to Interpret RICE Scores</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A RICE score is a relative measure under your assumptions, not an objective verdict or a guarantee that a feature will
              succeed. Use it to focus the discussion on evidence.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {INTERPRET.map((x) => (
              <li key={x.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{x.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{x.text}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 max-w-3xl ${P}`}>
            Once features are selected, define them properly before development: a{" "}
            <Link href="/resources/templates/software-project-scope-document-template" className={BODY_LINK}>software project scope document</Link>{" "}
            turns chosen features into agreed requirements and acceptance criteria.
          </p>
        </div>
      </section>

      {/* ───────────── Compare ───────────── */}
      <section id="compare" aria-labelledby="compare-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="compare-heading" eyebrow="Feature prioritisation frameworks">RICE Framework vs Other Prioritisation Methods</SectionHeading>
            <p className={`mt-6 ${P}`}>
              No method is best in every situation. Teams often combine them: for example, RICE to rank a long list, then MoSCoW to
              agree what goes into a release. When deciding the scope of a first release, the{" "}
              <Link href="/resources/templates/mvp-development-planning-template" className={BODY_LINK}>MVP development planning template</Link>{" "}
              uses MoSCoW with value and effort.
            </p>
          </div>
          <DataTable
            caption="RICE compared with other prioritisation methods"
            headers={["Method", "How it works", "Useful when", "Watch out for"]}
            rows={COMPARE}
            minWidth="min-w-[820px]"
          />
        </div>
      </section>

      {/* ───────────── Mistakes ───────────── */}
      <section id="mistakes" aria-labelledby="mistakes-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common RICE Scoring Mistakes</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MISTAKES.map((m) => (
              <li key={m.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="flex items-start gap-2 font-bold text-[#1a1a1a]">
                  <RiCloseLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#c2410c]" />{m.title}
                </h3>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-gray-700">
                  <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F94]" />{m.fix}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Audiences ───────────── */}
      <section aria-labelledby="who-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use a RICE Prioritisation Template?</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCES.map((a) => (
              <li key={a.who} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{a.who}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Download CTA ───────────── */}
      <section id="download" aria-labelledby="download-heading" className="scroll-mt-24 px-5 pb-14 sm:px-8 lg:pb-20">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#AF00E8]/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <div>
              <h2 id="download-heading" className="text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[48px]" style={{ fontFamily: "Garamond, serif" }}>
                Download the Feature Prioritisation RICE Template
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                One Excel workbook ({format.label}) with six sheets and eight example features to replace. It opens in{" "}
                {format.opensIn.replace(/\.$/, "")}.
              </p>
              <dl className="mt-6 space-y-3 text-sm">
                {WORKBOOK.map((w) => (
                  <div key={w.name} className="flex gap-2.5">
                    <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
                    <div><dt className="inline font-semibold text-white">{w.name}: </dt><dd className="inline text-gray-300">{w.text}</dd></div>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-8">
              <p className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiTable2 aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="min-w-0 text-sm"><span className="block break-all font-semibold">{t.file}</span><span className="text-gray-400">{format.label} · {size}</span></span>
              </p>
              <DownloadLink template={t} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download RICE Template (Excel)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <p className="mt-4 text-xs leading-relaxed text-gray-400">
                The file downloads directly. Free, no sign-up or email required. Free to use and adapt, including commercially (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-white">licence</Link>).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Related + services ───────────── */}
      <section aria-labelledby="related-heading" className={`${SECTION} border-t border-gray-100`}>
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading id="related-heading" eyebrow="Keep going">Related Resources</SectionHeading>
            <ul className="mt-8 divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-white">
              {RELATED.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="group flex items-center justify-between gap-4 px-5 py-4 hover:bg-[#faf9f7]">
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">{r.kind}</span>
                      <span className="font-semibold text-[#1a1a1a] group-hover:text-[#7a1fa2]">{r.label}</span>
                    </span>
                    <RiArrowRightLine aria-hidden="true" className="h-4 w-4 shrink-0 text-[#AF00E8]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading id="help-heading" eyebrow="From priorities to product">Building the Features You Choose</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Once priorities are agreed, ClickMasters can help estimate and build them through its{" "}
              <Link href="/services/software-development/custom-software-development" className={BODY_LINK}>custom software development</Link>{" "}
              service.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.href} className="rounded-2xl border border-gray-200 bg-white p-4">
                  <Link href={s.href} className="inline-flex items-center gap-1.5 font-semibold text-[#1a1a1a] hover:text-[#7a1fa2]">
                    {s.title}<RiArrowRightUpLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection
        title="Frequently Asked Questions"
        intro="Short answers to common questions about RICE scoring and this template."
        faqs={FAQS}
      />

      <FinalCta
        title="Too Many Feature Ideas"
        titleAccent="and Not Enough Time?"
        body={{ text: "Tell us what you are weighing up, and we will help you estimate the effort and plan the build with our [[link]] team.", link: { anchor: "software development", href: "/services/software-development" } }}
        primaryCta={{ label: "Discuss Your Product", href: "/contact" }}
        secondaryCta={{ label: "More Free Templates", href: TEMPLATES_BASE }}
      />

      <div className="sticky bottom-0 z-30 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <DownloadLink template={t} className={`${BTN_PRIMARY} w-full`}>
          Download Excel Template<span className="text-white/80"> · {size}</span>
        </DownloadLink>
      </div>
    </>
  );
}
