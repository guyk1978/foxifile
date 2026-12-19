import type { Metadata } from "next";
import ArticleContent from "@/components/articles/ArticleContent";

const articleUrl = "https://foxifile.com/articles/extract-pdf-pages-online/";
const articleTitle = "Extract PDF Pages Online - Select and Save Pages";
const articleDescription =
  "Extract PDF pages online for free. Select individual pages or page ranges, save them as one PDF or separate files in a ZIP, directly in your browser.";

const publishedAt = "2026-12-19";
const updatedAt = "2026-12-19";

export const metadata: Metadata = {
  title: `${articleTitle} | FoxiFile`,
  description: articleDescription,
  alternates: {
    canonical: "/articles/extract-pdf-pages-online/",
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

export default function ExtractPdfPagesArticlePage() {
  return (
    <>
      <ArticleContent slug="extract-pdf-pages-online" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}