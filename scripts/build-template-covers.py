#!/usr/bin/env python3
"""
Builds the designed cover images for the template cards on /resources/templates.

    python scripts/build-template-covers.py

Each cover is a small marketing-style artwork (gradient stage, headline, call-to-action pills
and an illustration of what the template is about), drawn in HTML/CSS/SVG, screenshotted with
headless Chrome and written to public/resources/templates/covers/<slug>.webp (1440x900, 16:10).

The colour of each cover follows the card theme order in
app/resources/templates/_components/TemplateParts.jsx (THEMES, by position in TEMPLATES), so
the cover matches its card badge. Needs Pillow and Chrome or Edge (set CHROME_PATH).
"""
import base64
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "app" / "resources" / "templates" / "_data" / "templates.ts"
OUT = ROOT / "public" / "resources" / "templates" / "covers"
LOGO = ROOT / "public" / "assets" / "logo.png"

W, H, SCALE = 720, 450, 2

CHROMES = [
    os.environ.get("CHROME_PATH", ""),
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
]

# Same order as THEMES in TemplateParts.jsx.
THEMES = [
    dict(bg="linear-gradient(135deg,#f5f7ff 0%,#e8ecff 45%,#cfd8ff 100%)", b1="#a5b4fc", b2="#c7f0ff", a="#4f46e5", a2="#eef2ff", ink="#111827", sub="#4b5563", dark=False),
    dict(bg="linear-gradient(135deg,#fdf8ff 0%,#f5e8ff 45%,#e6ccff 100%)", b1="#d8a6ff", b2="#ffd6f0", a="#9b00d6", a2="#f6e8ff", ink="#160f1f", sub="#544a5e", dark=False),
    dict(bg="linear-gradient(135deg,#f2fdf8 0%,#dcf8ec 45%,#b4efd6 100%)", b1="#6ee7b7", b2="#cffafe", a="#059669", a2="#e3f9ef", ink="#0b1f17", sub="#3f5a4f", dark=False),
    dict(bg="linear-gradient(135deg,#fff8f4 0%,#ffe9de 45%,#ffd2c0 100%)", b1="#fdb39b", b2="#ffe7b0", a="#ea580c", a2="#fff0e8", ink="#1f130d", sub="#5e4a40", dark=False),
    dict(bg="linear-gradient(135deg,#0a1a33 0%,#0f2f52 50%,#0e5f7a 100%)", b1="#22d3ee", b2="#6366f1", a="#22d3ee", a2="#123a5c", ink="#ffffff", sub="#b9cee0", dark=True),
    dict(bg="linear-gradient(135deg,#fffdf3 0%,#fff3cf 45%,#ffe397 100%)", b1="#fcd34d", b2="#fecaca", a="#d97706", a2="#fff5d6", ink="#1f1708", sub="#5b4b2e", dark=False),
]

CATEGORY = {"software": "Software", "saas": "SaaS & Startup", "ai": "AI & Automation"}
FORMAT = {"docx": "Word", "xlsx": "Excel", "md": "Markdown"}

CHECK = '<svg viewBox="0 0 16 16" width="10" height="10"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
CROSS = '<svg viewBox="0 0 16 16" width="9" height="9"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'
ARROW = '<svg viewBox="0 0 16 16" width="11" height="11"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
ROCKET = """<svg viewBox="0 0 120 160" width="{w}" style="{style}">
  <defs><linearGradient id="rk" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe5f3"/></linearGradient>
  <linearGradient id="fl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffd166"/><stop offset=".5" stop-color="#ff8a3d"/><stop offset="1" stop-color="#ff5d5d" stop-opacity="0"/></linearGradient></defs>
  <path d="M60 128 C48 140 50 154 60 160 C70 154 72 140 60 128Z" fill="url(#fl)"/>
  <path d="M38 92 L18 116 L22 124 L44 112Z" fill="var(--a)"/><path d="M82 92 L102 116 L98 124 L76 112Z" fill="var(--a)"/>
  <path d="M60 6 C84 24 90 60 82 112 L38 112 C30 60 36 24 60 6Z" fill="url(#rk)" stroke="#cfd6e6" stroke-width="1.5"/>
  <path d="M60 6 C70 13 77 24 81 36 L39 36 C43 24 50 13 60 6Z" fill="var(--a)"/>
  <circle cx="60" cy="62" r="13" fill="#1e2a4a"/><circle cx="60" cy="62" r="8" fill="#7dd3fc"/><circle cx="56" cy="58" r="3" fill="#fff" opacity=".8"/>
  <rect x="44" y="110" width="32" height="10" rx="3" fill="#94a3b8"/>
</svg>"""


def win(inner, style, title="", cls=""):
    bar = f'<div class="chrome"><i></i><i></i><i></i><span>{title}</span></div>'
    return f'<div class="win {cls}" style="{style}">{bar}<div class="wb">{inner}</div></div>'


def lines(n, widths=(92, 78, 64)):
    return "".join(f'<div class="ln" style="width:{widths[i % len(widths)]}%"></div>' for i in range(n))


def chip(text, kind="a"):
    return f'<span class="chip {kind}">{text}</span>'


# ───────────── Illustrations, one per template ─────────────

