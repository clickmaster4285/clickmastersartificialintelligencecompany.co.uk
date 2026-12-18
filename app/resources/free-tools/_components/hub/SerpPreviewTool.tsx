"use client";
// SEO Meta Tag & SERP Preview Generator (/resources/free-tools/seo-meta-tag-generator).
// Everything runs in the browser: the analysis and suggestions come from fixed rules and
// templates in ../../_lib/hub-logic.ts. No AI service, keyword data or network call is used.
import { useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  PAGE_TYPES, SERP_EMPTY, SERP_GUIDANCE, SERP_LIMITS, approxWidth, charCount, lengthStatus, metaJson, metaPlainText, metaSuggestions,
  metaTagsHtml, metaTxt, readGuidance, serpAnalyse, serpBreadcrumb, truncateToWidth,
  type FieldErrors, type FieldLength, type LengthStatus, type SerpCheck, type SerpGuidance, type SerpInput, type Suggestions,
} from "../../_lib/hub-logic";
import {
  RiCheckboxCircleLine, RiComputerLine, RiErrorWarningLine, RiInformationLine, RiMagicLine, RiSmartphoneLine,
} from "../../../../Components/icons";
import {
  BTN_PRIMARY, BTN_SECONDARY, CopyButton, DownloadButton, Notice, ResetButton, SelectField, SubHeading, TextAreaField, TextField, ToolForm, Warnings,
} from "./ui";

const P = "serp";
type Device = "desktop" | "mobile";
type GuidanceRaw = Record<keyof SerpGuidance, string>;
const GUIDANCE_RAW: GuidanceRaw = {
  titleMin: String(SERP_GUIDANCE.titleMin), titleMax: String(SERP_GUIDANCE.titleMax),
  descMin: String(SERP_GUIDANCE.descMin), descMax: String(SERP_GUIDANCE.descMax),
};

/** Text width in pixels using a canvas (falls back to an average glyph width). `canvas` is false
 *  on the server and during hydration, so both render the same text (no hydration mismatch). */
function makeMeasure(font: string, px: number, canvas: boolean) {
  if (!canvas || typeof document === "undefined") return approxWidth(px);
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return approxWidth(px);
  ctx.font = font;
  return (s: string) => ctx.measureText(s).width;
}
const noopSubscribe = () => () => {};

const STATUS: Record<LengthStatus, { text: string; cls: string }> = {
  empty: { text: "Empty", cls: "bg-gray-100 text-gray-600" },
  short: { text: "Short", cls: "bg-[#fffaeb] text-[#5c4300]" },
  good: { text: "Within guidance", cls: "bg-emerald-50 text-emerald-800" },
  long: { text: "Over guidance", cls: "bg-red-50 text-red-800" },
};
const remainingText = (f: FieldLength) =>
  f.remaining >= 0 ? `${f.remaining} remaining` : `${-f.remaining} over`;

