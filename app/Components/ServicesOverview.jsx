import Link from "next/link";
import { img15_3, img15_5, img16 } from "../assets";
import { RiBrainLine, RiFileSearchLine, RiFlowChart, RiGeminiFill, RiLineChartLine, RiRobot2Line } from "./icons";
import SmartLink from "./SmartLink";
import { SERVICE_LINKS } from "../lib/home-links";

// AI services lead (audit 1 Dec 2026, topical focus: the first cards were all
// generic software). Each image icon has a short alt naming its service (audit D-10).
const SERVICES = [
  {
    title: "AI Development Services",
    href: SERVICE_LINKS.aiDev,
    desc: "Custom AI built around your data and processes: we assess where AI fits, then design, build, evaluate and run it in production with the monitoring it needs.",
    Icon: RiBrainLine,
  },
  {
    title: "RAG Development",
    href: SERVICE_LINKS.rag,
    desc: "AI that answers from your own documents and shows its sources, with retrieval, permissions and evaluation designed in so answers can be checked.",
    Icon: RiFileSearchLine,
  },
  {
    title: "AI Agent Development",
    href: SERVICE_LINKS.agents,
    desc: "Agents that carry out multi-step tasks across your systems with scoped tools, approval steps and full logging, so people stay in control.",
    Icon: RiRobot2Line,
  },
  {
    title: "AI Automation Services",
    href: SERVICE_LINKS.aiAutomation,
    desc: "AI workflow automation for routine work such as enquiries, documents and approvals, with people reviewing the exceptions instead of every case.",
    Icon: RiFlowChart,
  },
  {
    title: "Generative AI Development",
    href: SERVICE_LINKS.genAi,
    desc: "Assistants, document drafting and content tools built on large language models, with guardrails, usage limits and human review where it matters.",
    img: img15_5,
  },
  {
    title: "Machine Learning Development",
    href: SERVICE_LINKS.ml,
    desc: "Prediction, classification and forecasting models trained on your data, deployed behind APIs and monitored for accuracy and drift.",
    Icon: RiLineChartLine,
  },
  {
    title: "Custom Software Development",
    href: SERVICE_LINKS.custom,
    desc: "Tailor-made software built around your workflows and goals, from MVP to enterprise scale, including the applications that AI features live in.",
    img: img16,
  },
  {
    title: "Web Application Development",
    href: SERVICE_LINKS.web,
    desc: "Fast, secure and scalable web platforms built with React, Next.js and Node.js, optimised for performance and search visibility.",
    img: img15_3,
  },
];

function Ribbon({ label }) {
  const items = Array.from({ length: 3 });
  return (
    <div aria-hidden="true" className="hidden sm:block absolute top-0 left-0 w-50 h-50 overflow-hidden pointer-events-none z-20">
      {[
        "top-[14px] left-[-40px] w-52",
        "top-[30px] left-[-100px] w-78 ml-11",
      ].map((pos) => (
        <div key={pos} className={`absolute ${pos} rotate-[-45deg] bg-[#A000DF] py-1.5 flex items-center justify-center gap-1.5`}>
          {items.map((_, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <RiGeminiFill className="text-white text-xs shrink-0" />
              <span className="text-white text-[10px] font-medium tracking-wide whitespace-nowrap">{label}</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export { Ribbon };

export default function ServicesOverview() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-[#faf9f7] pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-20 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 overflow-hidden border-t border-b border-[#9b1fe0]/30"
    >
      <Ribbon label="Our Services" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 mb-12 sm:mb-16 relative z-10 pt-4 sm:pt-0">
          <h2
            id="services-heading"
            className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-[#1a1a1a] leading-snug"
          >
            {/* Audit CAU-04: target phrases "AI development company" and "software development company". */}
            An AI Development Company and{" "}
            <span className="italic font-medium text-[#A000DF]">Software Development Company in the UK</span>
          </h2>

          <div className="space-y-4 text-sm sm:text-[15px] text-gray-600 leading-relaxed">
            <p>
              ClickMasters is an AI development company that also builds the software
              AI depends on. We are an AI agency UK businesses can work with from first
              idea to production:{" "}
              <SmartLink href="/services/ai-services/custom-ai-development" className="underline hover:text-[#A000DF]">
                custom AI solutions
              </SmartLink>{" "}
              that answer questions from your own documents, extract information or
              forecast demand;{" "}
              <SmartLink href={SERVICE_LINKS.aiAutomation} className="underline hover:text-[#A000DF]">
                AI automation
              </SmartLink>{" "}
              for routine work such as enquiries, documents and approvals; and{" "}
              <SmartLink href={SERVICE_LINKS.custom} className="underline hover:text-[#A000DF]">
                custom software development
              </SmartLink>{" "}
              for the web, mobile and cloud applications those features live in. The
              model is only one part: the value comes from data connections,
              permissions, integration with your CRM or ERP, testing and monitoring.
            </p>
            <p>
              Our{" "}
              <Link href="/services/ai-services" className="underline hover:text-[#A000DF]">
                AI development and integration services
              </Link>{" "}
              cover that whole lifecycle, from{" "}
              <Link href="/services/ai-services/ai-consulting-strategy" className="underline hover:text-[#A000DF]">
                AI consultancy
              </Link>{" "}
              and{" "}
              <SmartLink href={SERVICE_LINKS.aiDev} className="underline hover:text-[#A000DF]">
                custom AI software development
              </SmartLink>{" "}
              to deployment and support. Where an off-the-shelf tool already does the
              job, we will say so.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 relative z-10">
          {SERVICES.map(({ title, href, desc, img, Icon }) => (
            <article key={title} className="relative min-w-0 pb-6">
              <div aria-hidden="true" className="absolute right-2 bottom-0 w-20 h-16 bg-[#9b1fe0]/10 rounded-tl-full pointer-events-none" />
              <div className="relative z-10">
                <div aria-hidden="true" className="w-9 h-9 rounded-md overflow-hidden mb-4 flex items-center justify-center bg-white">
                  {img ? (
                    <img loading="lazy" decoding="async" src={img} alt={`${title} icon`} width={70} height={70} className="w-full h-full object-cover" />
                  ) : (
                    <Icon className="w-6 h-6 text-[#A000DF]" />
                  )}
                </div>
                <h3 className="font-serif font-semibold text-lg md:text-xl text-[#A000DF] mb-2 leading-snug">
                  <SmartLink href={href} className="hover:underline">
                    {title}
                  </SmartLink>
                </h3>
                <p className="text-[13px] sm:text-sm text-[#3a3a3a] leading-relaxed">{desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-center mt-12 relative z-10">
          <Link
            href="/services"
            className="inline-block bg-[#A000DF] text-white text-sm font-medium px-8 py-3 rounded-sm hover:bg-[#8600bb] transition-colors"
          >
            Explore all ClickMasters services
          </Link>
        </div>
      </div>
    </section>
  );
}
