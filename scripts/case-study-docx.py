"""Writes a case study (JSON from build-case-study-docx.mjs) as a branded Word document.

Usage: python case-study-docx.py <input.json> <output.docx>
Handles the Markdown subset of app/Components/LibraryMarkdown.jsx: paragraphs, "- ",
"1. " and "- [ ] " lists, pipe tables, "### " headings, "> " callouts, **bold** and links.
"""
import json
import re
import sys
from datetime import date

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE
from docx.shared import Cm, Pt, RGBColor

SITE = "https://clickmastersartificialintelligencecompany.co.uk"
PURPLE = RGBColor(0xAF, 0x00, 0xE8)
DEEP = RGBColor(0x7A, 0x1F, 0xA2)
INK = RGBColor(0x1A, 0x1A, 0x1A)
GREY = RGBColor(0x55, 0x55, 0x55)
INLINE = re.compile(r"\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|`([^`]+)`")

data = json.load(open(sys.argv[1], encoding="utf-8"))
A, E = data["article"], data["entry"]
doc = Document()

# ---------- base styles ----------
for s in doc.sections:
    s.top_margin, s.bottom_margin, s.left_margin, s.right_margin = Cm(2), Cm(2), Cm(2.2), Cm(2.2)
normal = doc.styles["Normal"]
normal.font.name, normal.font.size = "Calibri", Pt(10.5)
normal.font.color.rgb = RGBColor(0x33, 0x33, 0x33)
normal.paragraph_format.space_after = Pt(6)
normal.paragraph_format.line_spacing = 1.15
for name, size, color in (("Title", 26, INK), ("Heading 1", 18, INK), ("Heading 2", 13, DEEP), ("Heading 3", 11.5, INK)):
    st = doc.styles[name]
    st.font.name, st.font.size, st.font.bold, st.font.color.rgb = "Georgia", Pt(size), True, color
    rfonts = st.element.rPr.rFonts if st.element.rPr is not None else None
    if rfonts is not None:  # drop theme fonts so the named font is used
        for attr in ("w:asciiTheme", "w:hAnsiTheme", "w:eastAsiaTheme", "w:cstheme"):
            rfonts.attrib.pop(qn(attr), None)
    st.paragraph_format.space_before = Pt(14 if name == "Heading 1" else 8)
    st.paragraph_format.space_after = Pt(6)
    st.paragraph_format.keep_with_next = True


def shade(cell, hex_fill):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_fill)
    tcPr.append(shd)


def left_border(paragraph, hex_color="AF00E8"):
    pPr = paragraph._p.get_or_add_pPr()
    bdr = OxmlElement("w:pBdr")
    left = OxmlElement("w:left")
    for k, v in (("w:val", "single"), ("w:sz", "24"), ("w:space", "8"), ("w:color", hex_color)):
        left.set(qn(k), v)
    bdr.append(left)
    pPr.append(bdr)


def hyperlink(paragraph, text, url, bold=False):
    r_id = paragraph.part.relate_to(url, RELATIONSHIP_TYPE.HYPERLINK, is_external=True)
    link = OxmlElement("w:hyperlink")
    link.set(qn("r:id"), r_id)
    run = OxmlElement("w:r")
    rPr = OxmlElement("w:rPr")
    color = OxmlElement("w:color")
    color.set(qn("w:val"), "7A1FA2")
    underline = OxmlElement("w:u")
    underline.set(qn("w:val"), "single")
    rPr.append(color)
    rPr.append(underline)
    if bold:
        rPr.append(OxmlElement("w:b"))
    run.append(rPr)
    t = OxmlElement("w:t")
    t.text = text
    t.set(qn("xml:space"), "preserve")
    run.append(t)
    link.append(run)
    paragraph._p.append(link)


def inline(paragraph, text, bold=False, italic=False, color=None, size=None):
    last = 0
    for m in INLINE.finditer(text):
        if m.start() > last:
            add_run(paragraph, text[last:m.start()], bold, italic, color, size)
        if m.group(1):
            href = m.group(2)
            hyperlink(paragraph, m.group(1), href if href.startswith("http") else SITE + href, bold)
        elif m.group(3):
            inline(paragraph, m.group(3), True, italic, color or INK, size)
        else:
            add_run(paragraph, m.group(4), bold, italic, color, size)
        last = m.end()
    if last < len(text):
        add_run(paragraph, text[last:], bold, italic, color, size)


