"use client";
// Hero search: hands the query to the library below (TemplateBrowser) and scrolls to it.
// Without JavaScript the form simply jumps to #templates.
import { RiSearchLine } from "../../../Components/icons";
import { SEARCH_EVENT, SEARCH_INPUT_ID } from "./TemplateBrowser";

/** Suggestions are words that match real templates. */
const SUGGESTIONS = ["Requirements", "Roadmap", "Test cases", "AI agent", "RAG"];

function search(q) {
  window.dispatchEvent(new CustomEvent(SEARCH_EVENT, { detail: q }));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("templates")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  document.getElementById(SEARCH_INPUT_ID)?.focus({ preventScroll: true });
}

export default function HeroSearch() {
  return (
    <div className="mt-8">
      <form
        role="search"
        action="#templates"
        onSubmit={(e) => {
          e.preventDefault();
          search(String(new FormData(e.currentTarget).get("q") ?? ""));
        }}
        className="flex max-w-xl items-center gap-2 rounded-2xl bg-white p-1.5 shadow-[0_16px_40px_-20px_rgba(60,0,90,0.35)] ring-1 ring-[#AF00E8]/15 focus-within:ring-2 focus-within:ring-[#AF00E8]/40"
      >
        <label htmlFor="hero-template-search" className="sr-only">Search the template library</label>
        <RiSearchLine aria-hidden="true" className="ml-3 h-5 w-5 shrink-0 text-gray-400" />
        <input
          id="hero-template-search"
          name="q"
          type="search"
          autoComplete="off"
          placeholder="Search templates"
          className="h-11 min-w-0 flex-1 bg-transparent text-[15px] text-gray-900 placeholder:text-gray-500 focus:outline-none"
        />
        <button
          type="submit"
          className="h-11 shrink-0 rounded-xl bg-[#1a1a1a] px-5 text-sm font-semibold text-white hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]"
        >
          Search
        </button>
      </form>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-gray-500">
        <span>Popular:</span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => search(s)}
            className="min-h-8 rounded-full bg-white px-3 font-medium text-gray-700 ring-1 ring-gray-200 hover:text-[#7a1fa2] hover:ring-[#AF00E8]/40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#AF00E8]"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
