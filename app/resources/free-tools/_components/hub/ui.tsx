"use client";
// Shared building blocks for the Free Tools Hub tools: labelled fields with linked help
// and error text, buttons, copy / download / print helpers and result pieces.
// Everything runs in the browser; nothing entered is sent anywhere.
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  RiCheckLine, RiDownload2Line, RiErrorWarningLine, RiFileCopyLine, RiInformationLine, RiRestartLine,
} from "../../../../Components/icons";

export const SERIF = { fontFamily: "Garamond, serif" } as const;

const CONTROL =
  "mt-1.5 block w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-[15px] text-[#1a1a1a] placeholder:text-gray-400 focus:border-[#AF00E8] focus:outline-none focus:ring-2 focus:ring-[#AF00E8]/30 aria-[invalid=true]:border-red-600 aria-[invalid=true]:ring-red-600/20";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";
export const BTN_PRIMARY = `inline-flex items-center justify-center gap-2 rounded-lg bg-[#AF00E8] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-10px_rgba(175,0,232,0.7)] hover:bg-[#9600c7] disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS}`;
export const BTN_SECONDARY = `inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 hover:border-[#AF00E8] hover:text-[#7a1fa2] disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS}`;
export const BTN_GHOST = `inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-semibold text-[#7a1fa2] hover:bg-[#faf5fd] ${FOCUS}`;

// ─────────────────────────────── Fields ───────────────────────────────

/** noMarker hides the "*" / "(optional)" marker, for tools with no submit step where neither applies. */
type FieldBase = { id: string; label: string; help?: ReactNode; error?: string; required?: boolean; className?: string; noMarker?: boolean };

function Label({ id, label, required, noMarker }: { id: string; label: string; required?: boolean; noMarker?: boolean }) {
  return (
    <label htmlFor={id} className="block text-sm font-semibold text-[#1a1a1a]">
      {label}
      {noMarker ? null : required ? <span className="ml-1 text-[#AF00E8]" aria-hidden="true">*</span> : <span className="ml-1.5 text-xs font-normal text-gray-500">(optional)</span>}
    </label>
  );
}

function HelpAndError({ id, help, error }: { id: string; help?: ReactNode; error?: string }) {
  return (
    <>
      {help && <p id={`${id}-help`} className="mt-1.5 text-xs leading-relaxed text-gray-500">{help}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700">
          <RiErrorWarningLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />{error}
        </p>
      )}
    </>
  );
}

const describedBy = (id: string, help?: ReactNode, error?: string) =>
  [help ? `${id}-help` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

export function TextField({
  id, label, help, error, required, className, value, onChange, type = "text", inputMode, placeholder, prefix, suffix, autoComplete = "off", maxLength,
}: FieldBase & {
  value: string; onChange: (v: string) => void; type?: string; inputMode?: "text" | "decimal" | "numeric" | "url" | "email";
  placeholder?: string; prefix?: string; suffix?: string; autoComplete?: string; maxLength?: number;
}) {
  const input = (
    <input
      id={id}
      name={id}
      type={type}
      inputMode={inputMode}
      value={value}
      placeholder={placeholder}
      autoComplete={autoComplete}
      maxLength={maxLength}
      required={required}
      aria-required={required || undefined}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(id, help, error)}
      onChange={(e) => onChange(e.target.value)}
      className={`${CONTROL} ${prefix ? "pl-8" : ""} ${suffix ? "pr-12" : ""}`}
    />
  );
  return (
    <div className={className}>
      <Label id={id} label={label} required={required} />
      {prefix || suffix ? (
        <div className="relative">
          {prefix && <span aria-hidden="true" className="pointer-events-none absolute left-3.5 top-[calc(50%+3px)] -translate-y-1/2 text-[15px] text-gray-500">{prefix}</span>}
          {input}
          {suffix && <span aria-hidden="true" className="pointer-events-none absolute right-3.5 top-[calc(50%+3px)] -translate-y-1/2 text-sm text-gray-500">{suffix}</span>}
        </div>
      ) : input}
      <HelpAndError id={id} help={help} error={error} />
    </div>
  );
}