def art_srs():
    rows = [("FR-01", "User can sign in with email", "Must", "a"), ("FR-02", "Export report as PDF", "Should", "y"),
            ("FR-03", "Admin manages user roles", "Must", "a"), ("NFR-01", "Page loads in under 2 s", "Must", "a")]
    table = "".join(f'<div class="tr"><b>{i}</b><span>{t}</span>{chip(p, k)}</div>' for i, t, p, k in rows)
    doc = f"""<div class="kicker">Software Requirements Specification</div>
      <div class="big">Customer Portal · v2.0</div>{lines(2)}
      <div class="sec">3. Functional requirements</div><div class="tbl">{table}</div>"""
    return (win(doc, "left:6px;top:34px;width:318px;", "SRS.docx")
            + f'<div class="float" style="left:-14px;bottom:30px"><span class="ok">{CHECK}</span><div><b>Approved</b><small>Signed off by 3 stakeholders</small></div></div>'
            + '<div class="float stat" style="right:-6px;top:6px"><b>19</b><small>sections</small></div>')


def art_scope():
    ins = "".join(f'<li><span class="ok sm">{CHECK}</span>{t}</li>' for t in ["Customer web app", "Admin dashboard", "Stripe payments"])
    outs = "".join(f'<li><span class="no sm">{CROSS}</span>{t}</li>' for t in ["Native mobile apps", "Multi-language", "Offline mode"])
    target = """<svg viewBox="0 0 120 120" width="118"><circle cx="60" cy="60" r="56" fill="#fff"/><circle cx="60" cy="60" r="44" fill="var(--a)" opacity=".18"/>
      <circle cx="60" cy="60" r="32" fill="#fff"/><circle cx="60" cy="60" r="20" fill="var(--a)" opacity=".55"/><circle cx="60" cy="60" r="8" fill="var(--a)"/>
      <path d="M60 60 L104 16" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/><path d="M98 10 L112 8 L110 22Z" fill="#1f2937"/></svg>"""
    return (f'<div style="position:absolute;right:10px;top:4px;filter:drop-shadow(0 14px 22px rgba(0,0,0,.18))">{target}</div>'
            + f'<div class="card" style="left:0;top:96px;width:168px"><div class="ch in">In scope</div><ul class="ul">{ins}</ul></div>'
            + f'<div class="card" style="left:150px;top:176px;width:168px"><div class="ch out">Out of scope</div><ul class="ul">{outs}</ul></div>'
            + '<div class="float" style="left:-6px;bottom:8px"><span class="ok">' + CHECK + '</span><div><b>Scope signed off</b><small>Budget & timeline locked</small></div></div>')


def art_arch():
    def node(x, y, w, label, sub, ic):
        return f'<div class="node" style="left:{x}px;top:{y}px;width:{w}px"><span class="ic">{ic}</span><div><b>{label}</b><small>{sub}</small></div></div>'
    svg = """<svg class="wires" width="340" height="340"><g fill="none" stroke="var(--a)" stroke-width="2" stroke-dasharray="5 5">
      <path d="M170 64 V104"/><path d="M170 150 C170 170 70 170 70 196"/><path d="M170 150 V196"/><path d="M170 150 C170 170 270 170 270 196"/>
      <path d="M70 242 C70 268 170 262 170 286"/><path d="M270 242 C270 268 170 262 170 286"/><path d="M170 242 V286"/></g></svg>"""
    return (svg + node(95, 20, 150, "Web & Mobile", "Clients", "◧") + node(95, 106, 150, "API Gateway", "Auth · rate limits", "⇄")
            + node(0, 198, 116, "Orders", "service", "▣") + node(122, 198, 96, "Users", "service", "▣") + node(224, 198, 116, "Billing", "service", "▣")
            + node(95, 288, 150, "PostgreSQL", "Primary DB", "⛁"))


def art_api():
    code = """<div class="code"><div><span class="m get">GET</span> <span class="u">/v1/customers/{id}</span></div>
      <div class="c">// 200 OK · application/json</div>
      <div>{</div><div>&nbsp;&nbsp;<span class="k">"id"</span>: <span class="s">"cus_8F2k"</span>,</div>
      <div>&nbsp;&nbsp;<span class="k">"name"</span>: <span class="s">"Acme Ltd"</span>,</div>
      <div>&nbsp;&nbsp;<span class="k">"plan"</span>: <span class="s">"pro"</span>,</div>
      <div>&nbsp;&nbsp;<span class="k">"active"</span>: <span class="n">true</span></div><div>}</div></div>"""
    eps = "".join(f'<div class="ep"><span class="m {m.lower()}">{m}</span><span>{p}</span></div>' for m, p in
                  [("GET", "/customers"), ("POST", "/customers"), ("PATCH", "/customers/{id}"), ("DELETE", "/customers/{id}")])
    return (win(code, "left:40px;top:20px;width:290px;", "api-docs.md", "dark")
            + f'<div class="card" style="left:-8px;top:196px;width:200px"><div class="ch">Endpoints</div>{eps}</div>'
            + '<div class="float" style="right:-4px;bottom:24px"><span class="ok">' + CHECK + '</span><div><b>Auth: Bearer token</b><small>Rate limit 100 req/min</small></div></div>')


