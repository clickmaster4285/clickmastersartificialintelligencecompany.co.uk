"use client";
// Project enquiry form, shared by the home page (#enquiry) and /contact. Submits to /api/enquiry, which emails the enquiry to
// the address in the footer (CONTACT.email) without SMTP; see app/api/enquiry/route.ts.
// Accessible: real labels, required markers, inline errors, live status region.
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { submitEnquiry } from "../lib/submit-enquiry";
import { ANALYTICS_EVENTS, trackEvent } from "../lib/analytics";
import {
  RiCheckboxCircleLine, RiErrorWarningLine, RiLockLine, RiMailLine, RiSendPlaneLine,
} from "./icons";

const SERVICES = [
  "Custom software",
  "AI & automation",
  "Web application",
  "Mobile app",
  "MVP / SaaS",
  "Something else",
];

const BUDGETS = ["Not sure yet", "Under £10k", "£10k – £25k", "£25k – £50k", "£50k – £100k", "£100k+"];

const INPUT =
  "block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-[15px] text-gray-900 placeholder:text-gray-400 " +
  "outline-none transition focus:border-[#A000DF] focus:ring-4 focus:ring-[#A000DF]/15 " +
  "aria-invalid:border-red-500 aria-invalid:ring-4 aria-invalid:ring-red-100";
const LABEL = "mb-1.5 block text-[13px] font-semibold text-gray-800";

