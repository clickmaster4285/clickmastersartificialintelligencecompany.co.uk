// /privacy-policy: Privacy and Cookie Policy (audit 1 Dec 2026, "Legal pages complete": fail).
// Fully server-rendered. Every statement about data handling reflects what the
// site actually does (checked in the code on 1 Dec 2026):
//   • enquiry forms (home page, /contact) post to this site's /api/enquiry route, which
//     forwards the message by email to CONTACT.email through FormSubmit (formsubmit.co),
//     a form-to-email relay (updated 3 Dec 2026). The browser itself never contacts
//     FormSubmit, so the CSP below is unchanged;
//   • one third-party script, Google Tag Manager (app/lib/analytics.ts, added 18 Dec 2026,
//     ticket CAU-02), loaded with Consent Mode defaults set to "denied". There is no consent
//     banner yet, so analytics tags in the container (GA4, Clarity) must require consent and
//     do not run; no cookies are set. When a consent banner is added, update the cookies
//     section below. No advertising tags, fonts or embeds;
//   • one sessionStorage key ("cm:scroll-target", HashlessAnchors.jsx) holds the
//     id of a page section while navigating, and is deleted straight away.
// If any of this changes (a form backend, analytics, chat widget, embedded
// video), update this page BEFORE the change goes live.
//
// TODO (owner): add the legal entity details in app/lib/site.ts (ORG_FACTS) and,
// if registered, the ICO registration number below. Have the policy reviewed.
import Link from "next/link";
import type { ReactNode } from "react";

import Breadcrumbs from "../Components/Breadcrumbs";
import JsonLd from "../Components/JsonLd";
import { BODY_LINK, WRAP } from "../Components/ServicePageUI";
import { CONTACT, ORG_FACTS, ORG_NAME, addressLine, detailPageJsonLd, detailPageMetadata } from "../lib/site";

const PATH = "/privacy-policy";
const TITLE = "Privacy and Cookie Policy";
const DESCRIPTION =
  "How ClickMasters Artificial Intelligence Company handles personal data under UK GDPR: what we collect, why, how long we keep it, your rights and cookies.";
const LAST_UPDATED = "18 December 2026";
const LAST_UPDATED_ISO = "2026-12-18";
/** ICO data protection fee registration number, once supplied by the owner. */
const ICO_REGISTRATION: string | null = null;

export const metadata = detailPageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, ogTitle: "ClickMasters Privacy and Cookie Policy" });

const ukPhone = CONTACT.phones[0];
const address = addressLine();

type Section = { id: string; title: string; body: ReactNode };

const P = ({ children }: { children: ReactNode }) => <p className="mt-4">{children}</p>;
const UL = ({ items }: { items: ReactNode[] }) => (
  <ul className="mt-4 list-disc space-y-2 pl-6">
    {items.map((it, i) => <li key={i}>{it}</li>)}
  </ul>
);

