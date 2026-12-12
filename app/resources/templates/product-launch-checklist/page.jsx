// /resources/templates/product-launch-checklist
// Dedicated, long-form page for the launch checklist workbook (Dec 2026 SEO task, British English).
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
  AUDIENCES, CATEGORIES, COVERS, FAQS, LAUNCH_DAY, LAUNCH_SEO, MISTAKES, POST_LAUNCH, PRE_LAUNCH, RELATED, SERVICES,
  SOFTWARE, STEPS, TOC, WORKBOOK,
} from "./content";

const SLUG = "product-launch-checklist";
const t = findTemplate(SLUG);
const PATH = templatePath(t);

export const metadata = detailPageMetadata({
  path: PATH, title: LAUNCH_SEO.title, description: LAUNCH_SEO.description, ogTitle: LAUNCH_SEO.ogTitle,
});

const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const SECTION = "scroll-mt-24 py-14 lg:py-20";
const ALT = "border-y border-gray-100 bg-[#faf9f7]";
const BTN_PRIMARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#AF00E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b1fe0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";

function Tick({ children }) {
  return (
    <li className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
      <span>{children}</span>
    </li>
  );
}

function PhaseBadge({ n, label }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20">
      <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full bg-[#AF00E8] text-[11px] text-white">{n}</span>
      {label}
    </span>
  );
}

