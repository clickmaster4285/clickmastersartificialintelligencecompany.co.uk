"use client";
// AI Readiness Assessment: five-step form and results (/resources/free-tools/ai-readiness-assessment).
// Questions, scoring and recommendations: ../../_lib/readiness.ts. Everything runs in the browser;
// answers are held in component state only (nothing is sent, stored or kept after a refresh).
import { useEffect, useRef, useState } from "react";
import {
  ALL_QUESTIONS, QUESTION_LABELS, READINESS_LEVELS, STEPS, assessReadiness, readinessReport, validateStep,
  type Answers, type ReadinessResult,
} from "../../_lib/readiness";
import { RiArrowLeftLine, RiArrowRightLine, RiCheckLine } from "../../../../Components/icons";
import {
  BTN_PRIMARY, BTN_SECONDARY, ChoiceGroup, CopyButton, DownloadButton, ErrorSummary, Notice, ResetButton, ResultPanel,
  SERIF, SelectField, SubHeading, printText, useRevealOnChange,
} from "./ui";

const P = "readiness";
const TOTAL = ALL_QUESTIONS.length;
const STATUS = {
  strong: { label: "Strong", badge: "bg-emerald-50 text-emerald-800 ring-emerald-200", bar: "bg-[#14b8a6]" },
  developing: { label: "Developing", badge: "bg-[#fffaeb] text-[#5c4300] ring-[#E3A600]/40", bar: "bg-[#E3A600]" },
  gap: { label: "Priority gap", badge: "bg-red-50 text-red-800 ring-red-200", bar: "bg-[#e2556b]" },
} as const;

