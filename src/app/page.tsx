import type { Metadata } from "next";
import HomeToolSections from "@/components/home/HomeToolSections";
import HomeHeading from "@/components/home/HomeHeading";
import HomeHero from "@/components/home/HomeHero";

export const metadata: Metadata = {
  title: "FoxiFile - File tools, made simple",
  description:
    "Simple online tools for working with PDF files, images, and documents.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "FoxiFile",
    title: "FoxiFile - File tools, made simple",
    description:
      "Simple online tools for working with PDF files, images, and documents.",
    url: "/",
  },
};

export default function Home() {
  return (
    <>
      <HomeHero />
      <main className="ff-home-page">
        <section
          className="ff-home-panel"
          aria-labelledby="home-tool-selection-title"
        >
          <HomeHeading showHeroContent={false} />
          <HomeToolSections />
        </section>
      </main>
    </>
  );
}
