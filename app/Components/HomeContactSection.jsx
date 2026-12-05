// Home page section: project enquiry form (client component EnquiryForm) beside a
// summary of what happens next and the published contact details. Submissions are
// emailed to CONTACT.email (the footer address) via /api/enquiry.
import EnquiryForm from "./EnquiryForm";
import { CONTACT } from "../lib/site";
import {
  RiCalendarCheckLine, RiChatSmile3Line, RiMailLine, RiPhoneLine, RiShieldCheckLine, RiTimeLine,
} from "./icons";

const STEPS = [
  { icon: RiChatSmile3Line, title: "We read every message", text: "A member of our team, not a bot, reviews your enquiry." },
  { icon: RiCalendarCheckLine, title: "A short scoping call", text: "We suggest a time to talk through your goals and constraints." },
  { icon: RiShieldCheckLine, title: "Honest advice", text: "Including when an existing product would serve you better." },
];

export default function HomeContactSection() {
  const uk = CONTACT.phones.find((p) => p.countryCode === "GB") ?? CONTACT.phones[0];
  return (
    <section id="enquiry" aria-labelledby="enquiry-heading" className="relative scroll-mt-24 overflow-hidden bg-[#0d0a12] px-5 py-20 sm:px-8 lg:py-28">
      {/* Decorative glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-[#AF00E8]/30 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-[#e0218a]/20 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div className="min-w-0 text-white">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#e9c2ff]">
            <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#5EEAD4]" />Start a conversation
          </p>
          <h2 id="enquiry-heading" className="mt-6 text-[38px] font-bold leading-[1.08] sm:text-5xl lg:text-[56px]" style={{ fontFamily: "Garamond, serif" }}>
            Tell Us About <span className="italic text-[#e9c2ff]">Your Project</span>
          </h2>
          <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-gray-300">
            Share a few details about what you want to build or improve. Your message goes straight to our team, and we usually
            reply {CONTACT.responseTime} on working days.
          </p>

          <ol className="mt-10 space-y-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-[#e9c2ff]">
                  <s.icon aria-hidden="true" className="h-5 w-5" />
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-[#A000DF] text-[11px] font-bold text-white">{i + 1}</span>
                </span>
                <div>
                  <h3 className="font-semibold text-white">{s.title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-gray-400">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid max-w-lg grid-cols-1 gap-3">
            <a href={`mailto:${CONTACT.email}`} className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-[#e9c2ff]/40 hover:bg-white/[0.07]">
              <RiMailLine aria-hidden="true" className="h-5 w-5 shrink-0 text-[#e9c2ff]" />
              <span className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-400">Email</span>
                <span className="block break-all text-sm font-medium text-white">{CONTACT.email}</span>
              </span>
            </a>
            <a href={`tel:${uk.e164}`} className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-[#e9c2ff]/40 hover:bg-white/[0.07]">
              <RiPhoneLine aria-hidden="true" className="h-5 w-5 shrink-0 text-[#e9c2ff]" />
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-400">{uk.country}</span>
                <span className="block text-sm font-medium text-white">{uk.display}</span>
              </span>
            </a>
          </div>
          <p className="mt-4 flex items-center gap-2 text-[13px] text-gray-400">
            <RiTimeLine aria-hidden="true" className="h-4 w-4" />Usual reply time: {CONTACT.responseTime}
          </p>
        </div>

        {/* Form card */}
        <div className="relative min-w-0">
          <EnquiryForm email={CONTACT.email} />
        </div>
      </div>
    </section>
  );
}
