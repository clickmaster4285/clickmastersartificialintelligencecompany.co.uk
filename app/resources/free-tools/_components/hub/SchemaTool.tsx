"use client";
// Schema Markup Generator (/resources/free-tools/schema-markup-generator).
// Builds JSON-LD in the browser from the user's own input (../../_lib/hub-logic.ts). The
// preview is shown as text, never inserted as a script, so it cannot mix with the page's own
// structured data. Nothing is sent anywhere.
import { useRef, useState } from "react";
import {
  SCHEMA_DEFAULTS, SCHEMA_FIELDS, SCHEMA_MAX_PAIRS, SCHEMA_TYPES, buildSchema, jsonLdScript, schemaMissing, tokenizeJson, validateJsonLd,
  type JsonToken, type SchemaPair, type SchemaType,
} from "../../_lib/hub-logic";
import { RiAddLine, RiArrowDownLine, RiDeleteBinLine } from "../../../../Components/icons";
import {
  BTN_GHOST, BTN_PRIMARY, ChoiceGroup, CopyButton, DownloadButton, ErrorSummary, Notice, ResetButton, SelectField, SubHeading, TextAreaField,
  TextField, ToolForm, Warnings,
} from "./ui";

const P = "schema";
const TYPES = SCHEMA_TYPES.map((t) => t.type);
const blankPairs = (type: SchemaType): SchemaPair[] => (type === "BreadcrumbList" ? [{ a: "", b: "" }, { a: "", b: "" }] : [{ a: "", b: "" }]);
const initialFields = () => Object.fromEntries(TYPES.map((t) => [t, { ...(SCHEMA_DEFAULTS[t] ?? {}) }])) as Record<SchemaType, Record<string, string>>;
const initialPairs = () => Object.fromEntries(TYPES.map((t) => [t, blankPairs(t)])) as Record<SchemaType, SchemaPair[]>;

const TOKEN_CLASS: Record<JsonToken["k"], string> = {
  key: "text-[#d9a6ff]",
  string: "text-[#9be7c4]",
  number: "text-[#ffd479]",
  literal: "text-[#ffb3a7]",
  punct: "text-[#a99bb8]",
  space: "",
};

function JsonView({ json }: { json: string }) {
  return (
    <pre
      id={`${P}-output`}
      tabIndex={0}
      aria-label="Generated JSON-LD"
      className="max-h-[520px] overflow-auto rounded-xl bg-[#14101a] p-4 text-[13px] leading-relaxed text-[#e9e2f0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AF00E8]"
    >
      <code>{tokenizeJson(json).map((t, i) => (t.k === "space" ? t.t : <span key={i} className={TOKEN_CLASS[t.k]}>{t.t}</span>))}</code>
    </pre>
  );
}

