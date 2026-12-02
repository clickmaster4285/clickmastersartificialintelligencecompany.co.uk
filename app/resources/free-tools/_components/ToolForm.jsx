"use client";
// The working form and results for one free tool. Ported from the Free Tools pack
// prototype (src/ui.js) to React state. Everything runs in the browser: nothing entered
// is sent anywhere or stored. Validation and calculation come from ../_lib/logic.mjs.
import { useId, useRef, useState } from "react";
import {
  aiReadiness, aiRoi, apiComplexity, cloudCost, dbStorage, formatBytes, mobileAppCost, mrrArr, requirementsDraft,
  saasPricing, softwareCost,
} from "../_lib/logic.mjs";
import { ASSUMPTION_SETS, findTool } from "../_data/tools";

const RUN = {
  "ai-roi-calculator": aiRoi,
  "ai-readiness-assessment": aiReadiness,
  "mrr-arr-calculator": mrrArr,
  "saas-pricing-calculator": saasPricing,
  "software-development-cost-calculator": softwareCost,
  "mobile-app-cost-calculator": mobileAppCost,
  "database-storage-estimator": dbStorage,
  "cloud-hosting-cost-planner": cloudCost,
  "api-integration-checker": apiComplexity,
  "software-requirements-generator": requirementsDraft,
};

// ─────────────────────────────── formatting ───────────────────────────────

const gbp = (v, dp = 0) =>
  v === null || v === undefined
    ? "—"
    : `${v < 0 ? "−" : ""}£${Math.abs(v).toLocaleString("en-GB", { minimumFractionDigits: dp, maximumFractionDigits: dp })}`;
const num = (v, dp = 0) => (v === null || v === undefined ? "—" : Number(v).toLocaleString("en-GB", { maximumFractionDigits: dp }));

const INPUT =
  "mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-[15px] text-[#1a1a1a] focus:border-[#AF00E8] focus:outline-none focus:ring-2 focus:ring-[#AF00E8]/25 aria-[invalid=true]:border-red-500";
const BTN_PRIMARY = "inline-flex items-center rounded-lg bg-[#AF00E8] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9500c6]";
const BTN_SECONDARY = "inline-flex items-center rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 hover:border-[#AF00E8]";

const initialValues = (tool) =>
  Object.fromEntries(tool.fields.map((f) => [f.name, f.type === "checkbox" ? Boolean(f.def) : f.type === "radio" ? "" : String(f.def ?? "")]));

// ─────────────────────────────── result pieces ───────────────────────────────

