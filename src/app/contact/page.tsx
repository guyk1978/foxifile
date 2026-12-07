import type { Metadata } from "next";
import LocalizedLegalPage from "@/components/layout/LocalizedLegalPage";

export const metadata: Metadata = {
  title: "Contact FoxiFile",
  description: "Contact the FoxiFile website operator.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <LocalizedLegalPage page="contact" />;
}