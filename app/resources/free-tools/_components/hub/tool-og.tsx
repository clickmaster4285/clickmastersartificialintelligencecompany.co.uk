// Social preview images for the eight tool pages (each route's opengraph-image.tsx calls this).
import { serviceOgImage } from "../../../../lib/service-og";
import { findHubTool, type HubToolId } from "../../_data/hub-tools";

type Tone = "purple" | "plain" | "teal" | "sun";
const CHIPS: Record<HubToolId, [string, Tone][][]> = {
  "ai-readiness": [[["Score out of 100", "purple"]], [["Strong areas", "plain"], ["Gaps", "plain"]], [["Next steps", "teal"]]],
  "ai-roi": [[["Hours saved", "purple"], ["Labour value", "purple"]], [["Net saving", "plain"]], [["Formulas shown", "teal"]]],
  "ai-complexity": [[["Complexity level", "purple"]], [["Components", "plain"], ["Phases", "plain"]], [["Questions to settle", "teal"]]],
  "serp-preview": [[["Title tag", "purple"], ["Meta description", "purple"]], [["Desktop + mobile preview", "plain"]], [["Copy HTML", "teal"]]],
  "schema-generator": [[["JSON-LD", "purple"]], [["6 schema types", "plain"]], [["Copy or download", "teal"]]],
  "word-counter": [[["Words", "purple"], ["Characters", "purple"]], [["Reading time", "plain"]], [["Repeated words", "teal"]]],
  "content-brief": [[["SEO title + H1", "purple"]], [["H2/H3 outline", "plain"], ["Questions", "plain"]], [["Editable brief", "teal"]]],
  "utm-builder": [[["utm_source", "purple"], ["utm_medium", "purple"]], [["utm_campaign", "plain"]], [["Copy the URL", "sun"]]],
};

export const toolOgAlt = (id: HubToolId) => `${findHubTool(id)!.page.h1} – free tool by ClickMasters`;
export const toolOgImage = (id: HubToolId) =>
  serviceOgImage({ title: findHubTool(id)!.page.h1, accent: "Free, no sign-up", rows: CHIPS[id] });