export default function ProductLaunchChecklistPage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: LAUNCH_SEO.h1, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: LAUNCH_SEO.description, encodingFormat: format.mime,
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
        name: `${LAUNCH_SEO.title} | ClickMasters`,
        description: LAUNCH_SEO.description,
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
              {LAUNCH_SEO.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              A launch is ready when the product works, it can be supported, people know about it and you can tell whether it is
              succeeding, not simply when the code is deployed. This product launch checklist brings those tasks together, across
              engineering, QA, support, marketing and the product team, so everyone can see what is done, what is outstanding and
              what is blocking go-live.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
              It is for product managers, founders, development teams and anyone coordinating a new product launch or major
              release. The Excel workbook calculates due dates from your launch date and tracks readiness automatically.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Checklist (Excel)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <a href="#pre-launch" className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-[#AF00E8]/30 bg-white px-6 py-3 text-sm font-semibold text-[#7a1fa2] hover:border-[#AF00E8]/60">
                See the launch stages<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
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
                {[["64", "launch tasks"], ["3", "phases"], ["31", "critical items"]].map(([n, l]) => (
                  <li key={l} className="rounded-xl bg-[#faf5fd] px-2 py-2">
                    <span className="block text-lg font-bold text-[#7a1fa2]">{n}</span>
                    <span className="text-[11px] text-gray-600">{l}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500">Version 2.0 (UK edition), December 2026. Seven sheets. Opens in {format.opensIn.replace(/\.$/, "")}.</p>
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

      {/* ───────────── What is ───────────── */}
      <section id="what-is" aria-labelledby="what-is-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <SectionHeading id="what-is-heading" eyebrow="The basics">What Is a Product Launch Checklist?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A product launch checklist is a structured list of the activities used to prepare, coordinate and review a product
              release. Each task has an owner and a status, so the team can see launch readiness at a glance and spot gaps before
              customers do.
            </p>
            <p className={`mt-4 ${P}`}>
              The precise tasks depend on the product, the organisation, the industry and the type of release. A first public
              launch of a SaaS product needs more than a small feature release; a regulated product needs more legal and
              compliance checks than an internal tool.
            </p>
            <p className={`mt-4 ${P}`}>
              A checklist is not a launch strategy. Positioning, audience, channels and timing belong in your product launch plan;
              the checklist turns that plan into concrete product launch steps that can be assigned and verified. For smaller
              updates, teams often use a shorter version as a product release checklist.
            </p>
          </div>
          <div className="rounded-3xl border border-gray-200 bg-white p-6">
            <h3 className="font-bold text-[#1a1a1a]">A launch checklist usually covers</h3>
            <ul className="mt-4 space-y-3">{COVERS.map((c) => <Tick key={c}>{c}</Tick>)}</ul>
          </div>
        </div>
      </section>

      {/* ───────────── Include ───────────── */}
      <section id="include" aria-labelledby="include-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="include-heading" eyebrow="Recommended categories">What Should a Product Launch Checklist Include?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              These are recommended categories for a comprehensive launch checklist. Under each one, the note shows how the
              downloadable workbook covers it; its tasks are a starting point to adapt, not a mandatory list.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c) => (
              <article key={c.title} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{c.title}</h3>
                <ul className="mt-3 flex-1 space-y-2">{c.items.map((i) => <Tick key={i}>{i}</Tick>)}</ul>
                <p className="mt-4 rounded-xl bg-[#faf5fd] px-3 py-2 text-xs text-[#7a1fa2]"><strong>In the workbook:</strong> {c.inFile}</p>
              </article>
            ))}
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            The workbook also has separate areas for legal and compliance (privacy notice, cookies, terms, data processing
            agreements, accessibility statement) and for mobile apps (store listings, test tracks, phased rollout). Legal items are
            prompts, not legal advice.
          </p>
        </div>
      </section>

      {/* ───────────── How to use ───────────── */}
      <section id="how-to" aria-labelledby="how-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="how-heading" eyebrow="Step by step">How to Use This Product Launch Checklist</SectionHeading>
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
              <p className="text-sm font-semibold">Readiness updates automatically</p>
              <p className="mt-2 text-sm text-gray-300">Progress, blockers and overdue tasks by phase and area.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Checklist<span className="sr-only"> (Excel, {size})</span>
              </DownloadLink>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-[#1a1a1a]">Where the release comes from</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Planned releases and milestones usually come from your{" "}
                <Link href="/resources/templates/product-roadmap-template" className={BODY_LINK}>product roadmap</Link>; this
                checklist makes sure each one is ready to ship.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── Pre-launch ───────────── */}
      <section id="pre-launch" aria-labelledby="pre-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <PhaseBadge n="1" label="Before launch" />
            <div className="mt-4"><SectionHeading id="pre-heading" eyebrow="Product launch preparation">Pre-Launch Checklist</SectionHeading></div>
            <p className={`mt-6 ${P}`}>
              Most launch work happens here. Before release, verify each of the following, and record evidence such as a test
              report or a sign-off, rather than relying on someone saying it is done.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRE_LAUNCH.map((p) => (
              <li key={p.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 max-w-3xl rounded-2xl border border-[#f5c08a] bg-[#fff7ed] p-5 text-[15px] leading-relaxed text-gray-700">
            <strong className="text-[#1a1a1a]">Why critical issues need a decision:</strong> launching with an unresolved critical
            issue can expose users to failures, data problems or security risks. Review each one before approval: fix it, delay
            the launch, or record who accepted the risk and why. The workbook flags critical items and shows how many are still
            open.
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            For a first release, the scope you are checking should match the one agreed in your{" "}
            <Link href="/resources/templates/mvp-development-planning-template" className={BODY_LINK}>MVP development plan</Link>,
            and features that missed the cut should be ones you deliberately deprioritised, for example with a{" "}
            <Link href="/resources/templates/feature-prioritisation-rice-template" className={BODY_LINK}>RICE prioritisation template</Link>,
            not ones that ran out of time unnoticed.
          </p>
        </div>
      </section>

      {/* ───────────── Launch day ───────────── */}
      <section id="launch-day" aria-labelledby="day-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <PhaseBadge n="2" label="On the day" />
            <div className="mt-4"><SectionHeading id="day-heading" eyebrow="Launch execution">Product Launch Day Checklist</SectionHeading></div>
            <p className={`mt-6 ${P}`}>
              Launch day should be about following a plan, not making one. There is no universal deployment procedure: the exact
              steps depend on your product, hosting, release method and risk. Write them in a runbook beforehand, with owners,
              timings and the criteria for rolling back.
            </p>
            <p className={`mt-4 ${P}`}>
              Keep one place for decisions and issues. The workbook’s Launch log records each issue with its severity, owner and
              action taken.
            </p>
          </div>
          <ol className="space-y-3">
            {LAUNCH_DAY.map((s, i) => (
              <li key={s} className="flex gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-sm leading-relaxed text-gray-700">
                <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-xs font-bold text-[#7a1fa2]">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Post-launch ───────────── */}
      <section id="post-launch" aria-labelledby="post-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <PhaseBadge n="3" label="After launch" />
            <div className="mt-4"><SectionHeading id="post-heading" eyebrow="Monitoring and review">Post-Launch Checklist</SectionHeading></div>
            <p className={`mt-6 ${P}`}>
              Launch is the point at which real users start telling you what works. Completing the launch does not mean
              improvement stops: the first weeks are when you learn most, and when quick fixes have the most effect.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {POST_LAUNCH.map((p) => (
              <li key={p.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Software ───────────── */}
      <section id="software" aria-labelledby="software-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="software-heading" eyebrow="SaaS product launch checklist">Software Product Launch Checklist</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Software and SaaS releases need extra technical checks. Adapt them to your architecture, risk level and release
              type; a documented{" "}
              <Link href="/resources/templates/software-architecture-document-template" className={BODY_LINK}>software architecture</Link>{" "}
              makes it much easier to see which components, integrations and data stores need checking.
            </p>
          </div>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 bg-white" tabIndex={0} role="region" aria-label="Software launch checks">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <caption className="sr-only">Software launch checks</caption>
              <thead>
                <tr className="bg-[#faf5fd] text-[#1a1a1a]"><th scope="col" className="px-4 py-3 font-semibold">Check</th><th scope="col" className="px-4 py-3 font-semibold">Ready when</th></tr>
              </thead>
              <tbody>
                {SOFTWARE.map(([k, v]) => (
                  <tr key={k} className="border-t border-gray-100 align-top">
                    <th scope="row" className="px-4 py-3 font-semibold text-gray-900">{k}</th>
                    <td className="px-4 py-3 text-gray-700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            For mobile apps, allow time for app store review and plan a phased rollout; the{" "}
            <Link href="/resources/guides/how-to-publish-an-app" className={BODY_LINK}>guide to publishing an app</Link> covers
            the store process.
          </p>
        </div>
      </section>

      {/* ───────────── Mistakes ───────────── */}
      <section id="mistakes" aria-labelledby="mistakes-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common Product Launch Mistakes</SectionHeading>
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
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use a Product Launch Checklist?</SectionHeading>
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
                Download the Product Launch Checklist
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                This product launch checklist template is one Excel workbook ({format.label}) with seven sheets. It opens in {format.opensIn.replace(/\.$/, "")}; the About
                sheet explains how to use it.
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
                Download Launch Checklist (Excel)<span className="sr-only">, {size}</span>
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
            <SectionHeading id="help-heading" eyebrow="From build to launch">Getting Your Product Launch-Ready</SectionHeading>
            <p className={`mt-6 ${P}`}>
              If you need help building, testing or preparing a product for release, ClickMasters offers{" "}
              <Link href="/services/software-development/custom-software-development" className={BODY_LINK}>custom software development</Link>{" "}
              and related services.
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
        intro="Short answers to common questions about launch checklists and this template."
        faqs={FAQS}
      />

      <FinalCta
        title="Preparing to Launch"
        titleAccent="a New Product?"
        body={{ text: "Tell us what you are launching and where you are in the process, and our [[link]] team can help you get it ready.", link: { anchor: "software development", href: "/services/software-development" } }}
        primaryCta={{ label: "Discuss Your Launch", href: "/contact" }}
        secondaryCta={{ label: "More Free Templates", href: TEMPLATES_BASE }}
      />

      <div className="sticky bottom-0 z-30 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <DownloadLink template={t} className={`${BTN_PRIMARY} w-full`}>
          Download Excel Checklist<span className="text-white/80"> · {size}</span>
        </DownloadLink>
      </div>
    </>
  );
}
