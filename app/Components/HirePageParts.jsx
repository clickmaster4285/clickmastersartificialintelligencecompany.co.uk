// Small server-rendered pieces shared by the /hire pillar and its /hire/* pages.
import Link from "next/link";
import { RiArrowRightLine, RiLightbulbLine } from "./icons";
import { RichText } from "./ServicePageSections";
import { TechLogo } from "./TechLogoGroups";

/** A short prompt between sections ({ text, label }), linking to `href`. */
export function MidCta({ cta, href, dark = false }) {
  return (
    <div
      className={`mt-10 flex flex-col gap-4 rounded-2xl px-6 py-5 sm:flex-row sm:items-center sm:justify-between ${
        dark ? "bg-white/[0.06] ring-1 ring-white/15" : "bg-gradient-to-r from-[#faf5fd] to-[#f2fbf9] ring-1 ring-[#AF00E8]/15"
      }`}
    >
      <p className={`flex gap-3 text-[15px] font-medium leading-relaxed ${dark ? "text-gray-200" : "text-gray-800"}`}>
        <RiLightbulbLine aria-hidden="true" className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-[#e9c2ff]" : "text-[#AF00E8]"}`} />
        {cta.text}
      </p>
      <Link
        href={href}
        className={`group inline-flex w-fit shrink-0 items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold ${
          dark ? "bg-white text-[#AF00E8] hover:bg-[#f7effa]" : "bg-[#AF00E8] text-white hover:bg-[#9600c7]"
        }`}
      >
        {cta.label}
        <RiArrowRightLine aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

/** Bold lead-in followed by text (with optional [anchor](/path) links). No separator is added after "," or ":". */
export function Lead({ term, text, sep = ":" }) {
  return (
    <>
      <strong className="font-semibold text-[#1a1a1a]">{term}{/[,:]$/.test(term) ? "" : sep}</strong> <RichText text={text} />
    </>
  );
}

/** A row of small technology logo tiles (decorative; the adjacent heading names them). */
export function Logos({ names }) {
  return (
    <span aria-hidden="true" className="flex flex-wrap items-center gap-2">
      {names.map((n) => (
        <span key={n} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white ring-1 ring-gray-100">
          <TechLogo name={n} className="h-5 w-5 object-contain" />
        </span>
      ))}
    </span>
  );
}