export function TextAreaField({
  id, label, help, error, required, className, value, onChange, rows = 4, placeholder, maxLength, mono, noMarker,
}: FieldBase & { value: string; onChange: (v: string) => void; rows?: number; placeholder?: string; maxLength?: number; mono?: boolean }) {
  return (
    <div className={className}>
      <Label id={id} label={label} required={required} noMarker={noMarker} />
      <textarea
        id={id}
        name={id}
        rows={rows}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, help, error)}
        onChange={(e) => onChange(e.target.value)}
        className={`${CONTROL} resize-y leading-relaxed ${mono ? "font-mono text-[13px]" : ""}`}
      />
      <HelpAndError id={id} help={help} error={error} />
    </div>
  );
}

export function SelectField({
  id, label, help, error, required, className, value, onChange, options, placeholder = "Choose…", noMarker,
}: FieldBase & { value: string; onChange: (v: string) => void; options: readonly (readonly [string, string])[]; placeholder?: string | null }) {
  return (
    <div className={className}>
      <Label id={id} label={label} required={required} noMarker={noMarker} />
      <select
        id={id}
        name={id}
        value={value}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, help, error)}
        onChange={(e) => onChange(e.target.value)}
        className={`${CONTROL} pr-9`}
      >
        {placeholder !== null && <option value="">{placeholder}</option>}
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      <HelpAndError id={id} help={help} error={error} />
    </div>
  );
}

/** Radio or checkbox list inside a fieldset; the legend is the question. */
export function ChoiceGroup({
  id, legend, help, error, required, options, value, onChange, multiple, columns = 1,
}: {
  id: string; legend: ReactNode; help?: ReactNode; error?: string; required?: boolean;
  options: readonly (readonly [string, string])[]; value: string | string[]; onChange: (v: string | string[]) => void;
  multiple?: boolean; columns?: 1 | 2;
}) {
  const selected = (v: string) => (multiple ? (value as string[]).includes(v) : value === v);
  const toggle = (v: string) => {
    if (!multiple) return onChange(v);
    const cur = value as string[];
    onChange(cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]);
  };
  return (
    <fieldset id={id} tabIndex={-1} aria-describedby={describedBy(id, help, error)} aria-invalid={error && !multiple ? true : undefined} className="min-w-0 focus:outline-none">
      <legend className="text-sm font-semibold text-[#1a1a1a]">
        {legend}
        {required ? <span className="ml-1 text-[#AF00E8]" aria-hidden="true">*</span> : <span className="ml-1.5 text-xs font-normal text-gray-500">(optional)</span>}
      </legend>
      <HelpAndError id={id} help={help} />
      <div className={`mt-2.5 grid gap-2 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
        {options.map(([v, l]) => {
          const on = selected(v);
          return (
            <label
              key={v}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-2.5 text-sm leading-snug transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#AF00E8] ${on ? "border-[#AF00E8] bg-[#faf5fd] text-[#1a1a1a]" : "border-gray-200 bg-white text-gray-700 hover:border-[#AF00E8]/50"}`}
            >
              <input
                type={multiple ? "checkbox" : "radio"}
                name={id}
                value={v}
                checked={on}
                onChange={() => toggle(v)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#AF00E8]"
              />
              <span>{l}</span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700">
          <RiErrorWarningLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />{error}
        </p>
      )}
    </fieldset>
  );
}

// ─────────────────────────────── Messages ───────────────────────────────