def add_run(paragraph, text, bold=False, italic=False, color=None, size=None):
    run = paragraph.add_run(text)
    run.bold, run.italic = bold, italic
    if color is not None:
        run.font.color.rgb = color
    if size:
        run.font.size = Pt(size)
    return run


def table(rows, header_fill="F3E8FA"):
    head, body = rows[0], rows[2:]
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(head):
        c = t.rows[0].cells[i]
        c.paragraphs[0].text = ""
        inline(c.paragraphs[0], h, bold=True, color=INK, size=9)
        shade(c, header_fill)
    for r in body:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            inline(cells[i].paragraphs[0], v, bold=(i == 0), color=INK if i == 0 else None, size=9)
    doc.add_paragraph()


def markdown(src):
    lines = src.split("\n")
    para, i = [], 0

    def flush():
        if para:
            inline(doc.add_paragraph(), " ".join(para))
            para.clear()

    while i < len(lines):
        line = lines[i]
        if not line.strip():
            flush(); i += 1; continue
        if line.startswith("### "):
            flush(); doc.add_heading(line[4:].strip(), level=3); i += 1; continue
        if line.startswith("> "):
            flush()
            q = []
            while i < len(lines) and lines[i].startswith("> "):
                q.append(lines[i][2:].strip()); i += 1
            p = doc.add_paragraph()
            left_border(p)
            p.paragraph_format.left_indent = Cm(0.4)
            inline(p, " ".join(q))
            continue
        if line.startswith("|"):
            flush()
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")]); i += 1
            table(rows)
            continue
        check = re.match(r"^- \[[ x]\] (.*)", line)
        ul = None if check else re.match(r"^- (.*)", line)
        ol = re.match(r"^\d+\. (.*)", line)
        if check or ul or ol:
            flush()
            if check:
                p = doc.add_paragraph()
                add_run(p, "☐  ", color=PURPLE)
                inline(p, check.group(1))
            else:
                p = doc.add_paragraph(style="List Bullet" if ul else "List Number")
                inline(p, (ul or ol).group(1))
            i += 1
            continue
        para.append(line.strip()); i += 1
    flush()


def page_break():
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)


# ---------- cover ----------
try:
    doc.add_picture(data["logo"], height=Cm(1.1))
except Exception:
    pass
kicker = doc.add_paragraph()
add_run(kicker, f"CLICKMASTERS CASE STUDIES  ·  ILLUSTRATIVE CASE STUDY  ·  {date.today():%B %Y}".upper(), True, color=PURPLE, size=8.5)
kicker.paragraph_format.space_before = Pt(30)
doc.add_paragraph(E["title"], style="Title")
lead = doc.add_paragraph()
add_run(lead, E["description"], size=12, color=GREY)

note = doc.add_table(rows=1, cols=1)
note.style = "Table Grid"
cell = note.rows[0].cells[0]
shade(cell, "FFFAEB")
inline(cell.paragraphs[0], f"**Illustrative scenario.** {A['banner']}", size=9.5)
doc.add_paragraph()

g = doc.add_table(rows=0, cols=2)
g.style = "Table Grid"
for item in A.get("glance", []):
    r = g.add_row().cells
    add_run(r[0].paragraphs[0], item["label"], True, color=DEEP, size=9)
    shade(r[0], "FAF5FD")
    add_run(r[1].paragraphs[0], item["value"], size=9.5)
doc.add_paragraph()
online = doc.add_paragraph()
add_run(online, "Read online: ", True, size=9.5)
hyperlink(online, data["pageUrl"], data["pageUrl"])

# ---------- contents ----------
page_break()
doc.add_heading("Contents", level=1)
for n, s in enumerate(A["sections"], 1):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(2)
    add_run(p, f"{n:>2}.  ", True, color=PURPLE)
    add_run(p, s["title"])
if A.get("faqs"):
    p = doc.add_paragraph()
    add_run(p, f"{len(A['sections']) + 1:>2}.  ", True, color=PURPLE)
    add_run(p, "Frequently Asked Questions")

# ---------- introduction ----------
page_break()
doc.add_heading("Introduction", level=1)
markdown(A["intro"])

