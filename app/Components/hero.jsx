import Image from "next/image";
import Link from "next/link";
import {
  aiModelImg,
  avatar1,
  avatar2,
  avatar3,
  avatar4,
} from "../assets";
import SocialLinks from "./SocialLinks";
import { RiGeminiFill } from "./icons";
import { GrPlayFill } from "./icons";
import SmartLink from "./SmartLink";
import { INDUSTRY_LINKS, SERVICE_LINKS } from "../lib/home-links";

// Right-column service list and industry tags (internal links for SEO).
// AI services first (audit 1 Dec 2026, topical focus).
const SERVICES = [
  { href: SERVICE_LINKS.aiDev, label: "AI Development" },
  { href: SERVICE_LINKS.rag, label: "RAG & LLM Apps" },
  { href: SERVICE_LINKS.aiAutomation, label: "AI Automation" },
  { href: SERVICE_LINKS.custom, label: "Custom Software" },
];

const INDUSTRIES = [
  { href: INDUSTRY_LINKS.healthcare, label: "Healthcare" },
  { href: INDUSTRY_LINKS.finance, label: "Finance" },
  { href: INDUSTRY_LINKS.ecommerce, label: "E-commerce" },
  { href: INDUSTRY_LINKS.logistics, label: "Logistics" },
];

