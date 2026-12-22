import SiteTrustSignals from "@/components/template/SiteTrustSignals";
import type { Metadata } from "next";
import Script from "next/script";
import SiteHeader from "@/components/template/SiteHeader";
import ScrollToTop from "@/components/template/ScrollToTop";
import SiteFooter from "@/components/template/SiteFooter";
import CookieConsent from "@/components/template/CookieConsent";
import LocalizationProvider from "@/features/localization/LocalizationProvider";
import "./globals.css";
import "@/styles/foxifile-design-system.css";

import "@fontsource/heebo/hebrew-400.css";
import "@fontsource/heebo/hebrew-500.css";
import "@fontsource/heebo/hebrew-600.css";
import "@fontsource/heebo/hebrew-700.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://foxifile.com"),
  manifest: "/manifest.webmanifest",
  title: {
    default: "FoxiFile - File tools, made simple",
    template: "%s",
  },
  description:
    "Simple online PDF and image tools for everyday file tasks.",
  openGraph: {
    type: "website",
    siteName: "FoxiFile",
    locale: "en_US",
    title: "FoxiFile - File tools, made simple",
    description:
      "Simple online PDF and image tools for everyday file tasks.",
    url: "https://foxifile.com/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://foxifile.com/#website",
      url: "https://foxifile.com/",
      name: "FoxiFile",
      description: "Simple online PDF and image tools for everyday file tasks.",
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://foxifile.com/#software",
      name: "FoxiFile",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      url: "https://foxifile.com/",
      description: "Online tools for working with PDF documents and images.",
      inLanguage: "en",
      isPartOf: {
        "@id": "https://foxifile.com/#website",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <Script
          id="theme-init"
          src="/theme-init.js"
          strategy="beforeInteractive"
        />
        <Script
          id="language-init"
          src="/language-init.js"
          strategy="beforeInteractive"
        />
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body>
        <LocalizationProvider>
          <SiteHeader />
          <ScrollToTop />
          {children}
          <SiteTrustSignals />
          <SiteFooter />
          <CookieConsent />
        </LocalizationProvider>
      </body>
    </html>
  );
}
