
import type { Metadata } from "next";
import ToolGrid from "@/components/home/ToolGrid";
import { pdfTools } from "@/config/tools";

export const metadata: Metadata = {
  title: "PDF Tools | FoxiFile",
  description:
    "Explore online PDF tools to compress, merge, split, convert, organize, sign, and edit PDF files.",
  alternates: {
    canonical: "/pdf-tools",
  },
  openGraph: {
    type: "website",
    siteName: "FoxiFile",
    title: "PDF Tools | FoxiFile",
    description:
      "Explore online PDF tools to compress, merge, split, convert, organize, sign, and edit PDF files.",
    url: "/pdf-tools",
  },
};

export default function PdfToolsPage() {
  return (
    <main className="ff-home-page">
      <section
        className="ff-home-panel"
        aria-labelledby="home-tool-selection-title"
      >
        <div className="taxonomy-archive-heading">
          <h1
            id="home-tool-selection-title"
            className="ff-home-heading taxonomy-archive-title"
          >
            PDF Tools
          </h1>

          <p className="taxonomy-archive-description">
            Everything you need to edit, organize, convert, and manage PDF
            files — all in one place.
          </p>
        </div>

        <ToolGrid items={pdfTools} />
      </section>
    </main>
  );
}
