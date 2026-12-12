// Shared pieces for the templates hub and detail pages (server components only:
// fileSize() reads the file from disk at build time).
//
// Cards show designed cover art (scripts/build-template-covers.py). The detail-page preview is
// an image of each real file (its opening section or main sheet), rendered
// from the file itself by scripts/build-template-previews.py. Re-run that script when a file
// changes.
import Image from "next/image";
import Link from "next/link";
import {
  RiArrowRightLine, RiCodeSSlashLine, RiDownload2Line, RiFileTextLine, RiTable2,
} from "../../../Components/icons";

import { FORMATS, TEMPLATES, TEMPLATES_BASE, fileHref, templatePath } from "../_data/templates";
import { fileSize } from "../_lib/files";

export const FORMAT_ICONS = { docx: RiFileTextLine, xlsx: RiTable2, md: RiCodeSSlashLine };

export const CATEGORY_SHORT = { software: "Software", saas: "SaaS & Startup", ai: "AI & Automation" };

/**
 * Card colour identities. Assigned by position in TEMPLATES so neighbouring cards differ in
 * every view (All, and each category). Class strings are literal so Tailwind can see them.
 * Badge text colours meet 4.5:1 on their badge backgrounds.
 */
const THEMES = [
  { // soft blue & indigo
    stage: "bg-gradient-to-br from-[#eef2ff] via-[#e0e7ff] to-[#c7d2fe]",
    glow: "bg-[#818cf8]/40",
    badge: "bg-[#eef2ff] text-[#3730a3] ring-[#6366f1]/25", dot: "bg-[#6366f1]",
    hover: "hover:border-[#6366f1]/45 hover:shadow-[0_28px_60px_-28px_rgba(67,56,202,0.55)]",
    focus: "has-[a:focus-visible]:ring-[#6366f1]", cta: "text-[#3730a3]",
  },
  { // violet & lavender (brand)
    stage: "bg-gradient-to-br from-[#faf5ff] via-[#f3e8ff] to-[#e9d5ff]",
    glow: "bg-[#c084fc]/40",
    badge: "bg-[#faf5fd] text-[#7a1fa2] ring-[#AF00E8]/25", dot: "bg-[#AF00E8]",
    hover: "hover:border-[#AF00E8]/40 hover:shadow-[0_28px_60px_-28px_rgba(122,31,162,0.55)]",
    focus: "has-[a:focus-visible]:ring-[#AF00E8]", cta: "text-[#7a1fa2]",
  },
  { // emerald & mint
    stage: "bg-gradient-to-br from-[#ecfdf5] via-[#d1fae5] to-[#a7f3d0]",
    glow: "bg-[#34d399]/40",
    badge: "bg-[#ecfdf5] text-[#065f46] ring-[#10b981]/30", dot: "bg-[#10b981]",
    hover: "hover:border-[#10b981]/45 hover:shadow-[0_28px_60px_-28px_rgba(4,120,87,0.5)]",
    focus: "has-[a:focus-visible]:ring-[#10b981]", cta: "text-[#065f46]",
  },
  { // coral & peach
    stage: "bg-gradient-to-br from-[#fff4ef] via-[#ffe4d9] to-[#fecdbb]",
    glow: "bg-[#fb8a6b]/40",
    badge: "bg-[#fff4ef] text-[#9a3412] ring-[#f0643f]/30", dot: "bg-[#f0643f]",
    hover: "hover:border-[#f0643f]/45 hover:shadow-[0_28px_60px_-28px_rgba(194,65,12,0.5)]",
    focus: "has-[a:focus-visible]:ring-[#f0643f]", cta: "text-[#9a3412]",
  },
  { // cyan & deep navy
    stage: "bg-gradient-to-br from-[#0b1f3a] via-[#0f3a5a] to-[#0e7490]",
    glow: "bg-[#22d3ee]/35",
    badge: "bg-[#ecfeff] text-[#155e75] ring-[#06b6d4]/30", dot: "bg-[#06b6d4]",
    hover: "hover:border-[#06b6d4]/50 hover:shadow-[0_28px_60px_-28px_rgba(14,116,144,0.6)]",
    focus: "has-[a:focus-visible]:ring-[#06b6d4]", cta: "text-[#155e75]",
  },
  { // amber & warm cream
    stage: "bg-gradient-to-br from-[#fffbeb] via-[#fef3c7] to-[#fde68a]",
    glow: "bg-[#fbbf24]/45",
    badge: "bg-[#fffbeb] text-[#92400e] ring-[#f59e0b]/35", dot: "bg-[#f59e0b]",
    hover: "hover:border-[#f59e0b]/50 hover:shadow-[0_28px_60px_-28px_rgba(180,83,9,0.5)]",
    focus: "has-[a:focus-visible]:ring-[#f59e0b]", cta: "text-[#92400e]",
  },
];

export function themeFor(template) {
  const i = TEMPLATES.findIndex((t) => t.slug === template.slug);
  return THEMES[Math.max(i, 0) % THEMES.length];
}

