import type { Metadata } from "next";
import ArticleContent from "@/components/articles/ArticleContent";

const articleUrl = "https://foxifile.com/articles/pick-colors-from-image-online/";
const articleTitle = "How to Pick Colors from an Image Online";
const articleDescription =
  "Learn how to pick any color from an image, get its HEX, RGB, and RGBA values, and copy color codes instantly with a free online image color picker.";

const publishedAt = "2026-12-19";
const updatedAt = "2026-12-19";

export const metadata: Metadata = {
  title: `${articleTitle} | FoxiFile`,
  description: articleDescription,
  alternates: {
    canonical: "/articles/pick-colors-from-image-online/",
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

export default function ImageColorPickerArticlePage() {
  return (
    <>
      <ArticleContent slug="pick-colors-from-image-online" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}