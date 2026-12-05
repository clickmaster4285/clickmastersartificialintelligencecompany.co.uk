// /resources/case-studies/<slug>: one case study or illustrative scenario.
// Data: ../_data/entries.ts (inventory, status) and ../_data/articles.ts (page text).
// Only published entries are generated; any other slug is a 404.
//
// Optional long-form extras (5 Dec 2026, first used by replace-spreadsheets-with-software):
// `glance` fact panel, per-section `toc` / `variant` / `cards` / `steps` / `diagram` / `after`,
// `mobileToc` (now unused), `faqs` (accordion + FAQPage JSON-LD) and `download` (a real file in
// public/; its size is read at build time and a missing file fails the build).
// Layout (5 Dec 2026): landing-page style. A sticky section bar sits under the hero and every
// section is its own full-width band; see the Body block in CaseStudyPage.
import { statSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  RiAddLine, RiArrowDownLine, RiArrowRightLine, RiBookOpenLine, RiCalculatorLine, RiCompass3Line, RiComputerLine,
  RiCustomerService2Line, RiDashboardLine, RiDatabase2Line, RiDownload2Line, RiEyeOffLine, RiFileCopy2Line,
  RiFileChartLine, RiFileWord2Line, RiFlowChart, RiFolder3Line, RiGroupLine, RiHistoryLine, RiInformationLine,
  RiInputMethodLine, RiKeyboardLine, RiListCheck2, RiLockLine, RiMailLine, RiNotification3Line, RiPlugLine,
  RiPriceTag3Line, RiQuestionLine, RiScales3Line, RiSearchLine, RiShieldCheckLine, RiShieldKeyholeLine, RiStackLine,
  RiTeamLine, RiTimerLine, RiUserAddLine, RiUserSettingsLine, RiBillLine, RiStarSmileLine, RiArrowRightSLine,
  RiCalendarCheckLine, RiChat3Line, RiContactsBookLine, RiEmotionUnhappyLine, RiGitBranchLine, RiMoonLine,
  RiPauseCircleLine, RiQuestionAnswerLine, RiRouteLine, RiTicket2Line, RiUser3Line,
  RiSignalWifiOffLine, RiMapPinLine, RiFileTextLine, RiCameraLine, RiDownloadCloud2Line, RiMapPin2Line,
  RiCheckboxCircleLine, RiCloseCircleLine, RiRefreshLine,
  RiBuilding2Line, RiSettings3Line, RiVolumeUpLine, RiPulseLine, RiCodeSSlashLine, RiFlashlightLine, RiKey2Line,
  RiUserHeartLine, RiCapsuleLine, RiBox3Line, RiHospitalLine, RiFileList3Line, RiServerLine, RiCloudLine,
  RiDeleteBinLine, RiTruckLine, RiExchangeLine, RiShoppingCart2Line, RiToolsLine, RiCodeBoxLine, RiGlobalLine,
  RiCheckDoubleLine, RiErrorWarningLine, RiLoopLeftLine, RiUploadCloud2Line, RiSearchEyeLine, RiAppsLine,
  RiArchiveLine, RiFilter3Line, RiFileEditLine, RiSendPlaneLine, RiBriefcaseLine, RiEyeLine, RiLinksLine,
  RiAlarmWarningLine, RiQuillPenLine, RiMailSendLine, RiTimeLine,
} from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import { WRAP } from "../../../Components/ServicePageUI";
import { FinalCta, faqPageJsonLd } from "../../../Components/ServicePageSections";
import { caseStudyJsonLd, detailPageMetadata } from "../../../lib/site";
import Markdown, { Inline } from "../../../Components/LibraryMarkdown";
import { ARTICLES } from "../_data/articles";
import { BASE, CLASSIFICATION_LABEL, PUBLISHED, clusterOf, entryPath, findPublished, isLiveCaseStudyHref } from "../_data/entries";

export const dynamicParams = false;

export function generateStaticParams() {
  return PUBLISHED.filter((e) => ARTICLES[e.slug]).map((e) => ({ slug: e.slug }));
}

function load(slug) {
  const entry = findPublished(slug);
  const article = entry && ARTICLES[slug];
  return entry && article ? { entry, article } : null;
}

/** Long-form pages carry FAQs or a download; they also get article-type Open Graph data. */
const isLongForm = (article) => Boolean(article.faqs?.length || article.download);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = load(slug);
  if (!found) return {};
  const { entry, article } = found;
  const meta = detailPageMetadata({ path: entryPath(entry), title: entry.seoTitle, description: entry.description });
  if (entry.absoluteTitle) meta.title = { absolute: entry.seoTitle };
  if (!isLongForm(article)) return meta;
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: entry.published,
      modifiedTime: entry.updated ?? entry.published,
      section: "Case Studies",
    },
  };
}

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const SERIF = { fontFamily: "Garamond, serif" };
const PROSE = "space-y-4 text-[15px] leading-relaxed text-gray-700 lg:text-base";

/** Icon keys used by `cards` in ../_data/*.ts. */
const CARD_ICONS = {
  versions: RiFileCopy2Line, duplicates: RiGroupLine, entry: RiKeyboardLine, formula: RiCalculatorLine,
  permissions: RiLockLine, visibility: RiEyeOffLine, reporting: RiFileChartLine, audit: RiHistoryLine,
  database: RiDatabase2Line, form: RiInputMethodLine, validation: RiShieldCheckLine, roles: RiUserSettingsLine,
  workflow: RiFlowChart, notify: RiNotification3Line, dashboard: RiDashboardLine, documents: RiFolder3Line,
  search: RiSearchLine, integrations: RiPlugLine,
  scattered: RiStackLine, inbox: RiMailLine, onboarding: RiUserAddLine, privacy: RiEyeOffLine, retention: RiTimerLine,
  shield: RiShieldKeyholeLine, hr: RiTeamLine, sop: RiListCheck2, it: RiComputerLine, manual: RiBookOpenLine,
  sales: RiPriceTag3Line, compliance: RiScales3Line, support: RiCustomerService2Line, discover: RiCompass3Line,
  chat: RiChat3Line, rules: RiGitBranchLine, hours: RiMoonLine, faq: RiQuestionAnswerLine, calendar: RiCalendarCheckLine,
  ticket: RiTicket2Line, status: RiRouteLine, complaint: RiEmotionUnhappyLine, crm: RiContactsBookLine, pause: RiPauseCircleLine,
  invoice: RiBillLine, feedback: RiStarSmileLine,
  signal: RiSignalWifiOffLine, remote: RiMapPinLine, paper: RiFileTextLine, camera: RiCameraLine,
  download: RiDownloadCloud2Line, location: RiMapPin2Line,
  tenant: RiBuilding2Line, settings: RiSettings3Line, noisy: RiVolumeUpLine, scale: RiStackLine, monitor: RiPulseLine,
  api: RiCodeSSlashLine, cache: RiFlashlightLine, quota: RiTimerLine, key: RiKey2Line,
};

