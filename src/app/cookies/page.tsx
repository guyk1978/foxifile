import type { Metadata } from "next";
import LocalizedLegalPage from "@/components/layout/LocalizedLegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Information about cookies and similar technologies used by FoxiFile.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return <LocalizedLegalPage page="cookies" />;
}