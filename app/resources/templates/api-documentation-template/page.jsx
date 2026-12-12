// /resources/templates/api-documentation-template
// Dedicated, long-form page for the API documentation template (Dec 2026 SEO task, British
// English). A static segment takes precedence over ../[slug], which skips this slug. The Markdown
// download comes from the shared template data (DownloadLink); the PDF is the same Markdown
// rendered for reading. Examples use the reserved example.com domain. Copy lives in ./content.ts.
import Link from "next/link";
import {
  RiArrowRightLine, RiArrowRightUpLine, RiCheckLine, RiCodeSSlashLine, RiDownload2Line, RiFileTextLine,
} from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import { WRAP, SectionHeading, BODY_LINK } from "../../../Components/ServicePageUI";
import { ComparisonTable, FaqSection, FinalCta, faqPageJsonLd } from "../../../Components/ServicePageSections";
import { absoluteUrl, detailPageMetadata, templateJsonLd } from "../../../lib/site";
import { DownloadLink, TemplateCover } from "../_components/TemplateParts";
import { FILES_BASE, FORMATS, TEMPLATES_BASE, TEMPLATES_UPDATED, findTemplate, templatePath } from "../_data/templates";
import { fileSize } from "../_lib/files";
import {
  API_SEO, AUDIENCES, AUTH_METHODS, COMPONENTS, DOCS_VS_SPEC, ENDPOINT_EXAMPLE, ERROR_EXAMPLE, EXTRAS, FAQS,
  FIELD_ROWS, METHODS, PDF_FILE, PRACTICES, RELATED, REQUEST_EXAMPLE, RESPONSE_EXAMPLE, SERVICES, STATUS_ROWS,
  STEPS, TOC, USE_STEPS,
} from "./content";

const SLUG = "api-documentation-template";
const t = findTemplate(SLUG);
const PATH = templatePath(t);
const PDF_HREF = `${FILES_BASE}/${PDF_FILE}`;

export const metadata = detailPageMetadata({
  path: PATH, title: API_SEO.title, description: API_SEO.description, ogTitle: API_SEO.ogTitle,
});

const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const H3 = "text-lg font-bold text-[#1a1a1a]";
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

function Check({ children, tone = "text-[#AF00E8]" }) {
  return (
    <li className="flex gap-2.5 text-[15px] leading-relaxed text-gray-700">
      <RiCheckLine aria-hidden="true" className={`mt-1 h-4 w-4 shrink-0 ${tone}`} />
      <span>{children}</span>
    </li>
  );
}

/** Labelled code example. The label says what it is. */
function Code({ label, children }) {
  return (
    <figure className="mt-5 min-w-0 max-w-full overflow-hidden rounded-2xl bg-[#1e1b2e] ring-1 ring-black/10">
      <figcaption className="border-b border-white/10 px-4 py-2 text-xs font-semibold text-[#e9c2ff]">{label}</figcaption>
      <pre className="overflow-x-auto px-4 py-3 text-[13px] leading-relaxed text-[#f3e8ff]" tabIndex={0}><code>{children}</code></pre>
    </figure>
  );
}