function Field({ id, label, required, optional, error, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className={LABEL}>
        {label}
        {required && <span aria-hidden="true" className="text-[#A000DF]"> *</span>}
        {optional && <span className="font-normal text-gray-500"> (optional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-[13px] text-red-600">{error}</p>}
    </div>
  );
}

export default function EnquiryForm({ email, source = "home" }) {
  const uid = useId();
  const id = (k) => `${uid}-${k}`;
  const startedAt = useRef(0);
  const messageRef = useRef(null);
  const [service, setService] = useState("");
  const [extraService, setExtraService] = useState(""); // from ?service=, when not one of SERVICES
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    startedAt.current = Date.now();
    // "Book a scoping call" links on service pages arrive as /contact?service=<name>#contact-form:
    // pre-select that service and start the message for the visitor.
    const requested = new URLSearchParams(window.location.search).get("service")?.trim().slice(0, 120);
    if (!requested) return;
    const match = SERVICES.find((s) => s.toLowerCase() === requested.toLowerCase());
    // The URL is only readable after hydration, so state is set here on purpose (runs once).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!match) setExtraService(requested);
    setService(match ?? requested);
    if (messageRef.current && !messageRef.current.value) {
      messageRef.current.value = `I'd like to book a 30-minute scoping call about ${requested}.

`;
    }
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const errs = {};
    if (!String(data.name || "").trim()) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(data.email || "").trim())) errs.email = "Please enter a valid email address.";
    if (String(data.message || "").trim().length < 10) errs.message = "Please tell us a little about your project (at least 10 characters).";
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    setMessage("");
    const res = await submitEnquiry({ ...data, service }, { source, startedAt: startedAt.current });
    if (res.ok) {
      // Conversion event only after the server confirms the enquiry; no field values are sent.
      trackEvent(ANALYTICS_EVENTS.quoteFormSubmit, { form_source: source });
      setStatus("sent");
      form.reset();
      setService("");
    } else {
      setStatus("error");
      setMessage(res.error);
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex min-h-[520px] flex-col items-center justify-center rounded-3xl border border-gray-200 bg-white px-8 py-14 text-center shadow-[0_24px_60px_-30px_rgba(40,0,70,0.35)]">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-[#A000DF] text-white shadow-[0_18px_40px_-16px_rgba(175,0,232,0.7)]">
          <RiCheckboxCircleLine aria-hidden="true" className="h-8 w-8" />
        </span>
        <h3 className="mt-6 text-[28px] font-bold text-[#1a1a1a]" style={{ fontFamily: "Garamond, serif" }}>Thank you, message received</h3>
        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-gray-600">
          Your enquiry is on its way to our team. We usually reply within a few hours on working days.
        </p>
        <button
          type="button"
          onClick={() => { setStatus("idle"); startedAt.current = Date.now(); }}
          className="mt-8 rounded-xl border border-[#A000DF]/30 px-5 py-2.5 text-sm font-semibold text-[#A000DF] transition hover:border-[#A000DF] hover:bg-[#faf5fd]"
        >
          Send another message
        </button>
      </div>
    );
  }

  const sending = status === "sending";
  const err = (k) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${id(k)}-error` } : {});

  return (
    <form noValidate onSubmit={onSubmit} className="relative rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_24px_60px_-30px_rgba(40,0,70,0.35)] sm:p-8" aria-describedby={id("status")}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={id("name")} label="Full name" required error={errors.name}>
          <input id={id("name")} name="name" type="text" autoComplete="name" maxLength={100} placeholder="Jane Smith" required className={INPUT} {...err("name")} />
        </Field>
        <Field id={id("email")} label="Work email" required error={errors.email}>
          <input id={id("email")} name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@company.com" required className={INPUT} {...err("email")} />
        </Field>
        <Field id={id("phone")} label="Phone" optional>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+44 7700 900000" className={INPUT} />
        </Field>
        <Field id={id("company")} label="Company" optional>
          <input id={id("company")} name="company" type="text" autoComplete="organization" maxLength={120} placeholder="Your company" className={INPUT} />
        </Field>
      </div>

      <fieldset className="mt-6">
        <legend className="text-[13px] font-semibold text-gray-800">What can we help with? <span className="font-normal text-gray-500">(optional)</span></legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {(extraService ? [extraService, ...SERVICES] : SERVICES).map((s) => {
            const active = service === s;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={active}
                onClick={() => setService(active ? "" : s)}
                className={`rounded-full border px-4 py-2 text-[13px] font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A000DF] ${
                  active
                    ? "border-[#A000DF] bg-[#A000DF] text-white"
                    : "border-gray-300 bg-white text-gray-700 hover:border-[#A000DF] hover:text-[#A000DF]"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor={id("budget")} className={LABEL}>Estimated budget <span className="font-normal text-gray-500">(optional)</span></label>
        <select id={id("budget")} name="budget" defaultValue="" className={INPUT}>
          <option value="">Prefer not to say</option>
          {BUDGETS.map((b) => <option key={b}>{b}</option>)}
        </select>
      </div>

      <div className="mt-6">
        <Field id={id("message")} label="Tell us about your project" required error={errors.message}>
          <textarea id={id("message")} name="message" ref={messageRef} rows={5} maxLength={5000} placeholder="What do you want to build or improve? Any timeline or must-haves?" required className={`${INPUT} resize-y`} {...err("message")} />
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive technology; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div id={id("status")} role="status" aria-live="polite">
        {status === "error" && (
          <div className="mt-6 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <RiErrorWarningLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
            <p>
              {message}{" "}
              <a href={`mailto:${email}`} className="font-semibold underline underline-offset-2">{email}</a>
            </p>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={sending}
        className="group mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#A000DF] px-6 py-4 text-[15px] font-semibold text-white transition hover:bg-[#8a00c0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A000DF] disabled:cursor-wait disabled:opacity-80"
      >
        {sending ? (
          <>
            <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Sending your message…
          </>
        ) : (
          <>
            Send enquiry
            <RiSendPlaneLine aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </button>

      <p className="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-gray-500">
        <RiLockLine aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        <span>
          We use your details only to reply to your enquiry. See our{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-[#A000DF]">Privacy Policy</Link>.
          Prefer email?{" "}
          <a href={`mailto:${email}`} className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[#A000DF]"><RiMailLine aria-hidden="true" className="h-3 w-3" />Write to us</a>
        </span>
      </p>
    </form>
  );
}
