// app/locations/page.jsx
// UK locations hub (rebuilt 14 Dec 2026 from the owner's "UK Locations Pillar Page" brief;
// report: seo-reports/locations-hub-2026-12-14.md). Built from the shared service-page
// sections so it matches the rest of the site.
//
// Accuracy rules (do not relax without evidence):
// - Projects are delivered remotely. No offices, branches, local staff, addresses, clients or
//   projects are claimed in any city, and there is no LocalBusiness or city-specific schema.
// - The 12 city pages come from app/config/navigation.ts. All 12 (London, Manchester,
//   Birmingham, Leeds, Glasgow, Edinburgh, Bristol, Liverpool, Sheffield, Newcastle, Nottingham
//   and Cardiff) now have real, indexed pages in app/locations/<city> (14 Dec 2026). The hub
//   says plainly that the service is the same everywhere. Any new city added to the nav should
//   stay "placeholder" (noindex, not in the sitemap) until it has genuinely local content.
// - Contact lines (UK, US, Pakistan) come from CONTACT in app/lib/site.ts.
import Link from "next/link";

import JsonLd from "../Components/JsonLd";
import { BODY_LINK, SectionHeading, WRAP } from "../Components/ServicePageUI";
import { FaqSection, FinalCta, ProcessGrid, RichText, ServiceHero, faqPageJsonLd } from "../Components/ServicePageSections";
import { RiArrowRightLine, RiMapPinLine } from "../Components/icons";
import { NAV_ITEMS, childrenOf } from "../config/navigation";
import { jsonLdFor, metadataFor } from "../lib/seo-pages";
import { CONTACT } from "../lib/site";

export const metadata = metadataFor("locations");

const P = "text-[15px] leading-relaxed text-gray-600 lg:text-base";

// Nation of each city (geography only; used to group the city grid).
const NATION = {
  "/locations/glasgow": "Scotland",
  "/locations/edinburgh": "Scotland",
  "/locations/cardiff": "Wales",
};

const LOCATIONS_NAV = NAV_ITEMS.find((item) => item.href === "/locations");
const CITIES = (LOCATIONS_NAV ? childrenOf(LOCATIONS_NAV) : []).map((c) => ({
  name: c.label,
  href: c.href,
  nation: NATION[c.href] ?? "England",
}));

const UK_NATIONS = ["England", "Scotland", "Wales", "Northern Ireland"];