FLOWS = {}
FLOWS["rag-workflow"] = [
    ("Knowledge pipeline", None),
    ("1. Company documents", "PDFs, Word, Excel, policies, SOPs, manuals, knowledge base, approved intranet pages"),
    ("2. Document processing", "Parsing, extraction, de-duplication, version tracking, permissions captured"),
    ("3. Chunking and embeddings", "Structure-aware chunks with heading context, converted into embeddings"),
    ("4. Vector and hybrid search index", "Chunks, embeddings, keywords, source references and access groups"),
    ("Question pipeline", None),
    ("5. Employee question", "Asked in plain English after single sign-on"),
    ("6. Permission-aware retrieval", "Hybrid search over only the documents this user may open"),
    ("7. Reranking", "Candidates rescored; the best passages selected as context"),
    ("8. LLM context generation", "Answer written only from the selected passages, or a clear refusal"),
    ("9. Answer with source citations", "Links to the exact documents and sections, plus user feedback"),
]


FLOWS["support-workflow"] = [
    ("Customer enquiry workflow", None),
    ("1. Customer enquiry", "Website chat, customer portal, email or an approved messaging channel"),
    ("2. AI chatbot", "Holds the conversation, verifies the customer and collects details"),
    ("3. Intent recognition", "Classifies the enquiry, extracts details and checks confidence and urgency"),
    ("4. Knowledge retrieval", "Answers routine questions from approved content, with links"),
    ("5. Intelligent AI agent", "Investigates cases that need more: reads CRM and helpdesk context and prepares a case brief"),
    ("6. Approved CRM / helpdesk action", "Creates or updates tickets, routes cases and starts authorised workflow steps"),
    ("7. Human escalation (when required)", "Low confidence, complaints, sensitive topics or consequential actions go to a person with full context"),
    ("8. Resolution and follow-up", "Actions recorded, systems updated, customer informed; outcomes feed reporting and evaluation"),
]
FLOWS["saas-architecture"] = [
    ("Request path (tenant context carried through every layer)", None),
    ("1. Customer organisations", "Each tenant's users, through the web app, mobile apps or the API"),
    ("2. Tenant-aware frontend", "Each tenant's branding and enabled features; never decides data access"),
    ("3. Authentication and identity", "Sign-in, single sign-on and organisation membership"),
    ("4. Tenant context resolution", "Active tenant resolved from the verified session, checked against the tenant registry"),
    ("5. API gateway / backend", "Authentication, per-tenant rate limits and routing"),
    ("6. Application services", "Shared business logic: one codebase, one release for every tenant"),
    ("7. Tenant isolation layer", "Scopes every query, file path and cache key; routes pooled and dedicated tenants"),
    ("8. Database and storage", "Relational data, files and caches organised by the chosen tenancy model"),
    ("9. Monitoring and reporting", "Logs, metrics, traces and usage tagged with tenant identity"),
    ("Supporting services (each tenant-aware)", None),
    ("Shared services", "Subscription and billing, notifications, background jobs, audit logs, file storage, usage tracking and analytics"),
]
FLOWS["clinic-modules"] = [
    ("Connected modules around one shared patient record and clinic database", None),
    ("Patient management", "Registration, profiles, documents"),
    ("Appointment management", "Availability, booking, status"),
    ("Doctor and staff", "Profiles, roles, schedules"),
    ("Consultations", "Visit records, clinical notes"),
    ("Prescriptions", "Medication records and history"),
    ("Billing and payments", "Invoices, payments, balances"),
    ("Inventory", "Stock, expiry, reorder alerts"),
    ("Reporting dashboard", "Operational and financial views"),
    ("Shared core", None),
    ("Shared patient record and clinic database", "Captured once and reused by every module, protected by role-based access and audit logging"),
]
FLOWS["clinic-architecture"] = [
    ("Proposed clinic system architecture (top to bottom)", None),
    ("Users", "Reception, doctors, clinical staff, finance, clinic managers and, optionally, patients"),
    ("Frontend applications", "Staff web application for every role; optional patient booking and forms interface"),
    ("Backend application layer", "Authentication and authorisation, role and branch permissions, validation and business rules, audit logging"),
    ("Modules", "Patient and appointment services, clinical records, billing, inventory, notifications, reporting"),
    ("Clinic database", "Shared relational data model, encrypted, with tested backups"),
    ("Document storage", "Encrypted files, served through short-lived, permission-checked links"),
    ("External integrations", "Health records, laboratory, pharmacy, payments, accounting and messaging, through modular connectors"),
]
CAPTIONS = {"saas-architecture": "Figure: the multi-tenant SaaS architecture, from customer organisations to monitoring.", "rag-workflow": "Figure: the RAG document-to-answer workflow.", "support-workflow": "Figure: the customer enquiry workflow, from first message to resolution.",
            "clinic-modules": "Figure: connected clinic modules sharing one patient record, so details are never re-keyed between systems.",
            "clinic-architecture": "Figure: proposed clinic management system architecture. Modules can live in one well-structured application or separate services, depending on clinic size, integrations and scale."}