def art_tests():
    rows = [("TC-01", "Login with valid email", True), ("TC-02", "Reset password link", True),
            ("TC-03", "Checkout with expired card", False), ("TC-04", "Export CSV report", True), ("TC-05", "Search by keyword", True)]
    body = "".join(f'<div class="tr"><b>{i}</b><span>{t}</span>' + (f'<span class="ok sm">{CHECK}</span>' if p else f'<span class="no sm">{CROSS}</span>') + '</div>' for i, t, p in rows)
    donut = """<svg viewBox="0 0 42 42" width="74"><circle cx="21" cy="21" r="15.9" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="5"/>
      <circle cx="21" cy="21" r="15.9" fill="none" stroke="#34d399" stroke-width="5" stroke-dasharray="92 8" stroke-dashoffset="25" stroke-linecap="round"/>
      <text x="21" y="23.5" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">92%</text></svg>"""
    bug = """<svg viewBox="0 0 48 48" width="30"><ellipse cx="24" cy="28" rx="11" ry="13" fill="#f87171"/><circle cx="24" cy="13" r="7" fill="#ef4444"/>
      <path d="M24 16v25M13 24H6M13 32H6M35 24h7M35 32h7M18 9l-4-5M30 9l4-5" stroke="#b91c1c" stroke-width="2.5" stroke-linecap="round"/></svg>"""
    return (win(f'<div class="sec">Test run · Sprint 14</div><div class="tbl">{body}</div>', "left:0;top:40px;width:300px;", "Test cases.xlsx")
            + f'<div class="float" style="right:-14px;top:-14px;flex-direction:column;gap:2px;padding:10px 14px;background:#0b2540;box-shadow:0 0 0 1px rgba(255,255,255,.15) inset,0 20px 40px -16px rgba(0,0,0,.6)">{donut}<small style="color:#cbd5e1">tests passing</small></div>'
            + f'<div class="float" style="right:6px;bottom:16px">{bug}<div><b>DEF-07 · High</b><small>Card expiry not checked</small></div></div>')


def art_mvp():
    steps = [("Stage 1", "Discovery", 100), ("Stage 2", "Core features", 100), ("Stage 3", "Build & test", 60), ("Stage 4", "Launch", 0)]
    tl = "".join(f'<div class="ms"><span class="dot {"done" if p == 100 else ("now" if p else "")}"></span><div><small>{w}</small><b>{t}</b>'
                 f'<div class="bar"><i style="width:{p}%"></i></div></div></div>' for w, t, p in steps)
    return (f'<div class="card" style="left:0;top:40px;width:226px;padding:16px 16px 10px"><div class="ch">MVP roadmap</div><div class="tl">{tl}</div></div>'
            + ROCKET.format(w=118, style="position:absolute;right:0;top:0;transform:rotate(18deg);filter:drop-shadow(0 18px 20px rgba(0,0,0,.2))")
            + '<div class="float stat" style="right:10px;bottom:24px"><b>19</b><small>planning sections</small></div>')


def art_roadmap():
    cols = [("Now", ["Guided onboarding", "Usage alerts"]), ("Next", ["Shareable reports", "Team roles"]), ("Later", ["Accounting sync", "Public API"])]
    html = ""
    for i, (h, items) in enumerate(cols):
        cards = "".join(f'<div class="kc"><b>{t}</b><div class="ln" style="width:70%"></div><span class="pill p{i}"></span></div>' for t in items)
        html += f'<div class="kcol" style="top:{30 + i * 22}px;left:{i * 112}px"><div class="kh"><span class="dot k{i}"></span>{h}<em>{len(items)}</em></div>{cards}</div>'
    return html + '<div class="float" style="left:40px;bottom:2px"><span class="ok">' + CHECK + '</span><div><b>Q1 roadmap shared</b><small>Linked to outcomes</small></div></div>'


def art_rice():
    feats = [("Bulk import", 86), ("SSO login", 72), ("Dark mode", 48), ("Slack alerts", 39), ("Custom fields", 24)]
    bars = "".join(f'<div class="rb"><span>{n}</span><div class="bar lg"><i style="width:{s}%"></i></div><b>{s * 12}</b></div>' for n, s in feats)
    return (win(f'<div class="sec">RICE score · ranked</div>{bars}', "left:0;top:56px;width:300px;", "RICE.xlsx")
            + '<div class="float formula" style="right:-10px;top:-6px"><div><span>R</span> × <span>I</span> × <span>C</span></div><hr><span>E</span></div>'
            + '<div class="float" style="left:20px;bottom:6px"><span class="ok">' + CHECK + '</span><div><b>Top pick: Bulk import</b><small>Score 1,032</small></div></div>')


