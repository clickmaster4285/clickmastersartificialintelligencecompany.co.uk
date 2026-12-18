"use client";
// AI Project Complexity Estimator: six-step form and results (/resources/free-tools/ai-project-complexity-estimator).
// Options, points, weights and results logic: ../../_lib/complexity.ts. Everything runs in the browser;
// answers are held in component state only (nothing is sent, stored or kept after a refresh).
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AI_REQUIREMENTS, CATEGORIES, DATA_REQUIREMENTS, EMPTY_INPUT, FEATURES, FIELD_LABELS, INTEGRATIONS, PROJECT_TYPES, SECURITY, STEPS,
  assessComplexity, complexityReport, complexitySummary, toggleOption, validateStep,
  type ComplexityInput, type ComplexityResult, type Opt,
} from "../../_lib/complexity";
import { RiArrowLeftLine, RiArrowRightLine, RiCheckLine } from "../../../../Components/icons";
import {
  BTN_PRIMARY, BTN_SECONDARY, ChoiceGroup, CopyButton, DownloadButton, ErrorSummary, Notice, ResetButton, ResultPanel,
  SERIF, SubHeading, TextAreaField, TextField, printText, useRevealOnChange,
} from "./ui";

const P = "complexity";
const GROUP_OPTS = { features: FEATURES, ai: AI_REQUIREMENTS, data: DATA_REQUIREMENTS, integrations: INTEGRATIONS, security: SECURITY } as const;
type Group = keyof typeof GROUP_OPTS;
const LINK = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";
const BAND = [
  { name: "Low", from: 0, to: 29, cls: "bg-[#a7e9df]" },
  { name: "Moderate", from: 30, to: 59, cls: "bg-[#ffe39a]" },
  { name: "High", from: 60, to: 79, cls: "bg-[#ffc59a]" },
  { name: "Very high", from: 80, to: 100, cls: "bg-[#f6c9d1]" },
];
const bandWidth = (b: (typeof BAND)[number]) => `${b.to - b.from + (b.to === 100 ? 0 : 1)}%`;
const pairs = (l: Opt[]) => l.map((o) => [o.id, o.label] as const);

