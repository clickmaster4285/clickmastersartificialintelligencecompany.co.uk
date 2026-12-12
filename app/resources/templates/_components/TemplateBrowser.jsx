"use client";
// Search and filters for the templates library. Cards are rendered on the server (they read
// file sizes from disk) and passed in as `card`; this component only decides which to show.
// The first render shows every card, so the full list is in the static HTML.
import { Fragment, useEffect, useState } from "react";
import {
  RiBrainLine, RiCloseLine, RiCodeBoxLine, RiLayoutGridLine, RiRocket2Line, RiSearchLine,
} from "../../../Components/icons";

/** Fired by the hero search form with the query as `detail`. */
export const SEARCH_EVENT = "templates:search";
export const SEARCH_INPUT_ID = "template-search";

const CATEGORY_ICONS = { all: RiLayoutGridLine, software: RiCodeBoxLine, saas: RiRocket2Line, ai: RiBrainLine };

const PILL = "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";

/**
 * @param {{
 *   items: { slug: string, category: string, format: string, haystack: string, card: React.ReactNode }[],
 *   categories: { key: string, title: string, short: string, text: string }[],
 *   formats: { key: string, label: string }[],
 * }} props
 */
export default function TemplateBrowser({ items, categories, formats }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [format, setFormat] = useState("all");

  useEffect(() => {
    const onSearch = (e) => {
      setQuery(String(e.detail ?? ""));
      setCategory("all");
      setFormat("all");
    };
    window.addEventListener(SEARCH_EVENT, onSearch);
    return () => window.removeEventListener(SEARCH_EVENT, onSearch);
  }, []);

  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = (it, cat = category, fmt = format) =>
    (cat === "all" || it.category === cat) &&
    (fmt === "all" || it.format === fmt) &&
    terms.every((t) => it.haystack.includes(t));

  const visible = items.filter((it) => matches(it));
  const filtered = terms.length > 0 || category !== "all" || format !== "all";
  const active = categories.find((c) => c.key === category);
  const reset = () => { setQuery(""); setCategory("all"); setFormat("all"); };

  const tabs = [{ key: "all", short: "All templates" }, ...categories];

  return (
    <div>
      {/* Toolbar */}
      <div className="rounded-[28px] border border-gray-200/80 bg-white p-4 shadow-[0_20px_50px_-30px_rgba(60,0,90,0.25)] sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <label htmlFor={SEARCH_INPUT_ID} className="sr-only">Search templates</label>
            <RiSearchLine aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              id={SEARCH_INPUT_ID}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, section or topic, e.g. API, roadmap, RAG"
              autoComplete="off"
              className="h-12 w-full rounded-2xl border border-gray-200 bg-[#faf9f7] pl-12 pr-11 text-[15px] text-gray-900 placeholder:text-gray-500 focus:border-[#AF00E8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#AF00E8]/15 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-800 focus-visible:outline-2 focus-visible:outline-[#AF00E8]"
              >
                <RiCloseLine aria-hidden="true" className="h-5 w-5" />
                <span className="sr-only">Clear search</span>
              </button>
            )}
          </div>

          <div role="group" aria-label="File format" className="grid shrink-0 grid-cols-4 gap-1 rounded-2xl bg-[#f4f2ef] p-1 sm:flex">
            {[{ key: "all", label: "All formats" }, ...formats].map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={format === f.key}
                onClick={() => setFormat(f.key)}
                className={`min-h-10 whitespace-nowrap rounded-xl px-1.5 text-[12px] font-semibold sm:px-3.5 sm:text-[13px] motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#AF00E8] ${
                  format === f.key ? "bg-white text-[#1a1a1a] shadow-sm" : "text-gray-600 hover:text-[#1a1a1a]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div role="group" aria-label="Category" className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pb-0">
          {tabs.map((c) => {
            const Icon = CATEGORY_ICONS[c.key];
            const on = category === c.key;
            const n = items.filter((it) => matches(it, c.key)).length;
            return (
              <button
                key={c.key}
                type="button"
                aria-pressed={on}
                onClick={() => setCategory(c.key)}
                className={`${PILL} shrink-0 ${on ? "bg-[#1a1a1a] text-white" : "bg-white text-gray-700 ring-1 ring-gray-200 hover:ring-[#AF00E8]/40 hover:text-[#1a1a1a]"}`}
              >
                <Icon aria-hidden="true" className={`h-4 w-4 ${on ? "text-[#e9b8ff]" : "text-[#AF00E8]"}`} />
                {c.short}
                <span className={`rounded-full px-1.5 text-xs tabular-nums ${on ? "bg-white/15" : "bg-gray-100 text-gray-600"}`}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Status */}
      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="max-w-3xl">
          <h3 className="text-[22px] font-bold text-[#1a1a1a]" style={{ fontFamily: "Garamond, serif" }}>
            {active ? active.title : "All Templates"}
          </h3>
          {active && <p className="mt-1.5 text-[15px] leading-relaxed text-gray-600">{active.text}</p>}
        </div>
        <div className="flex items-center gap-4">
          <p aria-live="polite" className="text-sm text-gray-600">
            Showing <strong className="font-semibold text-gray-900">{visible.length}</strong> of {items.length} templates
          </p>
          {filtered && (
            <button type="button" onClick={reset} className="min-h-10 text-sm font-semibold text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]">
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {visible.length > 0 ? (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((it) => <Fragment key={it.slug}>{it.card}</Fragment>)}
        </ul>
      ) : (
        <div className="mt-6 flex flex-col items-center rounded-[28px] border border-dashed border-gray-300 bg-[#faf9f7] px-6 py-16 text-center">
          <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#AF00E8] shadow-sm ring-1 ring-[#AF00E8]/15">
            <RiSearchLine className="h-6 w-6" />
          </span>
          <p className="mt-5 text-lg font-bold text-[#1a1a1a]">No templates match {query ? <>“{query.trim()}”</> : "these filters"}</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-600">
            Try a broader word such as “requirements”, “roadmap” or “AI”, or clear the filters to see all {items.length} templates.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-[#AF00E8] px-5 text-sm font-semibold text-white hover:bg-[#9600c7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]"
          >
            Show all templates
          </button>
        </div>
      )}
    </div>
  );
}
