import type { Metadata } from "next";
import LocalizedLegalPage from "@/components/layout/LocalizedLegalPage";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Important information about FoxiFile tools and their results.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return <LocalizedLegalPage page="disclaimer" />;
}