const SERVICES = [
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development", text: "Bespoke AI applications built around your processes, data and systems, with evaluation and monitoring after launch." },
  { title: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy", text: "Use-case prioritisation, readiness checks and a practical roadmap before you commit to building." },
  { title: "AI automation", href: "/services/ai-services/ai-automation", text: "AI-assisted workflows for repetitive tasks such as document handling, triage and data entry, with human review where it matters." },
  { title: "AI integration", href: "/services/ai-services/ai-development", text: "Connecting AI models to the software you already run, as part of our wider AI development services." },
  { title: "AI agents", href: "/services/ai-services/ai-agent-development", text: "Agents that carry out multi-step tasks across your tools, within clear permissions and approval steps." },
  { title: "Generative AI", href: "/services/ai-services/generative-ai-development", text: "Assistants, drafting and summarisation tools grounded in your own content and business rules." },
  { title: "Machine learning", href: "/services/ai-services/machine-learning", text: "Prediction, classification and forecasting models trained on your structured data." },
  { title: "ERP and CRM integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Reliable integration between your ERP, CRM and other systems, the foundation many AI projects depend on." },
];

const INDUSTRIES = [
  { title: "Healthcare", href: "/industries/healthcare", text: "Document processing and triage support, with strict attention to patient data." },
  { title: "Finance", href: "/industries/finance", text: "Reconciliation, document checks and anomaly detection, with audit trails." },
  { title: "Retail and e-commerce", href: "/industries/ecommerce", text: "Product data, demand forecasting, recommendations and customer service." },
  { title: "Logistics", href: "/industries/logistics", text: "Booking and document handling, dispatch support and route planning." },
  { title: "Manufacturing", href: "/industries/manufacturing", text: "Predictive maintenance, production planning and supplier documents." },
  { title: "Real estate", href: "/industries/real-estate", text: "Enquiry handling, document review and property data workflows." },
];

const STEPS = [
  {
    title: "Discovery call",
    rows: [
      { label: "What happens", text: "A video call about your goals, data and existing systems, and whether AI is the right fit." },
      { label: "You get", text: "An honest view of the options, including when an existing tool would do." },
    ],
    risk: "No commitment before the problem and options are clear",
  },
  {
    title: "Planning and proposal",
    rows: [
      { label: "What happens", text: "We agree scope, success measures, timeline and budget, starting with a proof of concept where it makes sense." },
      { label: "You get", text: "A written plan your team can review and challenge." },
    ],
    risk: "Scope and acceptance criteria agreed in writing",
  },
  {
    title: "Development in sprints",
    rows: [
      { label: "What happens", text: "Sprint-based delivery with video calls, a shared project board and regular sprint reviews." },
      { label: "You get", text: "Working software to review throughout, not only at the end." },
    ],
    risk: "Progress visible at every sprint review",
  },
  {
    title: "Delivery and support",
    rows: [
      { label: "What happens", text: "Deployment to your chosen cloud or infrastructure, handover, then monitoring, updates and improvements." },
      { label: "You get", text: "A system your team can use and own, with support after launch." },
    ],
    risk: "Monitoring and support planned before go-live",
  },
];

const FAQS = [
  { q: "Do you have offices in these UK cities?", a: ["No. ClickMasters delivers projects remotely and does not claim offices, branches or local teams in any city. The city pages are a convenient starting point; the team, process and services are the same wherever your business is based."] },
  { q: "Can you work with businesses anywhere in the UK?", a: ["Yes. We work with organisations in England, Scotland, Wales and Northern Ireland, whether or not your town or city has its own page on this site."] },
  { q: "How does remote AI development work in practice?", a: ["We run discovery and planning over video calls, agree scope in writing, and deliver in sprints with a shared project board and regular reviews. You see working software throughout and have direct access to the people building it."] },
  { q: "Which AI services can you deliver remotely?", a: ["All of them: [custom AI development](/services/ai-services/custom-ai-development), AI strategy, automation, integration, AI agents, generative AI, machine learning and ERP or CRM integration. None of them depends on being in the same room."] },
  { q: "How do you handle UK data protection on remote projects?", a: ["UK projects are designed with UK GDPR in mind, and applications can be hosted in UK cloud regions where data residency matters. Access to your systems and data is agreed and limited to what the project needs. Your own data protection obligations remain yours, so involve your data protection lead early."] },
  { q: "Can we meet in person?", a: ["Most projects run entirely remotely. When an in-person workshop would genuinely help, we will discuss it with you as part of the project plan."] },
  { q: "Do I need to choose a city page before contacting you?", a: ["No. Choosing a city page is optional. You can contact us directly, wherever you are, and we will respond in the same way."] },
  { q: "How do we get started?", a: [`Send an enquiry through our [contact page](/contact), call our UK line or email us. We usually respond ${CONTACT.responseTime}. It helps to share the problem you want to solve, the systems involved and any deadlines.`] },
];

function LinkCard({ title, href, text }) {
  return (
    <li className="group relative flex flex-col rounded-2xl border border-gray-100 bg-white p-6 transition-colors hover:border-[#AF00E8]/30 hover:bg-[#faf5fd]">
      <h3 className="text-lg font-bold text-[#1a1a1a]">
        <Link href={href} className="after:absolute after:inset-0 after:rounded-2xl group-hover:text-[#AF00E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]">
          {title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{text}</p>
      <RiArrowRightLine aria-hidden="true" className="mt-4 h-4 w-4 text-[#AF00E8] transition-transform group-hover:translate-x-1" />
    </li>
  );
}

function CoverageFigure() {
  const others = CONTACT.phones.filter((p) => p.countryCode !== "GB");
  return (
    <div className="space-y-5">
      <ul className="grid grid-cols-2 gap-2">
        {UK_NATIONS.map((n) => (
          <li key={n} className="flex items-center gap-2 rounded-xl border border-gray-100 bg-white px-4 py-3 text-sm font-semibold text-[#1a1a1a]">
            <RiMapPinLine aria-hidden="true" className="h-4 w-4 shrink-0 text-[#AF00E8]" />
            {n}
          </li>
        ))}
      </ul>
      <ul className="space-y-2 text-sm text-gray-700">
        <li className="rounded-xl bg-[#faf5fd] px-4 py-3"><span className="font-semibold">Delivery:</span> remote, by video call, shared project board and sprint reviews</li>
        <li className="rounded-xl bg-[#faf5fd] px-4 py-3"><span className="font-semibold">Data:</span> designed with UK GDPR in mind; UK cloud hosting where residency matters</li>
        <li className="rounded-xl bg-[#faf5fd] px-4 py-3">
          <span className="font-semibold">Contact:</span> UK{" "}
          <a href={`tel:${CONTACT.phones[0].e164}`} className="font-medium text-[#AF00E8] hover:underline">{CONTACT.phones[0].display}</a>
          {others.length > 0 && <> · also {others.map((p) => p.country).join(" and ")} lines</>}
        </li>
      </ul>
    </div>
  );
}

export default function Locations() {
  return (
    <>
      <JsonLd data={jsonLdFor("locations")} />
      <JsonLd data={faqPageJsonLd(FAQS)} />

      <ServiceHero
        crumbs={[{ name: "Locations", href: "/locations" }]}
        eyebrow="UK-wide, delivered remotely"
        title="Where We Work:"
        titleAccent="AI Development Across UK Cities"
        lead="ClickMasters designs, builds and supports AI solutions for businesses throughout the United Kingdom: custom AI applications, AI strategy, automation, integration with your existing systems, AI agents and machine learning. Every project is planned and delivered remotely, so the same team, process and support are available wherever you are based."
        audience="For UK business owners, technology leaders and operations teams who want practical AI, from first idea to supported system."
        primaryCta={{ label: "Discuss your project", href: "/contact" }}
        secondaryCta={{ label: "Explore AI services", href: "/services/ai-services/ai-development" }}
        figureLabel="Where we work in the UK"
        figure={<CoverageFigure />}
        figcaption="No local offices are claimed: projects run remotely across all four UK nations."
      />

      {/* Remote access */}
      <section aria-labelledby="remote-heading" className="bg-white py-16 lg:py-24">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading id="remote-heading" eyebrow="How it works">How UK businesses work with us remotely</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Our <Link href="/services/ai-services/ai-development" className={BODY_LINK}>AI development services</Link> do not depend on sharing an office. Discovery, design reviews, testing and training all work well over video calls and shared tools, and you have direct access to the engineers working on your project rather than a chain of account managers.
            </p>
            <p className={`mt-4 ${P}`}>
              What does matter is clear scope, access to the right people and systems, and regular checkpoints. That is what our process is built around, whether you are in a city centre or a rural town.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#1a1a1a]">Practical points for UK organisations</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
              <li className="rounded-xl border border-gray-100 bg-[#faf9f7] p-4"><span className="font-semibold">Same service everywhere.</span> Your location does not change the team, process or support you receive.</li>
              <li className="rounded-xl border border-gray-100 bg-[#faf9f7] p-4"><span className="font-semibold">UK data protection.</span> UK GDPR applies across all four nations; we design with it in mind and can host in UK cloud regions.</li>
              <li className="rounded-xl border border-gray-100 bg-[#faf9f7] p-4"><span className="font-semibold">Your systems stay yours.</span> We agree access to your systems and data, limited to what the project needs.</li>
              <li className="rounded-xl border border-gray-100 bg-[#faf9f7] p-4"><span className="font-semibold">In-person when it helps.</span> If a workshop on site would genuinely add value, we discuss it as part of the plan.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-heading" className="border-y border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="services-heading" eyebrow="Services">AI services available across the UK</SectionHeading>
            <p className={`mt-5 ${P}`}>
              Every service below is delivered remotely to businesses anywhere in the UK. Start with the one closest to your need; we will tell you if a different approach would serve you better.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => <LinkCard key={s.title} {...s} />)}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="industries-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="industries-heading" eyebrow="Industries">Industries that can benefit from AI</SectionHeading>
            <p className={`mt-5 ${P}`}>
              AI tends to help most where teams handle large volumes of documents, enquiries or data, and where decisions follow clear rules. These sectors share those patterns; each page sets out typical uses and the considerations that apply.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((i) => <LinkCard key={i.href} {...i} />)}
          </ul>
          <p className="mt-8 text-sm">
            <Link href="/industries" className="font-medium text-[#AF00E8] hover:underline">See all industries we support</Link>
          </p>
        </div>
      </section>

      <ProcessGrid
        headingId="process-heading"
        eyebrow="Remote delivery"
        title="From discovery to delivery, remotely"
        intro="The same four stages apply to every project, whatever its size and wherever you are based."
        steps={STEPS}
        columns="md:grid-cols-2 lg:grid-cols-4"
        faint
        checkLabel="Checkpoint"
      />

      {/* Cities */}
      <section aria-labelledby="cities-heading" className="bg-white py-16 lg:py-24">
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <SectionHeading id="cities-heading" eyebrow="Cities">Choose your city</SectionHeading>
            <p className={P}>
              Pick the city nearest to you if you prefer to start there. The service is identical in every city: there are no separate local teams or price lists. If your town is not listed, nothing changes; you can <Link href="/contact" className="font-medium text-[#AF00E8] hover:underline">contact us directly</Link>.
            </p>
          </div>
          {["England", "Scotland", "Wales"].map((nation) => {
            const list = CITIES.filter((c) => c.nation === nation);
            if (list.length === 0) return null;
            return (
              <div key={nation} className="mt-10">
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-gray-500">{nation}</h3>
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {list.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        className="group flex min-h-14 items-center justify-between gap-2 rounded-xl border border-gray-100 bg-[#faf9f7] px-4 py-3 text-[15px] font-semibold text-[#1a1a1a] transition-colors hover:border-[#AF00E8]/40 hover:bg-[#faf5fd] hover:text-[#AF00E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]"
                      >
                        <span className="flex items-center gap-2">
                          <RiMapPinLine aria-hidden="true" className="h-4 w-4 shrink-0 text-[#AF00E8]" />
                          {c.name}
                        </span>
                        <RiArrowRightLine aria-hidden="true" className="h-4 w-4 shrink-0 text-[#AF00E8] transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          <p className="mt-8 rounded-xl bg-[#faf5fd] px-5 py-4 text-sm leading-relaxed text-[#4b1d63]">
            <RichText text="Based in Northern Ireland or elsewhere in the UK? We work with organisations across all four nations. [Get in touch](/contact) and tell us about your project." />
          </p>
        </div>
      </section>

      <FaqSection
        title="Questions about UK-wide remote AI services"
        intro="How remote delivery works, what we do and do not claim about locations, and how to get started."
        faqs={FAQS}
      />

      <FinalCta
        title="Let's talk about"
        titleAccent="your AI project"
        body={{
          text: "Tell us what you want to achieve, the systems and data involved, and any deadlines. We will come back with a clear next step, whether that is a discovery call, a proof of concept or [[link]].",
          link: { anchor: "an AI strategy session", href: "/services/ai-services/ai-consulting-strategy" },
        }}
        bring={["The problem you want to solve", "The systems and data involved", "Any deadlines or constraints"]}
        primaryCta={{ label: "Get a free consultation", href: "/contact" }}
        secondaryCta={{ label: "Custom AI development", href: "/services/ai-services/custom-ai-development" }}
      />
    </>
  );
}