const SECTIONS: Section[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <P>
          This policy explains how {ORG_NAME} (&ldquo;ClickMasters&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal
          data when you use this website or contact us. We are the controller of that personal data under the UK General Data
          Protection Regulation (UK GDPR) and the Data Protection Act 2018.
        </P>
        {ORG_FACTS.legalName && (
          <P>
            Our registered name is {ORG_FACTS.legalName}
            {ORG_FACTS.companyNumber && <>, company number {ORG_FACTS.companyNumber}</>}
            {address && <>, and our address is {address}</>}.
          </P>
        )}
        {ICO_REGISTRATION && <P>We are registered with the Information Commissioner&rsquo;s Office under number {ICO_REGISTRATION}.</P>}
        <P>
          Contact us about privacy at <a href={`mailto:${CONTACT.email}`} className={BODY_LINK}>{CONTACT.email}</a> or on{" "}
          <a href={`tel:${ukPhone.e164}`} className={BODY_LINK}>{ukPhone.display}</a>.
        </P>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "Personal data we collect",
    body: (
      <>
        <P><strong>When you contact us.</strong> When you send an enquiry through a form on this website, we receive what you typed: your name and email address, your message and, if you choose to give them, your phone number, company, the service you are interested in and an estimated budget. The form sends this to our website, which passes it to FormSubmit (formsubmit.co), an email forwarding service, so that it arrives in our inbox as an email. We use it only to reply to your enquiry. The same information is collected when you email or phone us directly.</P>
        <P><strong>When you become a client.</strong> We hold the business contact details of the people we work with, project correspondence, contracts, and invoicing and payment records.</P>
        <P><strong>When you browse the website.</strong> Like any web server, the server that hosts this site receives technical information with each request, such as your IP address, the page requested, the date and time, and your browser type. This is used to deliver pages and to keep the site secure and working, and it is not used to identify or profile you.</P>
        <P>We do not use advertising or social media tracking tools on this website, and we do not buy personal data from third parties. Analytics tools only run if you consent to them; see the cookies section below.</P>
      </>
    ),
  },
  {
    id: "why-we-use-it",
    title: "Why we use it and our lawful bases",
    body: (
      <UL
        items={[
          <><strong>To reply to your enquiry and discuss a project</strong>: our legitimate interest in responding to people who contact us, or, if you are asking us to quote for work, steps taken at your request before entering into a contract.</>,
          <><strong>To deliver services and manage our relationship with clients</strong>: performance of a contract.</>,
          <><strong>To keep invoicing, tax and accounting records</strong>: compliance with legal obligations.</>,
          <><strong>To operate and secure the website</strong>, including server logs: our legitimate interest in running a safe, reliable website.</>,
          <><strong>To handle complaints and legal claims</strong>: our legitimate interest in establishing, exercising or defending legal claims.</>,
        ]}
      />
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <P>We do not sell personal data. We share it only where needed to run the business, with:</P>
        <UL
          items={[
            "our email, hosting and IT service providers, who process it on our instructions, including FormSubmit (formsubmit.co), which forwards website enquiry forms to our inbox, and Google, which provides Google Tag Manager (see the cookies section);",
            "professional advisers, such as accountants and lawyers, where necessary;",
            "authorities, where the law requires it.",
          ]}
        />
        <P>
          Where a client project involves personal data that the client controls, we act as the client&rsquo;s processor under a
          data processing agreement, as described in our{" "}
          <Link href="/terms-and-conditions" className={BODY_LINK}>Terms and Conditions</Link>. This policy does not cover that data;
          the client&rsquo;s own privacy notice does.
        </P>
      </>
    ),
  },
  {
    id: "international",
    title: "International transfers",
    body: (
      <P>
        We have team members and contact lines in the United Kingdom, the United States and Pakistan, and some of our service
        providers operate outside the UK. Where personal data is transferred outside the UK, we do so only as UK data protection
        law allows: to a country covered by UK adequacy regulations, or with appropriate safeguards such as the UK International
        Data Transfer Agreement or the UK Addendum to the EU standard contractual clauses.
      </P>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <UL
        items={[
          "Enquiries that do not lead to work: for as long as needed to deal with the enquiry and any follow-up you ask for, then deleted.",
          "Client, contract and invoicing records: for the length of the relationship and then for up to six years, the general limitation period for contract claims in England and Wales and the period for which accounting records must be kept.",
          "Server logs: for a short period needed for security and troubleshooting, then deleted or overwritten.",
        ]}
      />
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <P>Under UK data protection law you have the right to:</P>
        <UL
          items={[
            "ask for a copy of the personal data we hold about you;",
            "ask us to correct data that is inaccurate or incomplete;",
            "ask us to delete your data, or to restrict how we use it;",
            "object to our use of your data where we rely on legitimate interests;",
            "ask us to transfer data you gave us to another organisation, where this applies;",
            "withdraw consent at any time, where we rely on consent.",
          ]}
        />
        <P>
          To use any of these rights, email <a href={`mailto:${CONTACT.email}`} className={BODY_LINK}>{CONTACT.email}</a>. We will
          respond within one month, as the law requires, and there is normally no charge.
        </P>
        <P>
          If you are unhappy with how we have handled your data, please tell us first so we can put it right. You also have the right
          to complain to the Information Commissioner&rsquo;s Office (ICO) at ico.org.uk or on 0303 123 1113.
        </P>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <P>
        The website is served only over HTTPS, with security headers that restrict what can run on the page. Access to enquiry
        emails and client data is limited to the people who need it. No method of transmission or storage is completely secure,
        but we take reasonable technical and organisational steps to protect personal data and to respond to any incident.
      </P>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    body: (
      <>
        <P>
          <strong>This website does not currently set any cookies.</strong> We do not use advertising or social media tracking
          cookies, and the site does not load fonts or embedded content from third parties.
        </P>
        <P>
          The site loads one third-party script, <strong>Google Tag Manager</strong>, a Google service we use to manage measurement
          tools such as Google Analytics and Microsoft Clarity. Google Tag Manager does not set cookies itself, but when it loads your
          browser connects to Google, which receives technical information such as your IP address. Analytics tools are set up so that
          they do not run, and set no cookies, unless you have given consent. We do not yet ask for that consent, so they do not run.
        </P>
        <P>
          One item is stored in your browser&rsquo;s <em>session storage</em>, which is cleared when you close the tab. When you follow
          a link to a section of another page, the site briefly stores the name of that section (under the key
          &ldquo;cm:scroll-target&rdquo;) so it can scroll to it once the page loads, and then deletes it immediately. It contains no
          personal data and is strictly necessary for the feature you asked for, so under the Privacy and Electronic Communications
          Regulations it does not require consent.
        </P>
        <P>If we ever add cookies or tracking that need your consent, we will update this policy and ask for your consent first.</P>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <P>Our services are for businesses and adults. We do not knowingly collect personal data from children through this website.</P>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <P>We will update this policy when the way we handle personal data changes. The date at the top of the page shows when it was last updated.</P>,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={detailPageJsonLd({
          path: PATH,
          name: "ClickMasters Privacy and Cookie Policy",
          description: DESCRIPTION,
          crumbs: [{ name: "Privacy Policy", path: PATH }],
        })}
      />

      <section className="border-b border-gray-200 bg-gray-50">
        <div className={`${WRAP} py-12 lg:py-16`}>
          <Breadcrumbs items={[{ name: "Privacy Policy", href: PATH }]} schema={false} />
          <h1
            className="mt-6 text-[36px] font-bold leading-[42px] text-[#1a1a1a] sm:text-[44px] sm:leading-[50px]"
            style={{ fontFamily: "Garamond, serif" }}
          >
            Privacy and Cookie Policy
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-700">
            We collect only what we need to answer enquiries and work with clients. This website sets no cookies, and analytics tools only
            run with your consent. Messages sent through our enquiry forms are emailed to our team and used only to reply to you.
          </p>
          <p className="mt-4 text-sm text-gray-600">
            Last updated: <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED}</time>
          </p>
        </div>
      </section>

      <div className={`${WRAP} py-12 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12 lg:py-16`}>
        <nav aria-label="Privacy policy contents" className="mb-10 lg:mb-0">
          <div className="lg:sticky lg:top-24">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#7a1fa2]">Contents</p>
            <ol className="space-y-1.5 text-sm">
              {SECTIONS.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-gray-600 hover:text-[#AF00E8]">{i + 1}. {s.title}</a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="min-w-0 max-w-3xl text-[16px] leading-relaxed text-gray-800">
          {SECTIONS.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-24 border-t border-gray-200 pt-8 pb-4 first:border-t-0 first:pt-0">
              <h2
                id={`${s.id}-h`}
                className="text-[26px] font-bold leading-[32px] text-[#1a1a1a] lg:text-[30px] lg:leading-[38px]"
                style={{ fontFamily: "Garamond, serif" }}
              >
                {i + 1}. {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