def art_persona():
    avatar = """<svg viewBox="0 0 80 80" width="64"><circle cx="40" cy="40" r="40" fill="var(--a2)"/>
      <path d="M14 80c2-16 13-24 26-24s24 8 26 24Z" fill="var(--a)"/><circle cx="40" cy="34" r="14" fill="#f5c7a9"/>
      <path d="M25 33c0-12 7-18 16-18 9 0 15 6 14 18-3-6-9-9-15-9-6 0-12 3-15 9Z" fill="#3b2a20"/></svg>"""
    goals = "".join(f'<li><span class="ok sm">{CHECK}</span>{g}</li>' for g in ["Book jobs without clashes", "See who is where today"])
    pains = "".join(f'<li><span class="no sm">{CROSS}</span>{p}</li>' for p in ["Late news of cancellations", "Copying between tools"])
    card = f"""<div class="pf">{avatar}<div><b style="font-size:15px">Sam</b><small>Office scheduler</small>
      <div style="margin-top:6px;display:flex;gap:4px">{chip("Primary", "a")}{chip("Research-based", "g")}</div></div></div>
      <div class="sec" style="margin-top:12px">Goals</div><ul class="ul">{goals}</ul><div class="sec">Pain points</div><ul class="ul">{pains}</ul>"""
    return (f'<div class="card" style="left:30px;top:24px;width:270px;padding:16px">{card}</div>'
            + '<div class="float quote" style="left:-12px;bottom:10px">“Who is where<br>today?”</div>'
            + '<div class="float stat" style="right:-4px;top:40px"><b>16</b><small>sections</small></div>')


def art_launch():
    cd = "".join(f'<div class="cd"><b>{n}</b><small>{l}</small></div>' for n, l in [("46", "Pre-launch"), ("9", "Launch day"), ("9", "Post-launch")])
    items = [("Core journeys tested", True), ("Rollback tested", True), ("Support briefed", True), ("Go / no-go review", False)]
    lst = "".join(f'<li><span class="{"ok" if d else "empty"} sm">{CHECK if d else ""}</span>{t}</li>' for t, d in items)
    return (f'<div class="card" style="left:0;top:22px;width:230px;padding:14px"><div class="ch">Launch tasks</div><div class="cds">{cd}</div></div>'
            + f'<div class="card" style="left:30px;top:150px;width:210px"><div class="ch">Checklist <em>3/4</em></div><ul class="ul">{lst}</ul></div>'
            + ROCKET.format(w=104, style="position:absolute;right:-4px;top:40px;transform:rotate(24deg);filter:drop-shadow(0 18px 20px rgba(0,0,0,.2))"))


def art_ai_req():
    chipsvg = """<svg viewBox="0 0 100 100" width="96"><rect x="22" y="22" width="56" height="56" rx="12" fill="#0b2540" stroke="#22d3ee" stroke-width="2.5"/>
      <g stroke="#22d3ee" stroke-width="3" stroke-linecap="round"><path d="M36 10v12M50 10v12M64 10v12M36 78v12M50 78v12M64 78v12M10 36h12M10 50h12M10 64h12M78 36h12M78 50h12M78 64h12"/></g>
      <text x="50" y="57" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">AI</text></svg>"""
    reqs = [("Functional", "FR-01 · FR-02 · FR-03"), ("Data", "Sources, owners, quality"), ("Acceptance", "Agreed before build"), ("Human review", "Defined per decision")]
    rows = "".join(f'<div class="kv"><small>{k}</small><b>{v}</b></div>' for k, v in reqs)
    return (f'<div style="position:absolute;right:0;top:0;filter:drop-shadow(0 0 24px rgba(34,211,238,.55))">{chipsvg}</div>'
            + f'<div class="card glass" style="left:0;top:58px;width:250px"><div class="ch">AI requirements</div>{rows}</div>'
            + '<div class="float glass" style="right:0;bottom:30px"><span class="ok">' + CHECK + '</span><div><b>Risks logged</b><small>Bias · privacy · drift</small></div></div>')


def art_agent():
    chat = f"""<div class="msg u">Refund order #4821, it arrived damaged.</div>
      <div class="tool">⚙ lookup_order(<i>"4821"</i>)</div><div class="tool">⚙ create_refund(<i>amount: 49.00</i>)</div>
      <div class="msg b">Done! A £49.00 refund is on its way. Anything else?</div>"""
    return (win(chat, "left:30px;top:0;width:310px;", "Support agent")
            + '<div class="card" style="left:-12px;top:218px;width:160px"><div class="ch">Tools</div>'
            + "".join(f'<div class="ep"><span class="m tool-m">fn</span><span>{t}</span></div>' for t in ["lookup_order", "create_refund", "escalate"]) + '</div>'
            + '<div class="float" style="right:-6px;bottom:20px"><span class="ok">' + CHECK + '</span><div><b>Guardrail</b><small>Refunds over £200 → human</small></div></div>')


def art_rag():
    steps = [("📄", "Docs"), ("✂", "Chunks"), ("◈", "Embeddings"), ("⛁", "Vector DB"), ("✦", "LLM"), ("💬", "Answer")]
    pos = [(0, 20), (118, 20), (236, 20), (236, 150), (118, 150), (0, 150)]
    nodes = "".join(f'<div class="node sq" style="left:{x}px;top:{y}px"><span class="ic">{ic}</span><b>{t}</b></div>' for (ic, t), (x, y) in zip(steps, pos))
    svg = """<svg class="wires" width="340" height="300"><g fill="none" stroke="var(--a)" stroke-width="2.2" stroke-dasharray="5 5" marker-end="url(#ah)">
      <path d="M96 58 H114"/><path d="M214 58 H232"/><path d="M285 100 V146"/><path d="M232 188 H218"/><path d="M114 188 H100"/></g>
      <defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="var(--a)"/></marker></defs></svg>"""
    return (svg + nodes + '<div class="float" style="left:40px;bottom:0"><span class="ok">' + CHECK + '</span><div><b>Permission-filtered · cited</b><small>Choices tested on real questions</small></div></div>')


