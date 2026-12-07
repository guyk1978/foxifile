import { notFound } from "next/navigation";
import PdfProtectionLabWorkspace from "@/features/pdf-protection-lab/PdfProtectionLabWorkspace";

export const metadata = {
  title: "PDF Protection Lab",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PdfProtectionLabPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return <PdfProtectionLabWorkspace />;
}