function ScoreDial({ score }: { score: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-36 w-36 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#f1e6f7" strokeWidth="12" />
        <circle cx="60" cy="60" r={r} fill="none" stroke="url(#complexity-grad)" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${(score / 100) * c} ${c}`} />
        <defs>
          <linearGradient id="complexity-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#14b8a6" />
            <stop offset="100%" stopColor="#AF00E8" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span id={`${P}-score`} className="text-4xl font-bold text-[#1a1a1a]" style={SERIF}>{score}</span>
        <span className="text-xs text-gray-500">out of 100</span>
      </div>
    </div>
  );
}

function LevelScale({ score }: { score: number }) {
  return (
    <div aria-hidden="true" className="mt-4">
      <div className="relative">
        <div className="flex h-2.5 overflow-hidden rounded-full">
          {BAND.map((b) => <span key={b.name} className={b.cls} style={{ width: bandWidth(b) }} />)}
        </div>
        <span className="absolute -top-1 h-4.5 w-1 -translate-x-1/2 rounded-full bg-[#1a1a1a]" style={{ left: `${score}%` }} />
      </div>
      <div className="mt-1.5 flex text-[11px] text-gray-600">
        {BAND.map((b) => (
          <span key={b.name} style={{ width: bandWidth(b) }}>{b.name} <span className="hidden text-gray-400 sm:inline">{b.from}–{b.to}</span></span>
        ))}
      </div>
    </div>
  );
}

/** The full scoring rules, generated from the same constants the calculation uses. */
function ScoringRules() {
  const groups: [string, Opt[]][] = [
    ["A. Project type", PROJECT_TYPES], ["B. Core features", FEATURES], ["C. AI requirements", AI_REQUIREMENTS],
    ["D. Data requirements", DATA_REQUIREMENTS], ["E. Integrations", INTEGRATIONS], ["F. Security and infrastructure", SECURITY],
  ];
  const catTitle = (id: string) => CATEGORIES.find((c) => c.id === id)!.title;
  return (
    <details id={`${P}-rules`} className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
      <summary className="cursor-pointer text-sm font-semibold text-[#7a1fa2] marker:text-[#AF00E8]">See the full scoring rules: every answer&apos;s points and category</summary>
      <div className="mt-4 space-y-5 text-sm leading-relaxed text-gray-700">
        <p>
          Each answer adds fixed points to one category. A category&apos;s score is <strong className="font-semibold text-[#1a1a1a]">min(points, cap) ÷ cap × weight</strong>, rounded to one decimal place, and the overall score is the six category scores added together and rounded. Expected user roles add 0 points for 1 role, 2 for 2–3, 4 for 4–6 and 6 for 7 or more, under features and users. Project name, objective and target users are not scored.
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {CATEGORIES.map((c) => <li key={c.id} className="rounded-lg bg-[#faf5fd] px-3 py-2"><strong className="font-semibold text-[#1a1a1a]">{c.title}</strong>: weight {c.weight}, full weight at {c.cap} points</li>)}
        </ul>
        <div className="grid gap-5 md:grid-cols-2">
          {groups.map(([title, opts]) => (
            <div key={title}>
              <SubHeading level={3}>{title}</SubHeading>
              <ul className="mt-2 space-y-1">
                {opts.map((o) => (
                  <li key={o.id} className="flex justify-between gap-3 border-b border-gray-100 py-1">
                    <span>{o.label}</span>
                    <span className="shrink-0 text-right tabular-nums text-gray-500">+{o.points} · {catTitle(o.category)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p>Levels: 0–29 Low, 30–59 Moderate, 60–79 High and 80–100 Very High Complexity. These are indicative planning categories, not industry-certified benchmarks.</p>
      </div>
    </details>
  );
}

export default function AiComplexityTool() {
  const [v, setV] = useState<ComplexityInput>(EMPTY_INPUT);
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ComplexityResult | null>(null);
  const resultRef = useRevealOnChange(result);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const current = STEPS[step];
  const last = step === STEPS.length - 1;
  const complete = STEPS.map((_, i) => Object.keys(validateStep(i, v)).length === 0);
  const group = current.fields[0] as Group;

  // Move focus to the step heading after Back, Next or a step link (not on first load).
  useEffect(() => {
    if (!moved.current || result) return;
    moved.current = false;
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }, [step, result]);

  const goTo = (i: number) => { moved.current = true; setErrors({}); setStep(i); };
  const clearError = (k: string) => { if (errors[k]) setErrors((e) => { const n = { ...e }; delete n[k]; return n; }); };
  const setText = (k: "projectName" | "projectType" | "objective" | "targetUsers" | "userRoles") => (val: string | string[]) => {
    setV((s) => ({ ...s, [k]: val as string }));
    clearError(k);
  };
  const setGroup = (g: Group) => (val: string | string[]) => {
    setV((s) => ({ ...s, [g]: toggleOption(g, s[g], val as string[]) }));
    clearError(g);
  };

  const next = () => {
    const e = validateStep(step, v);
    if (Object.keys(e).length) { setErrors(e); return; }
    if (!last) { goTo(step + 1); setReached((r) => Math.max(r, step + 1)); return; }
    const r = assessComplexity(v);
    if (!r.ok) {
      // An earlier step was changed after it was completed: go to the first one with a problem.
      const first = STEPS.findIndex((s) => s.fields.some((f) => r.errors[f]));
      goTo(first);
      setErrors(Object.fromEntries(Object.entries(r.errors).filter(([k]) => STEPS[first].fields.includes(k as keyof ComplexityInput))));
      return;
    }
    setErrors({});
    setResult(r.result);
  };

  const restart = () => { setV(EMPTY_INPUT); setErrors({}); setResult(null); setReached(0); goTo(0); };
  const edit = () => { moved.current = true; setResult(null); setStep(STEPS.length - 1); };
  const today = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const report = () => (result ? complexityReport(result, today()) : "");
  const anyInput = JSON.stringify(v) !== JSON.stringify(EMPTY_INPUT);
  const progress = result ? 100 : (step / STEPS.length) * 100;

  return (
    <div className="space-y-8">
      {/* ───────── Progress ───────── */}
      <nav aria-label="Assessment steps">
        <ol className="grid grid-cols-6 gap-1.5 sm:gap-2">
          {STEPS.map((s, i) => {
            const done = Boolean(result) || (complete[i] && i < step) || (complete[i] && i <= reached && i !== step);
            const active = !result && i === step;
            const canGo = !result && i <= reached && i !== step;
            const inner = (
              <>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${active ? "bg-[#AF00E8] text-white" : done ? "bg-[#14b8a6] text-white" : "bg-gray-100 text-gray-500"}`}>
                  {done && !active ? <RiCheckLine aria-hidden="true" className="h-4 w-4" /> : s.letter}
                </span>
                <span className={`hidden text-left text-xs font-semibold leading-tight xl:block ${active ? "text-[#1a1a1a]" : "text-gray-600"}`}>{s.title}</span>
              </>
            );
            return (
              <li key={s.id} aria-current={active ? "step" : undefined} className={`min-w-0 border-t-4 pt-3 ${active ? "border-[#AF00E8]" : done ? "border-[#14b8a6]" : "border-gray-200"}`}>
                {canGo ? (
                  <button type="button" aria-label={`Go to step ${s.letter}: ${s.title}`} onClick={() => goTo(i)} className="flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]">
                    {inner}
                  </button>
                ) : (
                  <span className="flex items-center gap-2">
                    {inner}
                    <span className="sr-only xl:hidden">Step {s.letter}: {s.title}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100" role="progressbar" aria-label="Assessment progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
            <div className="h-full rounded-full bg-gradient-to-r from-[#AF00E8] to-[#14b8a6] transition-all" style={{ width: `${progress}%` }} />
          </div>
          <p id={`${P}-progress`} className="shrink-0 text-sm tabular-nums text-gray-600" aria-live="polite">
            {result ? "Assessment complete" : `Step ${step + 1} of ${STEPS.length}`}
          </p>
        </div>
      </nav>

      {/* ───────── Current step ───────── */}
      {!result && (
        <form noValidate aria-labelledby={`${P}-step-heading`} onSubmit={(e) => { e.preventDefault(); next(); }} className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a1fa2]">Section {current.letter} of F</p>
            <h3 id={`${P}-step-heading`} ref={headingRef} tabIndex={-1} className="mt-1 scroll-mt-28 text-2xl font-bold text-[#1a1a1a] focus:outline-none" style={SERIF}>{current.letter}. {current.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{current.intro}</p>
          </div>
          <ErrorSummary errors={errors} labels={FIELD_LABELS} idPrefix={P} />

          {step === 0 ? (
            <div className="space-y-5">
              <TextField id={`${P}-projectName`} label={FIELD_LABELS.projectName} value={v.projectName} onChange={setText("projectName")} error={errors.projectName} maxLength={120} placeholder="e.g. Customer support assistant" help="Appears on your report. Not scored." />
              <ChoiceGroup id={`${P}-projectType`} legend={FIELD_LABELS.projectType} required columns={2} options={pairs(PROJECT_TYPES)} value={v.projectType} onChange={setText("projectType")} error={errors.projectType} help="Choose the closest match. If it combines several, choose the main one." />
              <TextAreaField id={`${P}-objective`} label={FIELD_LABELS.objective} required rows={3} value={v.objective} onChange={setText("objective")} error={errors.objective} maxLength={1000} placeholder="e.g. Answer routine customer questions about orders and returns, and hand complex cases to the support team." help="What should the project achieve? Included in your report; not scored." />
              <div className="grid gap-5 md:grid-cols-[1fr_220px]">
                <TextField id={`${P}-targetUsers`} label={FIELD_LABELS.targetUsers} required value={v.targetUsers} onChange={setText("targetUsers")} error={errors.targetUsers} maxLength={200} placeholder="e.g. Customers and the support team" help="Who will use it. Not scored." />
                <TextField id={`${P}-userRoles`} label={FIELD_LABELS.userRoles} required inputMode="numeric" value={v.userRoles} onChange={setText("userRoles")} error={errors.userRoles} maxLength={4} placeholder="e.g. 3" help="Groups with different permissions, such as customer, agent and admin." />
              </div>
            </div>
          ) : (
            <ChoiceGroup
              key={group}
              id={`${P}-${group}`}
              legend={FIELD_LABELS[group]}
              required
              multiple
              columns={2}
              options={pairs(GROUP_OPTS[group])}
              value={v[group]}
              onChange={setGroup(group)}
              error={errors[group]}
              help={group === "ai" || group === "integrations" ? "Select all that apply. Choosing the “No …” option clears the others." : "Select all that apply."}
            />
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 pt-5">
            {step > 0 && (
              <button type="button" className={BTN_SECONDARY} onClick={() => goTo(step - 1)}>
                <RiArrowLeftLine aria-hidden="true" className="h-4 w-4" />Back
              </button>
            )}
            <button type="submit" className={BTN_PRIMARY}>
              {last ? "See my results" : `Next: ${STEPS[step + 1].title}`}
              <RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
            </button>
            {anyInput && <ResetButton onReset={restart} label="Restart assessment" />}
          </div>
        </form>
      )}

      {/* ───────── Results ───────── */}
      {result && (
        <div ref={resultRef}>
          <ResultPanel
            id={`${P}-results`}
            title={result.profile.name ? `Complexity estimate: ${result.profile.name}` : "Your AI project complexity estimate"}
            actions={
              <>
                <CopyButton text={() => complexitySummary(result)} label="Copy summary" />
                <DownloadButton filename="ai-project-complexity-report.txt" text={report} label="Download report" />
                <button type="button" className={BTN_SECONDARY} onClick={() => printText("AI project complexity estimate", report())}>Print report</button>
              </>
            }
          >
            <div className="rounded-2xl bg-gradient-to-br from-[#effbf9] to-[#faf5fd] p-5">
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <ScoreDial score={result.score} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gray-500">Complexity level</p>
                  <p id={`${P}-level`} className="mt-1 text-2xl font-bold text-[#7a1fa2]" style={SERIF}>{result.level}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-gray-700">{result.levelText}</p>
                  <p className="sr-only">Overall score {result.score} out of 100.</p>
                  <LevelScale score={result.score} />
                </div>
              </div>
              <p className="mt-4 text-xs text-gray-600">{result.profile.type} · {result.profile.roles} user {result.profile.roles === 1 ? "role" : "roles"} · For: {result.profile.users}</p>
            </div>

            <div>
              <SubHeading>Why this score</SubHeading>
              <ul id={`${P}-why`} className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-gray-700 marker:text-[#AF00E8]">
                {result.explanation.map((e) => <li key={e}>{e}</li>)}
              </ul>
            </div>

            <div>
              <SubHeading>Score by category</SubHeading>
              <ul className="mt-3 space-y-3" id={`${P}-categories`}>
                {result.categories.map((c) => (
                  <li key={c.id} data-category={c.id} className="rounded-xl border border-gray-100 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
                      <span className="font-semibold text-[#1a1a1a]">{c.title}</span>
                      <span className="tabular-nums text-gray-600"><span data-score>{c.score}</span> / {c.weight}{c.capped ? " (at cap)" : ""}</span>
                    </div>
                    <div className="mt-2.5 h-2 rounded-full bg-gray-100" aria-hidden="true">
                      <div className="h-full rounded-full bg-gradient-to-r from-[#14b8a6] to-[#AF00E8]" style={{ width: `${c.pct}%` }} />
                    </div>
                    <details className="mt-2 text-sm text-gray-600">
                      <summary className="cursor-pointer text-[#7a1fa2]">{c.raw} of {c.cap} points: show what counted</summary>
                      {c.items.length ? (
                        <ul className="mt-2 space-y-1">
                          {c.items.map((i) => <li key={i.label} className="flex justify-between gap-3"><span>{i.label}</span><span className="tabular-nums">+{i.points}</span></li>)}
                        </ul>
                      ) : <p className="mt-2">Nothing selected in this category.</p>}
                    </details>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <SubHeading>Main technical challenges</SubHeading>
                {result.challenges.length ? (
                  <ul id={`${P}-challenges`} className="mt-2 space-y-2">
                    {result.challenges.map((c) => <li key={c} className="rounded-lg border-l-4 border-[#E3A600] bg-[#fcfbfa] px-4 py-2.5 text-[15px] leading-relaxed text-gray-700">{c}</li>)}
                  </ul>
                ) : <p className="mt-2 text-[15px] text-gray-700">Your answers did not flag any specific challenges.</p>}
              </div>
              <div>
                <SubHeading>Likely components</SubHeading>
                <ul id={`${P}-components`} className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-gray-700 marker:text-[#AF00E8]">
                  {result.components.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            </div>

            <div>
              <SubHeading>Suggested development phases</SubHeading>
              <ol id={`${P}-phases`} className="mt-3 grid gap-3 md:grid-cols-2">
                {result.phases.map((p, i) => (
                  <li key={p.name} className="flex gap-3 rounded-xl border border-gray-100 bg-[#fcfbfa] p-4 text-[15px] leading-relaxed text-gray-700">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#AF00E8] text-sm font-bold text-white" aria-hidden="true">{i + 1}</span>
                    <span><strong className="font-semibold text-[#1a1a1a]">{p.name}.</strong> {p.text}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-2 text-xs text-gray-500">A typical sequence for this kind of project, not a timeline.</p>
            </div>

            <div>
              <SubHeading>Questions to clarify</SubHeading>
              <ul id={`${P}-questions`} className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-gray-700 marker:text-[#AF00E8]">
                {result.questions.map((q) => <li key={q}>{q}</li>)}
              </ul>
            </div>

            <div>
              <SubHeading>Recommended next steps</SubHeading>
              <ol className="mt-3 grid gap-3 md:grid-cols-2">
                {result.nextSteps.map((s, i) => (
                  <li key={s} className="rounded-xl border border-[#AF00E8]/20 bg-[#faf5fd] p-4 text-[15px] leading-relaxed text-gray-700">
                    <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#AF00E8] text-sm font-bold text-white" aria-hidden="true">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">
                {result.flags.noAi
                  ? <>Not sure where AI fits yet? Start with the <Link href="/resources/free-tools/ai-readiness-assessment" className={LINK}>free AI readiness assessment</Link>.</>
                  : <>To talk through your estimate, see our <Link href="/services/ai-services/ai-development" className={LINK}>AI development</Link>, <Link href="/services/ai-services/custom-ai-development" className={LINK}>custom AI development</Link> and <Link href="/services/ai-services/ai-automation" className={LINK}>AI automation</Link> services.</>}
              </p>
            </div>

            <Notice>
              This is an indicative planning estimate based on your answers. The levels are planning categories, not industry-certified benchmarks, and the
              result is not a quotation, a fixed price or a delivery timeline.
            </Notice>

            <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
              <button type="button" className={BTN_SECONDARY} onClick={edit}><RiArrowLeftLine aria-hidden="true" className="h-4 w-4" />Change my answers</button>
              <ResetButton onReset={restart} label="Restart assessment" />
            </div>
          </ResultPanel>
        </div>
      )}

      <ScoringRules />
    </div>
  );
}