FLOWS["aws-target"] = [
    ("Conceptual target AWS architecture (examples, not a verified implementation)", None),
    ("On-premises environment", "Remaining and retained systems, linked by an encrypted VPN or dedicated connection"),
    ("Users and customers", "Reach applications over HTTPS with single sign-on"),
    ("Public subnets (two Availability Zones)", "Load balancer only"),
    ("Private application subnets", "Application servers or containers in each Availability Zone"),
    ("Private data subnets", "Database primary and standby in separate Availability Zones"),
    ("Shared foundations", "Identity and access, encryption keys, secrets, monitoring and logs, audit trail, backup"),
]
FLOWS["aws-landing-zone"] = [
    ("Example multi-account landing zone", None),
    ("Management account", "Organisation-wide policies, single sign-on and billing"),
    ("Security OU", "Log archive account, security tooling account"),
    ("Infrastructure OU", "Shared network account, shared services account"),
    ("Workloads OU", "Production account, non-production account"),
    ("Applied across all accounts", "Guardrails and policies, central logging, default encryption, tagging standards, backup policies, infrastructure as code"),
]
FLOWS["aws-cutover"] = [
    ("Cutover and rollback process", None),
    ("Before the window", "Rehearsal completed, verified backups, lowered DNS record lifetimes, communications sent, rollback runbook agreed"),
    ("1. Freeze and final sync", "Writes paused, last changes applied, data reconciled"),
    ("2. Switch traffic", "DNS or routing changed to AWS"),
    ("3. Smoke tests", "Critical functions checked from a prepared list"),
    ("4. User acceptance checks", "Nominated users confirm key workflows"),
    ("Go / no-go decision", None),
    ("Go: criteria met", "Monitor closely, confirm sign-off, keep the old environment read-only until AWS is proven"),
    ("No-go: rollback criteria hit", "Follow the rehearsed rollback to on-premises, restore traffic, review the cause and reschedule"),
]
FLOWS["aws-7rs"] = [
    ("The 7 Rs, grouped by how much they change", None),
    ("Reduce the estate", "Retire (switch off workloads no longer needed); Retain (keep on existing infrastructure for now)"),
    ("Move with little change", "Rehost (move servers largely unchanged); Relocate (move at hypervisor or container-platform level)"),
    ("Change the application", "Repurchase (replace with another product); Replatform (targeted changes); Refactor / re-architect (redesign for cloud-native capabilities)"),
]
FLOWS["aws-assessment"] = [
    ("Migration readiness checklist", None),
    ("Infrastructure", "Server inventory; operating system versions; storage requirements; performance and utilisation baselines"),
    ("Applications and data", "Application inventory; database inventory; application-to-server mapping; network dependencies"),
    ("Business and risk", "Software licensing; security requirements; availability requirements; backup and recovery arrangements; compliance considerations; migration constraints"),
]
FLOWS["aws-compare"] = [
    ("Today: on-premises  →  Target: AWS", None),
    ("Physical servers you buy, rack and repair", "Compute provisioned when needed, sized to measured demand"),
    ("Capacity bought years ahead for peak load", "Capacity adjusted as workloads change"),
    ("Servers built and patched by hand", "Environments defined as reviewed infrastructure as code"),
    ("Backups in the same building as the servers", "Off-site, protected backups with tested restores"),
    ("Monitoring per server, or none", "Central monitoring, logs and alerts across all accounts"),
    ("Flat network reached over a VPN", "Segmented VPCs with private application and data subnets"),
]
CAPTIONS.update({
    "aws-target": "Figure: conceptual target AWS architecture across two Availability Zones.",
    "aws-landing-zone": "Figure: example landing zone structure. Actual structure depends on the organisation.",
    "aws-cutover": "Figure: every cutover ends in an explicit go / no-go decision, with the route back planned in advance.",
    "aws-7rs": "Figure: each workload gets its own strategy; most estates use several.",
    "aws-assessment": "Figure: what should be understood before any production workload moves.",
    "aws-compare": "Figure: responsibilities change rather than disappear. AWS runs the physical infrastructure; your organisation still owns configuration, data, identities and applications.",
})

