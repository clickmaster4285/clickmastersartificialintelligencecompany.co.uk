import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "./globals.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import JsonLd from "./Components/JsonLd";
import ScrollToTop from "./component/ScrolltoTop";
import HashlessAnchors from "./Components/HashlessAnchors";
import LeadAttribution from "./Components/LeadAttribution";
import { GoogleTagManagerNoscript, GoogleTagManagerScript } from "./Components/GoogleTagManager";
import ContactClickTracking from "./Components/ContactClickTracking";
import { SITE, siteJsonLd } from "./lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.defaultTitle,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.defaultDescription,
  applicationName: SITE.name,
  // Indexing directives are set per page (see lib/site.ts pageMetadata) so the
  // 404 page only carries Next.js's automatic noindex, with no conflict.
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
  },
  formatDetection: { telephone: false, email: false, address: false },
  // Google Search Console ownership: renders
  // <meta name="google-site-verification" content="..."> in the <head>.
  verification: {
    google: "6ZlIo-0CRw9jsWqp_YxBE0voEpCiimzPsjbhsNGjRos",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-GB" className="h-full antialiased">
      <head>
        {/* Google Tag Manager: Consent Mode defaults, then the container. Config: app/lib/analytics.ts. */}
        <GoogleTagManagerScript />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Google Tag Manager (noscript), first in <body>. */}
        <GoogleTagManagerNoscript />
        <JsonLd data={siteJsonLd()} />
        <Navbar />

        <main>{children}</main>
        <Footer />
        <ScrollToTop />
        {/* Keeps "#section" fragments out of the address bar on every page. */}
        <HashlessAnchors />
        {/* Remembers landing page, referrer and UTM tags for enquiries sent to the CRM. */}
        <LeadAttribution />
        {/* phone_click / email_click dataLayer events for tel: and mailto: links. */}
        <ContactClickTracking />
      </body>
    </html>
  );
}
