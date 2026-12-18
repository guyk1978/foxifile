import type { Metadata } from "next";
import ArticleContent from "@/components/articles/ArticleContent";

const articleUrl =
  "https://foxifile.com/articles/wifi-qr-code-not-working/";

const articleTitle =
  "WiFi QR Code Not Working? Here's How to Fix It";

const articleDescription =
  "Having trouble with a WiFi QR code? Learn how to fix scanning, connection, password, security, and hidden network problems.";

const publishedAt = "2026-12-18";
const updatedAt = "2026-12-18";

export const metadata: Metadata = {
  title: `${articleTitle} | FoxiFile`,
  description: articleDescription,
  alternates: {
    canonical: "/articles/wifi-qr-code-not-working/",
  },
  openGraph: {
    type: "article",
    title: articleTitle,
    description: articleDescription,
    url: articleUrl,
    publishedTime: publishedAt,
    modifiedTime: updatedAt,
    siteName: "FoxiFile",
  },
  twitter: {
    card: "summary",
    title: articleTitle,
    description: articleDescription,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${articleUrl}#article`,
  headline: articleTitle,
  description: articleDescription,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": articleUrl,
  },
  datePublished: publishedAt,
  dateModified: updatedAt,
  author: {
    "@type": "Organization",
    name: "FoxiFile",
    url: "https://foxifile.com/",
  },
  publisher: {
    "@type": "Organization",
    name: "FoxiFile",
    url: "https://foxifile.com/",
  },
  inLanguage: ["en", "he", "es", "fr", "de", "it", "pt", "ru"],
};

export default function WiFiQrTroubleshootingPage() {
  return (
    <>
      <ArticleContent slug="wifi-qr-code-not-working" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}