FLOWS["dms-lifecycle"] = [
    ("Document lifecycle", None),
    ("1. Create / capture", "Document created internally or received, then uploaded or scanned"),
    ("2. Classify", "Type, department, owner and sensitivity recorded as metadata"),
    ("3. Store", "Saved in the central repository with its first version"),
    ("4. Review", "Submitted for review where the document type requires it"),
    ("5. Approve", "Decision made by an authorised approver"),
    ("6. Publish", "Approved version becomes the current version"),
    ("7. Access / use", "Available to authorised users through search, links and integrations"),
    ("8. Revise", "A new, attributed version is created and returns to review"),
    ("9. Archive / dispose", "According to approved retention rules"),
]
FLOWS["dms-approval"] = [
    ("Main path", None),
    ("1. Document owner", "Prepares the document"),
    ("2. Upload draft", "Metadata checked before submission"),
    ("3. Assign reviewer", "Routed by document type and department"),
    ("4. Review and comments", "Feedback recorded against this version"),
    ("5. Approval decision (human judgement)", "Made by an authorised person"),
    ("6. Approved version published", "Becomes the current version"),
    ("7. Authorised users notified", "Only people with access are told"),
    ("8. Activity recorded", "Who, what and when, in the audit log"),
    ("Exception paths", None),
    ("Rejected", "Returns to the owner with comments"),
    ("Changes requested", "A new revision is created and resubmitted"),
    ("Missing information", "Submission blocked until required fields are complete"),
    ("Overdue approval", "Reminders, then escalation where configured"),
    ("Unauthorised approver", "Server refuses approval and publishing"),
]
FLOWS["dms-versions"] = [
    ("Illustrative version history: Example Policy A", None),
    ("v1.0 · Initial draft (superseded)", "First draft uploaded · Author A · timestamped"),
    ("v1.1 · Revised (superseded)", "Section 3 updated after comments · Author A · timestamped"),
    ("v1.2 · Reviewed (superseded)", "Review complete; minor wording changes · Reviewer B · timestamped"),
    ("v2.0 · Approved release (current)", "Approved and published as current · Approver C · timestamped"),
]
FLOWS["dms-architecture"] = [
    ("Proposed DMS architecture (top to bottom)", None),
    ("Business users", "Staff, reviewers, approvers, administrators and integrated systems"),
    ("Web application", "Upload, browse, search, review and approve in the browser"),
    ("Authentication and authorisation", "Single sign-on, roles, departments and document-level permissions"),
    ("Document management API", "Every request permission-checked: search, preview, download, versions, approvals, links"),
    ("Processing and workflow services", "File validation, malware scanning, preview generation, text extraction / OCR, search indexing, approval routing, notifications"),
    ("Metadata database", "Document records, versions, permissions, workflow records"),
    ("Search index", "Extracted text and metadata for permission-filtered search"),
    ("Secure file storage", "Encrypted files and every version, served via short-lived links"),
    ("Audit and reporting", "Activity history, dashboards and exports"),
    ("Supporting", "Backup and recovery, external integrations"),
]
FLOWS["dms-integrations"] = [
    ("Possible integrations through the DMS API (not implemented features)", None),
    ("ERP systems", "Orders, invoices, supplier documents"),
    ("CRM platforms", "Proposals and contracts by client"),
    ("HR software", "Restricted employee documents"),
    ("Accounting systems", "Invoices and receipts"),
    ("Project management", "Documents linked to projects"),
    ("Email", "Selected emails and attachments filed"),
    ("E-signature services", "Signed copies returned and locked"),
    ("Cloud storage and internal apps", "Controlled import and document references"),
]
CAPTIONS.update({
    "dms-lifecycle": "Figure: the document lifecycle. Each document type can skip or add stages.",
    "dms-approval": "Figure: example approval workflow. Routing and records are automated; the decision stays with an authorised person.",
    "dms-versions": "Figure: illustrative version history. Names and versions are examples.",
    "dms-architecture": "Figure: metadata, files, search index and workflow records are stored separately behind one permission-checking API. Not a verified implementation.",
    "dms-integrations": "Figure: other systems store references to documents held once in the DMS.",
})

