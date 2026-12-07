
import type { Metadata } from "next";
import LocalizedLegalPage from "@/components/layout/LocalizedLegalPage";

export const metadata: Metadata = {
  title: "About FoxiFile",
  description: "Learn about FoxiFile and its online PDF and image tools.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <LocalizedLegalPage page="about" />;
}
