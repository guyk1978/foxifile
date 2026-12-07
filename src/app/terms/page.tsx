import type { Metadata } from "next";
import LocalizedLegalPage from "@/components/layout/LocalizedLegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing access to and use of FoxiFile.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LocalizedLegalPage page="terms" />;
}