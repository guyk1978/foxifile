import type { Metadata } from "next";
import ArticleContent from "@/components/articles/ArticleContent";

const articleUrl = "https://foxifile.com/articles/password-generator-without-uploading/";
const articleTitle = "Private Password Generator – Create Strong Passwords in Your Browser";
const articleDescription =
  "Create strong random passwords with a private password generator. Choose a length from 8 to 64 characters and generate passwords locally in your browser.";

const publishedAt = "2026-12-19";
const updatedAt = "2026-12-19";

export const metadata: Metadata = {
  title: `${articleTitle} | FoxiFile`,
  description: articleDescription,
  alternates: {
    canonical: "/articles/password-generator-without-uploading/",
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

export default function PasswordGeneratorArticlePage() {
  return (
    <>
      <ArticleContent slug="password-generator-without-uploading" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}