"use client";
// AI Automation ROI Calculator (/resources/free-tools/ai-automation-roi-calculator).
// Formulas, validation and exports: the ROI section of ../../_lib/hub-logic.ts.
// Results appear after the first "Calculate" and then update as inputs change.
import { useState, type ReactNode } from "react";
import {
  ROI_DEFAULTS, ROI_LABELS, calculateAutomationRoi, fmtGbp, fmtNum, fmtPct, roiCsv, roiReport, roiWorkings,
  type RoiField, type RoiInput, type RoiResult,
} from "../../_lib/hub-logic";
import {
  BTN_PRIMARY, BTN_SECONDARY, CopyButton, DownloadButton, ErrorSummary, Notice, ResetButton, ResultPanel, SERIF, Stat, SubHeading,
  TextField, ToolForm, Warnings, printText, useRevealOnChange,
} from "./ui";

const P = "roi";

const FIELDS: Record<RoiField, { help: string; prefix?: string; suffix?: string; optional?: boolean }> = {
  employees: { help: "People who regularly do this task. Whole numbers, 0 or more." },
  hoursPerWeek: { help: "Average time each person spends on the task in a week (0–80).", suffix: "hrs" },
  hourlyCost: { help: "Gross pay per hour; add employer National Insurance and pension for a fuller cost.", prefix: "£" },
  weeksPerYear: { help: "Weeks actually worked after holidays and bank holidays (1–52). 46 is a common UK assumption.", suffix: "weeks" },
  automationPct: { help: "Share of the task's time you expect automation to remove (0–100). Exceptions and checks usually stay with people.", suffix: "%" },
  monthlyCost: { help: "Software, AI usage, hosting and support per month. Leave blank if unknown: £0 is used.", prefix: "£", optional: true },
  implementationCost: { help: "One-off set-up, build, integration and training. Needed for first-year ROI; leave blank if unknown.", prefix: "£", optional: true },
};