/** Error summary shown after a failed submit; each item moves focus to its field. */
export function ErrorSummary({ errors, labels, idPrefix }: { errors: Record<string, string>; labels: Record<string, string>; idPrefix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const keys = Object.keys(errors);
  // Take focus when errors appear or grow (after a submit), not when answering clears one:
  // that would pull a keyboard user away from the field they are on.
  const prev = useRef(0);
  useEffect(() => {
    if (keys.length > prev.current) ref.current?.focus();
    prev.current = keys.length;
  }, [keys.length]);
  if (!keys.length) return null;
  return (
    <div ref={ref} tabIndex={-1} role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600">
      <p className="flex items-center gap-2 text-sm font-semibold text-red-800">
        <RiErrorWarningLine aria-hidden="true" className="h-4 w-4" />
        {keys.length === 1 ? "Please fix 1 problem" : `Please fix ${keys.length} problems`}
      </p>
      <ul className="mt-2 space-y-1 text-sm">
        {keys.map((k) => (
          <li key={k}>
            <button
              type="button"
              className="text-left text-red-800 underline underline-offset-2 hover:text-red-950"
              onClick={() => {
                const el = document.getElementById(`${idPrefix}-${k}`);
                el?.scrollIntoView({ block: "center" });
                el?.focus();
              }}
            >
              {labels[k] ? `${labels[k]}: ` : ""}{errors[k]}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Notice({ tone = "info", children }: { tone?: "info" | "warn" | "success"; children: ReactNode }) {
  const styles = {
    info: "border-[#AF00E8]/15 bg-[#faf5fd] text-gray-700",
    warn: "border-[#E3A600]/40 bg-[#fffaeb] text-[#5c4300]",
    success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  }[tone];
  const Icon = tone === "warn" ? RiErrorWarningLine : tone === "success" ? RiCheckLine : RiInformationLine;
  return (
    <div className={`flex gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm leading-relaxed ${styles}`}>
      <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function Warnings({ items }: { items: string[] }) {
  if (!items.length) return null;
  return <div className="space-y-2">{items.map((w) => <Notice key={w} tone="warn">{w}</Notice>)}</div>;
}

// ─────────────────────────────── Results ───────────────────────────────

export function Stat({ label, value, note, tone = "default" }: { label: string; value: ReactNode; note?: ReactNode; tone?: "default" | "accent" }) {
  return (
    <div className={`flex flex-col-reverse justify-end rounded-xl border p-4 ${tone === "accent" ? "border-[#AF00E8]/25 bg-[#faf5fd]" : "border-gray-200 bg-white"}`}>
      <dt className="mt-1 text-xs leading-snug text-gray-600">{label}{note && <span className="block text-gray-500">{note}</span>}</dt>
      <dd className="text-xl font-bold tabular-nums text-[#1a1a1a]">{value}</dd>
    </div>
  );
}

export function ResultPanel({ title, children, actions, id }: { title: string; children: ReactNode; actions?: ReactNode; id?: string }) {
  return (
    <section id={id} tabIndex={-1} aria-label={title} className="scroll-mt-28 rounded-2xl border border-[#AF00E8]/20 bg-white p-5 shadow-[0_20px_50px_-30px_rgba(60,0,90,0.35)] focus:outline-none sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-bold text-[#1a1a1a]" style={SERIF}>{title}</h3>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}

/** Small uppercase heading. Level 4 inside a result panel (whose title is an h3); level 3 directly under a tool's h2. */
export function SubHeading({ children, level = 4 }: { children: ReactNode; level?: 3 | 4 }) {
  const Tag = level === 3 ? "h3" : "h4";
  return <Tag className="text-sm font-bold uppercase tracking-[0.12em] text-[#7a1fa2]">{children}</Tag>;
}

export function BulletList({ items, ordered }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`mt-2 space-y-1.5 pl-5 text-[15px] leading-relaxed text-gray-700 ${ordered ? "list-decimal marker:font-semibold marker:text-[#7a1fa2]" : "list-disc marker:text-[#AF00E8]"}`}>
      {items.map((it, i) => <li key={i}>{it}</li>)}
    </Tag>
  );
}

/** Scrolls a freshly rendered result into view and moves focus to it (for screen readers). */
export function useRevealOnChange(dep: unknown) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!dep || !ref.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ref.current.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    ref.current.querySelector<HTMLElement>("[tabindex='-1']")?.focus({ preventScroll: true });
  }, [dep]);
  return ref;
}

// ─────────────────────────────── Actions ───────────────────────────────

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy method
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function CopyButton({ text, label = "Copy", copiedLabel = "Copied", disabled, variant = "secondary" }: {
  text: string | (() => string); label?: string; copiedLabel?: string; disabled?: boolean; variant?: "primary" | "secondary";
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = window.setTimeout(() => setState("idle"), 2500);
    return () => window.clearTimeout(t);
  }, [state]);
  return (
    <>
      <button
        type="button"
        disabled={disabled}
        className={variant === "primary" ? BTN_PRIMARY : BTN_SECONDARY}
        onClick={async () => setState((await copyToClipboard(typeof text === "function" ? text() : text)) ? "copied" : "failed")}
      >
        {state === "copied" ? <RiCheckLine aria-hidden="true" className="h-4 w-4" /> : <RiFileCopyLine aria-hidden="true" className="h-4 w-4" />}
        {state === "copied" ? copiedLabel : state === "failed" ? "Copy failed: select and copy manually" : label}
      </button>
      <span className="sr-only" aria-live="polite">{state === "copied" ? `${copiedLabel} to clipboard` : state === "failed" ? "Copy failed" : ""}</span>
    </>
  );
}

export function downloadText(filename: string, text: string, mime = "text/plain") {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function DownloadButton({ filename, text, mime, label = "Download", disabled }: {
  filename: string; text: string | (() => string); mime?: string; label?: string; disabled?: boolean;
}) {
  return (
    <button type="button" disabled={disabled} className={BTN_SECONDARY} onClick={() => downloadText(filename, typeof text === "function" ? text() : text, mime)}>
      <RiDownload2Line aria-hidden="true" className="h-4 w-4" />{label}
    </button>
  );
}

export function ResetButton({ onReset, label = "Reset" }: { onReset: () => void; label?: string }) {
  return (
    <button type="button" className={BTN_SECONDARY} onClick={onReset}>
      <RiRestartLine aria-hidden="true" className="h-4 w-4" />{label}
    </button>
  );
}

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Prints plain-text results through a hidden iframe, so only the report is printed. */
export function printText(title: string, text: string) {
  const iframe = document.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.style.position = "fixed";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  document.body.appendChild(iframe);
  const doc = iframe.contentDocument;
  if (!doc || !iframe.contentWindow) { iframe.remove(); window.print(); return; }
  doc.open();
  doc.write(`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>body{font:14px/1.55 Georgia,serif;margin:2cm;color:#111}pre{white-space:pre-wrap;font:inherit}</style></head><body><pre>${escapeHtml(text)}</pre></body></html>`);
  doc.close();
  const done = () => window.setTimeout(() => iframe.remove(), 500);
  iframe.contentWindow.addEventListener("afterprint", done);
  iframe.contentWindow.focus();
  iframe.contentWindow.print();
  window.setTimeout(() => { if (document.body.contains(iframe)) iframe.remove(); }, 60_000);
}

export const gbp = (v: number | null, dp = 0) =>
  v === null ? "—" : `${v < 0 ? "−" : ""}£${Math.abs(v).toLocaleString("en-GB", { minimumFractionDigits: dp, maximumFractionDigits: dp })}`;
export const num = (v: number | null, dp = 1) =>
  v === null ? "—" : `${v < 0 ? "−" : ""}${Math.abs(v).toLocaleString("en-GB", { maximumFractionDigits: dp })}`;

/** Form shell: prevents page reload, gives the actions row a consistent layout. */
export function ToolForm({ onSubmit, children, actions, label }: { onSubmit: () => void; children: ReactNode; actions: ReactNode; label: string }) {
  return (
    <form
      noValidate
      aria-label={label}
      onSubmit={(e) => { e.preventDefault(); onSubmit(); }}
      className="space-y-5"
    >
      {children}
      <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 pt-5">{actions}</div>
    </form>
  );
}
