
import type { Metadata } from "next";
import ToolGrid from "@/components/home/ToolGrid";
import { converterTools } from "@/config/tools";

export const metadata: Metadata = {
  title: "Converters | FoxiFile",
  description:
    "Convert video, audio, spreadsheet, data, e-book, and HTML files with FoxiFile.",
  alternates: {
    canonical: "/converters",
  },
  openGraph: {
    type: "website",
    siteName: "FoxiFile",
    title: "Converters | FoxiFile",
    description:
      "Convert video, audio, spreadsheet, data, e-book, and HTML files with FoxiFile.",
    url: "/converters",
  },
};

export default function ConvertersPage() {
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
            Converters
          </h1>

          <p className="taxonomy-archive-description">
            Convert documents and media between useful formats with
            straightforward online tools.
          </p>
        </div>

        <ToolGrid items={converterTools} />
      </section>
    </main>
  );
}