CLINIC_NOTES = {
    "dms-dashboard": "Figure (online version): an illustrative wireframe of a document repository dashboard showing pending approvals, documents awaiting review, recently updated documents, documents due for periodic review and a document list with version and status. Documents and owners are fictional placeholders; it is a conceptual layout, not a screenshot of production software.",
    "dms-search": "Figure (online version): an illustrative search interface combining keyword search with type, department, status and date filters. Results are filtered by permissions before they are shown. Documents are fictional placeholders.",
    "clinic-dashboard": "Figure (online version): an illustrative wireframe of a clinic management dashboard showing today's appointments with their status, patients checked in, outstanding invoices, low-stock items and alerts. Patients, doctors and the clinic are fictional placeholders; it is a conceptual layout, not a screenshot of production software.",
    "clinic-schedule": "Figure (online version): an illustrative day view of three fictional doctors' calendars, showing booked, arrived, in-consultation, follow-up, available, not bookable and did-not-attend slots, with a conflict check preventing double-booking.",
    "clinic-reporting": "Figure (online version): an illustrative reporting dashboard with appointment, billing, doctor schedule and inventory views, filterable by branch. Shapes only; no real or projected figures are shown.",
}
CLINIC_ACCESS = [
    ["Information", "Reception", "Doctor", "Clinic manager", "Finance", "IT administrator"],
    ["---"] * 6,
    ["Appointments", "Full", "Own patients", "Full", "View", "No access"],
    ["Patient contact details", "Full", "View", "View", "Limited", "No access"],
    ["Clinical notes", "No access", "Own patients", "No access", "No access", "No access"],
    ["Prescriptions", "No access", "Own patients", "No access", "No access", "No access"],
    ["Invoices and payments", "Limited", "No access", "View", "Full", "No access"],
    ["Inventory", "No access", "View", "Full", "View", "No access"],
    ["Audit logs", "No access", "No access", "View", "No access", "View"],
    ["User accounts and roles", "No access", "No access", "Limited", "No access", "Full"],
]


def flows(lanes, caption):
    t = doc.add_table(rows=0, cols=2)
    t.style = "Table Grid"
    for lane in lanes:
        r = t.add_row().cells
        m = r[0].merge(r[1])
        add_run(m.paragraphs[0], lane["title"].upper(), True, color=RGBColor(0xFF, 0xFF, 0xFF), size=8.5)
        shade(m, "2A0B3A")
        for k, st in enumerate(lane["steps"], 1):
            r = t.add_row().cells
            add_run(r[0].paragraphs[0], f"{k}. {st['title']}" if lane.get("numbered") else st["title"], True, color=DEEP, size=9.5)
            shade(r[0], "FAF5FD")
            add_run(r[1].paragraphs[0], st["text"], size=9.5)
    if caption:
        cap = doc.add_paragraph()
        add_run(cap, f"Figure: {caption}", italic=True, color=GREY, size=8.5)


def diagram(kind):
    if kind in CLINIC_NOTES:
        p = doc.add_paragraph()
        add_run(p, CLINIC_NOTES[kind], italic=True, color=GREY, size=8.5)
        return
    if kind == "clinic-access":
        table(CLINIC_ACCESS)
        cap = doc.add_paragraph()
        add_run(cap, "Figure: example role-based access model. Reception and finance never see clinical notes, and IT administrators manage accounts without reading patient records. Actual roles and permissions would be agreed with each clinic.", italic=True, color=GREY, size=8.5)
        return
    if kind == "portal-dashboard":
        p = doc.add_paragraph()
        add_run(p, "Figure (online version): an illustrative wireframe of a personalised customer dashboard showing open orders, requests in progress, invoices due and new documents. It is a conceptual layout, not a screenshot of a client system.", italic=True, color=GREY, size=8.5)
        return
    if kind == "inspection-phone":
        p = doc.add_paragraph()
        add_run(p, "Figure (online version): an illustrative wireframe of an inspection screen working offline, showing checklist answers, a failed item with photo evidence and a count of inspections pending synchronisation. It is a conceptual layout, not a screenshot of a client app.", italic=True, color=GREY, size=8.5)
        return
    if kind == "tenancy-models":
        p = doc.add_paragraph()
        add_run(p, "Figure (online version): pool, bridge and silo models side by side, showing how three tenants' data is laid out in each. Isolation, cost and operational effort rise together from pool to silo. The comparison table below gives the detail.", italic=True, color=GREY, size=8.5)
        return
    if kind not in FLOWS:
        return
    t = doc.add_table(rows=0, cols=2)
    t.style = "Table Grid"
    for title, text in FLOWS[kind]:
        r = t.add_row().cells
        if text is None:
            m = r[0].merge(r[1])
            add_run(m.paragraphs[0], title.upper(), True, color=RGBColor(0xFF, 0xFF, 0xFF), size=8.5)
            shade(m, "2A0B3A")
        else:
            add_run(r[0].paragraphs[0], title, True, color=DEEP, size=9.5)
            shade(r[0], "FAF5FD")
            add_run(r[1].paragraphs[0], text, size=9.5)
    cap = doc.add_paragraph()
    add_run(cap, CAPTIONS[kind], italic=True, color=GREY, size=8.5)