function DataTable({ caption, headers, rows, minWidth = "min-w-[640px]", mono = false }) {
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
                ? <th key={i} scope="row" className={`px-4 py-3 font-semibold text-gray-900 ${mono ? "whitespace-nowrap font-mono text-[13px]" : ""}`}>{cell}</th>
                : <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ApiTemplatePage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const pdfSize = fileSize(PDF_FILE);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: t.title, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: API_SEO.description, encodingFormat: format.mime,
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
        name: `${API_SEO.title} | ClickMasters`,
        description: API_SEO.description,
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
              API Documentation Template
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              API documentation is the guide developers use to connect one system to another. It explains what an API does, how to
              authenticate, which endpoints exist, what to send in each request and what comes back, including errors. When it is
              clear and complete, internal teams and external integration partners can build against the API without guesswork or a
              stream of support questions.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
              This REST API documentation template gives every API the same structure in 15 sections, with a fully worked example
              API, valid JSON examples and a blank endpoint block to copy.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Template (Markdown)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <PdfLink className={BTN_SECONDARY}>
                Download PDF<span className="sr-only"> version of the API documentation template, {pdfSize}</span>
              </PdfLink>
            </div>
            <a href="#included" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7a1fa2] hover:text-[#AF00E8]">
              See what’s included<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
            </a>
            <p className="mt-3 text-xs text-gray-500">
              Markdown (.md, {size}, editable) or PDF ({pdfSize}, read and print) · Free, no sign-up · Commercial use allowed (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-[#7a1fa2]">licence</Link>)
            </p>
          </div>

          <figure className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <div className="relative aspect-[16/10]">
              <TemplateCover template={t} sizes="(min-width: 1024px) 380px, 90vw" priority />
            </div>
            <figcaption className="space-y-3 p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#1a1a1a]">
                <RiCodeSSlashLine aria-hidden="true" className="h-5 w-5 text-[#AF00E8]" />
                What’s in the file
              </p>
              <ul className="grid grid-cols-3 gap-2 text-center">
                {[["15", "sections"], ["5", "worked endpoints"], ["13", "status codes"]].map(([n, l]) => (
                  <li key={l} className="rounded-xl bg-[#faf5fd] px-2 py-2">
                    <span className="block text-lg font-bold text-[#7a1fa2]">{n}</span>
                    <span className="text-[11px] text-gray-600">{l}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500">Version 2.0 (UK edition), December 2026. Edit in any text editor; renders as formatted text on GitHub and GitLab.</p>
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

      {/* ───────────── What is it ───────────── */}
      <section id="what-is" aria-labelledby="what-is-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div className="max-w-3xl">
            <SectionHeading id="what-is-heading" eyebrow="The basics">What Is API Documentation?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              API documentation is the technical reference that describes how developers interact with an API. It sets out the API’s
              purpose and capabilities, the endpoints available and the HTTP methods each supports, the parameters a request can
              take, how to authenticate, the structure of requests and responses, the status codes and error responses that may come
              back, and any integration requirements such as rate limits or webhooks.
            </p>
            <p className={`mt-4 ${P}`}>
              Good API reference documentation answers a developer’s questions in the order they arise: what can I do, how do I get
              access, what do I send, what will I get back and what do I do when something goes wrong?
            </p>
          </div>
          <aside className="self-start rounded-3xl border border-gray-200 bg-[#faf9f7] p-6">
            <h3 className={H3}>Documentation vs implementation code</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              The implementation code is what the API actually does; the documentation is the promise it makes to its consumers.
              Developers integrating with an API should never need to read its source code. Where behaviour and documentation
              differ, integrations break, which is why the documentation should be updated in the same change as the code.
            </p>
          </aside>
        </div>
      </section>

      {/* ───────────── What's included ───────────── */}
      <section id="included" aria-labelledby="included-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="included-heading" eyebrow="Inside the template">What Is Included in This API Documentation Template?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The file is a Markdown document, designed to live in your code repository. Every item below is a real section of it;
              the right-hand column shows where. The worked examples describe a sample orders API on the reserved example.com
              domain, to be replaced with your own.
            </p>
          </div>
          <DataTable
            caption="API documentation template contents and their location in the Markdown file"
            headers={["What it covers", "What it is for", "Where it is in the template"]}
            rows={COMPONENTS.map((c) => [c.name, c.use, c.where])}
            minWidth="min-w-[760px]"
          />
          <div className="mt-8 rounded-2xl bg-white p-6 ring-1 ring-gray-200">
            <h3 className={H3}>Also in the file</h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {EXTRAS.map((x) => <Check key={x}>{x}</Check>)}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── How to write ───────────── */}
      <section id="how-to-write" aria-labelledby="how-to-write-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="how-to-write-heading" eyebrow="Step by step">How to Write API Documentation Step by Step</SectionHeading>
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
              <p className="text-sm font-semibold">Follow along in the template</p>
              <p className="mt-2 text-sm text-gray-300">Each step has its own section in the Markdown file.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Template<span className="sr-only"> (Markdown, {size})</span>
              </DownloadLink>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className={H3}>Designing the API too?</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Documentation is easier when the design is consistent. Our <Link href="/resources/guides/rest-api-design-guide" className={BODY_LINK}>REST API design guide</Link> covers
                naming, versioning and error design.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── Endpoints, methods, parameters ───────────── */}
      <section id="endpoints" aria-labelledby="endpoints-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="endpoints-heading" eyebrow="Core concepts">Understanding API Endpoints, HTTP Methods and Parameters</SectionHeading>
            <p className={`mt-6 ${P}`}>
              An endpoint is a combination of an HTTP method and a path. The path identifies a resource, such as a customer or an
              order; the method says what to do with it. Documenting both together, for example <code className="rounded bg-white px-1.5 py-0.5 font-mono text-sm">PATCH /orders/{"{order_id}"}</code>, removes ambiguity.
            </p>
          </div>
          <DataTable caption="HTTP methods with their use and an example" headers={["Method", "Use", "Example", "Behaviour"]} rows={METHODS} mono minWidth="min-w-[680px]" />
          <div className="mt-10 grid gap-8 lg:grid-cols-2 [&>*]:min-w-0">
            <div>
              <h3 className={H3}>Types of parameter</h3>
              <ul className="mt-4 space-y-3">
                <Check><strong className="font-semibold text-[#1a1a1a]">Path parameters</strong> identify a specific resource, e.g. the customer ID in <code className="break-all font-mono text-sm">/customers/{"{customer_id}"}/orders</code>.</Check>
                <Check><strong className="font-semibold text-[#1a1a1a]">Query parameters</strong> filter, sort or page a list, e.g. <code className="break-all font-mono text-sm">?status=open&amp;limit=10</code>.</Check>
                <Check><strong className="font-semibold text-[#1a1a1a]">Headers</strong> carry metadata such as credentials (<code className="break-all font-mono text-sm">Authorization</code>), formats (<code className="break-all font-mono text-sm">Accept</code>) and idempotency keys.</Check>
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">For each parameter, document its type, whether it is required, allowed values and the default.</p>
            </div>
            <div>
              <Code label="Example: sample API on the reserved example.com domain">{ENDPOINT_EXAMPLE}</Code>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Requests and responses ───────────── */}
      <section id="requests" aria-labelledby="requests-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="requests-heading" eyebrow="Payloads">API Request and Response Documentation</SectionHeading>
            <p className={`mt-6 ${P}`}>
              For every request, document the headers it needs, the JSON body, which fields are required or optional, each field’s
              data type and the validation rules the API applies. For every response, show the status code, any important headers
              (such as <code className="break-all font-mono text-sm">Location</code> after a create) and a realistic body. A field table plus a
              complete example works better than either alone.
            </p>
          </div>
          <DataTable caption="Example request field table" headers={["Field", "Type", "Required", "Validation"]} rows={FIELD_ROWS} mono minWidth="min-w-[620px]" />
          <div className="grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
            <Code label="Example request body: POST /orders (sample data)">{REQUEST_EXAMPLE}</Code>
            <Code label="Example response: 201 Created (sample data)">{RESPONSE_EXAMPLE}</Code>
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            The template’s endpoint section includes full field tables and examples for list, retrieve, create, update and cancel
            operations, so you can copy the pattern for each of your own endpoints.
          </p>
        </div>
      </section>

      {/* ───────────── Authentication ───────────── */}
      <section id="auth" aria-labelledby="auth-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div>
            <SectionHeading id="auth-heading" eyebrow="Access">API Authentication and Security Documentation</SectionHeading>
            <p className={`mt-6 max-w-3xl ${P}`}>
              Authentication is where most integrations stall, so it deserves the clearest section of the documentation. Explain
              each of the following that applies to your API:
            </p>
            <ul className="mt-6 space-y-3">
              {AUTH_METHODS.map((a) => <Check key={a.term}><strong className="font-semibold text-[#1a1a1a]">{a.term}</strong> {a.text}</Check>)}
            </ul>
          </div>
          <aside className="self-start rounded-3xl border border-[#E3A600]/30 bg-[#fffaeb] p-6">
            <h3 className={H3}>Never publish real credentials</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              Use placeholders such as <code className="font-mono">&lt;access-token&gt;</code> or environment variables such as{" "}
              <code className="font-mono">$ACCESS_TOKEN</code> in every example. The template follows this rule throughout, and its
              security section covers secret storage, least-privilege scopes and webhook signature verification.
            </p>
          </aside>
        </div>
      </section>

      {/* ───────────── Errors ───────────── */}
      <section id="errors" aria-labelledby="errors-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="errors-heading" eyebrow="Troubleshooting">API Error Handling and HTTP Status Codes</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Status codes tell a client what kind of outcome it received; the error body tells it what to fix. When every endpoint
              returns errors in the same format, developers can write one error handler and troubleshoot quickly. The template uses
              the Problem Details format (RFC 9457) and includes a request ID to quote to support.
            </p>
          </div>
          <DataTable caption="Common HTTP status codes and their meaning" headers={["Status", "Class", "Meaning"]} rows={STATUS_ROWS} mono minWidth="min-w-[620px]" />
          <div className="max-w-3xl">
            <Code label="Example error response: 422, Problem Details format">{ERROR_EXAMPLE}</Code>
          </div>
        </div>
      </section>

      {/* ───────────── Docs vs spec ───────────── */}
      <section id="docs-vs-spec" aria-labelledby="compare-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="compare-heading" eyebrow="Comparison">REST API Documentation vs API Specification</SectionHeading>
            <p className={`mt-6 ${P}`}>
              OpenAPI is a widely used format for describing HTTP APIs in YAML or JSON. An OpenAPI description can generate
              reference pages, client libraries, mock servers and tests. It is excellent for precise detail, but it is not a
              substitute for explanation. This template is a Markdown document, not an OpenAPI file; it is designed to sit alongside
              one, holding the getting-started guidance, conventions, workflows and policies.
            </p>
          </div>
          <div className="mt-8">
            <ComparisonTable
              labelledBy="compare-heading"
              headers={[{ label: "Aspect" }, { label: "API documentation", dot: "#AF00E8" }, { label: "API specification (e.g., OpenAPI)", dot: "#0F9F94" }]}
              rows={DOCS_VS_SPEC}
              minWidth="min-w-[820px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── Best practices ───────────── */}
      <section id="best-practices" aria-labelledby="practices-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="practices-heading" eyebrow="Quality">Best Practices for Maintaining API Documentation</SectionHeading>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {PRACTICES.map((p) => <Check key={p}>{p}</Check>)}
          </ul>
          <p className={`mt-6 max-w-3xl ${P}`}>
            If you are deciding how complex an integration will be before documenting it, the <Link href="/resources/free-tools/api-integration-checker" className={BODY_LINK}>API integration complexity checker</Link> gives
            a quick first view.
          </p>
        </div>
      </section>

      {/* ───────────── Audiences ───────────── */}
      <section aria-labelledby="who-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use an API Documentation Template?</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((a) => (
              <li key={a.who} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{a.who}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{a.text}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 max-w-3xl ${P}`}>
            API documentation describes one interface. For how the API fits into the whole system, use the{" "}
            <Link href="/resources/templates/software-architecture-document-template" className={BODY_LINK}>software architecture document template</Link>.
          </p>
        </div>
      </section>

      {/* ───────────── Using the template ───────────── */}
      <section id="use-template" aria-labelledby="use-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div>
            <SectionHeading id="use-heading" eyebrow="Practical steps">How to Use the Downloadable API Documentation Template</SectionHeading>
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
            <h3 className={H3}>File formats</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
              <li><strong className="text-[#1a1a1a]">Markdown (.md):</strong> the editable template. Edit it in any text editor or code editor; GitHub and GitLab display it as formatted text.</li>
              <li><strong className="text-[#1a1a1a]">PDF:</strong> the same content for reading, sharing and printing. It is not designed to be edited.</li>
            </ul>
            <p className="mt-4 text-xs text-gray-500">Markdown keeps documentation in version control, so changes are reviewed with the code they describe.</p>
          </aside>
        </div>
      </section>

      {/* ───────────── Download CTA ───────────── */}
      <section id="download" aria-labelledby="download-heading" className="scroll-mt-24 px-5 pb-14 sm:px-8 lg:pb-20">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#AF00E8]/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 id="download-heading" className="text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[48px]" style={{ fontFamily: "Garamond, serif" }}>
                Create Clear and Consistent API Documentation
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                A shared structure means every endpoint is documented the same way: authentication, parameters, request formats,
                responses and errors in the same place each time. Developers find answers faster, partners integrate with fewer
                questions and changes are easier to track.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-gray-200">
                {["Environments, getting started and authentication", "Headers, parameters, pagination and idempotency", "Five worked endpoints with valid JSON", "Errors, rate limits, webhooks and versioning policy"].map((x) => (
                  <li key={x} className="flex gap-2.5"><RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />{x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-8">
              <p className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiCodeSSlashLine aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="text-sm"><span className="block font-semibold">{t.file}</span><span className="text-gray-400">{format.label} · {size}</span></span>
              </p>
              <DownloadLink template={t} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download API Documentation Template (Markdown)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <p className="mt-6 flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiFileTextLine aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="text-sm"><span className="block font-semibold">{PDF_FILE}</span><span className="text-gray-400">PDF (.pdf) · {pdfSize} · for reading and printing</span></span>
              </p>
              <PdfLink className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download PDF Version<span className="sr-only"> of the API documentation template, {pdfSize}</span>
              </PdfLink>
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
            <SectionHeading id="help-heading" eyebrow="Building or integrating an API?">From Documentation to Working Integrations</SectionHeading>
            <p className={`mt-6 ${P}`}>
              ClickMasters builds custom software, web applications and the APIs and integrations that connect them. We can help
              design an API, document an existing one or integrate your systems with third-party platforms.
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
        title="API Documentation Template FAQs"
        intro="Short answers to common questions about documenting APIs and using this template."
        faqs={FAQS}
      />

      <FinalCta
        title="Need an API Built"
        titleAccent="or Integrated?"
        body={{ text: "Tell us what your systems need to exchange, and we will help you plan the API and the [[link]] around it.", link: { anchor: "custom software", href: "/services/software-development/custom-software-development" } }}
        primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryCta={{ label: "More Free Templates", href: TEMPLATES_BASE }}
      />

      <div className="sticky bottom-0 z-30 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="grid grid-cols-[1.4fr_1fr] gap-2">
          <DownloadLink template={t} className={`${BTN_PRIMARY} w-full px-3`}>
            Markdown<span className="text-white/80"> · {size}</span><span className="sr-only"> download of the API documentation template</span>
          </DownloadLink>
          <PdfLink className={`${BTN_SECONDARY} w-full px-3`}>
            PDF<span className="sr-only"> download of the API documentation template, {pdfSize}</span>
          </PdfLink>
        </div>
      </div>
    </>
  );
}
