// /llms.txt: a plain-text guide to the site for AI assistants and LLM crawlers
// (audit 1 Dec 2026, GEO: "/llms.txt returns 404"). Built from the navigation
// config at build time, so it lists exactly the live, indexable pages.
import { allLinks, FOOTER_LINKS, type NavItem, type NavLink } from "../config/navigation";
import { CONTACT, ORG_NAME, SITE, absoluteUrl } from "../lib/site";

export const dynamic = "force-static";

function line(link: NavLink): string {
  const desc = link.description ? `: ${link.description}` : "";
  return `- [${link.label}](${absoluteUrl(link.href)})${desc}`;
}

export function GET() {
  // Group live child pages under their top-level menu item.
  const groups = new Map<string, NavLink[]>();
  const seen = new Set<string>();
  for (const { link, parent } of allLinks()) {
    if (!parent || link.status !== "live" || link.href.includes("#") || seen.has(link.href)) continue;
    seen.add(link.href);
    const key = (parent as NavItem).label;
    groups.set(key, [...(groups.get(key) ?? []), link]);
  }

  const sections = [...groups.entries()]
    .map(([heading, links]) => `## ${heading}\n\n${links.map(line).join("\n")}`)
    .join("\n\n");

  const body = `# ${ORG_NAME}

> ${ORG_NAME} (ClickMasters) is a UK-focused AI software development company. It designs, builds and runs AI systems for businesses, including retrieval-augmented generation (RAG) over company documents, AI agents, workflow automation, machine learning models and the custom software around them.

Facts stated on this site:

- Delivery: two-week sprints with weekly demos; fixed-price or time-and-materials engagements.
- Contact: ${CONTACT.email}, ${CONTACT.phones.map((p) => `${p.display} (${p.country})`).join(", ")}.
- The company does not claim ISO 27001, SOC 2, Cyber Essentials or other formal certifications.
- Example projects on the site are labelled as examples, not completed client work.

${sections}

## Company

- [About](${absoluteUrl("/about")})
- [Contact](${absoluteUrl("/contact")})
- [${FOOTER_LINKS.privacy.label}](${absoluteUrl(FOOTER_LINKS.privacy.href)})
- [${FOOTER_LINKS.terms.label}](${absoluteUrl(FOOTER_LINKS.terms.href)})
- [Sitemap](${SITE.url}/sitemap.xml)
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
