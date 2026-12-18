import type { Metadata } from "next";
import ArticlesArchive from "@/components/articles/ArticlesArchive";

export const metadata: Metadata = {
  title: "Articles | FoxiFile",
  description:
    "Practical guides, helpful explanations, and troubleshooting tips from FoxiFile.",
  alternates: {
    canonical: "/articles/",
  },
  openGraph: {
    type: "website",
    title: "Articles | FoxiFile",
    description:
      "Practical guides, helpful explanations, and troubleshooting tips from FoxiFile.",
    url: "https://foxifile.com/articles/",
  },
};

export default function ArticlesPage() {
  return <ArticlesArchive />;
}