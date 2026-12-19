import type { Metadata } from "next";
import ArticleContent from "@/components/articles/ArticleContent";

const articleUrl = "https://foxifile.com/articles/remove-image-background-online/";
const articleTitle =
  "Remove Image Background Online – Free AI Background Remover";
const articleDescription =
  "Remove image backgrounds online with AI. Create transparent PNG images, process multiple pictures, and download your results directly in your browser.";

const publishedAt = "2026-12-19";
const updatedAt = "2026-12-19";

export const metadata: Metadata = {
  title: `${articleTitle} | FoxiFile`,
  description: articleDescription,
  alternates: {
    canonical: "/articles/remove-image-background-online/",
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

export default function RemoveImageBackgroundArticlePage() {
  return (
    <>
      <ArticleContent slug="remove-image-background-online" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}