function Big({ children }) {
  return <p className="text-xl font-bold leading-snug text-[#1a1a1a] sm:text-2xl" style={{ fontFamily: "Garamond, serif" }}>{children}</p>;
}
function Rows({ rows, head }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-left text-sm">
        {head && (
          <thead className="bg-[#faf5fd]">
            <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-2.5 font-semibold text-[#1a1a1a]">{h}</th>)}</tr>
          </thead>
        )}
        <tbody className="divide-y divide-gray-100 bg-white">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => j === 0
                ? <th key={j} scope="row" className="px-4 py-2.5 font-normal text-gray-700">{c}</th>
                : <td key={j} className="px-4 py-2.5 text-right font-semibold tabular-nums text-[#1a1a1a]">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
const Note = ({ children }) => <p className="text-sm leading-relaxed text-gray-600">{children}</p>;
const Warn = ({ children }) => (
  <p className="rounded-lg border border-[#E3A600]/40 bg-[#fffaeb] px-3.5 py-2.5 text-sm text-[#5c4300]">{children}</p>
);

function EstimateResult({ r }) {
  return (
    <>
      <Big>{num(r.effortRange[0])}–{num(r.effortRange[1])} person-days</Big>
      <p className="text-[15px] leading-relaxed text-gray-700">
        Central estimate: <strong>{num(r.effortDays, 1)} person-days</strong>
        {r.costRange
          ? <>. At your day rate of {gbp(r.dayRate)}: <strong>{gbp(r.costRange[0])}–{gbp(r.costRange[1])}</strong> (excluding VAT).</>
          : <>. Enter a day rate to convert effort into a cost range.</>}
      </p>
      <p className="text-[15px] text-gray-700">Main cost drivers: {r.mainDrivers.join(", ")}.</p>
      <Rows head={["Item", "Days"]} rows={r.breakdown.map((b) => [b.label, num(b.days, 1)])} />
      <Note><strong>Not included:</strong> {r.exclusions.join("; ")}.</Note>
      <Note>This is an indicative planning range from the assumptions shown, not a quote. Real estimates depend on detailed requirements.</Note>
    </>
  );
}

function DraftResult({ r }) {
  const [copied, setCopied] = useState("");
  const copy = () =>
    navigator.clipboard?.writeText(r.markdown).then(() => setCopied("Copied"), () => setCopied("Copy failed: select the text below"));
  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([r.markdown], { type: "text/markdown" }));
    a.download = "draft-requirements.md";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  return (
    <>
      <Big>
        Draft created: {r.counts.features} feature{r.counts.features === 1 ? "" : "s"}, {r.counts.openQuestions} open questions
      </Big>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={copy} className={BTN_SECONDARY}>Copy draft</button>
        <button type="button" onClick={download} className={BTN_SECONDARY}>Download as Markdown</button>
        {copied && <span role="status" className="text-sm text-gray-600">{copied}</span>}
      </div>
      <pre className="max-h-[480px] overflow-auto whitespace-pre-wrap rounded-xl border border-gray-200 bg-[#faf9f7] p-4 text-[13px] leading-relaxed text-gray-800">{r.markdown}</pre>
    </>
  );
}

const RESULTS = {
  "ai-roi-calculator": (r) => (
    <>
      <Big>{r.roiPct === null ? "ROI not applicable" : `Estimated ROI over ${r.years} year${r.years === 1 ? "" : "s"}: ${num(r.roiPct, 1)}%`}</Big>
      <Rows rows={[
        ["Hours spent on the task per year today", num(r.hoursPerYear, 1)],
        ["Estimated hours saved per year", num(r.hoursSavedPerYear, 1)],
        ["Estimated annual value of time saved", gbp(r.annualBenefit)],
        [`Total estimated benefit (${r.years} yr)`, gbp(r.totalBenefit)],
        [`Total cost (${r.years} yr, implementation + running)`, gbp(r.totalCost)],
        ["Net difference", gbp(r.net)],
        ["Payback period", r.paybackMonths === null ? r.paybackNote : `${num(r.paybackMonths, 1)} months${r.paybackNote ? ` (${r.paybackNote})` : ""}`],
      ]} />
      {r.warnings.map((w) => <Warn key={w}>{w}</Warn>)}
      <Note>&ldquo;Value of time saved&rdquo; is the cost of staff time freed up. It becomes a cash saving only if that time is redeployed or costs actually fall.</Note>
    </>
  ),
  "ai-readiness-assessment": (r) => (
    <>
      <Big>Readiness score: {r.score} / 100 · {r.band}</Big>
      <p className="text-[15px] leading-relaxed text-gray-700">{r.summary}</p>
      {r.strengths.length > 0 && <p className="text-[15px] text-gray-700"><strong>Strengths:</strong> {r.strengths.join(", ")}.</p>}
      {r.gaps.length > 0 ? (
        <div>
          <h3 className="text-base font-bold text-[#1a1a1a]">Gaps and next steps</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-gray-700 marker:text-[#AF00E8]">
            {r.gaps.map((g) => <li key={g.id}><strong>{g.label}:</strong> {g.action}</li>)}
          </ul>
        </div>
      ) : <p className="text-[15px] text-gray-700">No major gaps identified from your answers.</p>}
      <Note>A self-assessment to guide planning, based only on your answers. It is not an audit.</Note>
    </>
  ),
  "mrr-arr-calculator": (r) => (
    <>
      <Big>MRR {gbp(r.startMRR)} → {gbp(r.endMRR)} · ARR {gbp(r.endARR)}</Big>
      <Rows rows={[
        ["Starting MRR / ARR", `${gbp(r.startMRR)} / ${gbp(r.startARR)}`],
        ["New MRR", gbp(r.newMRR)],
        ["Churned MRR", gbp(r.churnedMRR)],
        ["Expansion MRR", gbp(r.expansionMRR)],
        ["Net new MRR", gbp(r.netNewMRR)],
        ["Monthly customer churn rate", `${num(r.customerChurnRatePct, 2)}%`],
      ]} />
      <h3 className="text-base font-bold text-[#1a1a1a]">Projection (if this month&rsquo;s movements continue)</h3>
      <Rows head={["Month", "Customers", "MRR"]} rows={r.projection.map((p) => [String(p.month), num(p.customers), gbp(p.mrr)])} />
      {r.notes.map((x) => <Warn key={x}>{x}</Warn>)}
      <Note>ARR here is an annualised run rate (MRR × 12), not booked or recognised revenue.</Note>
    </>
  ),
  "saas-pricing-calculator": (r) => (
    <>
      <Big>Monthly revenue {gbp(r.revenue)} · after selected costs {gbp(r.afterFixedCosts)}</Big>
      <Rows rows={[
        ["Revenue (monthly / annualised)", `${gbp(r.revenue)} / ${gbp(r.annualRevenue)}`],
        ["Payment processing fees", gbp(r.paymentFees, 2)],
        ["Per-customer costs", gbp(r.variableCosts)],
        ["Contribution (before fixed costs)", `${gbp(r.contribution)}${r.contributionMarginPct === null ? "" : ` (${num(r.contributionMarginPct, 1)}% of revenue)`}`],
        ["After the fixed costs you entered", gbp(r.afterFixedCosts)],
        ["Contribution per customer", gbp(r.unitContribution, 2)],
        ["Break-even customers", r.breakEvenCustomers === null ? r.breakEvenNote : num(r.breakEvenCustomers)],
      ]} />
      <Note>&ldquo;After the fixed costs you entered&rdquo; is not profit: it excludes any costs you did not enter, and tax.</Note>
    </>
  ),
  "software-development-cost-calculator": (r) => <EstimateResult r={r} />,
  "mobile-app-cost-calculator": (r) => <EstimateResult r={r} />,
  "database-storage-estimator": (r) => (
    <>
      <Big>Database: {formatBytes(r.liveBytes)} · Backups: {formatBytes(r.backupBytes)}</Big>
      <Rows rows={[
        ["Projected records", num(r.projectedRecords)],
        ["Raw data", formatBytes(r.dataBytes)],
        ["Database size incl. indexes and overhead", formatBytes(r.liveBytes)],
        ["Backup storage", formatBytes(r.backupBytes)],
        ["Total", formatBytes(r.totalBytes)],
      ]} />
      <Rows head={["Year", "Records", "Database size"]} rows={r.yearly.map((y) => [String(y.year), num(y.records), formatBytes(y.liveBytes)])} />
    </>
  ),
  "cloud-hosting-cost-planner": (r) => (
    <>
      <Big>Estimated {gbp(r.monthly, 2)} per month · {gbp(r.annual)} per year</Big>
      <Rows head={["Item", "Monthly"]} rows={[
        ...r.lines.map((l) => [l.label, gbp(l.monthly, 2)]),
        ["Production", gbp(r.production, 2)],
        ["Non-production environments", gbp(r.nonProduction, 2)],
      ]} />
      <Note>Uses only the prices you entered. Check your provider&rsquo;s current pricing, currency and tax; discounts and free tiers are not included.</Note>
    </>
  ),
  "api-integration-checker": (r) => (
    <>
      <Big>Complexity: {r.band} ({r.score} of {r.max})</Big>
      <h3 className="text-base font-bold text-[#1a1a1a]">Integration checklist</h3>
      <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-gray-700 marker:text-[#AF00E8]">
        {r.checklist.map((c) => <li key={c}>{c}</li>)}
      </ul>
      <Note>An indicative rating to guide planning, not a technical assessment of a specific API.</Note>
    </>
  ),
  "software-requirements-generator": (r) => <DraftResult r={r} />,
};

// ─────────────────────────────── assumptions editor ───────────────────────────────

function AssumptionsEditor({ set, overrides, setOverrides, uid }) {
  const A = ASSUMPTION_SETS[set];
  const update = (key, sub, raw) => {
    setOverrides((o) => {
      const next = { ...o };
      if (sub) next[key] = { ...(o[key] ?? {}), [sub]: raw };
      else next[key] = raw;
      return next;
    });
  };
  const valueOf = (key, sub) => (sub ? overrides[key]?.[sub] : overrides[key]) ?? String(sub ? A[key].values[sub] : A[key].value);
  return (
    <details className="rounded-2xl border border-gray-200 bg-[#faf9f7] p-5">
      <summary className="cursor-pointer text-sm font-semibold text-[#1a1a1a]">View and edit assumptions</summary>
      <p className="mt-3 text-sm text-gray-600">
        Starting assumptions for planning, not ClickMasters rates. Changes apply to your next calculation; negative or
        non-numeric values are ignored.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {Object.entries(A).map(([key, a]) => (
          <fieldset key={key} className="rounded-xl border border-gray-200 bg-white p-4">
            <legend className="px-1 text-sm font-semibold text-gray-800">{a.label}</legend>
            <div className="grid grid-cols-2 gap-3">
              {("values" in a ? Object.keys(a.values) : [null]).map((sub) => {
                const id = `${uid}-as-${key}-${sub ?? "v"}`;
                return (
                  <div key={sub ?? "v"}>
                    <label htmlFor={id} className="text-xs capitalize text-gray-600">{sub ? sub.replace(/-/g, " ") : "Value"}</label>
                    <input
                      id={id}
                      type="text"
                      inputMode="decimal"
                      value={valueOf(key, sub)}
                      onChange={(e) => update(key, sub, e.target.value)}
                      className={`${INPUT} py-1.5 text-sm`}
                    />
                  </div>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </details>
  );
}

/** Converts the editor's strings to the numeric overrides logic.mjs expects (invalid values dropped). */
function numericOverrides(overrides) {
  const out = {};
  for (const [k, v] of Object.entries(overrides)) {
    if (v && typeof v === "object") {
      for (const [kk, vv] of Object.entries(v)) {
        const n = Number(String(vv).trim());
        if (String(vv).trim() !== "" && Number.isFinite(n) && n >= 0) (out[k] ??= {})[kk] = n;
      }
    } else {
      const n = Number(String(v).trim());
      if (String(v).trim() !== "" && Number.isFinite(n) && n >= 0) out[k] = n;
    }
  }
  return out;
}

// ─────────────────────────────── the form ───────────────────────────────

export default function ToolForm({ slug }) {
  const tool = findTool(slug);
  const uid = useId();
  const [values, setValues] = useState(() => initialValues(tool));
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [overrides, setOverrides] = useState({});
  const resultRef = useRef(null);
  const formRef = useRef(null);

  const set = (name, v) => setValues((s) => ({ ...s, [name]: v }));
  const fid = (name) => `${uid}-${name}`;

  const submit = (e) => {
    e.preventDefault();
    const r = RUN[slug](values, numericOverrides(overrides));
    if (!r.ok) {
      setErrors(r.errors);
      setResult(null);
      // Focus the first invalid field.
      const first = tool.fields.find((f) => r.errors[f.name]);
      if (first) formRef.current?.querySelector(`[name="${first.name}"]`)?.focus();
      return;
    }
    setErrors({});
    setResult(r.result);
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const reset = () => {
    setValues(initialValues(tool));
    setErrors({});
    setResult(null);
    setOverrides({});
  };

  const fillExample = () => setValues((s) => ({ ...s, ...Object.fromEntries(Object.entries(tool.example).map(([k, v]) => [k, String(v)])) }));

  const err = (name) => (
    <p id={`${fid(name)}-err`} role="alert" className="mt-1 text-sm font-medium text-red-600 empty:hidden">{errors[name] ?? ""}</p>
  );
  const describedBy = (f) => [f.help && `${fid(f.name)}-help`, `${fid(f.name)}-err`].filter(Boolean).join(" ");
  const help = (f) => (f.help ? <p id={`${fid(f.name)}-help`} className="mt-1 text-xs text-gray-500">{f.help}</p> : null);

  const isRadioTool = tool.fields.every((f) => f.type === "radio");

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
      <form ref={formRef} noValidate onSubmit={submit} onReset={(e) => { e.preventDefault(); reset(); }} className="space-y-6">
        <div className={isRadioTool ? "space-y-6" : "grid gap-5 sm:grid-cols-2"}>
          {tool.fields.map((f) => {
            if (f.type === "radio") {
              return (
                <fieldset key={f.name} aria-describedby={`${fid(f.name)}-err`} className="rounded-2xl border border-gray-200 p-4 sm:p-5">
                  <legend className="px-1 text-[15px] font-semibold text-[#1a1a1a]">{f.label}</legend>
                  <div className="mt-2 space-y-2">
                    {f.options.map(([v, l]) => (
                      <label key={v} className="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-1.5 text-[15px] text-gray-700 hover:bg-[#faf5fd]">
                        <input
                          type="radio"
                          name={f.name}
                          value={v}
                          checked={values[f.name] === v}
                          onChange={() => set(f.name, v)}
                          className="mt-1 h-4 w-4 accent-[#AF00E8]"
                        />
                        {l}
                      </label>
                    ))}
                  </div>
                  {err(f.name)}
                </fieldset>
              );
            }
            if (f.type === "checkbox") {
              return (
                <div key={f.name} className="flex items-center gap-3 self-end rounded-lg border border-gray-200 px-3.5 py-3">
                  <input
                    id={fid(f.name)}
                    type="checkbox"
                    name={f.name}
                    checked={values[f.name]}
                    onChange={(e) => set(f.name, e.target.checked)}
                    className="h-4 w-4 accent-[#AF00E8]"
                  />
                  <label htmlFor={fid(f.name)} className="text-[15px] text-gray-800">{f.label}</label>
                </div>
              );
            }
            const wide = f.type === "textarea";
            return (
              <div key={f.name} className={wide ? "sm:col-span-2" : ""}>
                <label htmlFor={fid(f.name)} className="text-sm font-semibold text-gray-800">{f.label}</label>
                {f.type === "select" ? (
                  <select
                    id={fid(f.name)}
                    name={f.name}
                    value={values[f.name]}
                    onChange={(e) => set(f.name, e.target.value)}
                    aria-describedby={describedBy(f)}
                    aria-invalid={errors[f.name] ? true : undefined}
                    className={INPUT}
                  >
                    {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                ) : f.type === "textarea" ? (
                  <textarea
                    id={fid(f.name)}
                    name={f.name}
                    rows={3}
                    value={values[f.name]}
                    onChange={(e) => set(f.name, e.target.value)}
                    aria-describedby={describedBy(f)}
                    aria-invalid={errors[f.name] ? true : undefined}
                    className={INPUT}
                  />
                ) : (
                  <input
                    id={fid(f.name)}
                    name={f.name}
                    type="text"
                    inputMode={f.type === "number" ? "decimal" : undefined}
                    value={values[f.name]}
                    onChange={(e) => set(f.name, e.target.value)}
                    aria-describedby={describedBy(f)}
                    aria-invalid={errors[f.name] ? true : undefined}
                    className={INPUT}
                  />
                )}
                {help(f)}
                {err(f.name)}
              </div>
            );
          })}
        </div>

        {tool.assumptions && (
          <AssumptionsEditor set={tool.assumptions} overrides={overrides} setOverrides={setOverrides} uid={uid} />
        )}

        <div className="flex flex-wrap gap-3">
          <button type="submit" className={BTN_PRIMARY}>{slug === "software-requirements-generator" ? "Create draft" : "Calculate"}</button>
          <button type="reset" className={BTN_SECONDARY}>Reset</button>
          {tool.example && <button type="button" onClick={fillExample} className={BTN_SECONDARY}>Fill illustrative example</button>}
        </div>
      </form>

      <div
        ref={resultRef}
        tabIndex={-1}
        aria-live="polite"
        aria-label="Result"
        className={result ? "mt-8 space-y-4 rounded-2xl border border-[#AF00E8]/20 bg-[#faf5fd] p-5 focus:outline-none sm:p-6" : "sr-only"}
      >
        {result && RESULTS[slug](result)}
      </div>
    </div>
  );
}