def art_eval():
    rows = [("Value", "Benefits and costs estimated", True), ("Data", "Data quality reviewed", False), ("Tech", "Integrations identified", True),
            ("Risk", "Human oversight designed", True), ("Team", "Support owner named", True)]
    body = "".join(f'<div class="tr"><b>{i}</b><span>{t}</span>' + (f'<span class="ok sm">{CHECK}</span>' if p else f'<span class="no sm">{CROSS}</span>') + '</div>' for i, t, p in rows)
    return (win(f'<div class="sec">Assessment · 8 areas</div><div class="tbl">{body}</div>', "left:0;top:10px;width:310px;", "Evaluation.xlsx")
            + '<div class="float" style="left:40px;bottom:0"><span class="ok">' + CHECK + '</span><div><b>Proceed with conditions</b><small>1 critical gap to close first</small></div></div>')

COVERS = {
    "software-requirements-specification-template": ("Define Software<br>Requirements Clearly", "Functional & non-functional requirements, ready for sign-off.", "Get the SRS", art_srs),
    "software-project-scope-document-template": ("Lock Your Project<br>Scope Early", "Deliverables, exclusions and acceptance criteria in one place.", "Define Scope", art_scope),
    "software-architecture-document-template": ("Map Your System<br>Architecture", "Components, data flow and key decisions on one page.", "Plan Architecture", art_arch),
    "api-documentation-template": ("Document APIs<br>Developers Love", "Endpoints, auth, errors and examples in clean Markdown.", "Write Docs", art_api),
    "test-case-and-defect-log-template": ("Track Every Test,<br>Squash Every Bug", "Test cases, results and a defect log in one workbook.", "Start Testing", art_tests),
    "mvp-development-planning-template": ("Plan an MVP<br>That Actually Ships", "Problem, must-have features, milestones and launch metrics.", "Plan My MVP", art_mvp),
    "product-roadmap-template": ("Now, Next, Later:<br>Your Product Roadmap", "Outcome-based roadmap your whole team can follow.", "Build Roadmap", art_roadmap),
    "feature-prioritisation-rice-template": ("Prioritise Features<br>With RICE Scoring", "Reach, impact, confidence and effort, ranked for you.", "Score Features", art_rice),
    "user-persona-template": ("Know Your Users<br>Inside Out", "Goals, pain points and behaviours on one persona card.", "Create Persona", art_persona),
    "product-launch-checklist": ("Launch Your Product<br>With Confidence", "Every pre-launch, launch-day and follow-up task covered.", "Plan Launch", art_launch),
    "ai-project-requirements-template": ("Scope AI Projects<br>the Right Way", "Data, accuracy targets, risks and human review defined.", "Define AI Project", art_ai_req),
    "ai-agent-specification-template": ("Specify an AI Agent<br>You Can Trust", "Goals, tools, guardrails and escalation rules.", "Spec My Agent", art_agent),
    "rag-application-architecture-planning-template": ("Plan Your RAG<br>Pipeline End to End", "Sources, chunking, retrieval and evaluation choices.", "Plan RAG App", art_rag),
    "ai-project-evaluation-checklist": ("Evaluate AI<br>Before You Commit", "Assess value, data, feasibility and risk, then decide.", "Assess Project", art_eval),
}


