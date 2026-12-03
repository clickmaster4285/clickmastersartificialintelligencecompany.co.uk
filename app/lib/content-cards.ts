/*
 * Content types for the Resources section (blog / guides separation, 3 Dec 2026;
 * see blog-guides-separation-2026/).
 *
 *   "blog"  : editorial articles: AI and industry trends, business technology insight,
 *             opinion and analysis. Registry: app/resources/blog/_data/posts.ts.
 *             Hub: /resources/blog.
 *   "guide" : educational, instructional, technical and decision guides.
 *             Registry: app/resources/guides/_data/entries.ts (+ articles.ts text).
 *             Hub: /resources/guides. Detail pages: /resources/guides/<slug>.
 *
 * Each hub reads only its own registry, so the two can never mix. Cross-links between
 * the hubs are explicit, labelled callouts.
 */

export type ContentType = "blog" | "guide";

/** One card on a hub (search, filters, featured, related). Serializable for client components. */
export type ContentCard = {
  contentType: ContentType;
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  /** Format label, e.g. "How-to guide", "Comparison", "Opinion". */
  typeLabel: string;
  /** Finer-grained topic used by search (e.g. the guide cluster title). */
  topic: string;
  categoryId: string;
  categoryTitle: string;
  /** ISO date, only when recorded in the registry. */
  published: string | null;
  publishedLabel: string | null;
  /** Calculated from the text; an estimate only while the text is still being written. */
  readingMinutes: number | null;
  /** False while the text is still being written (page is noindex; keep out of ItemList schema). */
  complete: boolean;
  image: { src: string; alt: string; width: number; height: number } | null;
};

/** A hub category. `services` are the service pages a reader of this category usually needs next. */
export type ContentCategory = {
  id: string;
  title: string;
  description: string;
  services: { label: string; href: string }[];
};

export const formatLongDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
