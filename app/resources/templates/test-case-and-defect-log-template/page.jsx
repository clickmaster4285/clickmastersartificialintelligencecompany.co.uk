// /resources/templates/test-case-and-defect-log-template
// Dedicated, long-form page for the test case and defect log workbook (Dec 2026 SEO task, British
// English). A static segment takes precedence over ../[slug], which skips this slug. The download is
// the shared DownloadLink (Excel only: a spreadsheet is not offered as PDF). Copy lives in ./content.ts.
import Link from "next/link";
import {
  RiArrowRightLine, RiArrowRightUpLine, RiBugLine, RiCheckLine, RiCloseLine, RiTable2, RiTestTubeLine,
} from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import { WRAP, SectionHeading, BODY_LINK } from "../../../Components/ServicePageUI";
import { ComparisonTable, FaqSection, FinalCta, faqPageJsonLd } from "../../../Components/ServicePageSections";
import { absoluteUrl, detailPageMetadata, templateJsonLd } from "../../../lib/site";
import { DownloadLink, TemplateCover } from "../_components/TemplateParts";
import { FORMATS, TEMPLATES_BASE, TEMPLATES_UPDATED, findTemplate, templatePath } from "../_data/templates";
import { fileSize } from "../_lib/files";
import {
  AUDIENCES, DEFECT_FIELDS, DEFECT_STATUSES, DEFECT_STEPS, EXAMPLE_DEFECT, EXAMPLE_TC, FAQS, FEATURES,
  MANUAL_VS_AUTO, MISTAKES, OPTIONAL_FIELDS, RELATED, SERVICES, SEVERITY_ROWS, SEV_VS_PRI, SHEETS, TC_FIELDS,
  TC_STATUSES, TEST_EXAMPLES, TEST_SEO, TOC, USE_STEPS, WRITE_STEPS,
} from "./content";

const SLUG = "test-case-and-defect-log-template";
const t = findTemplate(SLUG);
const PATH = templatePath(t);

export const metadata = detailPageMetadata({
  path: PATH, title: TEST_SEO.title, description: TEST_SEO.description, ogTitle: TEST_SEO.ogTitle,
});

const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const H3 = "text-lg font-bold text-[#1a1a1a]";
const SECTION = "scroll-mt-24 py-14 lg:py-20";
const ALT = "border-y border-gray-100 bg-[#faf9f7]";
const BTN_PRIMARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#AF00E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b1fe0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";

function Check({ children, tone = "text-[#AF00E8]" }) {
  return (
    <li className="flex gap-2.5 text-[15px] leading-relaxed text-gray-700">
      <RiCheckLine aria-hidden="true" className={`mt-1 h-4 w-4 shrink-0 ${tone}`} />
      <span>{children}</span>
    </li>
  );
}

