#!/usr/bin/env python3
"""
Builds the card previews for /resources/templates from the real template files.

    python scripts/build-template-previews.py

For each file in public/resources/templates/files/ it renders the file's own content to
HTML (Word: title and the first numbered sections with their tables and guidance notes, in
the document's own styles; Excel: the main sheet with its cell fills and real sheet tabs;
Markdown: the rendered document), screenshots it with headless Chrome and writes
public/resources/templates/previews/<slug>.webp. Nothing is drawn that is not in the file.

Needs: python-docx, openpyxl, markdown, Pillow, and Chrome or Edge (set CHROME_PATH).
Re-run it whenever a template file changes.
"""
import html
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import docx
import markdown
import openpyxl
from openpyxl.utils import get_column_letter
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
FILES = ROOT / "public" / "resources" / "templates" / "files"
OUT = ROOT / "public" / "resources" / "templates" / "previews"

W, H, SCALE = 680, 476, 1.8  # CSS px of the captured area; output is 1224x857 (10:7)

CHROMES = [
    os.environ.get("CHROME_PATH", ""),
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
]

BASE_CSS = f"""
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{ width: {W}px; height: {H}px; overflow: hidden; background: #fff; }}
body {{ -webkit-font-smoothing: antialiased; }}
"""

esc = html.escape


# ───────────── Word ─────────────

def run_html(p):
    out = []
    for r in p.runs:
        t = esc(r.text)
        if not t:
            continue
        if r.bold:
            t = f"<b>{t}</b>"
        if r.italic:
            t = f"<i>{t}</i>"
        out.append(t)
    return "".join(out)


def para_color(p):
    for r in p.runs:
        if r.text.strip() and r.font.color is not None and r.font.color.type is not None:
            return str(r.font.color.rgb)
    return None


def docx_html(path):
    d = docx.Document(path)

    def style_color(name, fallback):
        try:
            c = d.styles[name].font.color
            return f"#{c.rgb}" if c is not None and c.type is not None else fallback
        except KeyError:
            return fallback

    title_c, h1_c, h2_c = style_color("Title", "#17365D"), style_color("Heading 1", "#365F91"), style_color("Heading 2", "#4F81BD")
    parts, started, in_list = [], False, False
    for el in d.element.body.iterchildren():
        tag = el.tag.rsplit("}", 1)[-1]
        if tag == "p":
            p = docx.text.paragraph.Paragraph(el, d)
            text = p.text.strip()
            style = p.style.name if p.style is not None else "Normal"
            if not text:
                continue
            if style == "Title":
                parts.append(f'<h1 class="title">{esc(text)}</h1>')
                continue
            if not started:
                # Keep the version line under the title, then skip the "About this template"
                # front matter and start at the first numbered section.
                if style.startswith("Heading 1") and re.match(r"^(\d+\.|Part [A-Z]\.)", text):
                    started = True
                elif para_color(p) == "666666" and len(parts) == 1:
                    parts.append(f'<p class="meta">{esc(text)}</p>')
                    continue
                else:
                    continue
            if style.startswith("List"):
                if not in_list:
                    parts.append("<ol>")
                    in_list = True
                parts.append(f"<li>{run_html(p)}</li>")
                continue
            if in_list:
                parts.append("</ol>")
                in_list = False
            if style.startswith("Heading 1"):
                parts.append(f"<h2>{esc(text)}</h2>")
            elif style.startswith("Heading 2"):
                parts.append(f"<h3>{esc(text)}</h3>")
            elif para_color(p) == "A000DF":
                parts.append(f'<p class="note">{esc(text)}</p>')
            else:
                parts.append(f"<p>{run_html(p)}</p>")
        elif tag == "tbl" and started:
            if in_list:
                parts.append("</ol>")
                in_list = False
            t = docx.table.Table(el, d)
            rows = []
            for i, row in enumerate(t.rows):
                cell = "th" if i == 0 else "td"
                rows.append("<tr>" + "".join(f"<{cell}>{esc(c.text)}</{cell}>" for c in row.cells) + "</tr>")
            parts.append(f"<table>{''.join(rows)}</table>")
    css = BASE_CSS + f"""
    body {{ font-family: Calibri, Carlito, "Segoe UI", Arial, sans-serif; color: #1f1f1f; padding: 38px 46px; font-size: 14.5px; line-height: 1.4; }}
    .title {{ color: {title_c}; font-size: 30px; font-weight: 400; line-height: 1.15; padding-bottom: 8px; border-bottom: 1.5px solid #4F81BD; }}
    .meta {{ color: #666; font-size: 12px; margin-top: 8px; }}
    h2 {{ color: {h1_c}; font-size: 18px; font-weight: 700; margin: 22px 0 6px; }}
    h3 {{ color: {h2_c}; font-size: 15.5px; font-weight: 700; margin: 14px 0 4px; }}
    p {{ margin: 0 0 7px; }}
    .note {{ color: #A000DF; font-style: italic; }}
    ol {{ margin: 0 0 8px 22px; }}
    table {{ width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 12.5px; }}
    th, td {{ border: 1px solid #8c8c8c; padding: 4px 6px; text-align: left; vertical-align: top; }}
    th {{ font-weight: 700; }}
    td {{ white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 160px; }}
    """
    return f"<!doctype html><html><head><meta charset='utf-8'><style>{css}</style></head><body>{''.join(parts)}</body></html>"


