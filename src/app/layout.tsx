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
        <script
  dangerouslySetInnerHTML={{
    __html: `
      (function () {
        document.documentElement.classList.add("language-loading");

        try {
          const savedLanguage = localStorage.getItem("foxifile-language");

          const supportedLanguages = {
            en: "ltr",
            he: "rtl",
            es: "ltr",
            fr: "ltr",
            de: "ltr",
            it: "ltr",
            pt: "ltr",
            ru: "ltr",
          };

          const language = Object.prototype.hasOwnProperty.call(
            supportedLanguages,
            savedLanguage
          ) ? savedLanguage : "en";

          document.documentElement.lang = language;
          document.documentElement.dir = supportedLanguages[language];
        } catch {
          document.documentElement.lang = "en";
          document.documentElement.dir = "ltr";
        }
      })();
    `,
  }}
/>
      </head>

      <body>
        <LocalizationProvider>
          <SiteHeader />
          <ScrollToTop />
          {children}
          <SiteFooter />
          <CookieConsent />
        </LocalizationProvider>

        <Script
          id="theme-init"
          src="/theme-init.js"
          strategy="beforeInteractive"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </body>
    </html>
  );
}