const FORMATS = {
  pdf: { name: "PDF", mime: "application/pdf", Icon: RiDownload2Line },
  docx: { name: "Word", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", Icon: RiFileWord2Line },
};

/** Size of a downloadable file in public/, e.g. "180 KB". Throws if missing (no broken downloads). */
function publicFileSize(href) {
  const bytes = statSync(join(process.cwd(), "public", ...href.split("/").filter(Boolean))).size;
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function DownloadButton({ download, light = false, block = false }) {
  const { Icon } = download.fmt;
  return (
    <a
      href={download.href}
      download={download.fileName}
      type={download.fmt.mime}
      className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${block ? "w-full justify-center" : ""} ${
        light ? "bg-white text-[#AF00E8] ring-1 ring-[#AF00E8]/30 hover:bg-[#faf5fd]" : "bg-[#AF00E8] text-white shadow-[0_10px_24px_-12px_rgba(175,0,232,0.8)] hover:bg-[#9100c2]"
      }`}
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
      {download.label}
      {!block && <span className="font-normal opacity-80">({download.fmt.name}, {download.size})</span>}
    </a>
  );
}

function Cards({ cards, tone }) {
  const problem = tone === "problem";
  return (
    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => {
        const Icon = CARD_ICONS[c.icon] ?? RiInformationLine;
        return (
          <li
            key={c.title}
            className={`flex flex-col rounded-3xl border bg-white p-6 shadow-[0_18px_40px_-32px_rgba(122,31,162,0.55)] transition-shadow hover:shadow-[0_24px_50px_-30px_rgba(122,31,162,0.6)] ${
              problem ? "border-[#E3A600]/25" : "border-gray-200"
            }`}
          >
            <span
              aria-hidden="true"
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${problem ? "bg-[#fff4e0] text-[#b07f00]" : "bg-[#f3e8fa] text-[#AF00E8]"}`}
            >
              <Icon className="h-6 w-6" />
            </span>
            <div className="mt-5">
              <h3 className="font-semibold leading-snug text-[#1a1a1a]">{c.title}</h3>
              {c.example && (
                <p className="mt-2 flex gap-1.5 rounded-lg bg-[#faf5fd] px-3 py-2 text-[13px] italic leading-snug text-[#5a1678]">
                  <RiQuestionLine aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 not-italic text-[#AF00E8]" />
                  <span><span className="sr-only">Example question: </span>&ldquo;{c.example}&rdquo;</span>
                </p>
              )}
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{c.text}</p>
              {c.note && (
                <p className="mt-2 flex gap-1.5 text-[13px] leading-snug text-gray-700">
                  <RiUser3Line aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b07f00]" />
                  <span><strong className="font-semibold">Human review:</strong> {c.note}</span>
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Steps({ steps }) {
  return (
    <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex flex-col rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_18px_40px_-32px_rgba(122,31,162,0.55)]">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#AF00E8] text-sm font-bold text-white shadow-[0_10px_24px_-12px_rgba(175,0,232,0.8)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-[#AF00E8]/30 to-transparent" />
          </div>
          <h3 className="mt-5 font-semibold leading-snug text-[#1a1a1a]"><span className="sr-only">Stage {i + 1}: </span>{s.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Section label used above every landing-style section heading. */
function Eyebrow({ n, children }) {
  return (
    <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] text-[#AF00E8]">
      {n && <span className="tabular-nums">{n}</span>}
      <span aria-hidden="true" className="h-px w-8 bg-[#AF00E8]/40" />
      <span className="text-[#7a1fa2]">{children}</span>
    </p>
  );
}

const H2 = "mt-4 text-[30px] font-bold leading-[1.15] text-[#1a1a1a] sm:text-[36px] lg:text-[42px]";

/** The diagram or wireframe for a section, by key from ../_data/*.ts. */
const DIAGRAMS = {
  architecture: ArchitectureDiagram,
  "rag-workflow": RagWorkflowDiagram,
  "support-workflow": SupportWorkflowDiagram,
  "portal-dashboard": PortalDashboardWireframe,
  "inspection-phone": InspectionPhoneWireframe,
  "saas-architecture": SaasArchitectureDiagram,
  "tenancy-models": TenancyModelsDiagram,
  "clinic-dashboard": ClinicDashboardWireframe,
  "clinic-modules": ClinicModulesDiagram,
  "clinic-schedule": ClinicScheduleWireframe,
  "clinic-architecture": ClinicArchitectureDiagram,
  "clinic-access": ClinicAccessMatrix,
  "clinic-reporting": ClinicReportingDashboard,
  "aws-compare": AwsCompareDiagram,
  "aws-assessment": AwsAssessmentChecklist,
  "aws-7rs": Aws7RsDiagram,
  "aws-target": AwsTargetDiagram,
  "aws-landing-zone": AwsLandingZoneDiagram,
  "aws-cutover": AwsCutoverDiagram,
  "dms-dashboard": DmsDashboardWireframe,
  "dms-lifecycle": DmsLifecycleDiagram,
  "dms-approval": DmsApprovalDiagram,
  "dms-versions": DmsVersionsDiagram,
  "dms-architecture": DmsArchitectureDiagram,
  "dms-search": DmsSearchWireframe,
  "dms-integrations": DmsIntegrationsDiagram,
};

const Chip = ({ children }) => (
  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-700 ring-1 ring-gray-200">{children}</span>
);
const Down = () => (
  <div aria-hidden="true" className="flex justify-center py-1.5 text-[#AF00E8]"><RiArrowDownLine className="h-5 w-5" /></div>
);
function Layer({ title, text, chips }) {
  return (
    <div className="rounded-2xl border border-[#AF00E8]/20 bg-white p-4 text-center sm:p-5">
      <p className="font-semibold text-[#1a1a1a]">{title}</p>
      <p className="mt-1 text-[13px] leading-relaxed text-gray-600">{text}</p>
      {chips && <div className="mt-3 flex flex-wrap justify-center gap-1.5">{chips.map((c) => <Chip key={c}>{c}</Chip>)}</div>}
    </div>
  );
}

/** How a spreadsheet replacement application fits together (HTML, so it reflows at any width). */
function ArchitectureDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <div className="flex flex-wrap justify-center gap-1.5">
        {["Sales", "Operations", "Finance", "Managers"].map((r) => <Chip key={r}>{r}</Chip>)}
      </div>
      <Down />
      <Layer title="Frontend web application" text="Fast tables, structured forms, dashboards and search in the browser" />
      <Down />
      <Layer
        title="Secure API and business logic"
        text="Every request is checked before anything is read or changed"
        chips={["Sign-in and roles", "Validation", "Pricing and rules", "Workflow and approvals", "Notifications", "Audit log"]}
      />
      <Down />
      <div className="grid gap-3 sm:grid-cols-[1fr_1.3fr_1fr]">
        <Layer title="Import" text="Spreadsheet and CSV data, checked and transformed" />
        <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] p-4 text-center text-white sm:p-5">
          <p className="font-semibold">Central database</p>
          <p className="mt-1 text-[13px] leading-relaxed text-gray-300">One record per customer, product and order, with automated, tested backups</p>
        </div>
        <Layer title="Integrations" text="Accounting, CRM, ERP and email, through their APIs" />
      </div>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        How a spreadsheet replacement application fits together: people work in one web application, rules are applied in one place, and data is stored once.
      </figcaption>
    </figure>
  );
}

function Node({ n, title, text, dark = false }) {
  return (
    <li className={`relative rounded-2xl p-4 ${dark ? "bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] text-white" : "border border-[#AF00E8]/20 bg-white"}`}>
      <span className={`text-[11px] font-bold uppercase tracking-[0.14em] ${dark ? "text-[#e9c2ff]" : "text-[#AF00E8]"}`}>Step {n}</span>
      <p className={`mt-1 font-semibold leading-snug ${dark ? "text-white" : "text-[#1a1a1a]"}`}>{title}</p>
      <p className={`mt-1 text-[13px] leading-relaxed ${dark ? "text-gray-300" : "text-gray-600"}`}>{text}</p>
    </li>
  );
}

/** Document-to-answer workflow of a RAG assistant: knowledge pipeline, then question pipeline. */
function RagWorkflowDiagram() {
  const lane = "grid gap-3 sm:grid-cols-2 lg:grid-cols-4";
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-gray-500">1 · Knowledge pipeline (runs when documents change)</p>
      <ol className="mt-3 grid gap-3 sm:grid-cols-3">
        <Node n={1} title="Company documents" text="PDFs, Word, Excel, policies, SOPs, manuals, knowledge base, approved intranet pages" />
        <Node n={2} title="Document processing" text="Parsing, text and metadata extraction, de-duplication, version tracking, permissions captured" />
        <Node n={3} title="Chunking and embeddings" text="Structure-aware chunks with heading context, converted into embeddings" />
      </ol>
      <div aria-hidden="true" className="flex justify-center py-2 text-[#AF00E8]"><RiArrowDownLine className="h-5 w-5" /></div>
      <ol start={4} className="grid">
        <Node n={4} dark title="Vector and hybrid search index" text="Chunks, embeddings, keywords, source references and access groups, kept in step with the source systems" />
      </ol>
      <div aria-hidden="true" className="flex justify-center py-2 text-[#AF00E8]"><RiArrowDownLine className="h-5 w-5" /></div>
      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-gray-500">2 · Question pipeline (runs for every question)</p>
      <ol start={5} className={`mt-3 ${lane}`}>
        <Node n={5} title="Employee question" text="Asked in plain English after single sign-on" />
        <Node n={6} title="Permission-aware retrieval" text="Hybrid search over only the documents this user may open" />
        <Node n={7} title="Reranking" text="Candidates rescored; the best passages selected as context" />
        <Node n={8} title="LLM context generation" text="Answer written only from the selected passages, or a clear refusal" />
      </ol>
      <div aria-hidden="true" className="flex justify-center py-2 text-[#AF00E8]"><RiArrowDownLine className="h-5 w-5" /></div>
      <ol start={9} className="grid">
        <Node n={9} dark title="Answer with source citations" text="Clickable links to the exact documents and sections, plus feedback for continuous improvement" />
      </ol>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        The RAG workflow: documents are prepared once and kept current; each question retrieves only permitted, relevant passages before an answer is generated and cited.
      </figcaption>
    </figure>
  );
}

/** Data-driven flow: one lane per entry; numbered lanes show their own step numbers. */
function Flows({ flows, caption }) {
  return (
    <figure className="mt-8 space-y-6 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      {flows.map((lane, li) => {
        return (
          <div key={lane.title}>
            {li > 0 && !lane.numbered && <Arrow />}
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-gray-500">{lane.title}</p>
            <ol className={`mt-3 grid gap-3 sm:grid-cols-2 ${lane.steps.length === 5 ? "lg:grid-cols-5" : lane.steps.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"} ${lane.numbered ? "" : "list-none"}`}>
              {lane.steps.map((s, i) => (
                <li key={s.title} className="relative rounded-2xl border border-[#AF00E8]/20 bg-white p-4">
                  {lane.numbered && <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#AF00E8]">Step {i + 1}</span>}
                  <p className={`${lane.numbered ? "mt-1 " : ""}font-semibold leading-snug text-[#1a1a1a]`}>{s.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-gray-600">{s.text}</p>
                  {lane.numbered && i < lane.steps.length - 1 && (
                    <RiArrowRightSLine aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-white text-[#AF00E8] ring-1 ring-[#AF00E8]/20 lg:block" />
                  )}
                </li>
              ))}
            </ol>
          </div>
        );
      })}
      {caption && <figcaption className="text-center text-[13px] leading-relaxed text-gray-500">{caption}</figcaption>}
    </figure>
  );
}

const Bar = ({ w }) => <span className={`block h-2 rounded-full bg-gray-200 ${w}`} />;

/** Conceptual dashboard wireframe. Clearly labelled: not a screenshot of a real deployment. */
function PortalDashboardWireframe() {
  const tiles = [
    { label: "Open orders", Icon: RiRouteLine },
    { label: "Requests in progress", Icon: RiTicket2Line },
    { label: "Invoices due", Icon: RiBillLine },
    { label: "New documents", Icon: RiFolder3Line },
  ];
  return (
    <figure className="mt-8">
      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-[0_24px_50px_-34px_rgba(122,31,162,0.5)]">
        <div className="flex items-center gap-2 border-b border-gray-100 bg-[#faf9f7] px-4 py-3">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-gray-300" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-gray-300" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-gray-300" />
          <span className="ml-3 rounded-full bg-white px-3 py-0.5 text-[11px] text-gray-500 ring-1 ring-gray-200">portal.yourcompany.co.uk</span>
        </div>
        <div className="grid sm:grid-cols-[170px_1fr]">
          <ul className="hidden space-y-1 border-r border-gray-100 p-4 text-[13px] text-gray-600 sm:block">
            {["Dashboard", "Orders", "Requests", "Documents", "Invoices", "Messages", "Help centre", "Users"].map((m, i) => (
              <li key={m} className={`rounded-lg px-3 py-1.5 ${i === 0 ? "bg-[#f3e8fa] font-semibold text-[#7a1fa2]" : ""}`}>{m}</li>
            ))}
          </ul>
          <div className="p-4 sm:p-6">
            <p className="text-sm font-semibold text-[#1a1a1a]">Welcome back</p>
            <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {tiles.map(({ label, Icon }) => (
                <li key={label} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-3">
                  <Icon aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
                  <p className="mt-2 text-[12px] font-medium text-gray-700">{label}</p>
                  <span className="mt-2 block h-3 w-8 rounded bg-[#AF00E8]/25" aria-hidden="true" />
                </li>
              ))}
            </ul>
            <div aria-hidden="true" className="mt-4 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-3 rounded-2xl border border-gray-100 p-4">
                <Bar w="w-1/3" /><Bar w="w-full" /><Bar w="w-5/6" /><Bar w="w-4/6" />
              </div>
              <div className="space-y-3 rounded-2xl border border-gray-100 p-4">
                <Bar w="w-1/2" /><Bar w="w-full" /><Bar w="w-3/4" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-gray-500">
        Illustrative wireframe of a personalised customer dashboard. It is a conceptual layout, not a screenshot of a client system.
      </figcaption>
    </figure>
  );
}

const PHONE_ITEMS = [
  { q: "Fire doors close fully", a: "Pass", ok: true },
  { q: "Emergency lighting tested", a: "Pass", ok: true },
  { q: "Damp or mould visible", a: "Fail · photo added", ok: false },
  { q: "Smoke alarm present", a: "Not answered", ok: null },
];

/** Conceptual inspection app screen. Clearly labelled: not a screenshot of a real app. */
function InspectionPhoneWireframe() {
  return (
    <figure className="mt-8 grid items-center gap-6 rounded-3xl border border-gray-200 bg-[#faf9f7] p-5 sm:grid-cols-[260px_1fr] sm:p-8">
      <div className="mx-auto w-[240px] rounded-[36px] border-[6px] border-[#1a0d24] bg-white p-3 shadow-[0_24px_50px_-30px_rgba(122,31,162,0.6)]">
        <div className="flex items-center justify-between px-1 text-[10px] text-gray-500">
          <span>09:41</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#fff4e0] px-2 py-0.5 font-semibold text-[#8a6400]">
            <RiSignalWifiOffLine aria-hidden="true" className="h-3 w-3" />Offline
          </span>
        </div>
        <p className="mt-3 px-1 text-[13px] font-semibold text-[#1a0d24]">Block C · Annual inspection</p>
        <p className="px-1 text-[11px] text-gray-500">Item 12 of 30 · Saved offline</p>
        <div aria-hidden="true" className="mx-1 mt-2 h-1.5 rounded-full bg-gray-100"><div className="h-1.5 w-2/5 rounded-full bg-[#AF00E8]" /></div>
        <ul className="mt-3 space-y-2">
          {PHONE_ITEMS.map((it) => {
            const Icon = it.ok === null ? RiInformationLine : it.ok ? RiCheckboxCircleLine : RiCloseCircleLine;
            const tone = it.ok === null ? "text-gray-400" : it.ok ? "text-emerald-600" : "text-rose-600";
            return (
              <li key={it.q} className="flex gap-2 rounded-xl border border-gray-100 px-2.5 py-2">
                <Icon aria-hidden="true" className={`mt-0.5 h-4 w-4 shrink-0 ${tone}`} />
                <span>
                  <span className="block text-[11px] font-medium leading-snug text-gray-800">{it.q}</span>
                  <span className={`block text-[10px] ${tone}`}>{it.a}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-[#f3e8fa] py-2 text-[11px] font-semibold text-[#7a1fa2]">
          <RiRefreshLine aria-hidden="true" className="h-3.5 w-3.5" />3 inspections pending sync
        </p>
      </div>
      <figcaption className="space-y-3 text-sm leading-relaxed text-gray-600">
        <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#7a1fa2]">Illustrative wireframe</p>
        <p>A conceptual inspection screen working without signal: checklist answers, a failed item with photo evidence and a clear count of inspections waiting to synchronise.</p>
        <p className="text-[13px] text-gray-500">It is a conceptual layout to explain the solution, not a screenshot of a client app.</p>
      </figcaption>
    </figure>
  );
}

const SAAS_LAYERS = [
  { title: "Tenant-aware frontend", text: "Web app, mobile apps and API clients, with each tenant's branding and enabled features" },
  { title: "Authentication and identity", text: "Sign-in, single sign-on and organisation membership" },
  { title: "Tenant context resolution", text: "Active tenant resolved from the verified session, checked against the tenant registry", accent: true },
  { title: "API gateway / backend", text: "Authentication, per-tenant rate limits and routing" },
  { title: "Application services", text: "Shared business logic: one codebase, one release for every tenant" },
  { title: "Tenant isolation layer", text: "Scopes every query, file path and cache key; routes pooled and dedicated tenants", accent: true },
  { title: "Database and storage", text: "Relational data, files and caches organised by the chosen tenancy model" },
  { title: "Monitoring and reporting", text: "Logs, metrics, traces and usage tagged with tenant identity" },
];
const SAAS_SUPPORT = ["Subscription and billing", "Notifications", "Background jobs", "Audit logs", "File storage", "Usage tracking", "Analytics"];

/** Layered multi-tenant SaaS architecture with the supporting services alongside. */
function SaasArchitectureDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <div className="flex flex-wrap justify-center gap-1.5">
        {["Tenant A", "Tenant B", "Tenant C", "Enterprise tenant"].map((t) => <Chip key={t}>{t}</Chip>)}
      </div>
      <p className="mt-2 text-center text-[12px] font-semibold uppercase tracking-[0.14em] text-gray-500">Customer organisations</p>
      <div className="mt-2 grid gap-4 lg:grid-cols-[1fr_220px]">
        <ol className="space-y-0">
          {SAAS_LAYERS.map((l) => (
            <li key={l.title}>
              <Down />
              <div className={`rounded-2xl p-3.5 text-center sm:p-4 ${l.accent ? "bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] text-white" : "border border-[#AF00E8]/20 bg-white"}`}>
                <p className={`font-semibold ${l.accent ? "text-white" : "text-[#1a1a1a]"}`}>{l.title}</p>
                <p className={`mt-1 text-[13px] leading-relaxed ${l.accent ? "text-gray-300" : "text-gray-600"}`}>{l.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="self-center rounded-2xl border border-dashed border-[#AF00E8]/40 bg-white p-4">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#7a1fa2]">Supporting services</p>
          <p className="mt-1 text-[12px] text-gray-500">Shared services, each tenant-aware</p>
          <ul className="mt-3 flex flex-wrap gap-1.5 lg:flex-col lg:items-stretch">
            {SAAS_SUPPORT.map((s) => <li key={s}><Chip>{s}</Chip></li>)}
          </ul>
        </div>
      </div>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        Multi-tenant SaaS architecture: tenant identity is established once from the verified session, then enforced by the isolation layer for all data, files and caches. Dark layers carry tenant context.
      </figcaption>
    </figure>
  );
}

const TENANCY_MODELS = [
  { name: "Pool", sub: "Shared database", note: "Tenant ID on every row; row-level security as a second line", dbs: 1, shared: true, level: 1 },
  { name: "Bridge", sub: "Schema per tenant", note: "One database server, a separate schema per tenant", dbs: 1, shared: false, level: 2 },
  { name: "Silo", sub: "Database per tenant", note: "Dedicated database or infrastructure per tenant", dbs: 3, shared: false, level: 3 },
];
const TENANT_COLOURS = ["bg-[#AF00E8]", "bg-[#f59e0b]", "bg-[#10b981]"];

function Meter({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 text-[12px] text-gray-600">
      <span>{label}</span>
      <span aria-label={`${value} of 3`} className="flex gap-1">
        {[1, 2, 3].map((i) => <span key={i} className={`h-1.5 w-5 rounded-full ${i <= value ? "bg-[#AF00E8]" : "bg-gray-200"}`} />)}
      </span>
    </div>
  );
}

/** Pool, bridge and silo side by side: how tenant data is laid out, and the isolation/cost trade-off. */
function TenancyModelsDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <ul className="grid gap-4 md:grid-cols-3">
        {TENANCY_MODELS.map((m) => (
          <li key={m.name} className="flex flex-col rounded-2xl border border-[#AF00E8]/20 bg-white p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#AF00E8]">{m.name} model</p>
            <p className="mt-0.5 font-semibold text-[#1a1a1a]">{m.sub}</p>
            <div aria-hidden="true" className="mt-4 flex justify-center gap-2">
              {Array.from({ length: m.dbs }).map((_, d) => (
                <div key={d} className="w-full max-w-[150px] rounded-xl border-2 border-[#1a0d24]/15 bg-[#faf5fd] p-2">
                  <RiDatabase2Line className="mx-auto h-4 w-4 text-[#7a1fa2]" />
                  {m.shared ? (
                    <div className="mt-2 space-y-1">
                      {[0, 1, 2, 0, 2, 1].map((t, r) => <div key={r} className={`h-1.5 rounded-full ${TENANT_COLOURS[t]} opacity-80`} />)}
                    </div>
                  ) : (
                    <div className="mt-2 space-y-1.5">
                      {(m.dbs === 1 ? [0, 1, 2] : [d]).map((t) => (
                        <div key={t} className="rounded-md border border-dashed border-gray-300 p-1">
                          <div className={`h-1.5 rounded-full ${TENANT_COLOURS[t]} opacity-80`} />
                          <div className={`mt-1 h-1.5 w-2/3 rounded-full ${TENANT_COLOURS[t]} opacity-50`} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-gray-600">{m.note}</p>
            <div className="mt-auto space-y-1.5 border-t border-gray-100 pt-3">
              <Meter label="Isolation" value={m.level} />
              <Meter label="Cost and operational effort" value={m.level} />
            </div>
          </li>
        ))}
      </ul>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        Pool, bridge and silo tenancy models. Colours represent three tenants; dashed boxes are separate schemas. Isolation, cost and operational effort rise together from pool to silo.
      </figcaption>
    </figure>
  );
}

/** One customer enquiry from first message to resolution, with the human escalation branch. */
const Arrow = () => (
  <div aria-hidden="true" className="flex justify-center py-2 text-[#AF00E8]"><RiArrowDownLine className="h-5 w-5" /></div>
);

function SupportWorkflowDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Node n={1} title="Customer enquiry" text="Website chat, customer portal, email or an approved messaging channel" />
        <Node n={2} title="AI chatbot" text="Holds the conversation, verifies the customer and collects details" />
        <Node n={3} title="Intent recognition" text="Classifies the enquiry, extracts details and checks confidence and urgency" />
        <Node n={4} title="Knowledge retrieval" text="Answers routine questions from approved content, with links" />
      </ol>
      <Arrow />
      <ol start={5} className="grid gap-3 sm:grid-cols-2">
        <Node n={5} dark title="Intelligent AI agent" text="Investigates cases that need more: reads CRM and helpdesk context and prepares a case brief" />
        <Node n={6} dark title="Approved CRM / helpdesk action" text="Creates or updates tickets, routes cases and starts authorised workflow steps, with confirmation where required" />
      </ol>
      <Arrow />
      <ol start={7} className="grid gap-3 sm:grid-cols-2">
        <li className="relative rounded-2xl border-2 border-dashed border-[#E3A600]/60 bg-[#fffaeb] p-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b07f00]">Step 7 · when required</span>
          <p className="mt-1 font-semibold leading-snug text-[#1a1a1a]">Human escalation</p>
          <p className="mt-1 text-[13px] leading-relaxed text-gray-600">Low confidence, complaints, sensitive topics or consequential actions go to a person with the full context</p>
        </li>
        <Node n={8} title="Resolution and follow-up" text="Actions recorded, systems updated, customer informed; outcomes feed reporting and evaluation" />
      </ol>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        The customer enquiry workflow: most routine questions end at knowledge retrieval; the agent handles cases that need action; people handle anything uncertain, sensitive or consequential.
      </figcaption>
    </figure>
  );
}

/* ───────────── Clinic management software visuals (5 Dec 2026) ─────────────
 * Conceptual wireframes and diagrams only. Any patient or doctor reference is a clearly
 * fictional placeholder; no real patient data, records or production screenshots. */

/** Browser-window frame shared by the wireframes. Domains use the reserved, fictional .example TLD. */
function AppFrame({ children, url = "clinic.example" }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-[0_24px_50px_-34px_rgba(122,31,162,0.5)]">
      <div className="flex items-center gap-2 border-b border-gray-100 bg-[#faf9f7] px-4 py-3">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-gray-300" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-gray-300" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-gray-300" />
        <span className="ml-3 rounded-full bg-white px-3 py-0.5 text-[11px] text-gray-500 ring-1 ring-gray-200">{url}</span>
        <span className="ml-auto rounded-full bg-[#fff4e0] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#8a6400]">Fictional data</span>
      </div>
      {children}
    </div>
  );
}

const APPT_STATUS = {
  arrived: { label: "Arrived", cls: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  booked: { label: "Booked", cls: "bg-[#f3e8fa] text-[#7a1fa2] ring-[#AF00E8]/25" },
  consult: { label: "In consultation", cls: "bg-sky-50 text-sky-700 ring-sky-200" },
  followup: { label: "Follow-up", cls: "bg-amber-50 text-amber-800 ring-amber-200" },
  dna: { label: "Did not attend", cls: "bg-rose-50 text-rose-700 ring-rose-200" },
  free: { label: "Available", cls: "bg-white text-gray-500 ring-gray-200 border-dashed" },
  blocked: { label: "Not bookable", cls: "bg-gray-100 text-gray-500 ring-gray-200" },
};
const StatusChip = ({ s }) => (
  <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${APPT_STATUS[s].cls}`}>{APPT_STATUS[s].label}</span>
);

const CLINIC_MENU = ["Dashboard", "Patients", "Appointments", "Consultations", "Prescriptions", "Billing", "Inventory", "Reports", "Staff"];
const TODAY_ROWS = [
  { t: "09:00", p: "Patient #0142", d: "Dr A (example)", s: "arrived" },
  { t: "09:15", p: "Patient #0205", d: "Dr B (example)", s: "consult" },
  { t: "09:30", p: "Patient #0311", d: "Dr A (example)", s: "booked" },
  { t: "10:00", p: "Patient #0087", d: "Dr C (example)", s: "followup" },
];

/** Clinic management dashboard overview: modules, today's activity and alerts. */
function ClinicDashboardWireframe() {
  const tiles = [
    { label: "Appointments today", Icon: RiCalendarCheckLine },
    { label: "Patients checked in", Icon: RiUserHeartLine },
    { label: "Invoices outstanding", Icon: RiBillLine },
    { label: "Low-stock items", Icon: RiBox3Line },
  ];
  return (
    <figure className="mt-8">
      <AppFrame>
        <div className="grid sm:grid-cols-[170px_1fr]">
          <ul className="hidden space-y-1 border-r border-gray-100 p-4 text-[13px] text-gray-600 sm:block">
            {CLINIC_MENU.map((m, i) => (
              <li key={m} className={`rounded-lg px-3 py-1.5 ${i === 0 ? "bg-[#f3e8fa] font-semibold text-[#7a1fa2]" : ""}`}>{m}</li>
            ))}
          </ul>
          <div className="min-w-0 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#1a1a1a]">Today at Example Clinic</p>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#faf9f7] px-2.5 py-1 text-[11px] text-gray-600 ring-1 ring-gray-200">
                <RiHospitalLine aria-hidden="true" className="h-3.5 w-3.5 text-[#AF00E8]" />Branch: All branches
              </span>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {tiles.map(({ label, Icon }) => (
                <li key={label} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-3">
                  <Icon aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
                  <p className="mt-2 text-[12px] font-medium text-gray-700">{label}</p>
                  <span className="mt-2 block h-3 w-8 rounded bg-[#AF00E8]/25" aria-hidden="true" />
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-3 lg:grid-cols-[1.5fr_1fr]">
              <div className="rounded-2xl border border-gray-100 p-4">
                <p className="text-[12px] font-semibold text-gray-700">Today&apos;s appointments</p>
                <ul className="mt-3 divide-y divide-gray-100">
                  {TODAY_ROWS.map((r) => (
                    <li key={r.t} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2 text-[12px]">
                      <span className="w-10 font-semibold tabular-nums text-gray-500">{r.t}</span>
                      <span className="text-gray-800">{r.p}</span>
                      <span className="text-gray-500">{r.d}</span>
                      <span className="ml-auto"><StatusChip s={r.s} /></span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-gray-100 p-4">
                <p className="text-[12px] font-semibold text-gray-700">Alerts</p>
                <ul className="mt-3 space-y-2 text-[12px] text-gray-700">
                  <li className="flex gap-2"><RiCalendarCheckLine aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />Follow-up due: Patient #0087</li>
                  <li className="flex gap-2"><RiBox3Line aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />Stock below reorder level: Item A</li>
                  <li className="flex gap-2"><RiBillLine aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#AF00E8]" />Invoice awaiting payment: Patient #0311</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </AppFrame>
      <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-gray-500">
        Illustrative wireframe of a clinic management dashboard. Patients, doctors and the clinic are fictional placeholders; it is a conceptual layout, not a screenshot of production software.
      </figcaption>
    </figure>
  );
}

const CLINIC_MODULES_LEFT = [
  { title: "Patient management", text: "Registration, profiles, documents", Icon: RiUserHeartLine },
  { title: "Appointment management", text: "Availability, booking, status", Icon: RiCalendarCheckLine },
  { title: "Doctor and staff", text: "Profiles, roles, schedules", Icon: RiTeamLine },
  { title: "Consultations", text: "Visit records, clinical notes", Icon: RiFileList3Line },
];
const CLINIC_MODULES_RIGHT = [
  { title: "Prescriptions", text: "Medication records and history", Icon: RiCapsuleLine },
  { title: "Billing and payments", text: "Invoices, payments, balances", Icon: RiBillLine },
  { title: "Inventory", text: "Stock, expiry, reorder alerts", Icon: RiBox3Line },
  { title: "Reporting dashboard", text: "Operational and financial views", Icon: RiDashboardLine },
];
function ModuleTile({ title, text, Icon }) {
  return (
    <li className="flex items-center gap-3 rounded-2xl border border-[#AF00E8]/20 bg-white p-3.5">
      <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f3e8fa] text-[#AF00E8]"><Icon className="h-[18px] w-[18px]" /></span>
      <span>
        <span className="block text-sm font-semibold leading-snug text-[#1a1a1a]">{title}</span>
        <span className="block text-[12px] leading-snug text-gray-600">{text}</span>
      </span>
    </li>
  );
}

/** Eight clinic modules connected through one shared patient record and clinic database. */
function ClinicModulesDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <div className="grid items-center gap-4 lg:grid-cols-[1fr_minmax(0,0.9fr)_1fr]">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">{CLINIC_MODULES_LEFT.map((m) => <ModuleTile key={m.title} {...m} />)}</ul>
        <div className="relative rounded-3xl bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] p-5 text-center text-white">
          <RiDatabase2Line aria-hidden="true" className="mx-auto h-7 w-7 text-[#e9c2ff]" />
          <p className="mt-2 font-semibold">Shared patient record and clinic database</p>
          <p className="mt-1 text-[13px] leading-relaxed text-gray-300">Captured once, reused by every module, protected by role-based access and audit logging</p>
          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            {["Patients", "Appointments", "Consultations", "Invoices", "Stock", "Audit log"].map((c) => (
              <span key={c} className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-white ring-1 ring-white/20">{c}</span>
            ))}
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">{CLINIC_MODULES_RIGHT.map((m) => <ModuleTile key={m.title} {...m} />)}</ul>
      </div>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        Connected clinic modules: each module reads and updates the same shared records, so patient details, appointments and charges are never re-keyed between systems.
      </figcaption>
    </figure>
  );
}

const SCHEDULE_TIMES = ["09:00", "09:30", "10:00", "10:30", "11:00"];
const SCHEDULE = [
  { doctor: "Dr A (example)", spec: "General practice", slots: [["arrived", "#0142"], ["booked", "#0311"], ["free"], ["followup", "#0087"], ["blocked", "Admin time"]] },
  { doctor: "Dr B (example)", spec: "Dermatology", slots: [["consult", "#0205"], ["free"], ["booked", "#0450"], ["booked", "#0129"], ["free"]] },
  { doctor: "Dr C (example)", spec: "Physiotherapy", slots: [["blocked", "Other branch"], ["blocked", "Other branch"], ["booked", "#0377"], ["free"], ["dna", "#0261"]] },
];

/** Day view of doctor calendars with appointment statuses (fictional placeholders). */
function ClinicScheduleWireframe() {
  return (
    <figure className="mt-8">
      <AppFrame>
        <div className="p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <p className="mr-auto text-sm font-semibold text-[#1a1a1a]">Appointments · Day view</p>
            <Chip>Branch: North (fictional)</Chip>
            <Chip>All doctors</Chip>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] border-separate border-spacing-1.5 text-left text-[12px]">
              <caption className="sr-only">Example day schedule for three fictional doctors, with appointment status per time slot</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-14 font-semibold text-gray-500">Time</th>
                  {SCHEDULE.map((d) => (
                    <th key={d.doctor} scope="col" className="rounded-xl bg-[#faf9f7] px-3 py-2 font-semibold text-[#1a1a1a]">
                      {d.doctor}<span className="block text-[11px] font-normal text-gray-500">{d.spec}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SCHEDULE_TIMES.map((t, r) => (
                  <tr key={t}>
                    <th scope="row" className="align-top pt-2 font-semibold tabular-nums text-gray-500">{t}</th>
                    {SCHEDULE.map((d) => {
                      const [s, label] = d.slots[r];
                      return (
                        <td key={d.doctor} className={`rounded-xl px-3 py-2 align-top ring-1 ${s === "free" ? "border border-dashed border-gray-300 ring-transparent" : "ring-gray-100"} ${s === "blocked" ? "bg-gray-50" : "bg-white"}`}>
                          <StatusChip s={s} />
                          {label && <span className="mt-1 block text-gray-700">{s === "blocked" ? label : `Patient ${label}`}</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[12px] text-gray-600">
            <RiShieldCheckLine aria-hidden="true" className="h-4 w-4 text-emerald-600" />Conflict check: a slot already booked for a doctor, room or patient cannot be booked again.
          </p>
        </div>
      </AppFrame>
      <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-gray-500">
        Illustrative appointment scheduling wireframe showing doctor calendars, availability and appointment statuses. Doctors, patients and the branch are fictional placeholders.
      </figcaption>
    </figure>
  );
}

/** High-level clinic system architecture, from users to data, storage and integrations. */
function ClinicArchitectureDiagram() {
  const modules = [
    { t: "Patient and appointment services", Icon: RiCalendarCheckLine },
    { t: "Clinical records", Icon: RiFileList3Line },
    { t: "Billing", Icon: RiBillLine },
    { t: "Inventory", Icon: RiBox3Line },
    { t: "Notifications", Icon: RiNotification3Line },
    { t: "Reporting", Icon: RiDashboardLine },
  ];
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <div className="flex flex-wrap justify-center gap-1.5">
        {["Reception", "Doctors", "Clinical staff", "Finance", "Clinic managers", "Patients (optional portal)"].map((r) => <Chip key={r}>{r}</Chip>)}
      </div>
      <Down />
      <Layer title="Frontend applications" text="Staff web application for every role; optional patient booking and forms interface" />
      <Down />
      <Layer
        title="Backend application layer"
        text="Every request is authenticated and authorised before data is read or changed"
        chips={["Authentication and authorisation", "Role and branch permissions", "Validation and business rules", "Audit logging"]}
      />
      <Down />
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {modules.map(({ t, Icon }) => (
          <li key={t} className="flex items-center gap-2.5 rounded-2xl border border-[#AF00E8]/20 bg-white p-3 text-[13px] font-semibold leading-snug text-[#1a1a1a]">
            <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#AF00E8]" />{t}
          </li>
        ))}
      </ul>
      <Down />
      <div className="grid gap-3 sm:grid-cols-[1.2fr_1fr_1.2fr]">
        <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] p-4 text-center text-white sm:p-5">
          <RiServerLine aria-hidden="true" className="mx-auto h-5 w-5 text-[#e9c2ff]" />
          <p className="mt-1 font-semibold">Clinic database</p>
          <p className="mt-1 text-[13px] leading-relaxed text-gray-300">Shared relational data model, encrypted, with tested backups</p>
        </div>
        <Layer title="Document storage" text="Encrypted files, served through short-lived, permission-checked links" />
        <div className="rounded-2xl border border-dashed border-[#AF00E8]/40 bg-white p-4 text-center sm:p-5">
          <RiPlugLine aria-hidden="true" className="mx-auto h-5 w-5 text-[#AF00E8]" />
          <p className="mt-1 font-semibold text-[#1a1a1a]">External integrations</p>
          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {["Health records", "Laboratory", "Pharmacy", "Payments", "Accounting", "Messaging"].map((c) => <Chip key={c}>{c}</Chip>)}
          </div>
        </div>
      </div>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-[12px] text-gray-500">
        <RiCloudLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />Hosted on monitored infrastructure in agreed data locations
      </p>
      <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-gray-500">
        Proposed clinic management system architecture. Modules can live in one well-structured application or separate services; the right choice depends on clinic size, integrations and scale.
      </figcaption>
    </figure>
  );
}

const ACCESS_ROLES = ["Reception", "Doctor", "Clinic manager", "Finance", "IT administrator"];
const ACCESS_ROWS = [
  { area: "Appointments", v: ["full", "own", "full", "view", "none"] },
  { area: "Patient contact details", v: ["full", "view", "view", "limited", "none"] },
  { area: "Clinical notes", v: ["none", "own", "none", "none", "none"] },
  { area: "Prescriptions", v: ["none", "own", "none", "none", "none"] },
  { area: "Invoices and payments", v: ["limited", "none", "view", "full", "none"] },
  { area: "Inventory", v: ["none", "view", "full", "view", "none"] },
  { area: "Audit logs", v: ["none", "none", "view", "none", "view"] },
  { area: "User accounts and roles", v: ["none", "none", "limited", "none", "full"] },
];
const ACCESS = {
  full: { label: "Full", cls: "bg-[#AF00E8] text-white" },
  own: { label: "Own patients", cls: "bg-[#7a1fa2] text-white" },
  view: { label: "View", cls: "bg-[#f3e8fa] text-[#7a1fa2]" },
  limited: { label: "Limited", cls: "bg-amber-50 text-amber-800 ring-1 ring-amber-200" },
  none: { label: "No access", cls: "bg-white text-gray-400 ring-1 ring-gray-200" },
};

/** Example role-based access model: who can see which part of the patient record. */
function ClinicAccessMatrix() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-white p-4 sm:p-6">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] border-separate border-spacing-1 text-left text-[12px]">
          <caption className="sr-only">Example role-based access model for a clinic management system</caption>
          <thead>
            <tr>
              <th scope="col" className="px-2 py-2 font-semibold text-gray-500">Information</th>
              {ACCESS_ROLES.map((r) => <th key={r} scope="col" className="px-2 py-2 text-center font-semibold text-[#1a1a1a]">{r}</th>)}
            </tr>
          </thead>
          <tbody>
            {ACCESS_ROWS.map((row) => (
              <tr key={row.area}>
                <th scope="row" className="rounded-lg bg-[#faf9f7] px-3 py-2 font-semibold text-gray-800">{row.area}</th>
                {row.v.map((v, i) => (
                  <td key={ACCESS_ROLES[i]} className="text-center">
                    <span className={`inline-block w-full rounded-lg px-2 py-1.5 text-[11px] font-semibold ${ACCESS[v].cls}`}>{ACCESS[v].label}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-4 flex gap-2 text-[13px] leading-relaxed text-gray-500">
        <RiLockLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
        <span>Example role-based access model. Reception and finance never see clinical notes, and IT administrators manage accounts without reading patient records. Actual roles and permissions would be agreed with each clinic.</span>
      </figcaption>
    </figure>
  );
}

/** Conceptual reporting dashboard: shapes only, deliberately no figures. */
function ClinicReportingDashboard() {
  const bars = ["h-10", "h-16", "h-12", "h-20", "h-14", "h-8"];
  return (
    <figure className="mt-8">
      <AppFrame>
        <div className="p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <p className="mr-auto text-sm font-semibold text-[#1a1a1a]">Reports</p>
            <Chip>All branches</Chip>
            <Chip>This week</Chip>
          </div>
          <div aria-hidden="true" className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 p-4">
              <p className="text-[12px] font-semibold text-gray-700">Appointment summary</p>
              <div className="mt-3 flex h-20 items-end gap-2">
                {bars.map((h, i) => <span key={i} className={`w-full rounded-t-md ${i % 2 ? "bg-[#AF00E8]/40" : "bg-[#AF00E8]/70"} ${h}`} />)}
              </div>
            </div>
            <div className="rounded-2xl border border-gray-100 p-4">
              <p className="text-[12px] font-semibold text-gray-700">Billing summary</p>
              <div className="mt-3 space-y-2.5">
                {[["Invoiced", "w-5/6"], ["Paid", "w-3/5"], ["Outstanding", "w-1/4"]].map(([l, w]) => (
                  <div key={l} className="flex items-center gap-2 text-[11px] text-gray-600">
                    <span className="w-20">{l}</span><span className={`h-2 rounded-full bg-[#AF00E8]/50 ${w}`} />
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-gray-100 p-4">
              <p className="text-[12px] font-semibold text-gray-700">Doctor schedules</p>
              <div className="mt-3 space-y-2">
                {["Dr A", "Dr B", "Dr C"].map((d, i) => (
                  <div key={d} className="flex items-center gap-2 text-[11px] text-gray-600">
                    <span className="w-10">{d}</span>
                    <span className="flex h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                      <span className={`bg-[#AF00E8]/60 ${["w-4/5", "w-3/5", "w-2/3"][i]}`} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-gray-100 p-4">
              <p className="text-[12px] font-semibold text-gray-700">Inventory status</p>
              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700 ring-1 ring-emerald-200">In stock</span>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-amber-800 ring-1 ring-amber-200">Reorder soon</span>
                <span className="rounded-full bg-rose-50 px-2 py-0.5 font-semibold text-rose-700 ring-1 ring-rose-200">Expiring</span>
              </div>
              <Bar w="mt-3 w-full" />
              <Bar w="mt-2 w-2/3" />
            </div>
          </div>
        </div>
      </AppFrame>
      <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-gray-500">
        Illustrative reporting dashboard: appointment, billing, doctor schedule and inventory views, filterable by branch. Shapes only; no real or projected figures are shown.
      </figcaption>
    </figure>
  );
}

/* ───────────── On-premises to AWS migration visuals (5 Dec 2026) ─────────────
 * Conceptual diagrams only. AWS services appear as examples, never as a verified implementation. */

const COMPARE_ROWS = [
  ["Physical servers you buy, rack and repair", "Compute provisioned when needed, sized to measured demand"],
  ["Capacity bought years ahead for peak load", "Capacity adjusted as workloads change"],
  ["Servers built and patched by hand", "Environments defined as reviewed infrastructure as code"],
  ["Backups in the same building as the servers", "Off-site, protected backups with tested restores"],
  ["Monitoring per server, or none", "Central monitoring, logs and alerts across all accounts"],
  ["Flat network reached over a VPN", "Segmented VPCs with private application and data subnets"],
];

/** Today on-premises versus the target AWS environment, row by row. */
function AwsCompareDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <div className="hidden grid-cols-[1fr_40px_1fr] gap-3 sm:grid">
        <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-gray-500"><RiServerLine aria-hidden="true" className="h-4 w-4" />Today: on-premises</p>
        <span />
        <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[#7a1fa2]"><RiCloudLine aria-hidden="true" className="h-4 w-4" />Target: AWS</p>
      </div>
      <ul className="mt-3 space-y-3">
        {COMPARE_ROWS.map(([from, to]) => (
          <li key={from} className="grid items-center gap-2 sm:grid-cols-[1fr_40px_1fr] sm:gap-3">
            <p className="rounded-2xl border border-gray-200 bg-white p-3.5 text-[13px] leading-snug text-gray-700">
              <span className="sr-only">Today: </span>{from}
            </p>
            <span aria-hidden="true" className="flex justify-center text-[#AF00E8]"><RiArrowRightLine className="h-5 w-5 rotate-90 sm:rotate-0" /></span>
            <p className="rounded-2xl border border-[#AF00E8]/25 bg-[#faf5fd] p-3.5 text-[13px] font-medium leading-snug text-[#1a1a1a]">
              <span className="sr-only">With AWS: </span>{to}
            </p>
          </li>
        ))}
      </ul>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        On-premises versus AWS. Responsibilities change rather than disappear: AWS runs the physical infrastructure, while your organisation still owns configuration, data, identities and applications.
      </figcaption>
    </figure>
  );
}

const ASSESSMENT_GROUPS = [
  { title: "Infrastructure", Icon: RiServerLine, items: ["Server inventory", "Operating system versions", "Storage requirements", "Performance and utilisation baselines"] },
  { title: "Applications and data", Icon: RiAppsLine, items: ["Application inventory", "Database inventory", "Application-to-server mapping", "Network dependencies"] },
  { title: "Business and risk", Icon: RiSearchEyeLine, items: ["Software licensing", "Security requirements", "Availability requirements", "Backup and recovery arrangements", "Compliance considerations", "Migration constraints"] },
];

/** Readiness assessment checklist, grouped. */
function AwsAssessmentChecklist() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <div className="grid gap-4 md:grid-cols-3">
        {ASSESSMENT_GROUPS.map(({ title, Icon, items }) => (
          <div key={title} className="rounded-2xl border border-[#AF00E8]/20 bg-white p-4">
            <p className="flex items-center gap-2 font-semibold text-[#1a1a1a]">
              <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f3e8fa] text-[#AF00E8]"><Icon className="h-4 w-4" /></span>
              {title}
            </p>
            <ul className="mt-3 space-y-2">
              {items.map((it) => (
                <li key={it} className="flex gap-2 text-[13px] leading-snug text-gray-700">
                  <RiCheckboxCircleLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        Migration readiness checklist: what should be understood about servers, applications, data and business constraints before any production workload moves.
      </figcaption>
    </figure>
  );
}

const SEVEN_RS = [
  { group: "Reduce the estate", items: [
    { name: "Retire", Icon: RiDeleteBinLine, text: "Switch off workloads no longer needed" },
    { name: "Retain", Icon: RiPauseCircleLine, text: "Keep on existing infrastructure for now" },
  ] },
  { group: "Move with little change", items: [
    { name: "Rehost", Icon: RiTruckLine, text: "Move servers largely unchanged" },
    { name: "Relocate", Icon: RiExchangeLine, text: "Move at hypervisor or container-platform level" },
  ] },
  { group: "Change the application", items: [
    { name: "Repurchase", Icon: RiShoppingCart2Line, text: "Replace with a different product or service" },
    { name: "Replatform", Icon: RiToolsLine, text: "Targeted changes, e.g. a managed database" },
    { name: "Refactor / re-architect", Icon: RiCodeBoxLine, text: "Redesign for cloud-native capabilities" },
  ] },
];

/** The 7 Rs, grouped by how much they change. */
function Aws7RsDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <div className="grid gap-4 lg:grid-cols-[2fr_2fr_3fr]">
        {SEVEN_RS.map((g) => (
          <div key={g.group}>
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-gray-500">{g.group}</p>
            <ul className={`mt-3 grid gap-3 sm:grid-cols-2 ${g.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
              {g.items.map(({ name, Icon, text }) => (
                <li key={name} className="rounded-2xl border border-[#AF00E8]/20 bg-white p-4">
                  <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3e8fa] text-[#AF00E8]"><Icon className="h-[18px] w-[18px]" /></span>
                  <p className="mt-2 font-semibold leading-snug text-[#1a1a1a]">{name}</p>
                  <p className="mt-1 text-[12px] leading-snug text-gray-600">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        The 7 Rs of AWS migration, grouped by how much they change. Each workload gets its own strategy; most estates use several.
      </figcaption>
    </figure>
  );
}

const AZ_TIERS = [
  { tier: "Public subnets", text: "Load balancer", Icon: RiGlobalLine },
  { tier: "Private application subnets", text: "Application servers or containers", Icon: RiServerLine },
  { tier: "Private data subnets", text: "Database (primary / standby)", Icon: RiDatabase2Line },
];
const AWS_SHARED = ["Identity and access", "Encryption keys", "Secrets", "Monitoring and logs", "Audit trail", "Backup"];

/** Conceptual target environment: on-premises link into a VPC across two Availability Zones. */
function AwsTargetDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-300 bg-white p-4 text-center">
          <RiBuilding2Line aria-hidden="true" className="mx-auto h-5 w-5 text-gray-500" />
          <p className="mt-1 font-semibold text-[#1a1a1a]">On-premises environment</p>
          <p className="mt-1 text-[12px] text-gray-600">Remaining and retained systems during and after migration</p>
        </div>
        <div className="rounded-2xl border border-gray-300 bg-white p-4 text-center">
          <RiTeamLine aria-hidden="true" className="mx-auto h-5 w-5 text-gray-500" />
          <p className="mt-1 font-semibold text-[#1a1a1a]">Users and customers</p>
          <p className="mt-1 text-[12px] text-gray-600">Reach applications over HTTPS with single sign-on</p>
        </div>
      </div>
      <p className="mt-2 flex items-center justify-center gap-1.5 text-[12px] font-semibold text-[#7a1fa2]">
        <RiLockLine aria-hidden="true" className="h-4 w-4" />Encrypted VPN or dedicated connection · HTTPS
      </p>
      <Down />
      <div className="rounded-3xl border-2 border-dashed border-[#AF00E8]/35 bg-white p-3 sm:p-5">
        <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#7a1fa2]">AWS Region (for example, London) · VPC</p>
        <div className="mt-3 grid gap-4 lg:grid-cols-[1fr_200px]">
          <div className="grid gap-3 sm:grid-cols-2">
            {["Availability Zone A", "Availability Zone B"].map((az) => (
              <div key={az} className="rounded-2xl bg-[#faf9f7] p-3">
                <p className="text-center text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">{az}</p>
                <ul className="mt-2 space-y-2">
                  {AZ_TIERS.map(({ tier, text, Icon }, i) => (
                    <li key={tier} className={`flex items-center gap-2.5 rounded-xl p-2.5 ${i === 2 ? "bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] text-white" : "border border-[#AF00E8]/20 bg-white"}`}>
                      <Icon aria-hidden="true" className={`h-4 w-4 shrink-0 ${i === 2 ? "text-[#e9c2ff]" : "text-[#AF00E8]"}`} />
                      <span>
                        <span className={`block text-[11px] font-semibold uppercase tracking-wide ${i === 2 ? "text-gray-300" : "text-gray-500"}`}>{tier}</span>
                        <span className={`block text-[13px] font-medium ${i === 2 ? "text-white" : "text-[#1a1a1a]"}`}>{text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="self-center rounded-2xl border border-dashed border-[#AF00E8]/40 p-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#7a1fa2]">Shared foundations</p>
            <ul className="mt-3 flex flex-wrap gap-1.5 lg:flex-col lg:items-stretch">
              {AWS_SHARED.map((s) => <li key={s}><Chip>{s}</Chip></li>)}
            </ul>
          </div>
        </div>
      </div>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        Conceptual target AWS architecture: only the load balancer is public; application and data tiers sit in private subnets across two Availability Zones, with shared security, monitoring and backup foundations. Not a verified implementation.
      </figcaption>
    </figure>
  );
}

const LZ_OUS = [
  { ou: "Security", accounts: ["Log archive", "Security tooling"] },
  { ou: "Infrastructure", accounts: ["Shared network", "Shared services"] },
  { ou: "Workloads", accounts: ["Production", "Non-production"] },
];

/** Example multi-account landing zone structure. */
function AwsLandingZoneDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <div className="mx-auto max-w-md rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] p-4 text-center text-white">
        <p className="font-semibold">Management account</p>
        <p className="mt-1 text-[12px] text-gray-300">Organisation-wide policies, single sign-on and billing</p>
      </div>
      <Down />
      <ul className="grid gap-3 md:grid-cols-3">
        {LZ_OUS.map(({ ou, accounts }) => (
          <li key={ou} className="rounded-2xl border border-[#AF00E8]/20 bg-white p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#AF00E8]">{ou} OU</p>
            <ul className="mt-2 space-y-2">
              {accounts.map((a) => (
                <li key={a} className="flex items-center gap-2 rounded-xl bg-[#faf5fd] px-3 py-2 text-[13px] font-medium text-[#1a1a1a]">
                  <RiFolder3Line aria-hidden="true" className="h-4 w-4 text-[#7a1fa2]" />{a} account
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {["Guardrails and policies", "Central logging", "Default encryption", "Tagging standards", "Backup policies", "Infrastructure as code"].map((c) => <Chip key={c}>{c}</Chip>)}
      </div>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        Example landing zone structure: accounts grouped into organisational units (OUs) so security, shared infrastructure and workloads are separated, with guardrails applied across all of them. Actual structure depends on the organisation.
      </figcaption>
    </figure>
  );
}

const CUTOVER_STEPS = [
  { t: "Freeze and final sync", d: "Writes paused, last changes applied, data reconciled", Icon: RiLoopLeftLine },
  { t: "Switch traffic", d: "DNS or routing changed to AWS", Icon: RiUploadCloud2Line },
  { t: "Smoke tests", d: "Critical functions checked from a prepared list", Icon: RiListCheck2 },
  { t: "User acceptance checks", d: "Nominated users confirm key workflows", Icon: RiTeamLine },
];

/** Cutover sequence with the go / no-go decision and rollback path. */
function AwsCutoverDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-white p-4 sm:p-6">
      <p className="rounded-2xl bg-[#faf9f7] px-4 py-3 text-[13px] leading-relaxed text-gray-700">
        <strong className="font-semibold text-[#1a1a1a]">Before the window:</strong> rehearsal completed, verified backups, lowered DNS record lifetimes, communications sent, rollback runbook agreed.
      </p>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CUTOVER_STEPS.map(({ t, d, Icon }, i) => (
          <li key={t} className="rounded-2xl border border-[#AF00E8]/20 bg-white p-4">
            <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#AF00E8]"><Icon aria-hidden="true" className="h-4 w-4" />Step {i + 1}</span>
            <p className="mt-1 font-semibold leading-snug text-[#1a1a1a]">{t}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-gray-600">{d}</p>
          </li>
        ))}
      </ol>
      <Down />
      <p className="mx-auto max-w-xs rounded-full bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] px-4 py-2 text-center text-sm font-semibold text-white">Go / no-go decision</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="flex items-center gap-2 font-semibold text-emerald-800"><RiCheckDoubleLine aria-hidden="true" className="h-5 w-5" />Go: criteria met</p>
          <p className="mt-1 text-[13px] leading-relaxed text-emerald-900/80">Monitor closely, confirm sign-off, keep the old environment read-only until AWS is proven.</p>
        </div>
        <div className="rounded-2xl border-2 border-dashed border-[#E3A600]/60 bg-[#fffaeb] p-4">
          <p className="flex items-center gap-2 font-semibold text-[#8a6400]"><RiErrorWarningLine aria-hidden="true" className="h-5 w-5" />No-go: rollback criteria hit</p>
          <p className="mt-1 text-[13px] leading-relaxed text-[#5c4300]">Follow the rehearsed rollback to on-premises, restore traffic, review the cause and reschedule.</p>
        </div>
      </div>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        Cutover and rollback process: every cutover ends in an explicit decision, and the route back is planned before the window opens.
      </figcaption>
    </figure>
  );
}

/* ───────────── Document management system visuals (5 Dec 2026) ─────────────
 * Conceptual wireframes and diagrams. Document names, owners and authors are clearly
 * fictional placeholders; no real documents or production screenshots. */

const DOC_STATUS = {
  approved: { label: "Approved", cls: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  review: { label: "In review", cls: "bg-sky-50 text-sky-700 ring-sky-200" },
  draft: { label: "Draft", cls: "bg-[#f3e8fa] text-[#7a1fa2] ring-[#AF00E8]/25" },
  archived: { label: "Archived", cls: "bg-gray-100 text-gray-600 ring-gray-200" },
  superseded: { label: "Superseded", cls: "bg-white text-gray-500 ring-gray-200" },
};
const DocChip = ({ s }) => (
  <span className={`inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${DOC_STATUS[s].cls}`}>{DOC_STATUS[s].label}</span>
);
const DMS_DOCS = [
  { name: "Example Policy A", type: "Policy", v: "v2.0", s: "approved", owner: "Team A" },
  { name: "Sample Procedure B", type: "Procedure", v: "v1.2", s: "review", owner: "Team B" },
  { name: "Template Report C", type: "Report", v: "v1.0", s: "draft", owner: "Team C" },
  { name: "Example Agreement D", type: "Contract", v: "v1.0", s: "archived", owner: "Team A" },
];

/** Document repository dashboard (fictional placeholder documents). */
function DmsDashboardWireframe() {
  const tiles = [
    { label: "Pending approvals", Icon: RiCheckboxCircleLine },
    { label: "Awaiting my review", Icon: RiEyeLine },
    { label: "Recently updated", Icon: RiHistoryLine },
    { label: "Due for periodic review", Icon: RiTimeLine },
  ];
  return (
    <figure className="mt-8">
      <AppFrame url="documents.example">
        <div className="grid sm:grid-cols-[170px_1fr]">
          <ul className="hidden space-y-1 border-r border-gray-100 p-4 text-[13px] text-gray-600 sm:block">
            {["Dashboard", "Documents", "My approvals", "Search", "Archive", "Reports", "Administration"].map((m, i) => (
              <li key={m} className={`rounded-lg px-3 py-1.5 ${i === 0 ? "bg-[#f3e8fa] font-semibold text-[#7a1fa2]" : ""}`}>{m}</li>
            ))}
          </ul>
          <div className="min-w-0 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#1a1a1a]">Document repository</p>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#AF00E8] px-3 py-1.5 text-[11px] font-semibold text-white">
                <RiUploadCloud2Line aria-hidden="true" className="h-3.5 w-3.5" />Upload document
              </span>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {tiles.map(({ label, Icon }) => (
                <li key={label} className="rounded-2xl border border-gray-100 bg-[#faf9f7] p-3">
                  <Icon aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
                  <p className="mt-2 text-[12px] font-medium text-gray-700">{label}</p>
                  <span className="mt-2 block h-3 w-8 rounded bg-[#AF00E8]/25" aria-hidden="true" />
                </li>
              ))}
            </ul>
            <div className="mt-4 overflow-hidden rounded-2xl border border-gray-100">
              <table className="w-full text-left text-[12px]">
                <caption className="sr-only">Example document list with fictional placeholder documents</caption>
                <thead className="bg-[#faf9f7] text-gray-500">
                  <tr>
                    <th scope="col" className="px-3 py-2 font-semibold">Document</th>
                    <th scope="col" className="hidden px-3 py-2 font-semibold sm:table-cell">Type</th>
                    <th scope="col" className="px-3 py-2 font-semibold">Version</th>
                    <th scope="col" className="px-3 py-2 font-semibold">Status</th>
                    <th scope="col" className="hidden px-3 py-2 font-semibold md:table-cell">Owner</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {DMS_DOCS.map((d) => (
                    <tr key={d.name}>
                      <td className="px-3 py-2 font-medium text-gray-800"><RiFileTextLine aria-hidden="true" className="mr-1.5 inline h-3.5 w-3.5 text-[#AF00E8]" />{d.name}</td>
                      <td className="hidden px-3 py-2 text-gray-600 sm:table-cell">{d.type}</td>
                      <td className="px-3 py-2 tabular-nums text-gray-600">{d.v}</td>
                      <td className="px-3 py-2"><DocChip s={d.s} /></td>
                      <td className="hidden px-3 py-2 text-gray-600 md:table-cell">{d.owner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </AppFrame>
      <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-gray-500">
        Illustrative wireframe of a document repository dashboard. Documents and owners are fictional placeholders; it is a conceptual layout, not a screenshot of production software.
      </figcaption>
    </figure>
  );
}

const LIFECYCLE = [
  { t: "Create / capture", Icon: RiFileEditLine },
  { t: "Classify", Icon: RiPriceTag3Line },
  { t: "Store", Icon: RiFolder3Line },
  { t: "Review", Icon: RiEyeLine },
  { t: "Approve", Icon: RiCheckboxCircleLine },
  { t: "Publish", Icon: RiSendPlaneLine },
  { t: "Access / use", Icon: RiSearchLine },
  { t: "Revise", Icon: RiRefreshLine },
  { t: "Archive / dispose", Icon: RiArchiveLine },
];

/** Document lifecycle from capture to archive, with the revision loop. */
function DmsLifecycleDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {LIFECYCLE.map(({ t, Icon }, i) => (
          <li key={t} className={`relative rounded-2xl p-3.5 ${i === 4 || i === 5 ? "bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] text-white" : "border border-[#AF00E8]/20 bg-white"}`}>
            <span className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] ${i === 4 || i === 5 ? "text-[#e9c2ff]" : "text-[#AF00E8]"}`}>
              <Icon aria-hidden="true" className="h-4 w-4" />Stage {i + 1}
            </span>
            <p className={`mt-1 font-semibold ${i === 4 || i === 5 ? "text-white" : "text-[#1a1a1a]"}`}>{t}</p>
            {i < LIFECYCLE.length - 1 && (
              <RiArrowRightSLine aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-white text-[#AF00E8] ring-1 ring-[#AF00E8]/20 lg:block" />
            )}
          </li>
        ))}
        <li className="col-span-2 flex items-center gap-2 rounded-2xl border-2 border-dashed border-[#AF00E8]/35 bg-white p-3.5 text-[13px] leading-snug text-gray-700 sm:col-span-3 lg:col-span-1">
          <RiLoopLeftLine aria-hidden="true" className="h-5 w-5 shrink-0 text-[#AF00E8]" />
          <span>Revisions create a new version and return to <strong className="font-semibold">review</strong></span>
        </li>
      </ol>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        The document lifecycle. Approve and publish (dark) are the controlled steps; each document type can skip or add stages, and retention rules decide when documents are archived or disposed of.
      </figcaption>
    </figure>
  );
}

const APPROVAL_PATH = [
  { t: "Document owner", d: "Prepares the document", Icon: RiUser3Line },
  { t: "Upload draft", d: "Metadata checked before submission", Icon: RiUploadCloud2Line },
  { t: "Assign reviewer", d: "Routed by document type and department", Icon: RiTeamLine },
  { t: "Review and comments", d: "Feedback recorded against this version", Icon: RiChat3Line },
  { t: "Approval decision", d: "Made by an authorised person", Icon: RiQuillPenLine, human: true },
  { t: "Approved version published", d: "Becomes the current version", Icon: RiSendPlaneLine },
  { t: "Authorised users notified", d: "Only people with access are told", Icon: RiMailSendLine },
  { t: "Activity recorded", d: "Who, what and when, in the audit log", Icon: RiHistoryLine },
];
const APPROVAL_EXCEPTIONS = [
  { t: "Rejected", d: "Returns to the owner with comments", Icon: RiCloseCircleLine },
  { t: "Changes requested", d: "A new revision is created and resubmitted", Icon: RiFileEditLine },
  { t: "Missing information", d: "Submission blocked until required fields are complete", Icon: RiErrorWarningLine },
  { t: "Overdue approval", d: "Reminders, then escalation where configured", Icon: RiAlarmWarningLine },
  { t: "Unauthorised approver", d: "Server refuses approval and publishing", Icon: RiLockLine },
];

/** Approval workflow: main path plus exception paths. */
function DmsApprovalDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-gray-500">Main path</p>
      <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {APPROVAL_PATH.map(({ t, d, Icon, human }, i) => (
          <li key={t} className={`relative rounded-2xl p-4 ${human ? "bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] text-white" : "border border-[#AF00E8]/20 bg-white"}`}>
            <span className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] ${human ? "text-[#e9c2ff]" : "text-[#AF00E8]"}`}>
              <Icon aria-hidden="true" className="h-4 w-4" />Step {i + 1}
            </span>
            <p className={`mt-1 font-semibold leading-snug ${human ? "text-white" : "text-[#1a1a1a]"}`}>{t}</p>
            <p className={`mt-1 text-[13px] leading-relaxed ${human ? "text-gray-300" : "text-gray-600"}`}>{d}</p>
            {human && <span className="mt-2 inline-flex rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">Human judgement</span>}
          </li>
        ))}
      </ol>
      <Arrow />
      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#b07f00]">Exception paths</p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {APPROVAL_EXCEPTIONS.map(({ t, d, Icon }) => (
          <li key={t} className="rounded-2xl border-2 border-dashed border-[#E3A600]/50 bg-[#fffaeb] p-3.5">
            <p className="flex items-center gap-1.5 font-semibold text-[#5c4300]"><Icon aria-hidden="true" className="h-4 w-4 text-[#b07f00]" />{t}</p>
            <p className="mt-1 text-[12px] leading-snug text-[#5c4300]/90">{d}</p>
          </li>
        ))}
      </ul>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        Example document approval workflow. Routing, reminders and records are automated; the approval decision stays with an authorised person.
      </figcaption>
    </figure>
  );
}

const VERSIONS = [
  { v: "v1.0", t: "Initial draft", who: "Author A", note: "First draft uploaded", s: "superseded" },
  { v: "v1.1", t: "Revised", who: "Author A", note: "Section 3 updated after comments", s: "superseded" },
  { v: "v1.2", t: "Reviewed", who: "Reviewer B", note: "Review complete; minor wording changes", s: "superseded" },
  { v: "v2.0", t: "Approved release", who: "Approver C", note: "Approved and published as current", s: "approved", current: true },
];

/** Illustrative version history with the current approved version highlighted. */
function DmsVersionsDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-gray-500">Illustrative version history · Example Policy A</p>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {VERSIONS.map((x, i) => (
          <li key={x.v} className={`relative rounded-2xl p-4 ${x.current ? "border-2 border-[#AF00E8] bg-white shadow-[0_18px_40px_-28px_rgba(122,31,162,0.7)]" : "border border-gray-200 bg-white"}`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`text-lg font-bold tabular-nums ${x.current ? "text-[#AF00E8]" : "text-gray-400"}`}>{x.v}</span>
              <DocChip s={x.s} />
            </div>
            <p className="mt-1 font-semibold text-[#1a1a1a]">{x.t}</p>
            <p className="mt-1 text-[12px] leading-snug text-gray-600">{x.note}</p>
            <p className="mt-2 flex items-center gap-1 text-[11px] text-gray-500"><RiUser3Line aria-hidden="true" className="h-3.5 w-3.5" />{x.who} · timestamped</p>
            {x.current && <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-[#7a1fa2]">Current version</p>}
            {i < VERSIONS.length - 1 && (
              <RiArrowRightSLine aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-white text-[#AF00E8] ring-1 ring-[#AF00E8]/20 lg:block" />
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        Illustrative version history: every revision is kept and attributed, and only the approved release is shown as current. Names and versions are examples.
      </figcaption>
    </figure>
  );
}

/** High-level DMS architecture, showing where metadata, files, index and workflow records live. */
function DmsArchitectureDiagram() {
  const stores = [
    { t: "Metadata database", d: "Document records, versions, permissions, workflow records", Icon: RiDatabase2Line, dark: true },
    { t: "Search index", d: "Extracted text and metadata for fast, permission-filtered search", Icon: RiSearchLine },
    { t: "Secure file storage", d: "Encrypted files and every version, served via short-lived links", Icon: RiFolder3Line },
    { t: "Audit and reporting", d: "Activity history, dashboards and exports", Icon: RiFileChartLine },
  ];
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <div className="flex flex-wrap justify-center gap-1.5">
        {["Staff", "Reviewers", "Approvers", "Administrators", "Integrated systems"].map((r) => <Chip key={r}>{r}</Chip>)}
      </div>
      <Down />
      <Layer title="Web application" text="Upload, browse, search, review and approve in the browser" />
      <Down />
      <Layer title="Authentication and authorisation" text="Single sign-on, roles, departments and document-level permissions" />
      <Down />
      <div className="rounded-2xl bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] p-4 text-center text-white sm:p-5">
        <p className="font-semibold">Document management API</p>
        <p className="mt-1 text-[13px] leading-relaxed text-gray-300">Every request permission-checked: search, preview, download, versions, approvals, links</p>
      </div>
      <Down />
      <Layer
        title="Document processing and workflow services"
        text="Background work kept off the request path"
        chips={["File validation", "Malware scanning", "Preview generation", "Text extraction / OCR", "Search indexing", "Approval routing", "Notifications"]}
      />
      <Down />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stores.map(({ t, d, Icon, dark }) => (
          <li key={t} className={`rounded-2xl p-4 text-center ${dark ? "bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] text-white" : "border border-[#AF00E8]/20 bg-white"}`}>
            <Icon aria-hidden="true" className={`mx-auto h-5 w-5 ${dark ? "text-[#e9c2ff]" : "text-[#AF00E8]"}`} />
            <p className={`mt-1 font-semibold ${dark ? "text-white" : "text-[#1a1a1a]"}`}>{t}</p>
            <p className={`mt-1 text-[12px] leading-snug ${dark ? "text-gray-300" : "text-gray-600"}`}>{d}</p>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {["Backup and recovery", "External integrations"].map((c) => <Chip key={c}>{c}</Chip>)}
      </div>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        Proposed document management system architecture: metadata, file content, the search index and workflow records are stored separately, behind one API that enforces permissions. Not a verified implementation.
      </figcaption>
    </figure>
  );
}

const SEARCH_RESULTS = [
  { t: "Example Policy A", meta: ["Policy", "Finance", "v2.0"], s: "approved" },
  { t: "Sample Procedure B", meta: ["Procedure", "Finance", "v1.2"], s: "review" },
  { t: "Example Guidance E", meta: ["Guidance", "Operations", "v1.0"], s: "approved" },
];

/** Search interface with metadata filters and permission-aware results. */
function DmsSearchWireframe() {
  return (
    <figure className="mt-8">
      <AppFrame url="documents.example">
        <div className="p-4 sm:p-6">
          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-[13px] text-gray-700">
            <RiSearchLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />expenses policy
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <RiFilter3Line aria-hidden="true" className="h-4 w-4 text-gray-500" />
            {["Type: Policy, Procedure", "Department: Finance", "Status: Any", "Updated: This year"].map((f) => <Chip key={f}>{f}</Chip>)}
          </div>
          <ul className="mt-4 divide-y divide-gray-100 rounded-2xl border border-gray-100">
            {SEARCH_RESULTS.map((r) => (
              <li key={r.t} className="p-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <RiFileTextLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
                  <span className="text-[13px] font-semibold text-[#1a1a1a]">{r.t}</span>
                  <DocChip s={r.s} />
                </div>
                <div aria-hidden="true" className="mt-2 space-y-1.5"><Bar w="w-full" /><Bar w="w-2/3" /></div>
                <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] text-gray-500">
                  {r.meta.map((m) => <span key={m} className="rounded bg-[#faf9f7] px-1.5 py-0.5 ring-1 ring-gray-200">{m}</span>)}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-center gap-1.5 text-[12px] text-gray-600">
            <RiLockLine aria-hidden="true" className="h-4 w-4 text-emerald-600" />Results are filtered by your permissions before they are shown; restricted documents never appear.
          </p>
        </div>
      </AppFrame>
      <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-gray-500">
        Illustrative search interface combining keyword search with metadata filters. Documents are fictional placeholders.
      </figcaption>
    </figure>
  );
}

const DMS_INTEGRATIONS_LEFT = [
  { title: "ERP systems", text: "Orders, invoices, supplier documents", Icon: RiStackLine },
  { title: "CRM platforms", text: "Proposals and contracts by client", Icon: RiContactsBookLine },
  { title: "HR software", text: "Restricted employee documents", Icon: RiTeamLine },
  { title: "Accounting systems", text: "Invoices and receipts", Icon: RiBillLine },
];
const DMS_INTEGRATIONS_RIGHT = [
  { title: "Project management", text: "Documents linked to projects", Icon: RiBriefcaseLine },
  { title: "Email", text: "Selected emails and attachments filed", Icon: RiMailLine },
  { title: "E-signature services", text: "Signed copies returned and locked", Icon: RiQuillPenLine },
  { title: "Cloud storage and internal apps", text: "Controlled import and document references", Icon: RiLinksLine },
];

/** Integration hub: business systems reference documents held once in the DMS. */
function DmsIntegrationsDiagram() {
  return (
    <figure className="mt-8 rounded-3xl border border-gray-200 bg-[#faf9f7] p-4 sm:p-6">
      <div className="grid items-center gap-4 lg:grid-cols-[1fr_minmax(0,0.9fr)_1fr]">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">{DMS_INTEGRATIONS_LEFT.map((m) => <ModuleTile key={m.title} {...m} />)}</ul>
        <div className="rounded-3xl bg-gradient-to-br from-[#2a0b3a] to-[#1a0d24] p-5 text-center text-white">
          <RiPlugLine aria-hidden="true" className="mx-auto h-7 w-7 text-[#e9c2ff]" />
          <p className="mt-2 font-semibold">Document management API</p>
          <p className="mt-1 text-[13px] leading-relaxed text-gray-300">One controlled copy of each document, with its versions and permissions. Other systems store references, not copies.</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">{DMS_INTEGRATIONS_RIGHT.map((m) => <ModuleTile key={m.title} {...m} />)}</ul>
      </div>
      <figcaption className="mt-5 text-center text-[13px] leading-relaxed text-gray-500">
        Possible integration architecture: business systems connect through the DMS API using scoped credentials and the same permission rules as people. These are possible integrations, not implemented features.
      </figcaption>
    </figure>
  );
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const found = load(slug);
  if (!found) notFound();
  const { entry, article } = found;
  const path = entryPath(entry);
  const cluster = clusterOf(entry.cluster);
  const longForm = isLongForm(article);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Case Studies", path: BASE },
    { name: article.crumb, path },
  ];
  const sections = article.sections.map((s) => ({ ...s, id: slugify(s.title) }));
  // Related case studies appear only once published (pack section 13); other groups as written.
  const related = article.related
    .map((g) => ({ ...g, links: g.links.filter((l) => isLiveCaseStudyHref(l.href)) }))
    .filter((g) => g.links.length > 0);
  // "Planning X? Discuss Y with us" → title "Planning X?", body "Discuss Y with us."
  const [ctaTitle, ...ctaRest] = article.cta.text.split("? ");
  const faqs = article.faqs ?? [];
  const download = article.download
    ? { ...article.download, fmt: FORMATS[article.download.format ?? "pdf"], size: publicFileSize(article.download.href) }
    : null;
  const tocItems = [
    ...sections.map((s) => ({ href: `#${s.id}`, label: s.toc ?? s.title })),
    ...(faqs.length > 0 ? [{ href: "#faq", label: "FAQs" }] : []),
    { href: "#related-resources", label: "Related resources" },
  ];

  const ld = caseStudyJsonLd({
    path,
    headline: entry.title,
    description: entry.description,
    about: cluster.title,
    datePublished: entry.published,
    dateModified: entry.updated ?? entry.published,
    crumbs,
  });
  if (longForm) {
    const art = ld["@graph"][0];
    ld["@graph"][0] = { ...art, articleSection: "Case Studies", author: art.publisher };
  }

  return (
    <>
      <JsonLd data={ld} />
      {faqs.length > 0 && <JsonLd data={faqPageJsonLd(faqs)} />}

      {/* ───────────── Header ───────────── */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-[#9b1fe0]/15 bg-[#faf9f7]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#AF00E8]/10 blur-3xl" />
        <div className={`${WRAP} relative py-12 lg:py-16`}>
          <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.path }))} schema={false} />
          <div className={article.glance ? "mt-6 grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-12 xl:gap-16" : "mt-6"}>
            <div className="min-w-0 max-w-4xl">
              <ul className="flex flex-wrap gap-2 text-xs font-semibold">
                <li>
                  <Link href={`${BASE}#${entry.cluster}`} className="inline-flex rounded-full bg-white px-3 py-1 text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:ring-[#AF00E8]/50">
                    {cluster.title}
                  </Link>
                </li>
                <li className="inline-flex rounded-full bg-white px-3 py-1 text-gray-700 ring-1 ring-gray-200">Industry: {article.industryLabel}</li>
              </ul>
              <h1
                id="hero-heading"
                className="mt-5 text-[32px] font-bold leading-[38px] text-[#1a1a1a] sm:text-[42px] sm:leading-[48px] xl:text-[50px] xl:leading-[56px]"
                style={SERIF}
              >
                {entry.title}
              </h1>
              <div role="note" className="mt-6 flex gap-3 rounded-2xl border border-[#E3A600]/40 bg-[#fffaeb] p-4 text-sm leading-relaxed text-[#5c4300]">
                <RiInformationLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#b07f00]" />
                <p><strong className="font-semibold">{CLASSIFICATION_LABEL[entry.classification]}.</strong> {article.banner}</p>
              </div>
              {/* Download first, above the intro, so it is visible without scrolling. */}
              {download && (
                <div className="mt-6 flex flex-wrap gap-3">
                  <DownloadButton download={download} />
                  <Link href={article.cta.href} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/30 hover:bg-white">
                    Discuss Your Project<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              )}
              <div className={`mt-6 ${PROSE} lg:text-[17px]`}><Markdown md={article.intro} /></div>
              <p className="mt-6 text-xs text-gray-500">
                Published {formatDate(entry.published)}
                {entry.updated && entry.updated !== entry.published && <> · Updated {formatDate(entry.updated)}</>}
                {longForm && <> · By the ClickMasters team</>}
              </p>
              {article.heroLink && (
                <Link href={article.heroLink.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
                  {article.heroLink.label}<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
                </Link>
              )}
            </div>
            {article.glance && (
              <aside aria-labelledby="glance-heading" className="self-start rounded-3xl border border-[#AF00E8]/15 bg-white p-6 shadow-[0_24px_50px_-34px_rgba(122,31,162,0.5)] lg:sticky lg:top-28 lg:mt-10">
                <h2 id="glance-heading" className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#7a1fa2]">Case study at a glance</h2>
                <dl className="mt-4 divide-y divide-gray-100">
                  {article.glance.map((g) => (
                    <div key={g.label} className="py-3 first:pt-0 last:pb-0">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{g.label}</dt>
                      <dd className="mt-1 text-[15px] leading-snug text-[#1a1a1a]">{g.value}</dd>
                    </div>
                  ))}
                </dl>
                {download && (
                  <div className="mt-5 border-t border-gray-100 pt-5">
                    <DownloadButton download={download} block />
                    <p className="mt-2 text-center text-xs text-gray-500">Free {download.fmt.name} document ({download.size}), no sign-up</p>
                  </div>
                )}
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* ───────────── Section navigation (sticky, below the site header) ───────────── */}
      <nav aria-label="On this page" className="sticky top-[72px] z-40 border-b border-gray-200 bg-white/95 backdrop-blur lg:top-[88px]">
        <div className={`${WRAP} flex items-center gap-4`}>
          <p className="hidden shrink-0 text-xs font-bold uppercase tracking-wider text-gray-500 xl:block">On this page</p>
          <ol className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto py-3 text-[13px] font-medium [scrollbar-width:none]">
            {tocItems.map((t) => (
              <li key={t.href} className="shrink-0">
                <a href={t.href} className="inline-flex rounded-full px-3.5 py-1.5 text-gray-600 ring-1 ring-gray-200 transition-colors hover:bg-[#faf5fd] hover:text-[#7a1fa2] hover:ring-[#AF00E8]/40">
                  {t.label}
                </a>
              </li>
            ))}
          </ol>
          {download && (
            <a href={download.href} download={download.fileName} type={download.fmt.mime} className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-[#AF00E8] px-3.5 py-2 text-[13px] font-semibold text-white hover:bg-[#9100c2] md:inline-flex">
              <download.fmt.Icon aria-hidden="true" className="h-4 w-4" />Download<span className="sr-only"> {download.fmt.name} version of this case study</span>
            </a>
          )}
        </div>
      </nav>

      {/* ───────────── Body: one full-width band per section ───────────── */}
      <article>
        {sections.map((s, i) => {
          const n = String(i + 1).padStart(2, "0");
          const Diagram = s.diagram ? DIAGRAMS[s.diagram] : null;
          const visual = Boolean(s.cards || s.steps || Diagram || s.flows);
          const highlight = s.variant === "highlight";
          const band = highlight
            ? "bg-gradient-to-b from-[#faf5fd] to-white"
            : i % 2 === 0 ? "bg-white" : "bg-[#faf9f7]";
          // Cards, steps, diagrams and closing text, shown full width under the intro.
          const visuals = (
            <>
              {s.cards && <Cards cards={s.cards} tone={s.tone} />}
              {s.steps && <Steps steps={s.steps} />}
              {Diagram && <div className="mx-auto max-w-5xl"><Diagram /></div>}
              {s.flows && <Flows flows={s.flows} caption={s.flowCaption} />}
              {s.after && <div className={`mx-auto mt-10 max-w-4xl ${PROSE}`}><Markdown md={s.after} /></div>}
            </>
          );
          const heading = (
            <>
              <Eyebrow n={n}>{s.toc ?? s.title}</Eyebrow>
              <h2 id={`${s.id}-heading`} className={H2} style={SERIF}>{s.title}</h2>
            </>
          );
          return (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-heading`}
              className={`scroll-mt-40 border-b border-gray-100 py-16 lg:scroll-mt-44 lg:py-24 ${band}`}
            >
              <div className={WRAP}>
                {highlight ? (
                  // Summary-style sections: one wide card with the title beside the text, then any visuals.
                  <>
                  <div className="grid gap-8 rounded-[32px] border border-[#AF00E8]/15 bg-white p-7 shadow-[0_30px_70px_-50px_rgba(122,31,162,0.6)] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
                    <div className="lg:col-span-4">{heading}</div>
                    <div className={`${PROSE} lg:col-span-8 lg:text-[17px]`}><Markdown md={s.md} /></div>
                  </div>
                  {visual ? visuals : s.after && <div className={`mx-auto mt-10 max-w-4xl ${PROSE}`}><Markdown md={s.after} /></div>}
                  </>
                ) : visual ? (
                  // Sections with cards, steps or diagrams: intro on top, visuals full width.
                  <>
                    <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                      <div className="lg:col-span-5">{heading}</div>
                      <div className={`${PROSE} lg:col-span-7 lg:pt-9`}><Markdown md={s.md} /></div>
                    </div>
                    {visuals}
                  </>
                ) : (
                  // Text, lists and tables: title column beside a readable text column.
                  <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-4"><div className="lg:sticky lg:top-44">{heading}</div></div>
                    <div className={`${PROSE} lg:col-span-8`}>
                      <Markdown md={s.md} />
                      {s.after && <div className="mt-8"><Markdown md={s.after} /></div>}
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}

        {faqs.length > 0 && (
          <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-40 border-b border-gray-100 bg-white py-16 lg:scroll-mt-44 lg:py-24">
            <div className={`${WRAP} grid gap-10 lg:grid-cols-12 lg:gap-12`}>
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-44">
                  <Eyebrow>FAQs</Eyebrow>
                  <h2 id="faq-heading" className={H2} style={SERIF}>Frequently Asked Questions</h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-gray-600">Short answers to the questions businesses ask most about this kind of project.</p>
                  <Link href={article.cta.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
                    Ask us a question<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              {/* Native <details>: every answer is in the server HTML, no JavaScript needed. */}
              <div className="space-y-3 lg:col-span-8">
                {faqs.map((f, i) => (
                  <details key={f.q} className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_12px_30px_-26px_rgba(122,31,162,0.5)] open:border-[#AF00E8]/30 sm:p-6" open={i === 0}>
                    <summary className="faq-summary">
                      <h3 className="faq-q">{f.q}</h3>
                      <span aria-hidden="true" className="faq-toggle"><RiAddLine className="h-4 w-4" /></span>
                    </summary>
                    <div className={`mt-3 pr-10 ${PROSE}`}>{f.a.map((p) => <p key={p.slice(0, 32)}><Inline text={p} /></p>)}</div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {download && (
          <section aria-labelledby="download-heading" className="bg-[#faf9f7] py-16 lg:py-20">
            <div className={WRAP}>
              <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2a0b3a] via-[#3d0f57] to-[#1a0d24] p-8 text-white sm:p-12">
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#AF00E8]/30 blur-3xl" />
                <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex gap-5">
                    <span aria-hidden="true" className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#e9c2ff] ring-1 ring-white/15 sm:flex">
                      <download.fmt.Icon className="h-7 w-7" />
                    </span>
                    <div>
                      <h2 id="download-heading" className="text-[26px] font-bold leading-tight sm:text-[32px]" style={SERIF}>Save or share this case study</h2>
                      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-gray-300">{download.text}</p>
                      <p className="mt-2 text-xs text-gray-400">Free {download.fmt.name} document ({download.size}), no sign-up</p>
                    </div>
                  </div>
                  <div className="shrink-0"><DownloadButton download={download} light /></div>
                </div>
              </div>
            </div>
          </section>
        )}

        <section id="related-resources" aria-labelledby="related-heading" className="scroll-mt-40 bg-white py-16 lg:scroll-mt-44 lg:py-24">
          <div className={WRAP}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>Keep exploring</Eyebrow>
                <h2 id="related-heading" className={H2} style={SERIF}>Related resources</h2>
              </div>
              <Link href={BASE} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
                All case studies and use cases<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((g) => (
                <div key={g.label} className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#7a1fa2]">{g.label}</h3>
                  <ul className="mt-4 space-y-1">
                    {g.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="group flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium leading-snug text-[#1a1a1a] hover:bg-white hover:text-[#7a1fa2]">
                          {l.label}
                          <RiArrowRightLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8] transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </article>

      <FinalCta
        title={ctaRest.length ? `${ctaTitle}?` : ctaTitle}
        body={{ text: ctaRest.length ? `${ctaRest.join("? ")}.` : "Tell us what you are planning." }}
        primaryCta={{ label: "Discuss Your Project", href: article.cta.href }}
        secondaryCta={{ label: "More Case Studies", href: BASE }}
      />
    </>
  );
}
