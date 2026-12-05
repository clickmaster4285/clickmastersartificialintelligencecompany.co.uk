/*
 * Full text of the published case study pages (Case Studies Library SEO pack, section 12).
 * Body text is a small Markdown subset rendered by app/Components/LibraryMarkdown.jsx:
 * paragraphs, "- " and "1. " lists, pipe tables, **bold**, `code` and [links](/path).
 * Links to case studies that are not published yet render as plain text.
 */
import { CLINIC_MANAGEMENT } from "./clinic-management-software";
import { ON_PREMISE_TO_AWS } from "./on-premise-to-aws-migration";
import { DOCUMENT_MANAGEMENT } from "./document-management-system";
import { MULTI_TENANT_SAAS } from "./multi-tenant-saas-architecture";
import { OFFLINE_INSPECTION_APP } from "./offline-inspection-app";
import { CUSTOMER_PORTAL } from "./customer-portal-development";
import { AI_CHATBOTS_SUPPORT } from "./ai-chatbots-support-workflows";
import { RAG_KNOWLEDGE_ASSISTANT } from "./rag-internal-knowledge-assistant";
import { REPLACE_SPREADSHEETS } from "./replace-spreadsheets-with-software";

export type Article = {
  /** Last breadcrumb item. */
  crumb: string;
  industryLabel: string;
  /** Optional note shown under the title (no longer used by long-form case studies). */
  banner?: string;
  title: string;
  intro: string;
  sections: ArticleSection[];
  related: { label: string; links: { label: string; href: string }[] }[];
  cta: { text: string; href: string };
  /*
   * Optional long-form extras (5 Dec 2026, first used by replace-spreadsheets-with-software).
   * Pages without them render exactly as before.
   */
  /** Text link in the header, e.g. to the main service page. */
  heroLink?: { label: string; href: string };
  /** Show a collapsible "On this page" list on mobile. */
  mobileToc?: boolean;
  /** Fact panel in the header. Facts about the scenario only, never invented results. */
  glance?: { label: string; value: string }[];
  /** Visible FAQ accordion; also emitted as FAQPage JSON-LD. */
  faqs?: { q: string; a: string[] }[];
  /** A real file in public/ (size read at build time; a missing file fails the build). Default format: pdf. */
  download?: { href: string; fileName: string; label: string; text: string; format?: "pdf" | "docx" };
};

export type ArticleSection = {
  title: string;
  md: string;
  /** Short label for the table of contents. */
  toc?: string;
  /** "highlight" renders the section in a tinted panel. */
  variant?: "highlight";
  /** Icon cards after the text (icon keys are mapped in [slug]/page.jsx). */
  cards?: { icon: string; title: string; text: string; /** Example question, shown as a quote. */ example?: string; /** Where a person stays involved. */ note?: string }[];
  /** "problem" gives the cards a warning accent. */
  tone?: "problem";
  /** Numbered timeline after the text. */
  steps?: { title: string; text: string }[];
  /** Built-in diagram after the text. */
  diagram?: "architecture" | "rag-workflow" | "support-workflow" | "portal-dashboard" | "inspection-phone" | "saas-architecture" | "tenancy-models"
    | "clinic-dashboard" | "clinic-modules" | "clinic-schedule" | "clinic-architecture" | "clinic-access" | "clinic-reporting"
    | "aws-compare" | "aws-assessment" | "aws-7rs" | "aws-target" | "aws-landing-zone" | "aws-cutover"
    | "dms-dashboard" | "dms-lifecycle" | "dms-approval" | "dms-versions" | "dms-architecture" | "dms-search" | "dms-integrations";
  /** Data-driven flow diagram: one lane per entry, nodes left to right; numbered lanes show step numbers. */
  flows?: { title: string; numbered?: boolean; steps: { title: string; text: string }[] }[];
  /** Caption under the flow diagram. */
  flowCaption?: string;
  /** Markdown rendered after the cards, steps or diagram. */
  after?: string;
};

export const ARTICLES: Record<string, Article> = {
  "rag-internal-knowledge-assistant": RAG_KNOWLEDGE_ASSISTANT,
  "replace-spreadsheets-with-software": REPLACE_SPREADSHEETS,
  "customer-portal-development": CUSTOMER_PORTAL,
  "offline-inspection-app": OFFLINE_INSPECTION_APP,
  "multi-tenant-saas-architecture": MULTI_TENANT_SAAS,
  "clinic-management-software": CLINIC_MANAGEMENT,
  "on-premise-to-aws-migration": ON_PREMISE_TO_AWS,
  "document-management-system": DOCUMENT_MANAGEMENT,
  "ai-chatbots-and-intelligent-agents-support-workflows": AI_CHATBOTS_SUPPORT,
};
