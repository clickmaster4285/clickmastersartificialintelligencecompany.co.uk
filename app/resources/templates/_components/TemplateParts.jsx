// Shared pieces for the templates hub and detail pages (server components only:
// fileSize() reads the file from disk at build time).
import Link from "next/link";
import { RiArrowRightLine, RiCodeSSlashLine, RiDownload2Line, RiFileTextLine, RiTable2 } from "../../../Components/icons";

import { FORMATS, fileHref, templatePath } from "../_data/templates";
import { fileSize } from "../_lib/files";

export const FORMAT_ICONS = { docx: RiFileTextLine, xlsx: RiTable2, md: RiCodeSSlashLine };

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

/** Card: title links to the detail page; a separate download link sits above the card overlay. */
export function TemplateCard({ template, showWho = false }) {
  return (
    <li className="group relative flex flex-col rounded-3xl border border-gray-100 bg-white p-6 transition-colors hover:border-[#AF00E8]/30">
      <FormatChip template={template} />
      <h3 className="mt-4 text-lg font-bold leading-snug text-[#1a1a1a]">
        {/* The whole card opens the detail page through this link's ::after overlay. */}
        <Link href={templatePath(template)} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">
          {template.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{template.description}</p>
      {showWho && <p className="mt-3 text-xs text-gray-500"><strong className="font-semibold text-gray-700">For:</strong> {template.who}</p>}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span aria-hidden="true" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a1a1a] group-hover:text-[#7a1fa2]">
          Details<RiArrowRightLine className="h-4 w-4 text-[#AF00E8] transition-transform group-hover:translate-x-0.5" />
        </span>
        <span className="relative z-10">
          <DownloadLink template={template} />
        </span>
      </div>
    </li>
  );
}