function DataTable({ caption, headers, rows, minWidth = "min-w-[640px]" }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 bg-white" tabIndex={0} role="region" aria-label={caption}>
      <table className={`w-full ${minWidth} border-collapse text-left text-sm`}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-[#faf5fd] text-[#1a1a1a]">
            {headers.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-gray-100 align-top">
              {row.map((cell, i) => i === 0
                ? <th key={i} scope="row" className="px-4 py-3 font-semibold text-gray-900">{cell}</th>
                : <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Two-column record card used for the example test case and defect. */
function Record({ title, icon: Icon, rows }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <figcaption className="flex items-center gap-2 border-b border-gray-100 bg-[#faf5fd] px-5 py-3 text-sm font-semibold text-[#1a1a1a]">
        <Icon aria-hidden="true" className="h-5 w-5 text-[#AF00E8]" />{title}
      </figcaption>
      <dl className="divide-y divide-gray-100 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 px-5 py-3 sm:grid-cols-[140px_1fr] sm:gap-4">
            <dt className="font-semibold text-gray-900">{k}</dt>
            <dd className="text-gray-700">{v}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export default function TestCaseTemplatePage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: t.title, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: TEST_SEO.description, encodingFormat: format.mime,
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
        name: `${TEST_SEO.title} | ClickMasters`,
        description: TEST_SEO.description,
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
            <Link href={`${TEMPLATES_BASE}#software`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:ring-[#AF00E8]/50">
              Software Development Templates
            </Link>
            <h1 id="hero-heading" className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[46px] sm:leading-[52px]" style={{ fontFamily: "Garamond, serif" }}>
              Test Case and Defect Log Template
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              A test case describes one situation to check and the result the software should produce. A defect log records
              every problem those checks uncover, from the moment it is found until a retest proves it fixed. Together they show
              what has been tested, what failed and what still needs attention, so testers, developers and project stakeholders
              work from the same facts rather than from scattered messages and memory.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
              This Excel workbook links test cases, an execution log and a defect log by ID, with dropdowns, colour coding and a
              summary sheet that calculates progress automatically.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Template (Excel)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <a href="#included" className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-[#AF00E8]/30 bg-white px-6 py-3 text-sm font-semibold text-[#7a1fa2] hover:border-[#AF00E8]/60">
                See what’s included<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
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
                {[["6", "sheets"], ["12", "example tests"], ["6", "example defects"]].map(([n, l]) => (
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

      {/* ───────────── Test case ───────────── */}
      <section id="test-case" aria-labelledby="tc-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="tc-heading" eyebrow="The basics">What Is a Test Case in Software Testing?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A test case defines one specific scenario for verifying how software behaves: the starting conditions, the input,
              the actions and the result that should follow. Because the steps and expected result are written down, anyone can
              run the same test on any build and get a comparable answer. A set of test cases traced to the{" "}
              <Link href="/resources/templates/software-requirements-specification-template" className={BODY_LINK}>software requirements</Link>{" "}
              shows which behaviour has been checked and where coverage is missing.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TC_FIELDS.map((f) => (
              <li key={f.name} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{f.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Defect log ───────────── */}
      <section id="defect-log" aria-labelledby="dl-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div className="max-w-3xl">
            <SectionHeading id="dl-heading" eyebrow="Bug tracking">What Is a Defect Log in Software Testing?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A defect log, or bug tracking log, is the record of every problem found during testing. Each entry describes what
              went wrong and how to make it happen again, how serious it is and how urgently it should be fixed, who owns it and
              where it is in its workflow. It closes the loop between testers and developers: a defect is only finished when a
              retest confirms the fix.
            </p>
            <p className={`mt-4 ${P}`}>
              A well-written defect entry saves time on both sides. Developers can reproduce the problem without a conversation,
              and project managers can see at a glance how many serious issues stand between the team and a release.
            </p>
          </div>
          <aside className="self-start rounded-3xl border border-gray-200 bg-white p-6">
            <h3 className={H3}>Fields a defect log records</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {DEFECT_FIELDS.map((f) => <Check key={f}>{f}</Check>)}
            </ul>
            <p className="mt-4 text-xs text-gray-500">All twelve are columns on the template’s Defects sheet.</p>
          </aside>
        </div>
      </section>

      {/* ───────────── What's included ───────────── */}
      <section id="included" aria-labelledby="included-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="included-heading" eyebrow="Inside the template">What Is Included in This Test Case and Defect Log Template?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The download is a single Excel workbook ({format.label}) with six sheets. Test cases and defects are kept on separate
              sheets and linked by ID: a failed test case lists the defect it raised, and each defect names the test case that found
              it. The Execution log keeps every run, while the Test cases sheet shows the latest result.
            </p>
          </div>
          <DataTable
            caption="Sheets in the test case and defect log workbook"
            headers={["Sheet", "What it is for", "Columns and contents"]}
            rows={SHEETS.map((s) => [s.name, s.use, s.fields])}
            minWidth="min-w-[820px]"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl bg-[#faf9f7] p-6 ring-1 ring-gray-200">
              <h3 className={H3}>Built into the workbook</h3>
              <ul className="mt-4 space-y-2.5">
                {FEATURES.map((x) => <Check key={x}>{x}</Check>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
              <h3 className={H3}>Optional additions (not included)</h3>
              <p className="mt-2 text-sm text-gray-600">Columns some teams add, depending on how they report:</p>
              <ul className="mt-4 space-y-2.5">
                {OPTIONAL_FIELDS.map((x) => <Check key={x} tone="text-gray-400">{x}</Check>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Writing test cases ───────────── */}
      <section id="write-tests" aria-labelledby="write-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="write-heading" eyebrow="Step by step">How to Write Effective Software Test Cases</SectionHeading>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              {WRITE_STEPS.map((s, i) => (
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
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className={H3}>Scenarios worth covering</h3>
              <p className="mt-1 text-xs text-gray-500">All four appear as worked examples in the workbook.</p>
              <ul className="mt-4 space-y-3">
                {TEST_EXAMPLES.map((e) => (
                  <li key={e.area} className="text-sm leading-relaxed text-gray-700"><strong className="text-[#1a1a1a]">{e.area}:</strong> {e.text}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-[#1a1022] p-6 text-white">
              <p className="text-sm font-semibold">Start from the worked examples</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Template<span className="sr-only"> (Excel, {size})</span>
              </DownloadLink>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── Managing defects ───────────── */}
      <section id="manage-defects" aria-labelledby="defects-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="defects-heading" eyebrow="Defect tracking">How to Record and Manage Software Defects</SectionHeading>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DEFECT_STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-gray-200 bg-white p-4">
                <span aria-hidden="true" className="text-xs font-bold text-[#AF00E8]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 font-bold text-[#1a1a1a]">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Severity vs priority ───────────── */}
      <section id="severity-priority" aria-labelledby="sev-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="sev-heading" eyebrow="Triage">Bug Severity vs Bug Priority</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Severity measures the impact of a defect. Priority is the order in which the team decides to deal with it. They are
              related, since serious defects are usually fixed first, but they are not interchangeable: a spelling mistake on a
              launch page is low severity and may still be fixed first, while a serious fault in a rarely used report may wait.
            </p>
          </div>
          <div className="mt-8">
            <ComparisonTable
              labelledBy="sev-heading"
              headers={[{ label: "Aspect" }, { label: "Severity", dot: "#AF00E8" }, { label: "Priority", dot: "#0F9F94" }]}
              rows={SEV_VS_PRI}
              minWidth="min-w-[640px]"
            />
          </div>
          <h3 className={`mt-10 ${H3}`}>Severity levels with examples</h3>
          <DataTable caption="Defect severity levels" headers={["Severity", "Meaning", "Example"]} rows={SEVERITY_ROWS} />
        </div>
      </section>

      {/* ───────────── Statuses ───────────── */}
      <section id="statuses" aria-labelledby="status-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="status-heading" eyebrow="Workflow">Test Case Status vs Defect Status</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A test case status describes the result of running a test; a defect status describes where a problem is in its fix
              workflow. These are the values used in the workbook’s dropdowns. Workflows vary between teams and testing tools, so
              adjust them on the Definitions sheet to match yours.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className={`${H3} flex items-center gap-2`}><RiTestTubeLine aria-hidden="true" className="h-5 w-5 text-[#AF00E8]" />Test case statuses</h3>
              <dl className="mt-4 space-y-3 text-sm">
                {TC_STATUSES.map((s) => (
                  <div key={s.name}><dt className="font-semibold text-[#1a1a1a]">{s.name}</dt><dd className="text-gray-600">{s.text}</dd></div>
                ))}
              </dl>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className={`${H3} flex items-center gap-2`}><RiBugLine aria-hidden="true" className="h-5 w-5 text-[#AF00E8]" />Defect statuses</h3>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                {DEFECT_STATUSES.map((s) => (
                  <div key={s.name}><dt className="font-semibold text-[#1a1a1a]">{s.name}</dt><dd className="text-gray-600">{s.text}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Example ───────────── */}
      <section id="example" aria-labelledby="example-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="example-heading" eyebrow="Worked example">Example of a Software Test Case and Defect Record</SectionHeading>
            <p className={`mt-6 ${P}`}>
              This example uses ShopWell, an online shop that also appears in the workbook. It shows a failed checkout test and
              the defect it raised.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Record title="Test case" icon={RiTestTubeLine} rows={EXAMPLE_TC} />
            <Record title="Defect record" icon={RiBugLine} rows={EXAMPLE_DEFECT} />
          </div>
        </div>
      </section>

      {/* ───────────── Manual vs automated ───────────── */}
      <section id="manual-automated" aria-labelledby="ma-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="ma-heading" eyebrow="Comparison">Manual Testing vs Automated Testing Documentation</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Test case documentation supports both approaches. Manual tests are executed from the written steps; automated tests
              are executed by a framework or CI pipeline, and the documented scenario explains what the code checks. A spreadsheet
              records and summarises results either way; it does not run tests. Clear, testable acceptance criteria help both: see
              our guide to <Link href="/resources/guides/software-requirements-specification-guide" className={BODY_LINK}>writing a software requirements specification</Link>.
            </p>
          </div>
          <div className="mt-8">
            <ComparisonTable
              labelledBy="ma-heading"
              headers={[{ label: "Aspect" }, { label: "Manual testing", dot: "#AF00E8" }, { label: "Automated testing", dot: "#0F9F94" }]}
              rows={MANUAL_VS_AUTO}
              minWidth="min-w-[760px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── Audiences ───────────── */}
      <section aria-labelledby="who-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use a Test Case and Defect Log Template?</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((a) => (
              <li key={a.who} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{a.who}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Using the template ───────────── */}
      <section id="use-template" aria-labelledby="use-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div>
            <SectionHeading id="use-heading" eyebrow="Practical steps">How to Use the Downloadable Testing Template</SectionHeading>
            <ol className="mt-8 space-y-3">
              {USE_STEPS.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-xs font-bold text-[#7a1fa2] ring-1 ring-[#AF00E8]/25">{i + 1}</span>
                  <p className="pt-0.5 text-[15px] leading-relaxed text-gray-700">{s}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="self-start rounded-3xl border border-gray-200 bg-[#faf9f7] p-6">
            <h3 className={H3}>Opening the file</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              The workbook is an .xlsx file. It opens in {format.opensIn.replace(/\.$/, "")}. Dropdowns and summary formulas use
              standard functions; colour coding and column notes may look slightly different outside Excel.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              Planning what to test? The{" "}
              <Link href="/resources/templates/software-project-scope-document-template" className={BODY_LINK}>project scope document template</Link>{" "}
              records acceptance criteria that test cases can trace back to.
            </p>
          </aside>
        </div>
      </section>

      {/* ───────────── Mistakes ───────────── */}
      <section id="mistakes" aria-labelledby="mistakes-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common Mistakes in Test Case and Defect Management</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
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

      {/* ───────────── Download CTA ───────────── */}
      <section id="download" aria-labelledby="download-heading" className="scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#AF00E8]/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 id="download-heading" className="text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[48px]" style={{ fontFamily: "Garamond, serif" }}>
                Bring Structure to Your Software Testing Process
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                A shared test case and defect log means every test is documented the same way, every failure is reported with
                what a developer needs to fix it, and every fix is retested before it is closed. Everyone can see progress
                without asking for a status update.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-gray-200">
                {["Test cases with steps, data and expected results", "Execution log across builds and test cycles", "Defect log with severity, priority and retest", "Automatic summary for stand-ups and release decisions"].map((x) => (
                  <li key={x} className="flex gap-2.5"><RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />{x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-8">
              <p className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiTable2 aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="min-w-0 text-sm"><span className="block break-all font-semibold">{t.file}</span><span className="text-gray-400">{format.label} · {size}</span></span>
              </p>
              <DownloadLink template={t} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download Test Case and Defect Log (Excel)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <p className="mt-4 text-xs leading-relaxed text-gray-400">
                Free, no sign-up or email required. Free to use and adapt, including commercially (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-white">licence</Link>).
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
            <SectionHeading id="help-heading" eyebrow="Building software?">Testing as Part of Delivery</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Testing and quality assurance are part of how ClickMasters delivers software: from{" "}
              <Link href="/services/software-development/custom-software-development" className={BODY_LINK}>custom software development</Link>{" "}
              to web and mobile applications, with tests planned alongside the requirements rather than added at the end.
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
        title="Test Case and Defect Log FAQs"
        intro="Short answers to common questions about test cases, defect logs and this template."
        faqs={FAQS}
      />

      <FinalCta
        title="Building Software"
        titleAccent="That Needs to Work First Time?"
        body={{ text: "Tell us about your project, and we will plan the build and the testing together as part of our [[link]].", link: { anchor: "software development services", href: "/services/software-development" } }}
        primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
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
