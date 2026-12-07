import type { Metadata } from "next";
import LocalizedLegalPage from "@/components/layout/LocalizedLegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how FoxiFile handles personal information and privacy.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LocalizedLegalPage page="privacy" />;
}