# ───────────── Excel ─────────────

def argb(c):
    if c is None or c.type != "rgb" or not isinstance(c.rgb, str):
        return None
    v = c.rgb[-6:]
    return None if c.rgb in ("00000000",) else f"#{v}"


def xlsx_html(path):
    wb = openpyxl.load_workbook(path, data_only=True)
    sheets = wb.worksheets
    main = next((ws for ws in sheets if ws.title.lower() != "about"), sheets[0])
    max_col = min(main.max_column, 12)
    widths, total = [], 0
    for c in range(1, max_col + 1):
        dim = main.column_dimensions[get_column_letter(c)]
        w = int(min(max((dim.width or 10) * 7.2, 54), 240))
        widths.append(w)
        total += w
        if total > W:
            break
    ncols = len(widths)

    head = '<tr><th class="corner"></th>' + "".join(f'<th class="col">{get_column_letter(i + 1)}</th>' for i in range(ncols)) + "</tr>"
    body = []
    for r in range(1, 19):
        cells = [f'<td class="rownum">{r}</td>']
        for c in range(1, ncols + 1):
            cell = main.cell(row=r, column=c)
            v = cell.value
            text = "" if v is None else (f"{v:g}" if isinstance(v, float) else str(v))
            style = []
            fill = cell.fill
            if fill is not None and fill.fill_type == "solid":
                bg = argb(fill.fgColor)
                if bg:
                    style.append(f"background:{bg}")
            fc = argb(cell.font.color) if cell.font is not None and cell.font.color is not None else None
            if fc:
                style.append(f"color:{fc}")
            if cell.font is not None and cell.font.bold:
                style.append("font-weight:700")
            if isinstance(v, (int, float)):
                style.append("text-align:right")
            cells.append(f'<td style="{";".join(style)}">{esc(text)}</td>')
        body.append("<tr>" + "".join(cells) + "</tr>")
    cols = '<col style="width:34px">' + "".join(f'<col style="width:{w}px">' for w in widths)
    tabs = "".join(
        f'<span class="tab{" on" if ws is main else ""}">{esc(ws.title)}</span>' for ws in sheets
    )
    css = BASE_CSS + """
    body { font-family: Calibri, Carlito, "Segoe UI", Arial, sans-serif; font-size: 12.5px; color: #1f1f1f; display: flex; flex-direction: column; }
    .bar { height: 30px; flex: none; display: flex; align-items: center; gap: 8px; padding: 0 10px; border-bottom: 1px solid #d4d4d4; background: #f7f7f7; color: #555; font-size: 12px; }
    .bar .fx { font-style: italic; color: #888; padding-right: 8px; border-right: 1px solid #d4d4d4; }
    .grid { flex: 1; overflow: hidden; }
    table { border-collapse: collapse; table-layout: fixed; }
    th, td { border: 1px solid #dadada; height: 23px; padding: 0 5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    th.col, td.rownum, th.corner { background: #f3f3f3; color: #666; font-weight: 400; text-align: center; font-size: 11.5px; }
    .tabs { flex: none; height: 30px; display: flex; align-items: stretch; gap: 2px; padding: 0 10px; border-top: 1px solid #d4d4d4; background: #f3f3f3; }
    .tab { display: flex; align-items: center; padding: 0 14px; color: #555; font-size: 12px; }
    .tab.on { background: #fff; color: #107C41; font-weight: 700; border-bottom: 2px solid #107C41; }
    """
    first = main.cell(row=2, column=1).value or main.cell(row=1, column=1).value or ""
    return (
        f"<!doctype html><html><head><meta charset='utf-8'><style>{css}</style></head><body>"
        f'<div class="bar"><span class="fx">fx</span><span>{esc(str(first))}</span></div>'
        f'<div class="grid"><table><colgroup>{cols}</colgroup>{head}{"".join(body)}</table></div>'
        f'<div class="tabs">{tabs}</div></body></html>'
    )