CSS = """
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: %(W)spx; height: %(H)spx; overflow: hidden; }
body { font-family: "Segoe UI Variable Display", "Segoe UI", Inter, Arial, sans-serif; -webkit-font-smoothing: antialiased; color: var(--ink); }
.stage { position: relative; width: 100%%; height: 100%%; background: var(--bg); overflow: hidden; }
.blob { position: absolute; border-radius: 50%%; filter: blur(40px); opacity: .65; }
.dots { position: absolute; width: 90px; height: 60px; background-image: radial-gradient(var(--dotc) 1.4px, transparent 1.6px); background-size: 12px 12px; }
.wave { position: absolute; left: -40px; bottom: -70px; width: 360px; height: 180px; border-radius: 50%%; background: rgba(255,255,255,.35); }
.top { position: absolute; left: 30px; right: 30px; top: 20px; display: flex; align-items: center; justify-content: space-between; }
.top img { height: 15px; }
.nav { display: flex; gap: 14px; align-items: center; }
.nav i { display: block; width: 34px; height: 5px; border-radius: 3px; background: var(--navc); }
.nav .on { background: var(--a); }
.nav .btn-s { width: 62px; height: 20px; border-radius: 10px; background: var(--a); }
.copy { position: absolute; left: 32px; top: 78px; width: 316px; z-index: 3; }
.eyebrow { display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 99px; font-size: 11px; font-weight: 700; color: var(--a); background: var(--eyebg); box-shadow: 0 1px 0 rgba(255,255,255,.7) inset; }
.eyebrow::before { content: ""; width: 6px; height: 6px; border-radius: 50%%; background: var(--a); }
h1 { margin-top: 16px; font-size: 33px; line-height: 1.08; font-weight: 800; letter-spacing: -.025em; color: var(--ink); }
.sub { margin-top: 12px; font-size: 13.5px; line-height: 1.45; color: var(--sub); max-width: 280px; }
.ctas { margin-top: 22px; display: flex; gap: 10px; }
.btn { display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 16px; border-radius: 99px; font-size: 12.5px; font-weight: 700; }
.btn.p { background: var(--a); color: var(--onA); box-shadow: 0 10px 20px -8px var(--a); }
.btn.g { background: var(--ghost); color: var(--ink); box-shadow: 0 0 0 1px var(--line) inset; }
.meta { margin-top: 20px; display: flex; gap: 14px; font-size: 11px; color: var(--sub); font-weight: 600; }
.meta span::before { content: "✓ "; color: var(--a); font-weight: 800; }
.art { position: absolute; left: 352px; top: 64px; width: 340px; height: 360px; z-index: 2; }
.art > * { position: absolute; }

.win { background: #fff; border-radius: 14px; box-shadow: 0 30px 50px -22px rgba(15,23,42,.45), 0 0 0 1px rgba(15,23,42,.06); overflow: hidden; color: #111827; }
.win.dark { background: #0f172a; color: #e2e8f0; }
.chrome { height: 26px; display: flex; align-items: center; gap: 5px; padding: 0 10px; border-bottom: 1px solid rgba(0,0,0,.06); background: rgba(0,0,0,.02); }
.win.dark .chrome { border-color: rgba(255,255,255,.08); background: rgba(255,255,255,.03); }
.chrome i { width: 8px; height: 8px; border-radius: 50%%; background: #ff6b6b; } .chrome i:nth-child(2) { background: #ffd166; } .chrome i:nth-child(3) { background: #3dd68c; }
.chrome span { margin-left: 8px; font-size: 10px; color: #8a94a6; font-weight: 600; }
.wb { padding: 12px 14px 14px; }
.kicker { font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--acc-on-white); }
.big { font-size: 17px; font-weight: 800; margin: 3px 0 8px; letter-spacing: -.01em; }
.ln { height: 6px; border-radius: 3px; background: #e7eaf0; margin: 5px 0; }
.sec { font-size: 11px; font-weight: 800; color: #111827; margin: 10px 0 6px; }
.win.dark .sec { color: #fff; }
.tbl { border: 1px solid #edf0f4; border-radius: 9px; overflow: hidden; }
.tr { display: flex; align-items: center; gap: 8px; padding: 6px 9px; font-size: 10.5px; border-top: 1px solid #f0f2f5; }
.tr:first-child { border-top: 0; }
.tr b { width: 40px; color: var(--acc-on-white); font-size: 10px; }
.tr span:not(.chip):not(.ok):not(.no) { flex: 1; color: #374151; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.chip { display: inline-block; padding: 2px 8px; border-radius: 99px; font-size: 9.5px; font-weight: 700; }
.chip.a { background: var(--chipbg); color: var(--acc-on-white); } .chip.y { background: #fef3c7; color: #92400e; } .chip.g { background: #dcfce7; color: #166534; }
.ok, .no, .empty { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 50%%; background: #10b981; color: #fff; }
.no { background: #ef4444; } .empty { background: #fff; box-shadow: 0 0 0 1.5px #cbd5e1 inset; }
.sm { width: 17px; height: 17px; }
.float { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 14px; background: #fff; color: #111827; box-shadow: 0 18px 34px -14px rgba(15,23,42,.4), 0 0 0 1px rgba(15,23,42,.05); z-index: 5; }
.float b { display: block; font-size: 12px; font-weight: 800; } .float small { display: block; font-size: 10px; color: #6b7280; margin-top: 1px; }
.float.stat { flex-direction: column; gap: 0; padding: 10px 16px; text-align: center; }
.float.stat b { font-size: 22px; color: var(--acc-on-white); line-height: 1.1; }
.glass { background: rgba(255,255,255,.1) !important; color: #fff !important; backdrop-filter: blur(10px); box-shadow: 0 0 0 1px rgba(255,255,255,.18) inset, 0 20px 40px -18px rgba(0,0,0,.6) !important; }
.glass small { color: #b9cee0 !important; } .glass .ch { color: #fff !important; }
.card { background: #fff; border-radius: 14px; padding: 12px 14px; color: #111827; box-shadow: 0 24px 44px -20px rgba(15,23,42,.42), 0 0 0 1px rgba(15,23,42,.05); }
.ch { display: flex; align-items: center; justify-content: space-between; font-size: 11.5px; font-weight: 800; margin-bottom: 8px; }
.ch em { font-style: normal; font-size: 10px; color: #10b981; }
.ch.in { color: #047857; } .ch.out { color: #b91c1c; }
.ul { list-style: none; } .ul li { display: flex; align-items: center; gap: 7px; font-size: 10.5px; color: #374151; padding: 3px 0; }
.node { display: flex; align-items: center; gap: 8px; background: #fff; color: #111827; border-radius: 12px; padding: 8px 10px; box-shadow: 0 14px 28px -14px rgba(15,23,42,.45), 0 0 0 1px rgba(15,23,42,.05); }
.node b { display: block; font-size: 11px; } .node small { display: block; font-size: 9px; color: #6b7280; }
.node .ic { flex: none; width: 26px; height: 26px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: var(--chipbg); color: var(--acc-on-white); font-size: 13px; }
.node.sq { flex-direction: column; width: 96px; height: 76px; justify-content: center; gap: 6px; }
.node.sq .ic { width: 32px; height: 32px; font-size: 16px; }
.wires { position: absolute; left: 0; top: 0; }
.code { font-family: Consolas, "Cascadia Code", monospace; font-size: 11px; line-height: 1.7; color: #e2e8f0; }
.code .c { color: #64748b; } .code .k { color: #7dd3fc; } .code .s { color: #fdba74; } .code .n { color: #c4b5fd; } .code .u { color: #fff; }
.m { display: inline-block; min-width: 42px; text-align: center; padding: 1px 6px; border-radius: 5px; font-size: 9px; font-weight: 800; font-family: Consolas, monospace; color: #fff; }
.m.get { background: #10b981; } .m.post { background: #3b82f6; } .m.patch { background: #f59e0b; } .m.delete { background: #ef4444; } .m.tool-m { background: var(--acc-on-white); min-width: 22px; }
.ep { display: flex; align-items: center; gap: 8px; padding: 4px 0; font-size: 10.5px; font-family: Consolas, monospace; color: #374151; }
.glass .tr span:not(.chip):not(.ok):not(.no) { color: #fff; }
.ms { display: flex; gap: 10px; padding-bottom: 9px; position: relative; }
.ms .dot { flex: none; width: 14px; height: 14px; border-radius: 50%%; margin-top: 3px; background: #fff; box-shadow: 0 0 0 2px #d1d5db inset; }
.ms .dot.done { background: var(--a); box-shadow: none; } .ms .dot.now { background: #fff; box-shadow: 0 0 0 4px var(--a) inset; }
.ms > div { flex: 1; } .ms small { font-size: 9px; color: #6b7280; font-weight: 700; } .ms b { display: block; font-size: 11.5px; }
.bar { height: 6px; border-radius: 3px; background: #eef0f4; margin-top: 4px; overflow: hidden; } .bar i { display: block; height: 100%%; border-radius: 3px; background: var(--a); }
.bar.lg { height: 10px; flex: 1; margin: 0; } .bar.lg i { background: linear-gradient(90deg, var(--a), var(--b1)); }
.rb { display: flex; align-items: center; gap: 10px; padding: 6px 0; font-size: 10.5px; } .rb span { width: 78px; color: #374151; font-weight: 600; } .rb b { width: 34px; text-align: right; font-size: 10.5px; color: #111827; }
.formula { flex-direction: column; gap: 2px; padding: 10px 18px; font-size: 15px; font-weight: 800; color: var(--acc-on-white); }
.formula span { color: #111827; } .formula hr { width: 84px; border: 0; border-top: 2px solid #111827; margin: 2px 0; }
.kcol { width: 104px; background: rgba(255,255,255,.55); border-radius: 14px; padding: 8px; box-shadow: 0 0 0 1px rgba(255,255,255,.8) inset, 0 20px 40px -24px rgba(15,23,42,.5); backdrop-filter: blur(6px); }
.kh { display: flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 800; margin-bottom: 6px; color: #111827; } .kh em { margin-left: auto; font-style: normal; font-size: 9.5px; color: #6b7280; }
.dot.k0 { width: 8px; height: 8px; border-radius: 50%%; background: #10b981; } .dot.k1 { width: 8px; height: 8px; border-radius: 50%%; background: var(--a); } .dot.k2 { width: 8px; height: 8px; border-radius: 50%%; background: #f59e0b; }
.kc { background: #fff; border-radius: 9px; padding: 8px; margin-top: 6px; box-shadow: 0 4px 10px -6px rgba(15,23,42,.3); } .kc b { font-size: 10px; display: block; color: #111827; }
.pill { display: block; width: 30px; height: 5px; border-radius: 3px; margin-top: 6px; } .pill.p0 { background: #10b981; } .pill.p1 { background: var(--a); } .pill.p2 { background: #f59e0b; }
.pf { display: flex; gap: 12px; align-items: center; } .pf small { display: block; font-size: 10.5px; color: #6b7280; }
.quote { font-size: 12.5px; font-weight: 700; font-style: italic; color: #111827; line-height: 1.35; display: block; }
.cds { display: flex; gap: 8px; } .cd { flex: 1; text-align: center; background: var(--chipbg); border-radius: 10px; padding: 6px 0; }
.cd b { display: block; font-size: 22px; font-weight: 800; color: var(--acc-on-white); line-height: 1.1; } .cd small { font-size: 9px; color: #6b7280; font-weight: 700; }
.kv { display: flex; justify-content: space-between; align-items: baseline; padding: 7px 0; border-top: 1px solid rgba(255,255,255,.12); }
.kv small { font-size: 10px; color: #b9cee0; } .kv b { font-size: 11px; color: #fff; }
.msg { max-width: 82%%; padding: 8px 11px; border-radius: 12px; font-size: 10.5px; line-height: 1.4; margin: 6px 0; }
.msg.u { margin-left: auto; background: var(--a); color: #fff; border-bottom-right-radius: 4px; }
.msg.b { background: #f1f5f9; color: #111827; border-bottom-left-radius: 4px; }
.tool { font-family: Consolas, monospace; font-size: 9.5px; color: var(--acc-on-white); background: var(--chipbg); display: inline-block; padding: 3px 8px; border-radius: 6px; margin: 2px 0; }
.tool i { color: #6b7280; font-style: normal; }
.gauge { display: flex; flex-direction: column; align-items: center; gap: 2px; } .gauge small { font-size: 10px; font-weight: 700; color: #4b5563; }
"""