function Counter({ id, f }: { id: string; f: FieldLength }) {
  const pct = Math.min(100, (f.length / Math.max(1, f.max)) * 100);
  return (
    <div id={id} className="mt-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="tabular-nums text-gray-600">
          {f.length} characters · <span className={f.remaining < 0 ? "font-semibold text-red-700" : ""}>{remainingText(f)}</span>{" "}
          <span className="text-gray-500">(guidance {f.min}–{f.max})</span>
        </span>
        <span className={`rounded-full px-2 py-0.5 font-semibold ${STATUS[f.status].cls}`}>{STATUS[f.status].text}</span>
      </div>
      <div className="mt-1.5 h-1 rounded-full bg-gray-100" aria-hidden="true">
        <div className={`h-full rounded-full ${f.status === "long" ? "bg-red-500" : f.status === "good" ? "bg-emerald-500" : "bg-[#E3A600]"}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Snippet({ device, title, description, url }: { device: Device; title: string; description: string; url: string }) {
  const mobile = device === "mobile";
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const measureTitle = useMemo(() => makeMeasure(mobile ? "18px Arial" : "20px Arial", mobile ? 18 : 20, hydrated), [mobile, hydrated]);
  const measureDesc = useMemo(() => makeMeasure("14px Arial", 14, hydrated), [hydrated]);
  const t = truncateToWidth(title || "Your page title appears here", mobile ? SERP_LIMITS.title.mobilePx : SERP_LIMITS.title.desktopPx, measureTitle);
  const d = truncateToWidth(description || "Your meta description appears here. Write a clear summary of the page that helps people decide whether to visit.", mobile ? SERP_LIMITS.description.mobilePx : SERP_LIMITS.description.desktopPx, measureDesc);
  const crumb = serpBreadcrumb(url) || "example.co.uk › your-page";
  const host = crumb.split(" › ")[0];
  return (
    <figure id={`${P}-preview`} data-device={device} className={`rounded-xl border border-gray-200 bg-white p-4 sm:p-5 ${mobile ? "max-w-[400px]" : ""}`} style={{ fontFamily: "Arial, sans-serif" }}>
      <figcaption className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">
        Illustrative {mobile ? "mobile" : "desktop"} preview
      </figcaption>
      <div className="flex items-center gap-2.5">
        <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-600">{host.charAt(0).toUpperCase()}</span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm text-[#202124]">{host}</p>
          <p className="truncate text-xs text-[#4d5156]">{crumb}</p>
        </div>
      </div>
      <p className={`mt-2 break-words leading-snug text-[#1a0dab] ${mobile ? "text-[18px]" : "text-[20px]"}`}>{t.text}</p>
      <p className="mt-1 break-words text-[14px] leading-[22px] text-[#4d5156]">{d.text}</p>
      {(t.truncated || d.truncated) && (
        <p className="mt-3 border-t border-dashed border-gray-200 pt-2 text-xs text-gray-500" style={{ fontFamily: "inherit" }}>
          {[t.truncated && "Title", d.truncated && "Description"].filter(Boolean).join(" and ")} would likely be shortened at this width.
        </p>
      )}
    </figure>
  );
}

const TONE = {
  ok: { Icon: RiCheckboxCircleLine, cls: "text-emerald-700", label: "Good" },
  warn: { Icon: RiErrorWarningLine, cls: "text-[#a06f00]", label: "Review" },
  info: { Icon: RiInformationLine, cls: "text-[#7a1fa2]", label: "Tip" },
} as const;
const AREAS: { key: SerpCheck["area"]; title: string }[] = [
  { key: "title", title: "Title" },
  { key: "description", title: "Meta description" },
  { key: "keyword", title: "Primary keyword" },
  { key: "clarity", title: "Readability and clarity" },
  { key: "url", title: "URL" },
];

function SuggestionItem({ id, label, value, onChange, onUse, useLabel, min, max }: {
  id: string; label: string; value: string; onChange: (v: string) => void; onUse: () => void; useLabel: string; min: number; max: number;
}) {
  const len = charCount(value.trim());
  const s = lengthStatus(len, min, max);
  return (
    <li className="rounded-xl border border-gray-200 bg-white p-4">
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-[0.1em] text-gray-500">{label}</label>
      <textarea
        id={id}
        rows={2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={`${id}-count`}
        className="mt-1.5 block w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2 text-[15px] leading-relaxed text-[#1a1a1a] focus:border-[#AF00E8] focus:outline-none focus:ring-2 focus:ring-[#AF00E8]/30"
      />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <span id={`${id}-count`} className="text-xs tabular-nums text-gray-600">
          {len} characters <span className={`ml-1 rounded-full px-2 py-0.5 font-semibold ${STATUS[s].cls}`}>{STATUS[s].text}</span>
        </span>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={BTN_SECONDARY} onClick={onUse} disabled={!value.trim()}>{useLabel}</button>
          <CopyButton text={() => value.trim().replace(/\s+/g, " ")} label="Copy" disabled={!value.trim()} />
        </div>
      </div>
    </li>
  );
}

export default function SerpPreviewTool() {
  const [v, setV] = useState<SerpInput>(SERP_EMPTY);
  const [guidanceRaw, setGuidanceRaw] = useState<GuidanceRaw>(GUIDANCE_RAW);
  const [urlTouched, setUrlTouched] = useState(false);
  const [device, setDevice] = useState<Device>("desktop");
  const [topic, setTopic] = useState("");
  const [brand, setBrand] = useState("");
  const [sug, setSug] = useState<Suggestions | null>(null);
  const [sugWarnings, setSugWarnings] = useState<string[]>([]);
  const [sugErrors, setSugErrors] = useState<FieldErrors>({});
  const [announce, setAnnounce] = useState("");
  const analysisRef = useRef<HTMLElement>(null);
  const sugRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  const { guidance, errors: guidanceErrors } = readGuidance(guidanceRaw);
  const a = serpAnalyse(v, guidance);
  const urlError = urlTouched ? a.errors.url : undefined;
  const set = (k: keyof SerpInput) => (val: string) => setV((s) => ({ ...s, [k]: val }));
  const setG = (k: keyof SerpGuidance) => (val: string) => setGuidanceRaw((s) => ({ ...s, [k]: val }));
  const title = v.title.trim();
  const description = v.description.trim();
  const anything = Boolean(title || description);
  const reviewCount = a.checks.filter((c) => c.tone === "warn").length;

  const generate = () => {
    const r = metaSuggestions({ keyword: v.keyword, topic, audience: v.audience, pageType: v.pageType, brand });
    if (!r.ok) { setSugErrors(r.errors); setSug(null); setSugWarnings([]); return; }
    setSugErrors({});
    setSug(r.result);
    setSugWarnings(r.warnings);
    setAnnounce(`${r.result.titles.length} title and ${r.result.descriptions.length} description suggestions generated.`);
    window.setTimeout(() => sugRef.current?.focus(), 0);
  };
  const editSug = (kind: keyof Suggestions, i: number) => (val: string) =>
    setSug((s) => (s ? { ...s, [kind]: s[kind].map((x, j) => (j === i ? val : x)) } : s));
  const use = (kind: "title" | "description", text: string) => {
    setV((s) => ({ ...s, [kind]: text.trim().replace(/\s+/g, " ") }));
    setAnnounce(kind === "title" ? "Page title updated. The preview and analysis have been refreshed." : "Meta description updated. The preview and analysis have been refreshed.");
  };
  const reset = () => {
    setV(SERP_EMPTY); setGuidanceRaw(GUIDANCE_RAW); setUrlTouched(false); setDevice("desktop");
    setTopic(""); setBrand(""); setSug(null); setSugWarnings([]); setSugErrors({});
    setAnnounce("All fields have been reset.");
  };

  const fieldset = "min-w-0 space-y-5 rounded-2xl border border-gray-200 bg-[#fcfbfd] p-4 sm:p-5";
  const legend = "px-1 text-base font-bold text-[#1a1a1a]";

  return (
    <div className="space-y-10">
      <p className="sr-only" aria-live="polite">{announce}</p>

      <ToolForm
        label="Page metadata"
        onSubmit={() => { setUrlTouched(true); analysisRef.current?.scrollIntoView({ block: "start" }); analysisRef.current?.focus({ preventScroll: true }); }}
        actions={
          <>
            <button type="submit" className={BTN_PRIMARY}>View analysis</button>
            <CopyButton text={() => title.replace(/\s+/g, " ")} label="Copy title" disabled={!title} />
            <CopyButton text={() => description.replace(/\s+/g, " ")} label="Copy meta description" disabled={!description} />
            <CopyButton text={() => metaPlainText(v)} label="Copy both" disabled={!title || !description} />
            <CopyButton text={() => metaTagsHtml(v)} label="Copy HTML tags" disabled={!title || !description} />
            <DownloadButton filename="seo-metadata.txt" text={() => metaTxt(v)} label="Download TXT" disabled={!anything} />
            <DownloadButton filename="seo-metadata.json" text={() => metaJson(v)} mime="application/json" label="Download JSON" disabled={!anything} />
            <ResetButton onReset={reset} label="Reset fields" />
          </>
        }
      >
        <fieldset className={fieldset}>
          <legend className={legend}>A. Page details</legend>
          <div onBlur={() => setUrlTouched(true)}>
            <TextField
              id={`${P}-url`} label="Website page URL" type="url" inputMode="url" value={v.url} onChange={set("url")} error={urlError} maxLength={2000}
              placeholder="https://www.example.co.uk/services/web-design"
              help="The full address of the page. It is shown as a breadcrumb in the preview and used for the canonical tag."
            />
          </div>
          <div>
            <TextField
              id={`${P}-title`} label="Page title" required value={v.title} onChange={set("title")} maxLength={300}
              placeholder="e.g. Web Design for Small Businesses | Example Ltd"
              help="The clickable headline in search results. Put the most important words first."
            />
            <Counter id={`${P}-title-count`} f={a.title} />
          </div>
          <div>
            <TextAreaField
              id={`${P}-description`} label="Meta description" required rows={3} value={v.description} onChange={set("description")} maxLength={1000}
              help="A short summary of the page. Google often shows it under the title, but may choose other text from the page."
            />
            <Counter id={`${P}-description-count`} f={a.description} />
          </div>
        </fieldset>

        <fieldset className={fieldset}>
          <legend className={legend}>B. Optional SEO context</legend>
          <p className="-mt-2 text-sm text-gray-600">Used to check keyword presence and to generate suggestions. Nothing is looked up online.</p>
          <div className="grid gap-5 md:grid-cols-2">
            <TextField id={`${P}-keyword`} label="Primary keyword" value={v.keyword} onChange={set("keyword")} maxLength={80} placeholder="e.g. web design for small businesses" help="The main phrase the page is about." />
            <TextField id={`${P}-audience`} label="Target audience" value={v.audience} onChange={set("audience")} maxLength={80} placeholder="e.g. small businesses" help="Who the page is for." />
          </div>
          <SelectField id={`${P}-pageType`} label="Page type" value={v.pageType} onChange={set("pageType")} options={PAGE_TYPES} placeholder="Choose a page type…" className="md:max-w-md" />
        </fieldset>

        <details className="group rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
          <summary className="cursor-pointer text-sm font-semibold text-[#7a1fa2] marker:text-[#AF00E8]">
            Length guidance: titles {guidance.titleMin}–{guidance.titleMax}, descriptions {guidance.descMin}–{guidance.descMax} characters (change)
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            These are editorial guidelines, not Google rules. Google shortens snippets by pixel width and device, so adjust the ranges to suit your own style guide.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <TextField id={`${P}-titleMin`} label="Title minimum" inputMode="numeric" value={guidanceRaw.titleMin} onChange={setG("titleMin")} error={guidanceErrors.titleMin} suffix="chars" />
            <TextField id={`${P}-titleMax`} label="Title maximum" inputMode="numeric" value={guidanceRaw.titleMax} onChange={setG("titleMax")} error={guidanceErrors.titleMax} suffix="chars" />
            <TextField id={`${P}-descMin`} label="Description minimum" inputMode="numeric" value={guidanceRaw.descMin} onChange={setG("descMin")} error={guidanceErrors.descMin} suffix="chars" />
            <TextField id={`${P}-descMax`} label="Description maximum" inputMode="numeric" value={guidanceRaw.descMax} onChange={setG("descMax")} error={guidanceErrors.descMax} suffix="chars" />
          </div>
          {Object.keys(guidanceErrors).length > 0 && <div className="mt-4"><Notice tone="warn">Until these are fixed, the default ranges are used for the affected field.</Notice></div>}
          <button type="button" className={`${BTN_SECONDARY} mt-4`} onClick={() => setGuidanceRaw(GUIDANCE_RAW)}>Restore default guidance</button>
        </details>
      </ToolForm>

      {/* ───────── Live preview ───────── */}
      <section aria-labelledby={`${uid}-preview`} className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 id={`${uid}-preview`} className="text-sm font-bold uppercase tracking-[0.12em] text-[#7a1fa2]">Live search preview</h3>
          <div role="group" aria-label="Preview device" className="inline-flex rounded-lg border border-gray-300 bg-white p-1">
            {([["desktop", "Desktop", RiComputerLine], ["mobile", "Mobile", RiSmartphoneLine]] as const).map(([d, label, Icon]) => (
              <button
                key={d}
                type="button"
                aria-pressed={device === d}
                onClick={() => setDevice(d)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8] ${device === d ? "bg-[#AF00E8] text-white" : "text-gray-700 hover:bg-[#faf5fd]"}`}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />{label}
              </button>
            ))}
          </div>
        </div>
        <Snippet device={device} title={title} description={description} url={a.errors.url ? "" : v.url} />
        <Notice>
          This is an illustrative, Google-style preview, not an exact reproduction of Google&apos;s search results. Google shortens titles and descriptions by
          pixel width and device, and may rewrite them for a particular search.
        </Notice>
      </section>

      {/* ───────── Analysis ───────── */}
      <section ref={analysisRef} id={`${P}-analysis`} tabIndex={-1} aria-labelledby={`${uid}-analysis`} className="scroll-mt-28 space-y-5 rounded-2xl border border-[#AF00E8]/20 bg-white p-5 focus:outline-none sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 id={`${uid}-analysis`} className="text-sm font-bold uppercase tracking-[0.12em] text-[#7a1fa2]">SEO analysis</h3>
          <p className="text-sm text-gray-600">{reviewCount === 0 ? "Nothing flagged for review" : `${reviewCount} ${reviewCount === 1 ? "point" : "points"} to review`}</p>
        </div>
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ["Title characters", a.title.length, `guidance ${a.title.min}–${a.title.max}`],
            ["Title remaining", a.title.remaining >= 0 ? a.title.remaining : `${-a.title.remaining} over`, STATUS[a.title.status].text],
            ["Description characters", a.description.length, `guidance ${a.description.min}–${a.description.max}`],
            ["Description remaining", a.description.remaining >= 0 ? a.description.remaining : `${-a.description.remaining} over`, STATUS[a.description.status].text],
          ].map(([label, value, note]) => (
            <div key={label as string} className="flex flex-col-reverse justify-end rounded-xl border border-gray-200 bg-white p-4">
              <dt className="mt-1 text-xs leading-snug text-gray-600">{label}<span className="block text-gray-500">{note}</span></dt>
              <dd className="text-xl font-bold tabular-nums text-[#1a1a1a]">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-5 lg:grid-cols-2">
          {AREAS.map(({ key, title: heading }) => {
            const items = a.checks.filter((c) => c.area === key);
            if (!items.length) return null;
            return (
              <div key={key} data-area={key}>
                <SubHeading>{heading}</SubHeading>
                <ul className="mt-2 space-y-2">
                  {items.map((c) => {
                    const t = TONE[c.tone];
                    return (
                      <li key={c.text} data-tone={c.tone} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                        <t.Icon aria-hidden="true" className={`mt-0.5 h-4 w-4 shrink-0 ${t.cls}`} />
                        <span><span className="sr-only">{t.label}: </span>{c.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
        <p className="border-t border-gray-100 pt-4 text-xs leading-relaxed text-gray-500">
          Indicative guidance only. Display width and device matter more than a fixed character count, and none of these checks are Google ranking rules.
        </p>
      </section>

      {/* ───────── Suggestions ───────── */}
      <section aria-labelledby={`${uid}-suggest`} className="space-y-5 rounded-2xl border border-gray-200 bg-[#faf9f7] p-5 sm:p-6">
        <div>
          <h3 id={`${uid}-suggest`} className="text-sm font-bold uppercase tracking-[0.12em] text-[#7a1fa2]">Title and description ideas (optional)</h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            Builds several alternatives from fixed templates using your primary keyword, page topic, target audience and page type (section B). It does not use
            an AI service or keyword research. Edit any suggestion, then copy it or use it as your title or description.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <TextField
            id={`${P}-topic`} label="Page topic" value={topic} onChange={setTopic} maxLength={120} error={sugErrors.topic}
            placeholder="e.g. Website design and build" help="What the page covers. If blank, the primary keyword is used."
          />
          <TextField id={`${P}-brand`} label="Brand name" value={brand} onChange={setBrand} maxLength={60} error={sugErrors.brand} placeholder="e.g. Example Ltd" help="Added to the end of title suggestions." />
        </div>
        {(sugErrors.keyword || sugErrors.audience) && <Notice tone="warn">{sugErrors.keyword ?? sugErrors.audience}</Notice>}
        <button type="button" className={BTN_PRIMARY} onClick={generate}>
          <RiMagicLine aria-hidden="true" className="h-4 w-4" />Generate suggestions
        </button>

        {sug && (
          <div ref={sugRef} tabIndex={-1} id={`${P}-suggestions`} className="space-y-6 focus:outline-none">
            <Warnings items={sugWarnings} />
            <div>
              <SubHeading level={4}>Title suggestions</SubHeading>
              <ol className="mt-3 space-y-3">
                {sug.titles.map((s, i) => (
                  <SuggestionItem
                    key={i} id={`${P}-sug-title-${i}`} label={`Title option ${i + 1}`} value={s} onChange={editSug("titles", i)}
                    onUse={() => use("title", s)} useLabel="Use as page title" min={guidance.titleMin} max={guidance.titleMax}
                  />
                ))}
              </ol>
            </div>
            <div>
              <SubHeading level={4}>Description suggestions</SubHeading>
              <ol className="mt-3 space-y-3">
                {sug.descriptions.map((s, i) => (
                  <SuggestionItem
                    key={i} id={`${P}-sug-description-${i}`} label={`Description option ${i + 1}`} value={s} onChange={editSug("descriptions", i)}
                    onUse={() => use("description", s)} useLabel="Use as meta description" min={guidance.descMin} max={guidance.descMax}
                  />
                ))}
              </ol>
            </div>
            <Notice tone="warn">Check that every suggestion accurately describes your page before you use it. Templates cannot know what the page actually offers.</Notice>
          </div>
        )}
      </section>
    </div>
  );
}
