"use client";
import { useState } from "react";
import { CONTENT_TYPES, SEARCH_INTENTS, contentBrief, type BriefInput } from "../../_lib/hub-logic";
import {
  BTN_PRIMARY, CopyButton, DownloadButton, ErrorSummary, Notice, ResetButton, ResultPanel, SelectField, TextAreaField, TextField, ToolForm,
  Warnings, useRevealOnChange,
} from "./ui";

const P = "brief";
const EMPTY: BriefInput = {
  topic: "", primaryKeyword: "", supportingKeywords: "", audience: "", country: "United Kingdom", intent: "", contentType: "", minWords: "1200", maxWords: "1800",
};
const LABELS: Record<keyof BriefInput, string> = {
  topic: "Topic", primaryKeyword: "Primary keyword", supportingKeywords: "Supporting keywords", audience: "Target audience", country: "Country",
  intent: "Search intent", contentType: "Content type", minWords: "Minimum word count", maxWords: "Maximum word count",
};

export default function ContentBriefTool() {
  const [v, setV] = useState<BriefInput>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [brief, setBrief] = useState<string | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [edited, setEdited] = useState(false);
  const resultRef = useRevealOnChange(brief !== null && !edited ? brief : null);
  const set = (k: keyof BriefInput) => (val: string) => setV((s) => ({ ...s, [k]: val }));

  const generate = () => {
    if (edited && brief && !window.confirm("Generating again will replace your edits to the current brief. Continue?")) return;
    const r = contentBrief(v);
    if (!r.ok) { setErrors(r.errors); return; }
    setErrors({});
    setBrief(r.result);
    setWarnings(r.warnings);
    setEdited(false);
  };
  const slug = (v.primaryKeyword || "content").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "content";

  return (
    <div className="space-y-8">
      <ToolForm
        label="Content brief inputs"
        onSubmit={generate}
        actions={
          <>
            <button type="submit" className={BTN_PRIMARY}>{brief ? "Generate again" : "Generate brief"}</button>
            <ResetButton onReset={() => { setV(EMPTY); setErrors({}); setBrief(null); setWarnings([]); setEdited(false); }} />
          </>
        }
      >
        <ErrorSummary errors={errors} labels={LABELS} idPrefix={P} />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField id={`${P}-topic`} label={LABELS.topic} required value={v.topic} onChange={set("topic")} error={errors.topic} placeholder="Using AI chatbots for customer service" />
          <TextField id={`${P}-primaryKeyword`} label={LABELS.primaryKeyword} required value={v.primaryKeyword} onChange={set("primaryKeyword")} error={errors.primaryKeyword} placeholder="AI chatbot for customer service" />
          <TextAreaField id={`${P}-supportingKeywords`} label={LABELS.supportingKeywords} rows={3} value={v.supportingKeywords} onChange={set("supportingKeywords")} className="sm:col-span-2" help="Separate with commas or new lines. Use terms you have researched; this tool has no keyword data." placeholder="customer support automation, chatbot cost, live chat vs chatbot" />
          <TextField id={`${P}-audience`} label={LABELS.audience} required value={v.audience} onChange={set("audience")} error={errors.audience} placeholder="Owners of small e-commerce businesses" />
          <TextField id={`${P}-country`} label={LABELS.country} value={v.country} onChange={set("country")} help="Shapes spelling, currency and examples. Left blank, United Kingdom is used." />
          <SelectField id={`${P}-intent`} label={LABELS.intent} required value={v.intent} onChange={set("intent")} error={errors.intent} options={SEARCH_INTENTS.map((i) => [i.id, i.label] as const)} />
          <SelectField id={`${P}-contentType`} label={LABELS.contentType} required value={v.contentType} onChange={set("contentType")} error={errors.contentType} options={CONTENT_TYPES.map((c) => [c.id, c.label] as const)} />
          <TextField id={`${P}-minWords`} label={LABELS.minWords} required inputMode="numeric" value={v.minWords} onChange={set("minWords")} error={errors.minWords} suffix="words" />
          <TextField id={`${P}-maxWords`} label={LABELS.maxWords} required inputMode="numeric" value={v.maxWords} onChange={set("maxWords")} error={errors.maxWords} suffix="words" />
        </div>
      </ToolForm>

      {brief !== null && (
        <div ref={resultRef}>
          <ResultPanel
            title="Your content brief"
            actions={
              <>
                <CopyButton text={brief} label="Copy brief" />
                <DownloadButton filename={`content-brief-${slug}.md`} text={brief} mime="text/markdown" label="Download .md" />
                <DownloadButton filename={`content-brief-${slug}.txt`} text={brief} label="Download .txt" />
              </>
            }
          >
            <Notice>Template-based draft: it uses no live search data, keyword volumes or AI. Edit it below before sharing; copy and download use your edited version.</Notice>
            <Warnings items={warnings} />
            <TextAreaField id={`${P}-output`} label="Editable brief (Markdown)" required rows={28} mono value={brief} onChange={(t) => { setBrief(t); setEdited(true); }} />
          </ResultPanel>
        </div>
      )}
    </div>
  );
}