def slugs_in_order():
    return re.findall(r'^\s*slug:\s*"([^"]+)"', DATA.read_text(encoding="utf-8"), re.M)


def categories():
    src = DATA.read_text(encoding="utf-8")
    found = re.findall(r'slug:\s*"([^"]+)",[\s\S]*?category:\s*"(\w+)",\s*format:\s*"(\w+)"', src)
    return {s: (c, f) for s, c, f in found}


def page(slug, theme, cat, fmt, logo_uri):
    headline, sub, cta, art = COVERS[slug]
    t = theme
    acc_on_white = "#0e7490" if t["dark"] else t["a"]
    vars_ = (f"--bg:{t['bg']};--a:{t['a']};--a2:{t['a2']};--b1:{t['b1']};--ink:{t['ink']};--sub:{t['sub']};"
             f"--acc-on-white:{acc_on_white};--chipbg:{'#e0f7fb' if t['dark'] else t['a2']};"
             f"--onA:{'#062033' if t['dark'] else '#fff'};"
             f"--eyebg:{'rgba(34,211,238,.12)' if t['dark'] else 'rgba(255,255,255,.75)'};"
             f"--ghost:{'rgba(255,255,255,.08)' if t['dark'] else 'rgba(255,255,255,.8)'};"
             f"--line:{'rgba(255,255,255,.25)' if t['dark'] else 'rgba(15,23,42,.1)'};"
             f"--navc:{'rgba(255,255,255,.22)' if t['dark'] else 'rgba(15,23,42,.12)'};"
             f"--dotc:{'rgba(255,255,255,.22)' if t['dark'] else 'rgba(15,23,42,.14)'};")
    logo_style = "filter:brightness(0) invert(1)" if t["dark"] else ""
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{CSS % {"W": W, "H": H}}</style></head>
<body><div class="stage" style="{vars_}">
  <div class="blob" style="width:260px;height:260px;right:-60px;top:-90px;background:{t['b1']}"></div>
  <div class="blob" style="width:220px;height:220px;left:-80px;bottom:-110px;background:{t['b2']}"></div>
  <div class="blob" style="width:160px;height:160px;left:300px;top:200px;background:{t['b2']};opacity:.35"></div>
  {'' if t['dark'] else '<div class="wave"></div>'}
  <div class="dots" style="left:28px;bottom:26px"></div><div class="dots" style="right:14px;bottom:18px;width:60px;height:48px"></div>
  <div class="top"><img src="{logo_uri}" style="{logo_style}" alt=""><div class="nav"><i></i><i class="on"></i><i></i><i></i><span class="btn-s"></span></div></div>
  <div class="copy">
    <span class="eyebrow">{CATEGORY[cat]} · {FORMAT[fmt]} template</span>
    <h1>{headline}</h1>
    <p class="sub">{sub}</p>
    <div class="ctas"><span class="btn p">{cta} {ARROW}</span><span class="btn g">Preview</span></div>
    <div class="meta"><span>Free</span><span>Editable</span><span>No sign-up</span></div>
  </div>
  <div class="art">{art()}</div>
