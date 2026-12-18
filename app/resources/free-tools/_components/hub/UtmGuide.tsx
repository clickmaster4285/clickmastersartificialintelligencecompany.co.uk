// Educational sections for /resources/free-tools/utm-link-builder (server-rendered).
// Example URLs are generated with the builder's own function, so they always match what the tool produces.
// All examples use example.co.uk and invented campaign names, and are labelled illustrative.
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHeading, WRAP } from "../../../../Components/ServicePageUI";
import { UTM_EMPTY, buildUtmUrl, type UtmInput } from "../../_lib/utm";

const A = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";
const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const CODE = "rounded bg-[#faf5fd] px-1.5 py-0.5 font-mono text-[13px] text-[#1a1a1a]";

function example(input: Partial<UtmInput>): string {
  const r = buildUtmUrl({ ...UTM_EMPTY, ...input });
  if (!r.ok) throw new Error(`UTM guide example is invalid: ${JSON.stringify(r.errors)}`);
  return r.result.url;
}

const Url = ({ children }: { children: ReactNode }) => (
  <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-all rounded-xl border border-gray-200 bg-white p-4 font-mono text-[13px] leading-relaxed text-[#1a1a1a]">{children}</pre>
);

const Bullets = ({ items, border = "border-[#AF00E8]/30" }: { items: [string, ReactNode][]; border?: string }) => (
  <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-gray-700">
    {items.map(([t, d]) => <li key={t} className={`border-l-2 ${border} pl-4`}><strong className="font-semibold text-[#1a1a1a]">{t}.</strong> {d}</li>)}
  </ul>
);

const PARAMS: { param: string; records: string; examples: string; required: boolean }[] = [
  { param: "utm_source", records: "Where the traffic comes from: the site, platform, publication or partner.", examples: "newsletter, linkedin, google, partner-name", required: true },
  { param: "utm_medium", records: "The type of channel: how the link reached people.", examples: "email, social, cpc, referral, qr", required: true },
  { param: "utm_campaign", records: "The promotion, launch or campaign the link belongs to.", examples: "spring-offer-2027, webinar-ai-basics", required: true },
  { param: "utm_term", records: "Usually the paid search keyword; some teams use it for an audience.", examples: "ai-automation, finance-directors", required: false },
  { param: "utm_content", records: "Tells apart links in the same campaign, such as two buttons or two advert versions.", examples: "header-button, footer-link, video-a", required: false },
];

const SOURCE_MEDIUM: [string, string, string][] = [
  ["Monthly email newsletter", "newsletter", "email"],
  ["Organic LinkedIn post", "linkedin", "social"],
  ["Paid LinkedIn advert", "linkedin", "paid-social"],
  ["Article on a partner's website", "partner-name", "referral"],
  ["QR code on a printed flyer", "flyer", "qr"],
];

export default function UtmGuide() {
  const anatomy = example({ url: "https://www.example.co.uk/spring-offer", source: "newsletter", medium: "email", campaign: "spring-offer-2027", content: "header-button" });
  const withParams = example({ url: "https://www.example.co.uk/pricing?plan=pro#compare", source: "linkedin", medium: "social", campaign: "pricing-launch" });

  return (
    <>
      {/* ───────── What is a UTM link / five parameters ───────── */}
      <section aria-labelledby="what-utm-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="what-utm-heading" eyebrow="The basics">What Is a UTM Link?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A UTM link is an ordinary web address with extra tags added to the end. The tags, named after the Urchin Tracking Module that analytics tools inherited them from, tell your analytics where a visitor came from, through which channel and as part of which campaign.
            </p>
            <p className={`mt-4 ${P}`}>
              The page itself does not change: visitors land in the same place. What changes is the report. Without tags, a visit from a newsletter might appear as “direct” or under the email provider&apos;s name; with tags, it appears under the source, medium and campaign you chose, so you can compare campaigns side by side.
            </p>
            <p className={`mt-4 ${P}`}>
              UTM tags organise reporting; they do not improve search rankings, and they cannot guarantee perfect attribution. Visits can still be misreported when, for example, a browser strips the parameters or someone copies the link without them.
            </p>
          </div>
          <div>
            <SectionHeading id="five-params-heading" eyebrow="Parameters">What Are the Five UTM Parameters?</SectionHeading>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full min-w-[520px] text-left text-sm">
                <caption className="sr-only">The five UTM parameters, what each records and illustrative values</caption>
                <thead className="bg-[#faf5fd] text-[#1a1a1a]">
                  <tr><th scope="col" className="px-4 py-3 font-semibold">Parameter</th><th scope="col" className="px-4 py-3 font-semibold">What it records</th><th scope="col" className="px-4 py-3 font-semibold">Illustrative values</th></tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {PARAMS.map((p) => (
                    <tr key={p.param}>
                      <th scope="row" className="px-4 py-3 align-top font-mono text-[13px] font-semibold text-[#1a1a1a]">{p.param}<span className="mt-1 block font-sans text-xs font-normal text-gray-500">{p.required ? "Required here" : "Optional"}</span></th>
                      <td className="px-4 py-3 align-top">{p.records}</td>
                      <td className="px-4 py-3 align-top font-mono text-[13px]">{p.examples}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── How to build ───────── */}
      <section aria-labelledby="build-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="build-heading" eyebrow="Step by step">How to Build a Campaign Tracking URL</SectionHeading>
            <ol className="mt-6 list-decimal space-y-3 pl-5 text-[15px] leading-relaxed text-gray-700 marker:font-semibold marker:text-[#7a1fa2]">
              <li>Open the exact landing page in your browser and copy its full address, including <code className={CODE}>https://</code>.</li>
              <li>Decide the source, medium and campaign using your team&apos;s naming convention. If you do not have one yet, agree one first.</li>
              <li>Add a term or content value only if you will use it to compare something, such as two buttons.</li>
              <li>Build the link, then open it once to check the page loads and the tags are still there.</li>
              <li>Check the visit appears in your analytics real-time report, then record the link in a shared spreadsheet.</li>
            </ol>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a1fa2]">Illustrative example</p>
            <h3 className="mt-2 text-lg font-bold text-[#1a1a1a]">Anatomy of a tagged link</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">A newsletter link to a spring offer page, built with this tool:</p>
            <Url>{anatomy}</Url>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              Everything before <code className={CODE}>?</code> is the page. Each tag after it is a <code className={CODE}>name=value</code> pair joined by <code className={CODE}>&amp;</code>. If the page address already has parameters or a <code className={CODE}>#section</code>, the builder keeps them:
            </p>
            <Url>{withParams}</Url>
          </div>
        </div>
      </section>

      {/* ───────── Source vs medium / naming ───────── */}
      <section aria-labelledby="source-medium-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="source-medium-heading" eyebrow="Common confusion">UTM Source vs Medium</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The source answers <em>where</em>; the medium answers <em>how</em>. LinkedIn is a source; social is a medium. One source can appear with several mediums, such as an organic post and a paid advert on the same platform.
            </p>
            <p className={`mt-4 ${P}`}>
              Analytics tools such as Google Analytics 4 use the source and medium to sort visits into channel groups, so using recognisable mediums consistently (email, social, cpc, referral) keeps those groups meaningful.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full min-w-[420px] text-left text-sm">
                <caption className="px-4 pt-3 text-left text-xs font-semibold uppercase tracking-[0.14em] text-[#7a1fa2]">Illustrative examples</caption>
                <thead className="text-[#1a1a1a]">
                  <tr><th scope="col" className="px-4 py-2 font-semibold">Where the link appears</th><th scope="col" className="px-4 py-2 font-semibold">Source</th><th scope="col" className="px-4 py-2 font-semibold">Medium</th></tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {SOURCE_MEDIUM.map(([w, s, m]) => (
                    <tr key={w}><td className="px-4 py-2">{w}</td><td className="px-4 py-2 font-mono text-[13px]">{s}</td><td className="px-4 py-2 font-mono text-[13px]">{m}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <SectionHeading id="naming-heading" eyebrow="Consistency">UTM Naming Convention Best Practices</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Analytics reports group visits by exact value, so <code className={CODE}>LinkedIn</code>, <code className={CODE}>linkedin</code> and <code className={CODE}>linked-in</code> become three separate rows. A short written convention prevents that:
            </p>
            <Bullets items={[
              ["Use lower case", "Most analytics tools are case-sensitive. The builder warns you about capitals, and “Tidy values” converts them."],
              ["Pick one separator", "Hyphens within words and underscores between parts are common, as in email_lead-gen_spring-offer_2027-03."],
              ["Keep a fixed list of mediums", "Agree a short list, such as email, social, paid-social, cpc, referral and qr, and do not invent new ones per campaign."],
              ["Make campaign names self-explanatory", "Someone reading the report next year should understand them without asking."],
              ["Record every link", "Keep a shared spreadsheet of links you create; the CSV download is designed to paste into one."],
            ]} />
          </div>
        </div>
      </section>

      {/* ───────── Mistakes / using in campaigns ───────── */}
      <section aria-labelledby="mistakes-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common UTM Tracking Mistakes</SectionHeading>
            <Bullets border="border-[#E3A600]/60" items={[
              ["Tagging internal links", "UTM tags on links between pages of your own website can start a new session or overwrite the original source in many analytics tools. Use them only on links placed elsewhere."],
              ["Inconsistent spelling and capitals", "Small differences split one campaign across several report rows."],
              ["Duplicate or conflicting tags", "A link with two utm_source values reports unpredictably. The builder never produces duplicates and asks before replacing existing tags."],
              ["Breaking the URL", "Adding a second ? or putting tags after a #section can stop them being read. The builder places them correctly."],
              ["Not testing the link", "A typing error in the address sends visitors to an error page, however good the tags are."],
              ["Sharing tagged links where they will be indexed", <>If tagged URLs are linked publicly, make sure the page has a canonical tag pointing to the clean address. The <Link href="/resources/free-tools/seo-meta-tag-generator" className={A}>SEO meta tag generator</Link> creates one.</>],
            ]} />
          </div>
          <div>
            <SectionHeading id="campaigns-heading" eyebrow="In practice">How to Use UTM Links in Marketing Campaigns</SectionHeading>
            <Bullets items={[
              ["Email", "Tag every link in a newsletter with the same source, medium and campaign, and use utm_content to tell apart links in the same email."],
              ["Organic social", "Use the platform as the source and social as the medium, so posts on different platforms can be compared."],
              ["Paid advertising", "Check how your ad platform and analytics are set up first. Google Ads, for example, usually uses auto-tagging, and manual tags can conflict with it."],
              ["Partners and guest content", "Give each partner its own source value so you can see which relationships send visitors."],
              ["Print and QR codes", "Point the QR code at a tagged URL so visits from flyers, posters or packaging are reported separately."],
              ["Content campaigns", <>When you publish new content, plan its promotion links alongside the brief. The <Link href="/resources/free-tools/seo-content-brief-generator" className={A}>SEO content brief generator</Link> helps you plan the page itself.</>],
            ]} />
            <p className={`mt-6 ${P}`}>
              Browse all our <Link href="/resources/free-tools" className={A}>free tools</Link> for more help with search snippets, structured data and content planning.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
