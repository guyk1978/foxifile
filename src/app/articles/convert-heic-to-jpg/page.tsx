import type { Metadata } from "next";
import ArticleContent from "@/components/articles/ArticleContent";

const articleUrl = "https://foxifile.com/articles/convert-heic-to-jpg/";
const articleTitle = "How to Convert HEIC to JPG Online";
const articleDescription =
  "Learn how to convert HEIC to JPG online. Follow the steps, choose JPEG quality, and convert multiple HEIC images with individual or ZIP downloads.";

const publishedAt = "2026-12-18";
const updatedAt = "2026-12-18";

export const metadata: Metadata = {
  title: `${articleTitle} | FoxiFile`,
  description: articleDescription,
  alternates: {
    canonical: "/articles/convert-heic-to-jpg/",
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

export default function HeicToJpgArticlePage() {
  return (
    <>
      <ArticleContent slug="convert-heic-to-jpg" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}