</div></body></html>"""


def main():
    chrome = next((c for c in CHROMES if c and Path(c).exists()), None)
    if not chrome:
        sys.exit("No Chrome or Edge found. Set CHROME_PATH.")
    order = slugs_in_order()
    meta = categories()
    missing = [s for s in order if s not in COVERS]
    if missing:
        sys.exit(f"No cover design for: {', '.join(missing)}")
    logo_uri = "data:image/png;base64," + base64.b64encode(LOGO.read_bytes()).decode()
    only = set(sys.argv[1:])
    OUT.mkdir(parents=True, exist_ok=True)
    tmp = Path(tempfile.mkdtemp(prefix="template-covers-"))
    try:
        for i, slug in enumerate(order):
            if only and slug not in only:
                continue
            cat, fmt = meta[slug]
            html_file = tmp / f"{slug}.html"
            png = tmp / f"{slug}.png"
            html_file.write_text(page(slug, THEMES[i % len(THEMES)], cat, fmt, logo_uri), encoding="utf-8")
            subprocess.run(
                [chrome, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={tmp / 'profile'}",
                 f"--window-size={W},{H}", f"--force-device-scale-factor={SCALE}", f"--screenshot={png}", html_file.as_uri()],
                check=True, capture_output=True, timeout=60,
            )
            out = OUT / f"{slug}.webp"
            Image.open(png).convert("RGB").save(out, "WEBP", quality=86, method=6)
            print(f"{out.relative_to(ROOT)}  {out.stat().st_size // 1024} KB")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
