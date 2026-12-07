
import type { Metadata } from "next";
import ToolGrid from "@/components/home/ToolGrid";
import { imageTools } from "@/config/tools";

export const metadata: Metadata = {
  title: "Image Tools | FoxiFile",
  description:
    "Explore image tools to compress, resize, convert, crop, upscale, and edit images.",
  alternates: {
    canonical: "/image-tools",
  },
  openGraph: {
    type: "website",
    siteName: "FoxiFile",
    title: "Image Tools | FoxiFile",
    description:
      "Explore image tools to compress, resize, convert, crop, upscale, and edit images.",
    url: "/image-tools",
  },
};

export default function ImageToolsPage() {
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
            Image Tools
          </h1>

          <p className="taxonomy-archive-description">
            Resize, crop, compress, convert, and enhance your images with
            simple browser-based tools.
          </p>
        </div>

        <ToolGrid items={imageTools} />
      </section>
    </main>
  );
}
