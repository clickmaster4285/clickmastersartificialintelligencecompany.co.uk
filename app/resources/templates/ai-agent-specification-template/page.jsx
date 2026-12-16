// /resources/templates/ai-agent-specification-template
// Dedicated, long-form page for the AI agent specification template (Dec 2026 SEO task, British English).
// A static segment takes precedence over ../[slug], which skips this slug. Word download uses the
// shared DownloadLink; the PDF is a plain download link. Copy lives in ./content.ts.
import Link from "next/link";
import {
  RiArrowRightLine, RiArrowRightUpLine, RiCheckLine, RiCloseLine, RiDownload2Line, RiFileTextLine, RiFileWord2Line,
} from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import { WRAP, SectionHeading, BODY_LINK } from "../../../Components/ServicePageUI";
import { FaqSection, FinalCta, faqPageJsonLd } from "../../../Components/ServicePageSections";
import { absoluteUrl, detailPageMetadata, templateJsonLd } from "../../../lib/site";
import { DownloadLink, TemplateCover } from "../_components/TemplateParts";
import { FILES_BASE, FORMATS, TEMPLATES_BASE, TEMPLATES_UPDATED, findTemplate, templatePath } from "../_data/templates";
import { fileSize } from "../_lib/files";
import {
  AGENT_SEO, AUDIENCES, COVERS, EXAMPLES, FAQS, FILE_PARTS, GUARDRAILS, MISTAKES, PDF_FILE, RELATED, SECTIONS, SERVICES,
  STEPS, TOC, TOOL_ROWS,
} from "./content";

const SLUG = "ai-agent-specification-template";
const t = findTemplate(SLUG);
const PATH = templatePath(t);
const PDF_HREF = `${FILES_BASE}/${PDF_FILE}`;

export const metadata = detailPageMetadata({
  path: PATH, title: AGENT_SEO.title, description: AGENT_SEO.description, ogTitle: AGENT_SEO.ogTitle,
});

const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const SECTION = "scroll-mt-24 py-14 lg:py-20";
const ALT = "border-y border-gray-100 bg-[#faf9f7]";
const BTN_PRIMARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#AF00E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b1fe0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";
const BTN_SECONDARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#AF00E8]/30 bg-white px-6 py-3 text-sm font-semibold text-[#7a1fa2] hover:border-[#AF00E8]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";

function PdfLink({ className, children }) {
  return (
    <a href={PDF_HREF} download type="application/pdf" className={className}>
      <RiDownload2Line aria-hidden="true" className="h-4 w-4" />
      {children}
    </a>
  );
}

function Tick({ children }) {
  return (
    <li className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
      <span>{children}</span>
    </li>
  );
}