# ---------- sections ----------
for n, s in enumerate(A["sections"], 1):
    doc.add_heading(f"{n}. {s['title']}", level=1)
    markdown(s["md"])
    for c in s.get("cards", []):
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(1)
        left_border(p, "E3A600" if s.get("tone") == "problem" else "AF00E8")
        add_run(p, c["title"], True, color=INK)
        if c.get("example"):
            q = doc.add_paragraph()
            q.paragraph_format.left_indent = Cm(0.5)
            q.paragraph_format.space_after = Pt(1)
            add_run(q, f"Example question: “{c['example']}”", italic=True, color=DEEP, size=9.5)
        d = doc.add_paragraph()
        d.paragraph_format.left_indent = Cm(0.5)
        add_run(d, c["text"], size=10)
        if c.get("note"):
            h = doc.add_paragraph()
            h.paragraph_format.left_indent = Cm(0.5)
            add_run(h, "Human review: ", True, color=RGBColor(0xB0, 0x7F, 0x00), size=9.5)
            add_run(h, c["note"], size=9.5)
    for k, st in enumerate(s.get("steps", []), 1):
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(1)
        add_run(p, f"Stage {k}: ", True, color=PURPLE)
        add_run(p, st["title"], True, color=INK)
        d = doc.add_paragraph()
        d.paragraph_format.left_indent = Cm(0.5)
        add_run(d, st["text"], size=10)
    if s.get("diagram"):
        diagram(s["diagram"])
    if s.get("flows"):
        flows(s["flows"], s.get("flowCaption"))
    if s.get("after"):
        markdown(s["after"])

# ---------- FAQ ----------
if A.get("faqs"):
    doc.add_heading(f"{len(A['sections']) + 1}. Frequently Asked Questions", level=1)
    for f in A["faqs"]:
        doc.add_heading(f["q"], level=3)
        for a in f["a"]:
            inline(doc.add_paragraph(), a)

# ---------- CTA ----------
cta = doc.add_table(rows=1, cols=1)
cell = cta.rows[0].cells[0]
shade(cell, "2A0B3A")
title, _, rest = A["cta"]["text"].partition("? ")
add_run(cell.paragraphs[0], f"{title}?" if rest else title, True, color=RGBColor(0xFF, 0xFF, 0xFF), size=14)
body = cell.add_paragraph()
add_run(body, f"{rest}." if rest else "", color=RGBColor(0xDD, 0xD3, 0xE6))
links = cell.add_paragraph()
hyperlink(links, "Discuss your project", SITE + A["cta"]["href"], True)
add_run(links, "   ·   ", color=RGBColor(0xDD, 0xD3, 0xE6))
hyperlink(links, "Read this case study online", data["pageUrl"])

small = doc.add_paragraph()
small.paragraph_format.space_before = Pt(12)
add_run(small, "This is an illustrative case study. It does not describe a specific client engagement, and the benefits described are expected benefits, not measured results. General information for planning purposes, not legal or technical advice. © ClickMasters Artificial Intelligence Company.", italic=True, color=GREY, size=8.5)

# ---------- header, footer, properties ----------
for s in doc.sections:
    hp = s.header.paragraphs[0]
    hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    add_run(hp, "ClickMasters  ·  Illustrative case study", color=GREY, size=8)
    fp = s.footer.paragraphs[0]
    fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    add_run(fp, data["pageUrl"], color=GREY, size=8)
props = doc.core_properties
props.title, props.author, props.subject = E["title"], "ClickMasters", E["description"]
props.keywords = data.get("keywords", "ClickMasters case study")

doc.save(sys.argv[2])