# ───────────── Markdown ─────────────

def md_html(path):
    src = Path(path).read_text(encoding="utf-8")
    body = markdown.markdown(src, extensions=["tables", "fenced_code"])
    css = BASE_CSS + """
    body { font-family: -apple-system, "Segoe UI", Helvetica, Arial, sans-serif; color: #1f2328; padding: 34px 44px; font-size: 14px; line-height: 1.5; }
    h1 { font-size: 28px; font-weight: 600; padding-bottom: 8px; border-bottom: 1px solid #d1d9e0; margin-bottom: 14px; }
    h2 { font-size: 20px; font-weight: 600; padding-bottom: 6px; border-bottom: 1px solid #d1d9e0; margin: 20px 0 10px; }
    h3 { font-size: 16px; font-weight: 600; margin: 16px 0 8px; }
    p, ul, ol, table, pre, blockquote { margin: 0 0 12px; }
    ul, ol { padding-left: 24px; }
    blockquote { color: #59636e; border-left: 4px solid #d1d9e0; padding: 0 12px; }
    code { font-family: Consolas, "SFMono-Regular", monospace; font-size: 12.5px; background: #eff1f3; padding: 2px 5px; border-radius: 5px; }
    pre { background: #f6f8fa; padding: 12px 14px; border-radius: 6px; overflow: hidden; }
    pre code { background: none; padding: 0; }
    table { border-collapse: collapse; font-size: 13px; }
    th, td { border: 1px solid #d1d9e0; padding: 5px 10px; }
    th { background: #f6f8fa; font-weight: 600; }
    a { color: #0969da; text-decoration: none; }
    """
    return f"<!doctype html><html><head><meta charset='utf-8'><style>{css}</style></head><body>{body}</body></html>"


RENDERERS = {".docx": docx_html, ".xlsx": xlsx_html, ".md": md_html}


def main():
    chrome = next((c for c in CHROMES if c and Path(c).exists()), None)
    if not chrome:
        sys.exit("No Chrome or Edge found. Set CHROME_PATH.")
    OUT.mkdir(parents=True, exist_ok=True)
    tmp = Path(tempfile.mkdtemp(prefix="template-previews-"))
    try:
        for f in sorted(FILES.iterdir()):
            render = RENDERERS.get(f.suffix)
            if not render:
                continue
            page = tmp / f"{f.stem}.html"
            png = tmp / f"{f.stem}.png"
            page.write_text(render(f), encoding="utf-8")
            subprocess.run(
                [chrome, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={tmp / 'profile'}",
                 f"--window-size={W},{H}", f"--force-device-scale-factor={SCALE}", f"--screenshot={png}", page.as_uri()],
                check=True, capture_output=True, timeout=60,
            )
            out = OUT / f"{f.stem}.webp"
            Image.open(png).convert("RGB").save(out, "WEBP", quality=86, method=6)
            print(f"{out.relative_to(ROOT)}  {out.stat().st_size // 1024} KB")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
