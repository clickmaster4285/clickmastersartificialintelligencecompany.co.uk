"use client";
// UTM Link Builder (/resources/free-tools/utm-link-builder). URL logic: ../../_lib/utm.ts.
// Everything runs in the browser; nothing is sent or stored.
import { useMemo, useState, type ReactNode } from "react";
import {
  MEDIUM_SUGGESTIONS, NAME_EMPTY, SOURCE_SUGGESTIONS, UTM_EMPTY, UTM_FIELDS, UTM_LABELS,
  buildUtmUrl, campaignName, parseUrl, tidyValue, utmCsv, utmTxt,
  type ExistingChoice, type NameParts, type UtmField, type UtmInput,
} from "../../_lib/utm";
import {
  BTN_GHOST, BTN_PRIMARY, BTN_SECONDARY, ChoiceGroup, CopyButton, DownloadButton, ErrorSummary, Notice, ResetButton, ResultPanel,
  SubHeading, TextField, ToolForm, Warnings, useRevealOnChange,
} from "./ui";

const P = "utm";
const CHIP = "rounded-full border px-3 py-1 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";

function Suggestions({ field, items, value, onPick }: { field: string; items: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-1.5" role="group" aria-label={`Suggested ${field} values`}>
      <span className="text-xs text-gray-500">Suggestions:</span>
      {items.map((s) => (
        <button
          key={s}
          type="button"
          aria-pressed={value === s}
          aria-label={`Use ${s} as the ${field}`}
          onClick={() => onPick(s)}
          className={`${CHIP} ${value === s ? "border-[#AF00E8] bg-[#faf5fd] text-[#7a1fa2]" : "border-gray-200 bg-white text-gray-700 hover:border-[#AF00E8]/60"}`}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

function NamingHelper({ onUse }: { onUse: (name: string) => void }) {
  const [n, setN] = useState<NameParts>(NAME_EMPTY);
  const name = campaignName(n);
  const set = (k: keyof NameParts) => (v: string) => setN((s) => ({ ...s, [k]: v }));
  return (
    <details id={`${P}-naming`} className="mt-3 rounded-xl border border-gray-200 bg-[#fcfbfa] p-4">
      <summary className="cursor-pointer text-sm font-semibold text-[#7a1fa2]">Help me build a consistent campaign name</summary>
      <div className="mt-3 space-y-4">
        <p className="text-sm leading-relaxed text-gray-700">
          One common convention is <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[13px] text-[#1a1a1a]">channel_objective_campaign_date</code>: parts separated by underscores, words within a part joined by hyphens, all in lower case. Fill in the parts you use; empty parts are left out.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField id={`${P}-name-channel`} label="Channel" value={n.channel} onChange={set("channel")} placeholder="e.g. email" maxLength={40} />
          <TextField id={`${P}-name-objective`} label="Objective" value={n.objective} onChange={set("objective")} placeholder="e.g. lead gen" maxLength={40} />
          <TextField id={`${P}-name-campaign`} label="Campaign or offer" value={n.campaign} onChange={set("campaign")} placeholder="e.g. spring offer" maxLength={60} />
          <TextField id={`${P}-name-date`} label="Date or period" value={n.date} onChange={set("date")} placeholder="e.g. 2027-03" maxLength={20} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="min-w-0 text-sm text-gray-700">
            Campaign name:{" "}
            <output id={`${P}-name-preview`} aria-live="polite" className="break-all font-mono font-semibold text-[#1a1a1a]">{name || "fill in at least one part"}</output>
          </p>
          <button type="button" className={BTN_SECONDARY} disabled={!name} onClick={() => onUse(name)}>Use as campaign name</button>
        </div>
        <p className="text-xs text-gray-500">Illustrative only: agree the parts and their order with your team, write the convention down and use it every time.</p>
      </div>
    </details>
  );
}

export default function UtmBuilderTool() {
  const [v, setV] = useState<UtmInput>(UTM_EMPTY);
  const [attempted, setAttempted] = useState(false);
  const [built, setBuilt] = useState(false);
  const [submitErrors, setSubmitErrors] = useState<string[]>([]);

  const live = useMemo(() => buildUtmUrl(v), [v]);
  const parsed = useMemo(() => parseUrl(v.url), [v.url]);
  const liveErrors: Record<string, string> = live.ok ? {} : live.errors;
  // Inline errors update as you type after the first attempt. The summary lists only what failed at the last
  // submit (shrinking as those are fixed), so it never takes focus away from the field someone is typing in.
  const inline: Record<string, string> = attempted ? liveErrors : {};
  const summary = Object.fromEntries(submitErrors.filter((k) => liveErrors[k]).map((k) => [k, liveErrors[k]]));
  const out = built && live.ok ? live.result : null;
  const resultRef = useRevealOnChange(built);

  const set = (k: keyof UtmInput) => (val: string | string[]) => setV((s) => ({ ...s, [k]: val as string }));
  const submit = () => {
    setAttempted(true);
    if (live.ok) { setSubmitErrors([]); setBuilt(true); } else setSubmitErrors(Object.keys(live.errors));
  };
  const reset = () => { setV(UTM_EMPTY); setAttempted(false); setBuilt(false); setSubmitErrors([]); };
  const keys = UTM_FIELDS.map((f) => f.key);
  const canTidy = keys.some((k) => v[k] && tidyValue(v[k]) !== v[k]);
  const tidy = () => setV((s) => ({ ...s, ...Object.fromEntries(keys.map((k) => [k, tidyValue(s[k])])) }));
  const today = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  const existing = parsed.ok ? parsed.url.utm : [];
  const otherCount = parsed.ok ? parsed.url.pairs.length - existing.length : 0;

  const input = (k: UtmField, extra?: ReactNode) => {
    const f = UTM_FIELDS.find((x) => x.key === k)!;
    return (
      <div>
        <TextField
          id={`${P}-${k}`}
          label={`${f.label} (${f.param})`}
          required={f.required}
          value={v[k]}
          onChange={set(k)}
          error={inline[k]}
          maxLength={200}
          placeholder={`e.g. ${f.example}`}
          help={`${f.help} Example: ${f.example}.`}
        />
        {extra}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <ToolForm
        label="UTM link builder"
        onSubmit={submit}
        actions={
          <>
            <button type="submit" className={BTN_PRIMARY}>Build campaign URL</button>
            <ResetButton onReset={reset} label="Reset form" />
          </>
        }
      >
        <ErrorSummary errors={summary} labels={UTM_LABELS} idPrefix={P} />

        <div>
          <TextField
            id={`${P}-url`}
            label="Website URL"
            required
            type="url"
            inputMode="url"
            value={v.url}
            onChange={set("url")}
            error={inline.url}
            placeholder="https://www.example.co.uk/offer"
            help="The full address of the page people should land on, starting with https://. Existing parameters and any #section are kept."
          />
          {parsed.ok && (otherCount > 0 || parsed.url.hash) && (
            <p id={`${P}-url-info`} className="mt-1.5 text-xs text-[#0f766e]">
              {otherCount > 0 && `${otherCount} existing ${otherCount === 1 ? "parameter" : "parameters"} will be kept. `}
              {parsed.url.hash && `${parsed.url.hash} will stay at the end.`}
            </p>
          )}
        </div>

        {existing.length > 0 && (
          <div className="rounded-xl border border-[#E3A600]/50 bg-[#fffbeb] p-4">
            <ChoiceGroup
              id={`${P}-existing`}
              legend={<>This URL already has UTM parameters: <span className="break-all font-mono font-normal">{existing.map((x) => `${x.key}=${x.value}`).join(", ")}</span></>}
              required
              columns={2}
              options={[["replace", "Replace them with the values below"], ["keep", "Keep the existing values and add only what is missing"]]}
              value={v.existing}
              onChange={(val) => setV((s) => ({ ...s, existing: val as ExistingChoice }))}
              error={inline.existing}
              help="A link should carry each UTM parameter only once. Other parameters are always kept."
            />
            {v.existing === "replace" && (
              <p id={`${P}-replace-warning`} className="mt-2 text-sm font-medium text-[#92400e]">Warning: the existing UTM values will be removed from the URL, including any you leave empty below.</p>
            )}
          </div>
        )}

        <fieldset className="min-w-0 space-y-5">
          <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a1fa2]">Required UTM parameters</legend>
          <div className="grid gap-5 lg:grid-cols-2 [&>*]:min-w-0">
            {input("source", <Suggestions field="campaign source" items={SOURCE_SUGGESTIONS} value={v.source} onPick={set("source")} />)}
            {input("medium", <Suggestions field="campaign medium" items={MEDIUM_SUGGESTIONS} value={v.medium} onPick={set("medium")} />)}
          </div>
          {input("campaign", <NamingHelper onUse={(name) => set("campaign")(name)} />)}
        </fieldset>

        <fieldset className="min-w-0 space-y-5">
          <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a1fa2]">Optional UTM parameters</legend>
          <div className="grid gap-5 lg:grid-cols-2 [&>*]:min-w-0">
            {input("term")}
            {input("content")}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <button type="button" className={`${BTN_GHOST} disabled:cursor-not-allowed disabled:opacity-50`} onClick={tidy} disabled={!canTidy} aria-describedby={`${P}-tidy-help`}>Tidy values</button>
          <p id={`${P}-tidy-help`} className="text-xs text-gray-500">Converts the five values to lower case, with hyphens instead of spaces: the most common convention.</p>
        </div>
      </ToolForm>

      {built && (
        <div ref={resultRef}>
          {out ? (
            <ResultPanel
              id={`${P}-result`}
              title="Your campaign URL"
              actions={
                <>
                  <CopyButton text={out.url} label="Copy full URL" copiedLabel="URL copied" variant="primary" />
                  <DownloadButton filename="utm-campaign-url.txt" text={() => utmTxt(out, today())} label="Download URL (.txt)" />
                  <DownloadButton filename="utm-parameters.csv" text={() => utmCsv(out)} mime="text/csv" label="Download parameters (.csv)" />
                </>
              }
            >
              <p id={`${P}-output`} className="break-all rounded-xl border border-gray-200 bg-[#fcfbfa] p-4 font-mono text-[13px] leading-relaxed text-[#1a1a1a]" aria-live="polite">{out.url}</p>
              <p className="text-xs text-gray-500">The link updates as you edit the fields above. Length: {out.url.length.toLocaleString("en-GB")} characters.</p>
              <Warnings items={out.warnings} />
              <div>
                <SubHeading>UTM parameters</SubHeading>
                <ul id={`${P}-params`} className="mt-2 divide-y divide-gray-100 rounded-xl border border-gray-100">
                  {out.rows.map((r) => (
                    <li key={r.param} data-param={r.param.toLowerCase()} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
                      <span className="w-28 shrink-0 font-mono text-sm text-gray-600">{r.param}</span>
                      <span className="min-w-0 flex-1 break-all text-sm font-semibold text-[#1a1a1a]" data-value>{r.value}</span>
                      {r.status === "kept" && <span className="rounded-full bg-[#fffbeb] px-2 py-0.5 text-xs text-[#92400e]">kept from URL</span>}
                      <CopyButton text={r.pair} label={`Copy ${r.param}`} copiedLabel="Copied" />
                    </li>
                  ))}
                </ul>
                {(out.keptOther > 0 || out.hash) && (
                  <p className="mt-2 text-sm text-gray-600">
                    {out.keptOther > 0 && `${out.keptOther} other ${out.keptOther === 1 ? "parameter was" : "parameters were"} kept unchanged. `}
                    {out.hash && <>The fragment <code className="font-mono">{out.hash}</code> was kept at the end.</>}
                  </p>
                )}
              </div>
              <Notice>Test the link before you share it: open it, check the right page loads, and confirm the visit appears in your analytics real-time report.</Notice>
            </ResultPanel>
          ) : (
            <div id={`${P}-stale`}>
              <Notice tone="warn">Fix the highlighted {Object.keys(liveErrors).length === 1 ? "field" : "fields"} above and the campaign URL will update.</Notice>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
