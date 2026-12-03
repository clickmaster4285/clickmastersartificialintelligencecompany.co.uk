"use client";
// Search and category filter for the blog hub's article list.
// The server renders every article as a normal <a href> link (the initial state shows all),
// so the list is fully crawlable and usable without JavaScript; filtering only hides cards.
// Data comes from ./content.ts (published guides only). No dependencies.
import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { RiArrowRightLine, RiCalendarLine, RiCloseCircleLine, RiSearchLine, RiTimeLine } from "../../Components/icons";

const norm = (s) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

export default function BlogExplorer({ articles, categories }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const searchId = useId();
  const statusId = useId();

  const results = useMemo(() => {
    const terms = norm(query).split(/\s+/).filter(Boolean);
    return articles.filter((a) => {
      if (category !== "all" && a.categoryId !== category) return false;
      if (!terms.length) return true;
      const hay = norm(`${a.title} ${a.excerpt} ${a.topic} ${a.categoryTitle} ${a.typeLabel}`);
      return terms.every((t) => hay.includes(t));
    });
  }, [articles, category, query]);

  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, articles.filter((a) => a.categoryId === c.id).length])),
    [articles, categories],
  );
  const activeTitle = categories.find((c) => c.id === category)?.title;
  const reset = () => { setQuery(""); setCategory("all"); };

  const chip = (active) =>
    `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8] ${
      active ? "border-[#AF00E8] bg-[#AF00E8] text-white" : "border-gray-200 bg-white text-gray-700 hover:border-[#AF00E8]/50 hover:text-[#7a1fa2]"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <form role="search" onSubmit={(e) => e.preventDefault()} className="relative w-full lg:max-w-sm">
          <label htmlFor={searchId} className="sr-only">Search articles</label>
          <RiSearchLine aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, e.g. API, SaaS, RAG"
            aria-describedby={statusId}
            autoComplete="off"
            className="w-full rounded-xl border border-gray-200 bg-[#faf9f7] py-2.5 pl-10 pr-3 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#AF00E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#AF00E8]/20"
          />
        </form>
        <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={chip(category === "all")}>
            All <span className="opacity-70">({articles.length})</span>
          </button>
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)} className={chip(category === c.id)}>
              {c.title} <span className="opacity-70">({counts[c.id]})</span>
            </button>
          ))}
        </div>
      </div>

      <p id={statusId} role="status" aria-live="polite" className="mt-5 text-sm text-gray-600">
        Showing {results.length} of {articles.length} articles
        {activeTitle ? ` in ${activeTitle}` : ""}
        {query.trim() ? ` matching “${query.trim()}”` : ""}.
      </p>

      {results.length > 0 ? (
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((a) => (
            <li key={a.slug}>
              <article className="group relative flex h-full flex-col rounded-3xl border border-gray-100 bg-white p-6 transition-shadow focus-within:ring-2 focus-within:ring-[#AF00E8] hover:border-[#AF00E8]/30 hover:shadow-[0_18px_40px_-24px_rgba(122,31,162,0.45)]">
                <p className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em]">
                  <span className="text-[#AF00E8]">{a.categoryTitle}</span>
                  <span aria-hidden="true" className="text-gray-300">•</span>
                  <span className="text-gray-500">{a.typeLabel}</span>
                </p>
                <h3 className="mt-3 text-lg font-bold leading-snug text-[#1a1a1a]">
                  <Link href={a.href} className="after:absolute after:inset-0 after:rounded-3xl focus:outline-none group-hover:text-[#7a1fa2]">
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{a.excerpt}</p>
                <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-gray-100 pt-4 text-[13px] text-gray-500">
                  {a.publishedLabel && (
                    <span className="inline-flex items-center gap-1.5">
                      <RiCalendarLine aria-hidden="true" className="h-3.5 w-3.5" />
                      <time dateTime={a.published}>{a.publishedLabel}</time>
                    </span>
                  )}
                  {a.readingMinutes && (
                    <span className="inline-flex items-center gap-1.5">
                      <RiTimeLine aria-hidden="true" className="h-3.5 w-3.5" />{a.readingMinutes} min read
                    </span>
                  )}
                  <RiArrowRightLine aria-hidden="true" className="ml-auto h-4 w-4 text-[#AF00E8] transition-transform group-hover:translate-x-0.5" />
                </p>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <RiCloseCircleLine aria-hidden="true" className="mx-auto h-8 w-8 text-gray-400" />
          <p className="mt-3 font-semibold text-[#1a1a1a]">No published articles match your search yet.</p>
          <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-gray-600">
            Try a broader term, or browse the <Link href="/resources/glossary" className="font-medium text-[#7a1fa2] underline underline-offset-4">glossary</Link> and{" "}
            <Link href="/resources/guides" className="font-medium text-[#7a1fa2] underline underline-offset-4">guides library</Link>.
          </p>
          <button type="button" onClick={reset} className="mt-5 rounded-lg border border-[#AF00E8]/30 px-4 py-2 text-sm font-semibold text-[#AF00E8] hover:border-[#AF00E8] hover:bg-[#faf5fd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]">
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}