// Small decorative portrait photos beside the consultation prompt. They are
// stock images (not named staff or clients), so they use empty alt text.
const AVATARS = [avatar1, avatar2, avatar3, avatar4];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full max-w-[1728px] mx-auto overflow-hidden bg-white px-5 pt-7 pb-12 sm:px-6 sm:py-16 lg:px-0 lg:py-0 lg:h-[820px]"
    >
      {/* Background giant watermark text (desktop only, decorative) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute font-bold whitespace-nowrap select-none pointer-events-none z-0"
        style={{
          fontFamily: "Garamond, serif",
          left: "50%",
          transform: "translateX(-50%)",
          top: "4vw",
          width: "97.11vw",
          fontSize: "10.50vw",
          lineHeight: "10.64vw",
          textAlign: "center",
          color: "rgba(175, 0, 232, 0.08)",
        }}
      >
        Artificial Intelligence
      </div>

      {/* Decorative rotated badges (desktop only) */}
      <div aria-hidden="true" className="hidden lg:block absolute inset-0 z-10 pointer-events-none">
        <div
          className="absolute flex items-center justify-center bg-[#18181B] border border-black/5"
          style={{ left: "8%", top: "7%", width: "3.24%", height: "6.83%", transform: "rotate(-60deg)" }}
        >
          <GrPlayFill className="w-4 h-5 object-contain text-white" />
        </div>

        <div
          className="absolute flex items-center justify-center bg-[#AF00E8]"
          style={{ left: "40.30%", top: "20%", width: "3.24%", height: "6.83%", transform: "rotate(-17.73deg)" }}
        >
          <RiGeminiFill className="w-4 h-5 object-contain text-white" />
        </div>

      </div>

      {/* Mobile: stacked (heading, intro, CTA, then image and supporting copy), so the H1, intro and
          "Get a Free Quote" fit in the first screen (audit CAU-01). Desktop: proportional 3-column flex. */}
      <div className="relative z-20 flex flex-col items-center gap-8 lg:flex-row lg:justify-between h-full w-full lg:px-[4vw]">
        {/* Left content block */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-4 sm:gap-6 w-full lg:w-[30%] max-w-[520px] shrink-0 lg:ml-[3%]">
          <h1
            className="font-bold text-3xl leading-tight xl:text-[52px] 2xl:text-[58px] xl:leading-[60px] 2xl:leading-[66px]"
            style={{ fontFamily: "Garamond, serif", color: "#333333" }}
          >
            AI Software Development Company in the UK
          </h1>

          {/* Direct answer under the H1 (audit 1 Dec 2026, AEO: answer in the first 40-60 words). */}
          <p className="text-[15px] leading-relaxed text-[#5C5C66] xl:text-base">
            ClickMasters is a UK-focused{" "}
            <SmartLink href="/services" className="text-[#26262B] font-semibold hover:text-[#A000DF] transition-colors">
              AI software development company
            </SmartLink>
            . We design, build and run AI systems for businesses: retrieval-augmented generation (RAG) over your own
            documents, AI agents and workflow automation, machine learning models, and the custom software around them,
            delivered in two-week sprints with weekly progress reviews.
          </p>

          {/* Tagline: a paragraph, not a heading. Below the CTA on mobile, in place on desktop. */}
          <div className="flex items-center gap-3 max-lg:order-1">
            <div aria-hidden="true" className="w-[44px] h-[44px] rounded-full bg-[#26262B] flex items-center justify-center shrink-0 2xl:w-[48px] 2xl:h-[48px]">
              <RiGeminiFill className="w-6 h-8 object-contain text-white" />
            </div>
            <p
              className="italic text-xl leading-snug xl:text-[26px] xl:leading-[32px]"
              style={{ fontFamily: "Garamond, serif", color: "#A000DF" }}
            >
              Artificial intelligence software that scales your business
              revenue, not just code.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-2 sm:mt-0">
            <Link
              href="/contact"
              className="flex items-center justify-center px-5 py-3.5 gap-2.5 h-[47px] max-sm:min-w-[220px] whitespace-nowrap bg-[#A000DF] hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A000DF]"
            >
              <span className="text-white text-base" style={{ fontFamily: "Urbanist, sans-serif" }}>
                Get a Free Quote
              </span>
            </Link>
            <Link
              href="/resources/case-studies"
              className="flex items-center justify-center px-5 py-3.5 h-[47px] whitespace-nowrap border border-[#A000DF] text-[#A000DF] hover:bg-[#A000DF] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A000DF]"
            >
              <span className="text-base" style={{ fontFamily: "Urbanist, sans-serif" }}>
                View Our Case Studies
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-3 max-lg:order-1">
            {/* Decorative stock portraits (CAU-07: next/image serves 28px versions, not the 24-58 KB originals). */}
            <div className="flex items-center gap-3">
              <div aria-hidden="true" className="flex items-center">
                {AVATARS.map((src, i) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={28}
                    height={28}
                    className="w-7 h-7 rounded-full border-2 border-white object-cover"
                    style={{ marginLeft: i === 0 ? 0 : "-8px" }}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-500">
                Free project consultation. Agile delivery. Ongoing support.
              </p>
            </div>
          </div>
        </div>

        {/* AI model image: after the hero copy on mobile, centre column on desktop (desktop LCP element).
            On mobile a fixed height (width follows from the width/height attributes' aspect ratio)
            reserves its space before it loads; "h-auto" alone left it 0px tall until loaded, which
            moved the content below it (layout shift). */}
        <div className="w-full lg:w-auto flex-1 flex items-start justify-center lg:self-start lg:pt-[82px] min-w-0 relative lg:top-[5%]">
          <Image
            src={aiModelImg}
            alt="AI-powered humanoid model representing ClickMasters AI software development"
            width={654}
            height={739}
            preload
            sizes="(min-width: 1024px) 570px, 320px"
            className="w-auto max-w-xs lg:max-w-full h-[220px] lg:h-auto object-contain object-top"
            style={{
              maxHeight: "min(72vh, 640px)",
              maskImage:
                "linear-gradient(180deg, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 98%)",
              WebkitMaskImage:
                "linear-gradient(180deg, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 98%)",
            }}
          />
        </div>

        {/* Right content block */}
        <div className="flex flex-col items-center lg:items-end gap-6 w-full lg:w-[30%] max-w-[420px] shrink-0 lg:mr-[4%]">
          <div
            className="w-full flex flex-col gap-5 text-left"
            style={{ fontFamily: "Urbanist, sans-serif", color: "#333333" }}
          >
            {/* Lead statement, echoes the serif headline on the left */}
            <p
              className="text-[22px] leading-[30px] 2xl:text-[26px] 2xl:leading-[34px] text-[#26262B]"
              style={{ fontFamily: "Garamond, serif" }}
            >
              Intelligent software, engineered for{" "}
              <span className="italic text-[#A000DF]">measurable growth.</span>
            </p>

            <p className="text-[14px] leading-[23px] text-[#5C5C66] 2xl:text-[15px] 2xl:leading-[25px]">
              We help organisations automate operations, modernise legacy
              systems and launch digital products that drive revenue.
            </p>

            {/* Services + industries card */}
            <div className="w-full bg-white/90 backdrop-blur-sm border border-black/[0.07] shadow-[0_12px_40px_-16px_rgba(38,38,43,0.18)]">
              <div className="h-[3px] w-full bg-gradient-to-r from-[#A000DF] to-[#A000DF]/0" aria-hidden="true" />
              <div className="p-5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8A8A94] mb-3">
                  Core capabilities
                </p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {SERVICES.map(({ href, label }, i) => (
                    <li key={href} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="text-[11px] font-semibold text-[#A000DF] tabular-nums pt-[2px]"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <SmartLink
                        href={href}
                        className="text-[13.5px] leading-[19px] font-medium text-[#26262B] hover:text-[#A000DF] transition-colors"
                      >
                        {label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>

                <div className="my-4 h-px w-full bg-black/[0.07]" aria-hidden="true" />

                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8A8A94] mb-2">
                  Industries we serve
                </p>
                <p className="text-[13px] leading-[20px] text-[#4B4B55]">
                  {INDUSTRIES.map(({ href, label }, i) => (
                    <span key={href}>
                      {i > 0 && <span aria-hidden="true" className="mx-1.5 text-[#A000DF]/50">&middot;</span>}
                      <SmartLink href={href} className="hover:text-[#A000DF] transition-colors">
                        {label}
                      </SmartLink>
                    </span>
                  ))}
                  <span className="block mt-1 text-[12px] text-[#8A8A94]">
                    Across the United Kingdom and worldwide
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Social and review-site profiles: linked brand icons */}
          <SocialLinks layout="row" className="lg:hidden" />
          <div className="hidden lg:flex items-stretch gap-5">
            <SocialLinks layout="grid" />
            <div aria-hidden="true" className="flex flex-col items-center gap-0">
              <span className="w-[6px] h-[6px] rounded-full bg-[#333333]" />
              <div className="w-0 flex-1 border-l border-[#333333]" />
              <span className="w-[6px] h-[6px] rounded-full bg-[#333333]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