/** "14 sections" / "4 sheets": counted from the file's own structure. */
export function structureLabel(template) {
  const n = template.contents.length;
  return template.format === "xlsx" ? `${n} sheet${n === 1 ? "" : "s"}` : `${n} sections`;
}

/** "Word · 39 KB" chip. */
export function FormatChip({ template }) {
  const Icon = FORMAT_ICONS[template.format];
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#faf5fd] px-2.5 py-0.5 text-[11px] font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20">
      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
      {FORMATS[template.format].short} · {fileSize(template.file)}
    </span>
  );
}

/** Plain download link to the real file (pack section 7: <a href download>). */
export function DownloadLink({ template, className = "", children }) {
  const f = FORMATS[template.format];
  return (
    <a
      href={fileHref(template)}
      download
      type={f.mime}
      className={className || "inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]"}
    >
      <RiDownload2Line aria-hidden="true" className="h-4 w-4" />
      {children ?? <>Download<span className="sr-only"> {template.title}</span> ({f.short}, {fileSize(template.file)})</>}
    </a>
  );
}

/* ───────────── Previews ───────────── */

/** Real preview image of the file, built by scripts/build-template-previews.py. */
export const previewSrc = (t) => `${TEMPLATES_BASE}/previews/${t.slug}.webp`;

const PREVIEW_ALT = {
  docx: (t) => `Opening section of the ${t.title} (Word document)`,
  xlsx: (t) => `Main sheet of the ${t.title} (Excel workbook)`,
  md: (t) => `Opening of the ${t.title} (Markdown document)`,
};

/**
 * The file's real first page or main sheet, as a sheet of paper on the card's colour stage.
 * Fills its positioned parent. Pass alt="" where a visible title already names the file.
 */
export function TemplatePreview({ template, theme = themeFor(template), zoom = false, alt, sizes = "(min-width: 1280px) 380px, (min-width: 640px) 45vw, 90vw", priority = false }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${theme.stage}`}>
      <div aria-hidden="true" className={`absolute -right-12 -top-16 h-48 w-48 rounded-full blur-3xl ${theme.glow}`} />
      <div aria-hidden="true" className="absolute -bottom-20 -left-16 h-40 w-40 rounded-full bg-white/40 blur-3xl" />
      <div
        className={`absolute inset-x-[9%] -bottom-[4%] top-[11%] origin-top overflow-hidden rounded-t-[10px] bg-white shadow-[0_20px_45px_-18px_rgba(15,23,42,0.45)] ring-1 ring-black/[0.06] ${
          zoom ? "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-[1.035]" : ""
        }`}
      >
        <Image
          src={previewSrc(template)}
          alt={alt ?? PREVIEW_ALT[template.format](template)}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

/** Designed cover art for the card, built by scripts/build-template-covers.py. */
export const coverSrc = (t) => `${TEMPLATES_BASE}/covers/${t.slug}.webp`;

/** Full-bleed 16:10 cover image. Fills its positioned parent. */
export function TemplateCover({ template, zoom = false, alt = "", sizes = "(min-width: 1280px) 380px, (min-width: 640px) 45vw, 90vw", priority = false }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Image
        src={coverSrc(template)}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${zoom ? "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]" : ""}`}
      />
    </div>
  );
}

/* ───────────── Card ───────────── */

/**
 * Library card. The title link opens the detail page and, through its ::after overlay, makes
 * the whole card clickable; the download link sits above the overlay as a separate action.
 */
export function TemplateCard({ template, showWho = false }) {
  const theme = themeFor(template);
  const f = FORMATS[template.format];
  const FormatIcon = FORMAT_ICONS[template.format];
  const size = fileSize(template.file);
  return (
    <li
      className={`group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-gray-200/80 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.05)] motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 ${theme.hover} has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-offset-2 ${theme.focus}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-gray-100">
        <TemplateCover template={template} zoom />
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
        <div className="flex items-center justify-between gap-3">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${theme.badge}`}>
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
            {CATEGORY_SHORT[template.category]}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
            <FormatIcon aria-hidden="true" className="h-3.5 w-3.5" />
            {f.short} · {size}
          </span>
        </div>
        <h3 className="mt-4 text-[18px] font-bold leading-snug tracking-[-0.01em] text-[#111827]">
          <Link href={templatePath(template)} className="after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-none">
            {template.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-600">{template.description}</p>
        {showWho && <p className="mt-3 text-xs text-gray-500"><strong className="font-semibold text-gray-700">For:</strong> {template.who}</p>}

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <span aria-hidden="true" className={`inline-flex items-center gap-1.5 text-sm font-semibold ${theme.cta}`}>
            View template
            <RiArrowRightLine className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-1" />
          </span>
          <span className="relative z-10">
            <DownloadLink
              template={template}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 text-[13px] font-semibold text-gray-800 hover:border-gray-900 hover:bg-gray-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8] motion-safe:transition-colors"
            >
              <span>Download<span className="sr-only"> {template.title} ({f.short}, {size})</span></span>
            </DownloadLink>
          </span>
        </div>
      </div>
    </li>
  );
}
