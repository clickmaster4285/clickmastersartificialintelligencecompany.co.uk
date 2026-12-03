// Renders the small Markdown subset used by the Resources libraries (case studies and
// guides; see their _data/articles.ts): paragraphs, "- ", "1. " and "- [ ] " (checklist)
// lists, pipe tables, **bold**, `code` and [links](/path or https://…).
// Also (3 Dec 2026, used by the custom-vs-off-the-shelf guide; no other text uses them):
// "### " sub-headings (rendered as <h3> with an anchor id) and "> " lines, grouped into a
// highlighted callout box (e.g. "> **Decision point:** …").
// Server component; no dependencies. Links to unpublished library pages become plain text.
import Link from "next/link";
import { isLiveCaseStudyHref } from "../resources/case-studies/_data/entries";
import { isLiveGuideHref } from "../resources/guides/_data/entries";
import { RiCheckboxBlankLine } from "./icons";

const isLive = (href) => isLiveCaseStudyHref(href) && isLiveGuideHref(href);

const LINK = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";
const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|`([^`]+)`/g;

export function Inline({ text }) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = m.index;
    if (m[1]) {
      if (/^https?:\/\//.test(m[2])) {
        out.push(<a key={k} href={m[2]} className={LINK} rel="noopener noreferrer">{m[1]}</a>);
      } else {
        out.push(isLive(m[2]) ? <Link key={k} href={m[2]} className={LINK}>{m[1]}</Link> : m[1]);
      }
    } else if (m[3]) {
      out.push(<strong key={k} className="font-semibold text-[#1a1a1a]"><Inline text={m[3]} /></strong>);
    } else {
      out.push(<code key={k} className="rounded bg-[#f3eef7] px-1.5 py-0.5 font-mono text-[0.9em] text-[#5a1678]">{m[4]}</code>);
    }
    last = k + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const cells = (line) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

/** Groups lines into blocks: { p } | { ul: [] } | { ol: [] } | { check: [] } | { table: { head, rows } }. */
function parse(md) {
  const blocks = [];
  let para = [];
  const flush = () => { if (para.length) blocks.push({ p: para.join(" ") }); para = []; };
  const lines = md.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const check = line.match(/^- \[[ x]\] (.*)/);
    const ul = !check && line.match(/^- (.*)/);
    const ol = line.match(/^\d+\. (.*)/);
    const prev = blocks[blocks.length - 1];
    if (!line.trim()) { flush(); continue; }
    if (line.startsWith("### ")) { flush(); blocks.push({ h3: line.slice(4).trim() }); continue; }
    if (line.startsWith("> ")) {
      flush();
      const quote = [];
      while (i < lines.length && lines[i].startsWith("> ")) quote.push(lines[i++].slice(2).trim());
      i--;
      blocks.push({ callout: quote.join(" ") });
      continue;
    }
    if (check || ul || ol) {
      const kind = check ? "check" : ul ? "ul" : "ol";
      const item = (check || ul || ol)[1];
      // Consecutive items join the previous list (prev is read before flushing a paragraph).
      if (prev?.[kind] && !para.length) prev[kind].push(item);
      else { flush(); blocks.push({ [kind]: [item] }); }
      continue;
    }
    if (line.startsWith("|")) {
      flush();
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(cells(lines[i++]));
      i--;
      blocks.push({ table: { head: rows[0], rows: rows.slice(2) } });
      continue;
    }
    para.push(line.trim());
  }
  flush();
  return blocks;
}

export default function Markdown({ md }) {
  return parse(md).map((b, i) => {
    if (b.p) return <p key={i}><Inline text={b.p} /></p>;
    if (b.h3) return (
      <h3 key={i} id={b.h3.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")} className="scroll-mt-28 pt-4 text-[19px] font-bold leading-snug text-[#1a1a1a] lg:text-[21px]">
        <Inline text={b.h3} />
      </h3>
    );
    if (b.callout) return (
      <div key={i} role="note" className="rounded-2xl border-l-4 border-[#AF00E8] bg-[#faf5fd] p-5 text-[15px] leading-relaxed text-gray-700">
        <Inline text={b.callout} />
      </div>
    );
    if (b.ul) return (
      <ul key={i} className="list-disc space-y-2 pl-5 marker:text-[#AF00E8]">
        {b.ul.map((t, j) => <li key={j}><Inline text={t} /></li>)}
      </ul>
    );
    if (b.check) return (
      <ul key={i} className="space-y-2.5 rounded-2xl border border-gray-200 bg-[#faf9f7] p-5">
        {b.check.map((t, j) => (
          <li key={j} className="flex gap-3">
            <RiCheckboxBlankLine aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#AF00E8]" /><span><Inline text={t} /></span>
          </li>
        ))}
      </ul>
    );
    if (b.ol) return (
      <ol key={i} className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-[#7a1fa2]">
        {b.ol.map((t, j) => <li key={j}><Inline text={t} /></li>)}
      </ol>
    );
    return (
      <div key={i} className="overflow-x-auto rounded-2xl border border-gray-200">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead className="bg-[#faf5fd] text-[#1a1a1a]">
            <tr>{b.table.head.map((h, j) => <th key={j} scope="col" className="px-4 py-3 font-semibold"><Inline text={h} /></th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {b.table.rows.map((r, j) => (
              <tr key={j} className="align-top">
                {r.map((c, k) => k === 0
                  ? <th key={k} scope="row" className="px-4 py-3 font-semibold text-[#1a1a1a]"><Inline text={c} /></th>
                  : <td key={k} className="px-4 py-3 text-gray-600"><Inline text={c} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  });
}
