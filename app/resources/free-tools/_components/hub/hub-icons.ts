// Decorative icons for the Free Tools Hub (keyed by `icon` in ../../_data/hub-tools.ts).
import {
  RiCodeSSlashLine, RiFileEditLine, RiFileTextLine, RiLinksLine, RiMegaphoneLine, RiMoneyPoundCircleLine, RiNodeTree,
  RiRadarLine, RiRobot2Line, RiSearchEyeLine,
} from "../../../../Components/icons";

export const HUB_ICONS = {
  readiness: RiRadarLine,
  roi: RiMoneyPoundCircleLine,
  complexity: RiNodeTree,
  serp: RiSearchEyeLine,
  schema: RiCodeSSlashLine,
  words: RiFileTextLine,
  brief: RiFileEditLine,
  utm: RiLinksLine,
} as const;

/**
 * One accent colour per tool (cards and workspace header). Each `base` passes WCAG AA
 * (4.5:1 or better) for white button text; `soft` is the light tint for backgrounds.
 */
export const TOOL_ACCENTS: Record<string, { base: string; soft: string; glow: string }> = {
  "ai-readiness": { base: "#7C3AED", soft: "#F3EEFF", glow: "#C4B5FD" },
  "ai-roi": { base: "#047857", soft: "#E8F8F1", glow: "#6EE7B7" },
  "ai-complexity": { base: "#4F46E5", soft: "#EEF0FF", glow: "#A5B4FC" },
  "serp-preview": { base: "#2563EB", soft: "#EAF2FF", glow: "#93C5FD" },
  "schema-generator": { base: "#B45309", soft: "#FFF4E5", glow: "#FCD34D" },
  "word-counter": { base: "#0F766E", soft: "#E6F7F5", glow: "#5EEAD4" },
  "content-brief": { base: "#BE185D", soft: "#FDEDF4", glow: "#F9A8D4" },
  "utm-builder": { base: "#0E7490", soft: "#E5F6FA", glow: "#67E8F9" },
};

export const CATEGORY_ICONS = { ai: RiRobot2Line, seo: RiSearchEyeLine, marketing: RiMegaphoneLine } as const;