function Group({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 rounded-2xl border border-gray-200 bg-[#fcfbfa] p-4 sm:p-5">
      <legend className="px-1 text-base font-bold text-[#1a1a1a]" style={SERIF}>{title}</legend>
      <p className="text-sm text-gray-600">{intro}</p>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

/** Horizontal bars for a breakdown; the figures are also given as text, so the bars are decorative. */
function Bars({ rows }: { rows: { label: string; value: number; tone: "gross" | "cost" | "net" }[] }) {
  const max = Math.max(...rows.map((r) => Math.abs(r.value)), 1);
  const tone = { gross: "bg-[#AF00E8]", cost: "bg-[#E3A600]", net: "bg-[#14b8a6]" };
  return (
    <ul className="mt-3 space-y-3">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="flex justify-between gap-3 text-sm">
            <span className="text-gray-700">{r.label}</span>
            <span className={`font-semibold tabular-nums ${r.value < 0 ? "text-red-700" : "text-[#1a1a1a]"}`}>{fmtGbp(r.value)}</span>
          </div>
          <div className="mt-1.5 h-2.5 rounded-full bg-gray-100" aria-hidden="true">
            <div className={`h-full rounded-full ${r.value < 0 ? "bg-red-400" : tone[r.tone]}`} style={{ width: `${(Math.abs(r.value) / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Results({ r, warnings }: { r: RoiResult; warnings: string[] }) {
  const mc = r.input.monthlyCost === null ? "not entered" : undefined;
  return (
    <ResultPanel
      id={`${P}-results`}
      title="Your estimated automation savings"
      actions={
        <>
          <CopyButton text={() => roiReport(r)} label="Copy results" />
          <DownloadButton filename="ai-automation-roi.csv" mime="text/csv" text={() => roiCsv(r)} label="Download CSV" />
          <button type="button" className={BTN_SECONDARY} onClick={() => printText("AI automation ROI estimate", roiReport(r))}>Print report</button>
        </>
      }
    >
      <Warnings items={warnings} />

      <div>
        <SubHeading>Hours saved</SubHeading>
        <dl className="mt-3 grid gap-3 sm:grid-cols-3">
          <Stat label="Weekly hours saved" note={`of ${fmtNum(r.weeklyHours)} hours a week on the task`} value={fmtNum(r.weeklyHoursSaved)} />
          <Stat label="Monthly hours saved" value={fmtNum(r.monthlyHoursSaved)} />
          <Stat label="Annual hours saved" note={`over ${fmtNum(r.input.weeksPerYear)} working weeks`} value={fmtNum(r.annualHoursSaved)} />
        </dl>
      </div>

      <div className="grid gap-6">
        <div className="rounded-xl border border-gray-100 p-4">
          <SubHeading>Each month</SubHeading>
          <dl className="mt-3 grid gap-3 sm:grid-cols-3">
            <Stat label="Gross labour value saved" value={fmtGbp(r.monthlyGross)} />
            <Stat label="Operating costs" note={mc} value={fmtGbp(r.monthlyOperating)} />
            <Stat label="Net estimated saving" value={fmtGbp(r.monthlyNet)} tone="accent" />
          </dl>
          <Bars rows={[
            { label: "Gross labour value", value: r.monthlyGross, tone: "gross" },
            { label: "Operating costs", value: -r.monthlyOperating, tone: "cost" },
            { label: "Net estimated saving", value: r.monthlyNet, tone: "net" },
          ]} />
        </div>
        <div className="rounded-xl border border-gray-100 p-4">
          <SubHeading>First year</SubHeading>
          <dl className="mt-3 grid gap-3 sm:grid-cols-3">
            <Stat label="Annual net estimated saving" note="before implementation cost" value={fmtGbp(r.annualNet)} />
            <Stat label="First-year net benefit" note="after implementation cost" value={fmtGbp(r.firstYearNet)} tone="accent" />
            <Stat label="First-year ROI" note={r.firstYearRoiPct === null ? "needs an implementation cost above £0" : "net benefit ÷ implementation cost"} value={fmtPct(r.firstYearRoiPct)} tone="accent" />
          </dl>
          <Bars rows={[
            { label: "Annual gross labour value", value: r.annualGross, tone: "gross" },
            { label: "Annual operating costs", value: -r.annualOperating, tone: "cost" },
            { label: "One-time implementation cost", value: -r.implementation, tone: "cost" },
            { label: "First-year net benefit", value: r.firstYearNet, tone: "net" },
          ]} />
        </div>
      </div>

      <div>
        <SubHeading>How these figures were calculated</SubHeading>
        {/* Stacked list on small screens, table from sm up (only one is displayed, so it is read once). */}
        <ol className="mt-3 space-y-2 sm:hidden">
          {roiWorkings(r).map((w) => (
            <li key={w.label} className="rounded-lg border border-gray-100 px-3 py-2.5 text-sm">
              <span className="flex justify-between gap-3"><span className="font-semibold text-[#1a1a1a]">{w.label}</span><span className="font-semibold tabular-nums text-[#1a1a1a]">{w.value}</span></span>
              <span className="mt-0.5 block text-gray-600">{w.formula}</span>
            </li>
          ))}
        </ol>
        <div className="mt-3 hidden overflow-x-auto rounded-xl border border-gray-100 sm:block">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Formulas with your figures</caption>
            <thead className="bg-[#faf5fd] text-xs uppercase tracking-[0.08em] text-gray-600">
              <tr><th scope="col" className="px-3 py-2">Figure</th><th scope="col" className="px-3 py-2">Calculation</th><th scope="col" className="px-3 py-2 text-right">Result</th></tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {roiWorkings(r).map((w) => (
                <tr key={w.label}>
                  <th scope="row" className="px-3 py-2 font-semibold text-[#1a1a1a]">{w.label}</th>
                  <td className="px-3 py-2 text-gray-700">{w.formula}</td>
                  <td className="px-3 py-2 text-right font-semibold tabular-nums text-[#1a1a1a]">{w.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Notice>
        These are estimates based on your figures, not guaranteed savings or actual project costs. Time saved becomes a cash saving only if it is redeployed or costs fall, and real results depend on how complex the workflow is and how well the automation is implemented.
      </Notice>
    </ResultPanel>
  );
}

export default function AiRoiTool() {
  const [v, setV] = useState<RoiInput>(ROI_DEFAULTS);
  const [submitted, setSubmitted] = useState(false);
  const calc = submitted ? calculateAutomationRoi(v) : null;
  const errors = calc && !calc.ok ? calc.errors : {};
  const resultRef = useRevealOnChange(submitted);

  const field = (name: RoiField) => {
    const f = FIELDS[name];
    return (
      <TextField
        id={`${P}-${name}`}
        label={ROI_LABELS[name]}
        help={f.help}
        prefix={f.prefix}
        suffix={f.suffix}
        value={v[name]}
        onChange={(val) => setV((s) => ({ ...s, [name]: val }))}
        inputMode="decimal"
        error={errors[name]}
        required={!f.optional}
      />
    );
  };

  return (
    <div className="space-y-8">
      <ToolForm
        label="AI automation ROI calculator"
        onSubmit={() => setSubmitted(true)}
        actions={
          <>
            <button type="submit" className={BTN_PRIMARY}>Calculate savings</button>
            <ResetButton onReset={() => { setV(ROI_DEFAULTS); setSubmitted(false); }} label="Reset calculator" />
            {submitted && calc?.ok && <p className="text-sm text-gray-600">Results update as you change the figures.</p>}
          </>
        }
      >
        <Notice>The starting figures are an example. Replace them with figures for one task in your business.</Notice>
        <ErrorSummary errors={errors} labels={ROI_LABELS} idPrefix={P} />
        <Group title="A. Current process" intro="The task as it is done today.">
          {field("employees")}
          {field("hoursPerWeek")}
          {field("hourlyCost")}
          {field("weeksPerYear")}
        </Group>
        <Group title="B. Automation assumptions" intro="What you expect automation to change and cost. Costs are optional.">
          {field("automationPct")}
          <div className="hidden sm:block" aria-hidden="true" />
          {field("monthlyCost")}
          {field("implementationCost")}
        </Group>
      </ToolForm>

      {calc?.ok && (
        <div ref={resultRef}>
          <Results r={calc.result} warnings={calc.warnings} />
        </div>
      )}
    </div>
  );
}
