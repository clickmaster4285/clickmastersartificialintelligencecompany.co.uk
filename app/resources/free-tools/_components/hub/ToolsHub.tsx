"use client";
// Directory part of the Free Tools Hub: search, category filters and tool cards grouped by
// category. Every card links to the tool's own page (/resources/free-tools/<slug>); the tools
// themselves are not loaded here. The cards are server-rendered with all links in place.
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { RiArrowRightLine, RiCheckLine, RiCloseLine, RiSearchLine } from "../../../../Components/icons";
import { HUB_CATEGORIES, HUB_TOOLS, findHubTool, hubToolPath, type HubCategoryKey, type HubTool } from "../../_data/hub-tools";
import { CATEGORY_ICONS, HUB_ICONS, TOOL_ACCENTS } from "./hub-icons";
import { BTN_SECONDARY } from "./ui";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";
const CATEGORY_TITLE = Object.fromEntries(HUB_CATEGORIES.map((c) => [c.key, c.title])) as Record<HubCategoryKey, string>;

const matches = (t: HubTool, q: string) => {
  const hay = [t.title, t.summary, CATEGORY_TITLE[t.category], ...t.keywords, ...t.outputs].join(" ").toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
};

function ToolCard({ tool }: { tool: HubTool }) {
  const Icon = HUB_ICONS[tool.icon as keyof typeof HUB_ICONS];
  const a = TOOL_ACCENTS[tool.id];
  const href = hubToolPath(tool);
  // The accent is passed as CSS variables so Tailwind classes can use it.
  const vars = { "--accent": a.base, "--accent-soft": a.soft, "--accent-glow": a.glow } as CSSProperties;
  return (
    <li
      id={tool.id}
      style={vars}
      className="group relative flex scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-gray-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-(--accent)/40 hover:shadow-[0_28px_60px_-34px_var(--accent)]"
    >
      {/* Photo header */}
      <div className="relative">
        <div className="relative h-44 overflow-hidden">
          <Image
            src={tool.image.src}
            alt={tool.image.alt}
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(160deg,transparent_35%,var(--accent)_140%)] opacity-70 mix-blend-multiply" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--accent),var(--accent-glow))]" />
        </div>
        <span aria-hidden="true" className="absolute -bottom-6 left-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-(--accent) text-white shadow-[0_12px_24px_-8px_var(--accent)] ring-4 ring-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
          <Icon className="h-6 w-6" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 pt-10">
        <h4 className="text-lg font-bold leading-snug text-[#1a1a1a]">{tool.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">{tool.summary}</p>
        <ul className="mt-4 flex-1 space-y-2 border-t border-dashed border-gray-200 pt-4 text-[13px] text-gray-700">
          {tool.outputs.map((o) => (
            <li key={o} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-(--accent-soft) text-(--accent)">
                <RiCheckLine className="h-3 w-3" />
              </span>
              {o}
            </li>
          ))}
        </ul>
        {/* The whole card is clickable through this link's ::after overlay. */}
        <Link
          href={href}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-(--accent) px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_var(--accent)] transition-all after:absolute after:inset-0 after:rounded-3xl hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
        >
          Launch tool<span className="sr-only">: {tool.title}</span>
          <RiArrowRightLine aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </li>
  );
}

export default function ToolsHub() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<HubCategoryKey | "all">("all");

  // Links from the earlier single-page version (?tool=<id>) go to the tool's own page.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("tool");
    const t = id ? findHubTool(id) : undefined;
    if (t) router.replace(hubToolPath(t));
  }, [router]);

  const visible = useMemo(
    () => HUB_TOOLS.filter((t) => (category === "all" || t.category === category) && matches(t, query)),
    [category, query],
  );
  const counts = useMemo(
    () => Object.fromEntries(HUB_CATEGORIES.map((c) => [c.key, HUB_TOOLS.filter((t) => t.category === c.key && matches(t, query)).length])),
    [query],
  );
  const groups = HUB_CATEGORIES.map((c) => ({ ...c, tools: visible.filter((t) => t.category === c.key) })).filter((g) => g.tools.length);
  const clearFilters = () => { setQuery(""); setCategory("all"); };

  return (
    <>
      {/* ───────────── Toolbar: search + categories ───────────── */}
      <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-4 shadow-[0_20px_50px_-40px_rgba(60,0,90,0.5)] sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="tool-search" className="sr-only">Search tools</label>
            <RiSearchLine aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              id="tool-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools, e.g. schema, ROI, UTM"
              autoComplete="off"
              className="w-full rounded-lg border border-gray-300 bg-[#fcfbfa] py-2.5 pl-10 pr-10 text-[15px] text-[#1a1a1a] placeholder:text-gray-400 focus:border-[#AF00E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#AF00E8]/30"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-gray-500 hover:text-[#7a1fa2] ${FOCUS}`}>
                <RiCloseLine aria-hidden="true" className="h-4 w-4" /><span className="sr-only">Clear search</span>
              </button>
            )}
          </div>
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {[{ key: "all" as const, title: "All tools", count: HUB_TOOLS.filter((t) => matches(t, query)).length }, ...HUB_CATEGORIES.map((c) => ({ key: c.key, title: c.title, count: counts[c.key] }))].map((c) => {
              const on = category === c.key;
              const Icon = c.key === "all" ? null : CATEGORY_ICONS[c.key];
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setCategory(c.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${FOCUS} ${on ? "bg-[#1a1a1a] text-white" : "bg-[#f6f3f8] text-gray-700 hover:bg-[#efe0f7] hover:text-[#7a1fa2]"}`}
                >
                  {Icon && <Icon aria-hidden="true" className="h-4 w-4" />}
                  {c.title}
                  <span className={`rounded-full px-1.5 text-xs tabular-nums ${on ? "bg-white/20" : "bg-white text-gray-500"}`}>{c.count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-5 text-sm text-gray-600" role="status" aria-live="polite">
        {visible.length === HUB_TOOLS.length ? `Showing all ${HUB_TOOLS.length} tools` : `Showing ${visible.length} of ${HUB_TOOLS.length} tools`}
        {category !== "all" && ` in ${CATEGORY_TITLE[category]}`}
        {query && ` matching “${query}”`}
      </p>

      {/* ───────────── Cards, grouped by category ───────────── */}
      {groups.length ? (
        <div className="mt-6 space-y-12">
          {groups.map((g) => (
            <div key={g.key} id={`category-${g.key}`} className="scroll-mt-28">
              <h3 className="text-[24px] font-bold text-[#1a1a1a]" style={{ fontFamily: "Garamond, serif" }}>{g.heading}</h3>
              <p className="mt-1 max-w-3xl text-[15px] leading-relaxed text-gray-600">{g.text}</p>
              <ul className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {g.tools.map((t) => <ToolCard key={t.id} tool={t} />)}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-gray-300 p-10 text-center">
          <p className="font-semibold text-[#1a1a1a]">No tools match your search.</p>
          <p className="mt-1 text-sm text-gray-600">Try a different word, or clear the filters to see all {HUB_TOOLS.length} tools.</p>
          <button type="button" onClick={clearFilters} className={`${BTN_SECONDARY} mt-4`}>Clear filters</button>
        </div>
      )}
    </>
  );
}
