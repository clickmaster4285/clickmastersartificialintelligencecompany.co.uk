// Colour accents per content category, shared by the blog and guides hubs (server pages)
// and ContentExplorer (client). Kept free of content data so the client bundle stays small.
/** Colour accents per category id (pill on the image, filter dot, card glow, top bar). */
export const CATEGORY_ACCENTS = {
  "software-development": { dot: "bg-[#AF00E8]", pill: "text-[#7a1fa2]", glow: "hover:shadow-[0_28px_60px_-30px_rgba(175,0,232,0.55)]", bar: "from-[#AF00E8] to-[#6d28d9]" },
  "artificial-intelligence": { dot: "bg-[#e0218a]", pill: "text-[#b0136a]", glow: "hover:shadow-[0_28px_60px_-30px_rgba(224,33,138,0.55)]", bar: "from-[#e0218a] to-[#AF00E8]" },
  "business-technology": { dot: "bg-[#E3A600]", pill: "text-[#8a6400]", glow: "hover:shadow-[0_28px_60px_-30px_rgba(227,166,0,0.6)]", bar: "from-[#E3A600] to-[#e0218a]" },
  "engineering-architecture": { dot: "bg-[#0F9F94]", pill: "text-[#0b6f68]", glow: "hover:shadow-[0_28px_60px_-30px_rgba(15,159,148,0.6)]", bar: "from-[#0F9F94] to-[#2563eb]" },
  // Blog (editorial) categories
  "ai-trends": { dot: "bg-[#e0218a]", pill: "text-[#b0136a]", glow: "hover:shadow-[0_28px_60px_-30px_rgba(224,33,138,0.55)]", bar: "from-[#e0218a] to-[#AF00E8]" },
  "business-technology-insights": { dot: "bg-[#E3A600]", pill: "text-[#8a6400]", glow: "hover:shadow-[0_28px_60px_-30px_rgba(227,166,0,0.6)]", bar: "from-[#E3A600] to-[#e0218a]" },
  "software-industry": { dot: "bg-[#AF00E8]", pill: "text-[#7a1fa2]", glow: "hover:shadow-[0_28px_60px_-30px_rgba(175,0,232,0.55)]", bar: "from-[#AF00E8] to-[#6d28d9]" },
  "emerging-technology": { dot: "bg-[#0F9F94]", pill: "text-[#0b6f68]", glow: "hover:shadow-[0_28px_60px_-30px_rgba(15,159,148,0.6)]", bar: "from-[#0F9F94] to-[#2563eb]" },
};
export const accentOf = (id) => CATEGORY_ACCENTS[id] ?? CATEGORY_ACCENTS["software-development"];