export default function SchemaTool() {
  const [type, setType] = useState<SchemaType>("Organization");
  const [fieldsByType, setFieldsByType] = useState(initialFields);
  const [pairsByType, setPairsByType] = useState(initialPairs);
  const [checked, setChecked] = useState(false);
  const [announce, setAnnounce] = useState("");
  const previewRef = useRef<HTMLElement>(null);

  const fields = fieldsByType[type];
  const pairs = pairsByType[type];
  const isPairs = type === "FAQPage" || type === "BreadcrumbList";
  const isFaq = type === "FAQPage";
  const minRows = isFaq ? 1 : 2;
  const defs = isPairs ? [] : SCHEMA_FIELDS[type];

  const r = buildSchema({ type, fields, pairs });
  const json = r.ok ? JSON.stringify(r.result, null, 2) : "";
  const check = r.ok ? validateJsonLd(json) : null;
  const errors = checked && !r.ok ? r.errors : {};
  const missing = r.ok ? [] : schemaMissing(type, fields, pairs);

  const labels: Record<string, string> = Object.fromEntries(defs.map((d) => [d.name, d.label]));
  pairs.forEach((_, i) => {
    labels[`pair-${i}-a`] = isFaq ? `Question ${i + 1}` : `Item ${i + 1} name`;
    labels[`pair-${i}-b`] = isFaq ? `Answer ${i + 1}` : `Item ${i + 1} URL`;
  });
  labels.pairs = isFaq ? "Questions" : "Breadcrumb items";

  const setField = (name: string) => (val: string) => setFieldsByType((s) => ({ ...s, [type]: { ...s[type], [name]: val } }));
  const setPairs = (fn: (p: SchemaPair[]) => SchemaPair[]) => setPairsByType((s) => ({ ...s, [type]: fn(s[type]) }));
  const setPair = (i: number, key: "a" | "b", val: string) => setPairs((p) => p.map((row, j) => (j === i ? { ...row, [key]: val } : row)));
  const move = (i: number, d: -1 | 1) => {
    setPairs((p) => { const n = [...p]; [n[i], n[i + d]] = [n[i + d], n[i]]; return n; });
    setAnnounce(`${isFaq ? "Question" : "Item"} moved to position ${i + d + 1}.`);
  };
  const changeType = (t: string | string[]) => { setType(t as SchemaType); setChecked(false); };
  const reset = () => {
    setFieldsByType((s) => ({ ...s, [type]: { ...(SCHEMA_DEFAULTS[type] ?? {}) } }));
    setPairsByType((s) => ({ ...s, [type]: blankPairs(type) }));
    setChecked(false);
    setAnnounce("The form has been reset.");
  };
  const submit = () => {
    setChecked(true);
    if (r.ok) {
      setAnnounce(`Valid ${type} JSON-LD generated.`);
      previewRef.current?.scrollIntoView({ block: "start" });
      previewRef.current?.focus({ preventScroll: true });
    }
  };
  const scriptTag = () => (r.ok ? jsonLdScript(r.result) : "");
  const typeInfo = SCHEMA_TYPES.find((t) => t.type === type)!;

  return (
    <div className="space-y-8">
      <p className="sr-only" aria-live="polite">{announce}</p>
      <ToolForm
        label="Schema markup fields"
        onSubmit={submit}
        actions={
          <>
            <button type="submit" className={BTN_PRIMARY}>Validate and generate</button>
            <ResetButton onReset={reset} label="Reset form" />
          </>
        }
      >
        <ChoiceGroup
          id={`${P}-type`}
          legend="Schema type"
          required
          columns={2}
          value={type}
          onChange={changeType}
          options={SCHEMA_TYPES.map((t) => [t.type, t.label] as const)}
          help="Switching type keeps what you have entered for each type."
        />
        <p className="rounded-lg bg-[#faf5fd] px-3.5 py-2.5 text-sm text-gray-700"><strong className="font-semibold text-[#1a1a1a]">{typeInfo.label}:</strong> {typeInfo.text}</p>
        <ErrorSummary errors={errors} labels={labels} idPrefix={P} />

        {!isPairs && (
          <div className="grid gap-5 sm:grid-cols-2">
            {defs.map((d) => {
              const common = {
                id: `${P}-${d.name}`, label: d.label, required: d.required, help: d.help, error: errors[d.name],
                value: fields[d.name] ?? "", onChange: setField(d.name),
              };
              if (d.kind === "textarea" || d.kind === "lines") return <TextAreaField key={`${type}-${d.name}`} {...common} rows={3} placeholder={d.placeholder} maxLength={d.maxLength ?? 5000} className="sm:col-span-2" />;
              if (d.kind === "select") return <SelectField key={`${type}-${d.name}`} {...common} placeholder={d.required ? "Choose…" : null} options={d.options ?? []} className={d.wide ? "sm:col-span-2" : undefined} />;
              return (
                <TextField
                  key={`${type}-${d.name}`}
                  {...common}
                  type={d.kind === "date" ? "date" : d.kind === "email" ? "email" : d.kind === "tel" ? "tel" : d.kind === "url" ? "url" : "text"}
                  inputMode={d.kind === "url" ? "url" : d.kind === "email" ? "email" : undefined}
                  placeholder={d.placeholder ?? (d.kind === "url" ? "https://" : undefined)}
                  maxLength={d.maxLength ?? 500}
                />
              );
            })}
          </div>
        )}

        {isPairs && (
          <div id={`${P}-pairs`} tabIndex={-1} className="space-y-4 focus:outline-none">
            <p className="text-sm text-gray-600">
              {isFaq
                ? "Add the questions and answers exactly as they appear on your page. Only the pairs you enter are included; empty rows are ignored."
                : "List the pages in order, starting with your home page and ending with the current page. Positions are numbered from 1 in the order shown; use the arrows to reorder."}
            </p>
            {errors.pairs && <Notice tone="warn">{errors.pairs}</Notice>}
            <ol className="space-y-4">
              {pairs.map((row, i) => {
                const noun = isFaq ? "question" : "item";
                return (
                  <li key={i} data-row={i} className="rounded-xl border border-gray-100 bg-[#fcfbfa] p-4">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#7a1fa2]">{isFaq ? `Question ${i + 1}` : `Position ${i + 1}`}</span>
                      <div className="flex flex-wrap gap-1">
                        <button type="button" className={BTN_GHOST} disabled={i === 0} onClick={() => move(i, -1)} aria-label={`Move ${noun} ${i + 1} up`}>
                          <RiArrowDownLine aria-hidden="true" className="h-4 w-4 rotate-180" />
                        </button>
                        <button type="button" className={BTN_GHOST} disabled={i === pairs.length - 1} onClick={() => move(i, 1)} aria-label={`Move ${noun} ${i + 1} down`}>
                          <RiArrowDownLine aria-hidden="true" className="h-4 w-4" />
                        </button>
                        {pairs.length > minRows && (
                          <button type="button" className={BTN_GHOST} onClick={() => { setPairs((p) => p.filter((_, j) => j !== i)); setAnnounce(`${isFaq ? "Question" : "Item"} ${i + 1} removed.`); }} aria-label={`Remove ${noun} ${i + 1}`}>
                            <RiDeleteBinLine aria-hidden="true" className="h-4 w-4" />Remove
                          </button>
                        )}
                      </div>
                    </div>
                    <div className={isFaq ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
                      <TextField id={`${P}-pair-${i}-a`} label={isFaq ? "Question" : "Page name"} required value={row.a} onChange={(val) => setPair(i, "a", val)} error={errors[`pair-${i}-a`]} maxLength={isFaq ? 500 : 200} />
                      {isFaq
                        ? <TextAreaField id={`${P}-pair-${i}-b`} label="Answer" required rows={3} value={row.b} onChange={(val) => setPair(i, "b", val)} error={errors[`pair-${i}-b`]} maxLength={5000} />
                        : <TextField id={`${P}-pair-${i}-b`} label="Page URL" required type="url" inputMode="url" placeholder="https://" value={row.b} onChange={(val) => setPair(i, "b", val)} error={errors[`pair-${i}-b`]} />}
                    </div>
                  </li>
                );
              })}
            </ol>
            {pairs.length < SCHEMA_MAX_PAIRS && (
              <button type="button" className={BTN_GHOST} onClick={() => { setPairs((p) => [...p, { a: "", b: "" }]); setAnnounce(`${isFaq ? "Question" : "Item"} ${pairs.length + 1} added.`); }}>
                <RiAddLine aria-hidden="true" className="h-4 w-4" />Add {isFaq ? "question" : "breadcrumb item"}
              </button>
            )}
          </div>
        )}
      </ToolForm>

      {/* ───────── Live preview ───────── */}
      <section ref={previewRef} id={`${P}-preview`} tabIndex={-1} aria-labelledby={`${P}-preview-heading`} className="scroll-mt-28 space-y-4 rounded-2xl border border-[#AF00E8]/20 bg-white p-5 shadow-[0_20px_50px_-30px_rgba(60,0,90,0.35)] focus:outline-none sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 id={`${P}-preview-heading`} className="text-sm font-bold uppercase tracking-[0.12em] text-[#7a1fa2]">JSON-LD preview: {type}</h3>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={() => json} label="Copy JSON-LD" disabled={!r.ok} />
            <CopyButton text={scriptTag} label="Copy as script tag" disabled={!r.ok} />
            <DownloadButton filename={`${type.toLowerCase()}-schema.json`} text={() => json} mime="application/ld+json" label="Download .json" disabled={!r.ok} />
          </div>
        </div>
        {r.ok && check ? (
          <>
            <Notice tone={check.valid ? "success" : "warn"}>{check.message} Updates as you type.</Notice>
            <Warnings items={r.warnings} />
            <JsonView json={json} />
          </>
        ) : (
          <div id={`${P}-pending`} className="rounded-xl border border-dashed border-gray-300 bg-[#fcfbfa] p-5 text-sm leading-relaxed text-gray-600">
            {missing.length
              ? <>The JSON-LD appears here as soon as the required fields are complete. Still needed: <strong className="font-semibold text-gray-800">{missing.join(", ")}</strong>.</>
              : <>Some values need fixing before JSON-LD can be generated. Select <strong className="font-semibold text-gray-800">Validate and generate</strong> to see what to change.</>}
          </div>
        )}
        <p className="text-xs leading-relaxed text-gray-500">
          This preview is text for you to copy. It is not added to this page, so it does not affect this page&apos;s own structured data.
        </p>
      </section>

      {/* ───────── How to add it ───────── */}
      <section aria-labelledby={`${P}-howto-heading`} className="rounded-2xl border border-gray-200 bg-[#faf9f7] p-5 sm:p-6">
        <h3 id={`${P}-howto-heading`} className="text-sm font-bold uppercase tracking-[0.12em] text-[#7a1fa2]">How to add this JSON-LD to your website</h3>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-gray-700 marker:font-semibold marker:text-[#7a1fa2]">
          <li>Select <strong className="font-semibold text-[#1a1a1a]">Copy as script tag</strong>. The markup is wrapped in <code className="rounded bg-white px-1 font-mono text-[13px]">&lt;script type=&quot;application/ld+json&quot;&gt;</code>.</li>
          <li>Paste it into the HTML of the page it describes, in the <code className="rounded bg-white px-1 font-mono text-[13px]">&lt;head&gt;</code> or the body. Many content management systems have a header code setting, a custom HTML block or an SEO plugin field for this.</li>
          <li>Check that the same information is visible on that page. Structured data should describe the page, not add details visitors cannot see.</li>
          <li>Publish, then test the live URL with Google&apos;s Rich Results Test and the Schema Markup Validator (see “How to Test Structured Data” below).</li>
        </ol>
        <div className="mt-4"><SubHeading level={4}>More than one type?</SubHeading></div>
        <p className="mt-2 text-sm leading-relaxed text-gray-700">Generate each type separately and add each as its own script tag. Avoid adding the same type twice if your site, theme or plugin already outputs it.</p>
      </section>
    </div>
  );
}
