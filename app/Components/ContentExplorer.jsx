"use client";
// Search and category filter for a content hub (shared by /resources/guides and /resources/blog).
// Each hub passes ONLY its own items (content type "guide" or "blog"), so search and filters
// never mix the two. The server renders every item as a normal <a href> link (the initial
// state shows all), so the list is crawlable and usable without JavaScript; filtering only
// hides cards. No dependencies.
import { useId, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { accentOf } from "./contentAccents";
import { RiArrowRightLine, RiCalendarLine, RiCloseCircleLine, RiSearchLine, RiTimeLine } from "./icons";

const norm = (s) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

/**
 * @param items       ContentCard[] of ONE content type (see app/lib/content-cards.ts)
 * @param categories  [{ id, title }] for the filter chips
 * @param noun        plural label used in copy, e.g. "guides" or "articles"
 * @param readLabel   card call to action, e.g. "Read guide"
 * @param placeholder search box placeholder
 * @param emptyLinks  [{ label, href }] suggested when a search has no results
 */
export default function ContentExplorer({
  items: articles, categories, noun = "articles", readLabel = "Read", placeholder = "Search", emptyLinks = [],
}) {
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
      <div className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/80 p-4 shadow-[0_20px_50px_-35px_rgba(122,31,162,0.45)] backdrop-blur sm:p-5 xl:flex-row xl:items-center xl:justify-between">
        <form role="search" onSubmit={(e) => e.preventDefault()} className="relative w-full xl:max-w-xs">
          <label htmlFor={searchId} className="sr-only">Search {noun}</label>
          <RiSearchLine aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-describedby={statusId}
            autoComplete="off"
            className="w-full rounded-full border border-gray-200 bg-[#faf9f7] py-3 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#AF00E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#AF00E8]/20"
          />
        </form>
        <div role="group" aria-label={`Filter ${noun} by category`} className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={chip(category === "all")}>
            All <span className="opacity-70">({articles.length})</span>
          </button>
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)} className={chip(category === c.id)}>
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${category === c.id ? "bg-white" : accentOf(c.id).dot}`} />
              {c.title} <span className="opacity-70">({counts[c.id]})</span>
            </button>
          ))}
        </div>
      </div>

      <p id={statusId} role="status" aria-live="polite" className="mt-5 text-sm text-gray-600">
        Showing {results.length} of {articles.length} {noun}
        {activeTitle ? ` in ${activeTitle}` : ""}
        {query.trim() ? ` matching “${query.trim()}”` : ""}.
      </p>

      {results.length > 0 ? (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((a) => {
            const acc = accentOf(a.categoryId);
            return (
              <li key={a.slug}>
                <article className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-gray-100 bg-white transition-all duration-300 focus-within:ring-2 focus-within:ring-[#AF00E8] hover:-translate-y-1 hover:border-transparent ${acc.glow}`}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#2a0b3a] to-[#0d0a12]">
                    {a.image && (
                      <Image
                        src={a.image.src}
                        alt={a.image.alt}
                        width={a.image.width}
                        height={a.image.height}
                        sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                    )}
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
                    <span className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] shadow-sm backdrop-blur ${acc.pill}`}>
                      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${acc.dot}`} />{a.categoryTitle}
                    </span>
                    {a.readingMinutes && (
                      <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[12px] font-medium text-white backdrop-blur">
                        <RiTimeLine aria-hidden="true" className="h-3.5 w-3.5" />{a.readingMinutes} min read
                      </span>
                    )}
                  </div>
                  <div aria-hidden="true" className={`h-1 w-full bg-gradient-to-r ${acc.bar} opacity-80`} />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">{a.typeLabel}</p>
                    <h3 className="mt-2 text-[21px] font-bold leading-snug text-[#1a1a1a]" style={{ fontFamily: "Garamond, serif" }}>
                      <Link href={a.href} className="after:absolute after:inset-0 after:rounded-[28px] focus:outline-none group-hover:text-[#7a1fa2]">
                        {a.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600">{a.excerpt}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                      {a.publishedLabel ? (
                        <span className="inline-flex items-center gap-1.5 text-[13px] text-gray-500">
                          <RiCalendarLine aria-hidden="true" className="h-3.5 w-3.5" />
                          <time dateTime={a.published}>{a.publishedLabel}</time>
                        </span>
                      ) : <span />}
                      <span aria-hidden="true" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7a1fa2]">
                        {readLabel}
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#faf5fd] text-[#AF00E8] transition-colors duration-300 group-hover:bg-[#AF00E8] group-hover:text-white">
                          <RiArrowRightLine className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </span>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-5 rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <RiCloseCircleLine aria-hidden="true" className="mx-auto h-8 w-8 text-gray-400" />
          <p className="mt-3 font-semibold text-[#1a1a1a]">No published {noun} match your search yet.</p>
          <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-gray-600">
            Try a broader term or another category.
            {emptyLinks.length > 0 && (
              <>
                {" "}You could also try{" "}
                {emptyLinks.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && (i === emptyLinks.length - 1 ? " or " : ", ")}
                    <Link href={l.href} className="font-medium text-[#7a1fa2] underline underline-offset-4">{l.label}</Link>
                  </span>
                ))}
                .
              </>
            )}
          </p>
          <button type="button" onClick={reset} className="mt-5 rounded-lg border border-[#AF00E8]/30 px-4 py-2 text-sm font-semibold text-[#AF00E8] hover:border-[#AF00E8] hover:bg-[#faf5fd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]">
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}