function Compare({ id, eyebrow, title, left, right, children }) {
  return (
    <div className={WRAP}>
      <div className="max-w-3xl">
        <SectionHeading id={id} eyebrow={eyebrow}>{title}</SectionHeading>
        {children}
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {[left, right].map((col) => (
          <div key={col.title} className="rounded-3xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-bold text-[#1a1a1a]">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">{col.items.map((i) => <Tick key={i}>{i}</Tick>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AiAgentSpecificationTemplatePage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const pdfSize = fileSize(PDF_FILE);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: AGENT_SEO.h1, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: AGENT_SEO.description, encodingFormat: format.mime,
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
        name: `${AGENT_SEO.title} | ClickMasters`,
        description: AGENT_SEO.description,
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
              AI &amp; Automation Templates
            </Link>
            <h1 id="hero-heading" className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[46px] sm:leading-[52px]" style={{ fontFamily: "Garamond, serif" }}>
              {AGENT_SEO.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              An AI agent does more than answer: it works through steps and uses tools that can read or change data in your
              systems. That makes it essential to agree, before anything is built, exactly what the agent is responsible for, which
              tools it may use, what needs a person’s approval and what it should do when something goes wrong. This AI agent
              specification template gives product owners, AI engineers, developers and business stakeholders one document to agree
              those boundaries.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
              It covers behaviour, a per-tool permissions table, autonomy level, workflow, guardrails, escalation, failure handling,
              logging and ten test scenarios, with a worked example.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Template (Word)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <PdfLink className={BTN_SECONDARY}>
                Download PDF<span className="sr-only"> version of the AI agent specification template, {pdfSize}</span>
              </PdfLink>
            </div>
            <p className="mt-4 text-xs text-gray-500">
              Word (.docx, {size}, editable) or PDF ({pdfSize}, read and print) · Free, no sign-up · Commercial use allowed (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-[#7a1fa2]">licence</Link>)
            </p>
          </div>

          <figure className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <div className="relative aspect-[16/10]">
              <TemplateCover template={t} sizes="(min-width: 1024px) 380px, 90vw" priority />
            </div>
            <figcaption className="space-y-3 p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#1a1a1a]">
                <RiFileWord2Line aria-hidden="true" className="h-5 w-5 text-[#AF00E8]" />
                What’s in the file
              </p>
              <ul className="grid grid-cols-3 gap-2 text-center">
                {[["17", "sections"], ["10", "test scenarios"], ["3", "autonomy levels"]].map(([n, l]) => (
                  <li key={l} className="rounded-xl bg-[#faf5fd] px-2 py-2">
                    <span className="block text-lg font-bold text-[#7a1fa2]">{n}</span>
                    <span className="text-[11px] text-gray-600">{l}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500">Version 2.0 (UK edition), December 2026. 9 pages. Opens in {format.opensIn.replace(/\.$/, "")}.</p>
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
      <section id="what-is" aria-labelledby="what-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <SectionHeading id="what-heading" eyebrow="The basics">What Is an AI Agent Specification?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              An AI agent specification documents the intended purpose, responsibilities, behaviour, operating environment and
              constraints of one AI agent. It is an AI agent design specification and planning document in one: the reference that
              engineers build from, testers test against and approvers sign off.
            </p>
            <p className={`mt-4 ${P}`}>
              It is narrower than an AI project requirements document, which covers a whole project’s business, data and system
              requirements, and much broader than a system prompt, which is only the instructions given to the model. Both
              differences are explained further down the page.
            </p>
            <p className={`mt-4 ${P}`}>
              Teams sometimes look for an AI agent template, an AI agent development template or a list of AI agent requirements;
              in practice they need the same thing: a behaviour specification, a workflow specification and a clear record of tools
              and permissions. The more autonomous the agent, the more detailed these autonomous AI agent requirements need to be,
              and the more closely they should link to your architecture documentation.
            </p>
          </div>
          <div className="rounded-3xl border border-gray-200 bg-white p-6">
            <h3 className="font-bold text-[#1a1a1a]">An agent specification typically covers</h3>
            <ul className="mt-4 space-y-2.5">{COVERS.map((c) => <Tick key={c}>{c}</Tick>)}</ul>
          </div>
        </div>
      </section>

      {/* ───────────── Include ───────────── */}
      <section id="include" aria-labelledby="include-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="include-heading" eyebrow="Specification sections">What Should an AI Agent Specification Include?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The nine sections below are generally recommended for specifying an agent. Each card shows where the downloadable
              template covers it; all nine are included, though you should drop or shorten parts that do not apply to your agent.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SECTIONS.map((c) => (
              <article key={c.title} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="flex items-center gap-3 text-lg font-bold text-[#1a1a1a]">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-sm text-[#7a1fa2] ring-1 ring-[#AF00E8]/25">{c.n}</span>
                  {c.title}
                </h3>
                <ul className="mt-3 flex-1 space-y-2">{c.items.map((i) => <Tick key={i}>{i}</Tick>)}</ul>
                <p className="mt-4 rounded-xl bg-[#faf5fd] px-3 py-2 text-xs text-[#7a1fa2]"><strong>In the template:</strong> {c.inFile}</p>
              </article>
            ))}
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            The template does not configure or deploy an agent, include ready-made prompts or code, or connect to any platform. It is
            a design document to complete and review.
          </p>
        </div>
      </section>

      {/* ───────────── Create ───────────── */}
      <section id="create" aria-labelledby="create-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="create-heading" eyebrow="Step by step">How to Create an AI Agent Specification</SectionHeading>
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
            <div className="rounded-3xl border border-[#f5c08a] bg-[#fff7ed] p-6">
              <h3 className="text-lg font-bold text-[#1a1a1a]">Do you need an agent?</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Many tasks are better served by a fixed workflow or an assistant that only answers questions. Use an agent when the
                steps genuinely vary; deciding that is part of{" "}
                <Link href="/services/ai-services/ai-consulting-strategy" className={BODY_LINK}>AI consulting and strategy</Link> work.
              </p>
            </div>
            <div className="rounded-3xl bg-[#1a1022] p-6 text-white">
              <p className="text-sm font-semibold">Follows these steps in order</p>
              <p className="mt-2 text-sm text-gray-300">Definition, tools, controls, then evaluation and approval.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Template<span className="sr-only"> (Word, {size})</span>
              </DownloadLink>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── Examples ───────────── */}
      <section id="examples" aria-labelledby="examples-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="examples-heading" eyebrow="Worked examples">AI Agent Specification Examples</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Five short examples. They show that most agents need narrow tools and human approval rather than broad autonomy.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {EXAMPLES.map((e) => (
              <article key={e.label} className="rounded-3xl border border-gray-200 bg-white p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">{e.label}</h3>
                </div>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {[["Objective", e.objective], ["Users", e.users], ["Information", e.info], ["Tool access", e.tools], ["Outputs", e.outputs], ["Human approval", e.approval], ["Limitations", e.limits]].map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-semibold text-[#1a1a1a]">{k}</dt>
                      <dd className="text-gray-700">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Tools ───────────── */}
      <section id="tools" aria-labelledby="tools-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="tools-heading" eyebrow="Least privilege">AI Agent Tools, Permissions and Integrations</SectionHeading>
            <p className={`mt-6 ${P}`}>
              For every tool, the specification should say what it is for, what data it can reach, whether it only reads or can
              change data, whether a person must approve its use, what limits apply and how a failed call is handled. Give each tool
              the least access it needs: if the agent should never do something, remove the tool rather than relying on an
              instruction.
            </p>
          </div>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 bg-white" tabIndex={0} role="region" aria-label="Tool permissions">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <caption className="sr-only">Tool permissions for a customer support agent</caption>
              <thead>
                <tr className="bg-[#faf5fd] text-[#1a1a1a]">
                  {["Tool", "Purpose", "Data it can access", "Read or write", "Approval", "If it fails"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {TOOL_ROWS.map((row) => (
                  <tr key={row[0]} className="border-t border-gray-100 align-top">
                    <th scope="row" className="px-4 py-3 font-mono text-[13px] font-semibold text-gray-900">{row[0]}</th>
                    {row.slice(1).map((cell, i) => <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-gray-500">Example for a customer support agent.</p>
          <p className={`mt-6 max-w-3xl ${P}`}>
            The specification records what the agent may do with each tool. The interfaces themselves, such as endpoints,
            parameters and error codes, belong in separate{" "}
            <Link href="/resources/templates/api-documentation-template" className={BODY_LINK}>API documentation</Link>, and how
            the agent fits into the wider system belongs in a{" "}
            <Link href="/resources/templates/software-architecture-document-template" className={BODY_LINK}>software architecture document</Link>.
          </p>
        </div>
      </section>

      {/* ───────────── Guardrails ───────────── */}
      <section id="guardrails" aria-labelledby="guard-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="guard-heading" eyebrow="AI agent guardrails">AI Agent Guardrails and Human Oversight</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Agents can misread instructions, act on bad data or be manipulated by text hidden in documents and emails (prompt
              injection), so their behaviour must be bounded. Guardrails should reflect the real risk: an agent that drafts internal
              notes needs fewer controls than one that sends payments. A written specification does not make an agent safe by
              itself; each control has to be implemented and tested.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GUARDRAILS.map((g) => (
              <li key={g.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{g.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{g.text}</p>
              </li>
            ))}
            <li className="rounded-2xl bg-[#1a1022] p-5 text-white">
              <h3 className="font-bold">Autonomy levels in the template</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">Suggest, Approve, or Act with limits, chosen per agent, with evidence required before moving up a level.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* ───────────── vs requirements ───────────── */}
      <section id="vs-requirements" aria-labelledby="vsreq-heading" className={SECTION}>
        <Compare
          id="vsreq-heading"
          eyebrow="Two documents, one project"
          title="AI Agent Specification vs AI Project Requirements"
          left={{ title: "AI project requirements", items: ["Whole project or system", "Business problem, users and why AI", "Data, integrations and non-functional requirements", "Governance, evaluation, pilot and running costs"] }}
          right={{ title: "AI agent specification", items: ["One agent", "Its role, tasks and behaviour", "Its tools, permissions and autonomy level", "Its workflow, guardrails, escalation and test scenarios"] }}
        >
          <p className={`mt-6 ${P}`}>
            In a larger implementation the two work together: the{" "}
            <Link href="/resources/templates/ai-project-requirements-template" className={BODY_LINK}>AI project requirements template</Link>{" "}
            sets the overall objectives, data and acceptance criteria, and an agent specification is written for each agent within
            that system.
          </p>
        </Compare>
      </section>

      {/* ───────────── vs prompt ───────────── */}
      <section id="vs-prompt" aria-labelledby="vsprompt-heading" className={`${SECTION} ${ALT}`}>
        <Compare
          id="vsprompt-heading"
          eyebrow="Instructions vs design"
          title="AI Agent Specification vs System Prompt"
          left={{ title: "System prompt", items: ["Instructions that guide the model’s behaviour", "Role, tone and rules in natural language", "Can be ignored or overridden in some situations", "One of several controls"] }}
          right={{ title: "Agent specification", items: ["A design and implementation document", "Informs the prompt, tool configuration and workflow", "Defines access controls, approvals and limits enforced outside the model", "Sets tests and monitoring to check behaviour"] }}
        >
          <p className={`mt-6 ${P}`}>
            Section 3 of the template, Instructions and behaviour, is the natural source for an AI agent system prompt. The rest of
            the specification covers what a prompt cannot guarantee on its own.
          </p>
        </Compare>
      </section>

      {/* ───────────── Mistakes ───────────── */}
      <section id="mistakes" aria-labelledby="mistakes-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common Mistakes When Specifying AI Agents</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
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
      <section aria-labelledby="who-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use an AI Agent Specification Template?</SectionHeading>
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
      <section id="download" aria-labelledby="download-heading" className="scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#AF00E8]/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <div>
              <h2 id="download-heading" className="text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[48px]" style={{ fontFamily: "Garamond, serif" }}>
                Download the AI Agent Specification Template
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                A 9-page Word document with guidance notes in each section, for one agent per copy. The PDF has the same content for
                reading and printing.
              </p>
              <dl className="mt-6 space-y-3 text-sm">
                {FILE_PARTS.map((w) => (
                  <div key={w.name} className="flex gap-2.5">
                    <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
                    <div><dt className="inline font-semibold text-white">{w.name}: </dt><dd className="inline text-gray-300">{w.text}</dd></div>
                  </div>
                ))}
              </dl>
            </div>
            <div className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-8">
              <p className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiFileWord2Line aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="min-w-0 text-sm"><span className="block break-all font-semibold">{t.file}</span><span className="text-gray-400">{format.label} · {size} · editable</span></span>
              </p>
              <DownloadLink template={t} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download Word Template<span className="sr-only">, {size}</span>
              </DownloadLink>
              <p className="flex items-center gap-3 pt-2">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiFileTextLine aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="min-w-0 text-sm"><span className="block break-all font-semibold">{PDF_FILE}</span><span className="text-gray-400">PDF (.pdf) · {pdfSize} · for reading and printing</span></span>
              </p>
              <PdfLink className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download PDF<span className="sr-only">, {pdfSize}</span>
              </PdfLink>
              <p className="text-xs leading-relaxed text-gray-400">
                Files download directly. Free, no sign-up or email required. Free to use and adapt, including commercially (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-white">licence</Link>).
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
            <SectionHeading id="help-heading" eyebrow="From specification to agent">Building the Agent</SectionHeading>
            <p className={`mt-6 ${P}`}>
              When the specification is agreed, ClickMasters can help build and test the agent through its{" "}
              <Link href="/services/ai-services/ai-agent-development" className={BODY_LINK}>AI agent development</Link> and{" "}
              <Link href="/services/ai-services/ai-automation" className={BODY_LINK}>AI automation</Link> services.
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
        intro="Short answers to common questions about specifying AI agents and this template."
        faqs={FAQS}
      />

      <FinalCta
        title="Planning an AI Agent"
        titleAccent="for Your Business?"
        body={{ text: "Share what you want the agent to do, and our [[link]] team can help you scope its tools, controls and tests before anything is built.", link: { anchor: "AI agent development", href: "/services/ai-services/ai-agent-development" } }}
        primaryCta={{ label: "Discuss Your Agent", href: "/contact" }}
        secondaryCta={{ label: "More Free Templates", href: TEMPLATES_BASE }}
      />

      <div className="sticky bottom-0 z-30 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="grid grid-cols-2 gap-2">
          <DownloadLink template={t} className={`${BTN_PRIMARY} w-full px-3`}>
            Word<span className="text-white/80"> · {size}</span>
          </DownloadLink>
          <PdfLink className={`${BTN_SECONDARY} w-full px-3`}>
            PDF<span className="text-[#7a1fa2]/70"> · {pdfSize}</span>
          </PdfLink>
        </div>
      </div>
    </>
  );
}