function ScoreDial({ score }: { score: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-36 w-36 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#f1e6f7" strokeWidth="12" />
        <circle cx="60" cy="60" r={r} fill="none" stroke="url(#readiness-grad)" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${(score / 100) * c} ${c}`} />
        <defs>
          <linearGradient id="readiness-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#AF00E8" />
            <stop offset="100%" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-[#1a1a1a]" style={SERIF}>{score}</span>
        <span className="text-xs text-gray-500">out of 100</span>
      </div>
    </div>
  );
}

/** The three levels as a scale, with the score marked on it. */
function LevelScale({ score }: { score: number }) {
  const bands = [...READINESS_LEVELS].reverse().map((l, i, arr) => ({ name: l.name, from: l.min, to: i < arr.length - 1 ? arr[i + 1].min - 1 : 100 }));
  return (
    <div aria-hidden="true" className="mt-4">
      <div className="relative">
        <div className="flex h-2.5 overflow-hidden rounded-full">
          <span className="bg-[#f6c9d1]" style={{ width: "40%" }} />
          <span className="bg-[#ffe39a]" style={{ width: "30%" }} />
          <span className="bg-[#a7e9df]" style={{ width: "30%" }} />
        </div>
        <span className="absolute -top-1 h-4.5 w-1 -translate-x-1/2 rounded-full bg-[#1a1a1a]" style={{ left: `${score}%` }} />
      </div>
      <div className="mt-1.5 flex text-[11px] text-gray-600">
        {bands.map((b) => (
          <span key={b.name} style={{ width: `${b.to - b.from + (b.to === 100 ? 0 : 1)}%` }}>{b.name} <span className="hidden text-gray-400 sm:inline">{b.from}–{b.to}</span></span>
        ))}
      </div>
    </div>
  );
}

export default function AiReadinessTool() {
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ReadinessResult | null>(null);
  const resultRef = useRevealOnChange(result);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const answered = ALL_QUESTIONS.filter((x) => answers[x.id]).length;
  const current = STEPS[step];
  const last = step === STEPS.length - 1;

  // Move focus to the step heading after Back, Next or a step link (not on first load).
  useEffect(() => {
    if (!moved.current || result) return;
    moved.current = false;
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }, [step, result]);

  const goTo = (i: number) => { moved.current = true; setErrors({}); setStep(i); };

  const set = (id: string, v: string) => {
    setAnswers((a) => ({ ...a, [id]: v }));
    if (errors[id]) setErrors((e) => { const n = { ...e }; delete n[id]; return n; });
  };

  const next = () => {
    const e = validateStep(step, answers);
    if (Object.keys(e).length) { setErrors(e); return; }
    if (!last) { goTo(step + 1); setReached((r) => Math.max(r, step + 1)); return; }
    const r = assessReadiness(answers);
    if (!r.ok) {
      // An earlier step was changed after it was completed: go to the first one with a problem.
      const first = STEPS.findIndex((s) => s.questions.some((x) => r.errors[x.id]));
      goTo(first);
      setErrors(Object.fromEntries(Object.entries(r.errors).filter(([k]) => STEPS[first].questions.some((x) => x.id === k))));
      return;
    }
    setErrors({});
    setResult(r.result);
  };

  const restart = () => {
    setAnswers({});
    setErrors({});
    setResult(null);
    setReached(0);
    goTo(0);
  };
  const edit = () => { moved.current = true; setResult(null); setStep(STEPS.length - 1); };
  const report = () => (result ? readinessReport(result) : "");

  const offset = STEPS.slice(0, step).reduce((t, s) => t + s.questions.length, 0);

  return (
    <div className="space-y-8">
      {/* ───────── Progress ───────── */}
      <nav aria-label="Assessment steps">
        <ol className="grid grid-cols-5 gap-2">
          {STEPS.map((s, i) => {
            const done = Boolean(result) || s.questions.every((x) => answers[x.id]);
            const active = !result && i === step;
            const canGo = !result && i <= reached && i !== step;
            const inner = (
              <>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${active ? "bg-[#AF00E8] text-white" : done ? "bg-[#14b8a6] text-white" : "bg-gray-100 text-gray-500"}`}>
                  {done && !active ? <RiCheckLine aria-hidden="true" className="h-4 w-4" /> : i + 1}
                </span>
                <span className={`hidden text-left text-xs font-semibold leading-tight md:block ${active ? "text-[#1a1a1a]" : "text-gray-600"}`}>{s.title}</span>
                <span className="sr-only md:hidden">{s.title}</span>
              </>
            );
            return (
              <li key={s.id} aria-current={active ? "step" : undefined} className={`border-t-4 pt-3 ${active ? "border-[#AF00E8]" : done ? "border-[#14b8a6]" : "border-gray-200"}`}>
                {canGo ? (
                  <button type="button" aria-label={`Go to step ${i + 1}: ${s.title}`} onClick={() => goTo(i)} className="flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]">
                    {inner}
                  </button>
                ) : (
                  <span className="flex items-center gap-2">{inner}</span>
                )}
              </li>
            );
          })}
        </ol>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100" aria-hidden="true">
            <div className="h-full rounded-full bg-gradient-to-r from-[#AF00E8] to-[#14b8a6] transition-all" style={{ width: `${(answered / TOTAL) * 100}%` }} />
          </div>
          <p className="shrink-0 text-sm tabular-nums text-gray-600" aria-live="polite">{answered} of {TOTAL} answered</p>
        </div>
      </nav>

      {/* ───────── Current step ───────── */}
      {!result && (
        <form noValidate aria-labelledby={`${P}-step-heading`} onSubmit={(e) => { e.preventDefault(); next(); }} className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a1fa2]">Step {step + 1} of {STEPS.length}</p>
            <h3 id={`${P}-step-heading`} ref={headingRef} tabIndex={-1} className="mt-1 scroll-mt-28 text-2xl font-bold text-[#1a1a1a] focus:outline-none" style={SERIF}>{current.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{current.intro}</p>
          </div>
          <ErrorSummary errors={errors} labels={QUESTION_LABELS} idPrefix={P} />
          <ol className="space-y-5">
            {current.questions.map((x, qi) => {
              const n = offset + qi + 1;
              const legend = <><span className="mr-2 text-[#7a1fa2]">{n}.</span>{x.question}</>;
              const help = x.kind === "scored" ? x.help : x.help ?? "Tailors your advice; not scored.";
              return (
                <li key={x.id} className="rounded-xl border border-gray-100 bg-[#fcfbfa] p-4 sm:p-5">
                  {x.kind === "context" && x.input === "select" ? (
                    <SelectField
                      id={`${P}-${x.id}`}
                      label={`${n}. ${x.question}`}
                      help={help}
                      required
                      value={answers[x.id] ?? ""}
                      onChange={(v) => set(x.id, v)}
                      options={x.options}
                      error={errors[x.id]}
                      placeholder="Choose your industry…"
                    />
                  ) : (
                    <ChoiceGroup
                      id={`${P}-${x.id}`}
                      legend={legend}
                      help={help}
                      required
                      options={x.kind === "scored" ? x.options.map((o, i) => [String(i), o] as const) : x.options}
                      value={answers[x.id] ?? ""}
                      error={errors[x.id]}
                      columns={2}
                      onChange={(v) => set(x.id, v as string)}
                    />
                  )}
                </li>
              );
            })}
          </ol>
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
            {answered > 0 && <ResetButton onReset={restart} label="Restart assessment" />}
          </div>
        </form>
      )}

      {/* ───────── Results ───────── */}
      {result && (
        <div ref={resultRef}>
          <ResultPanel
            id={`${P}-results`}
            title="Your AI readiness results"
            actions={
              <>
                <button type="button" className={BTN_SECONDARY} onClick={() => printText("AI readiness assessment results", report())}>Print results</button>
                <DownloadButton filename="ai-readiness-results.txt" text={report} label="Download (.txt)" />
                <CopyButton text={report} label="Copy" />
              </>
            }
          >
            {/* Summary */}
            <div className="rounded-2xl bg-gradient-to-br from-[#faf5fd] to-[#effbf9] p-5">
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <ScoreDial score={result.score} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gray-500">Readiness level</p>
                  <p className="mt-1 text-2xl font-bold text-[#7a1fa2]" style={SERIF}>{result.level}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-gray-700">{result.levelText}</p>
                  <p className="sr-only">Overall score {result.score} out of 100.</p>
                  <LevelScale score={result.score} />
                </div>
              </div>
              <p className="mt-4 text-xs text-gray-600">{result.profile.size} · {result.profile.industry} · Main objective: {result.profile.objective}</p>
            </div>

            {/* Category breakdown */}
            <div>
              <SubHeading>Score by area</SubHeading>
              <ul className="mt-3 space-y-3">
                {result.areas.map((a) => (
                  <li key={a.id} className="rounded-xl border border-gray-100 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
                      <span className="font-semibold text-[#1a1a1a]">{a.title}</span>
                      <span className="flex items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${STATUS[a.status].badge}`}>{STATUS[a.status].label}</span>
                        <span className="tabular-nums text-gray-600">{a.points} / {a.weight} points ({a.pct}%)</span>
                      </span>
                    </div>
                    <div className="mt-2.5 h-2 rounded-full bg-gray-100" aria-hidden="true">
                      <div className={`h-full rounded-full ${STATUS[a.status].bar}`} style={{ width: `${a.pct}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <SubHeading>Strong areas</SubHeading>
                {result.strengths.length ? (
                  <ul className="mt-2 space-y-2 text-[15px] leading-relaxed text-gray-700">
                    {result.strengths.map((s) => <li key={s.area}><strong className="font-semibold text-[#1a1a1a]">{s.area}.</strong> {s.text}</li>)}
                  </ul>
                ) : <p className="mt-2 text-[15px] text-gray-700">No area reached 67% yet. That is common at the start, and the steps below show where to begin.</p>}
              </div>
              <div>
                <SubHeading>Improvement opportunities</SubHeading>
                {result.improvements.length ? (
                  <ul className="mt-2 space-y-2 text-[15px] leading-relaxed text-gray-700">
                    {result.improvements.map((s) => <li key={s.area}><strong className="font-semibold text-[#1a1a1a]">{s.area}.</strong> {s.text}</li>)}
                  </ul>
                ) : <p className="mt-2 text-[15px] text-gray-700">Every area scored 67% or more.</p>}
              </div>
            </div>

            <div>
              <SubHeading>Three practical next steps</SubHeading>
              <ol className="mt-3 grid gap-3 md:grid-cols-3">
                {result.nextSteps.map((s, i) => (
                  <li key={s} className="rounded-xl border border-[#AF00E8]/20 bg-[#faf5fd] p-4 text-[15px] leading-relaxed text-gray-700">
                    <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#AF00E8] text-sm font-bold text-white" aria-hidden="true">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <SubHeading>Recommendations based on your answers</SubHeading>
              {result.recommendations.length ? (
                <>
                  <p className="mt-1 text-sm text-gray-600">One for each answer that scored 0 or 1, biggest gap first.</p>
                  <ul className="mt-3 space-y-2.5">
                    {result.recommendations.map((x) => (
                      <li key={x.question} className="rounded-lg border-l-4 border-[#E3A600] bg-[#fcfbfa] px-4 py-3 text-[15px] leading-relaxed text-gray-700">
                        <span className="block text-xs font-semibold uppercase tracking-[0.1em] text-gray-500">{x.area} · {x.question}</span>
                        {x.text}
                      </li>
                    ))}
                  </ul>
                </>
              ) : <p className="mt-2 text-[15px] text-gray-700">None of your answers scored 0 or 1, so there are no specific gaps to flag. Focus on the next steps above.</p>}
            </div>

            <div>
              <SubHeading>Ideas to explore in {result.profile.industry.split(" (")[0].toLowerCase()}</SubHeading>
              <p className="mt-1 text-sm text-gray-600">Common starting points to discuss with your team, not recommendations for your business specifically.</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-gray-700 marker:text-[#AF00E8]">
                {result.ideas.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>

            <Notice>This is an indicative self-assessment based on your answers. It is not a certified technical, security or compliance audit, and it does not guarantee any business outcome.</Notice>

            <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
              <button type="button" className={BTN_SECONDARY} onClick={edit}><RiArrowLeftLine aria-hidden="true" className="h-4 w-4" />Change my answers</button>
              <ResetButton onReset={restart} label="Restart assessment" />
            </div>
          </ResultPanel>
        </div>
      )}
    </div>
  );
}
