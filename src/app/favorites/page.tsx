import type { Metadata } from "next";
import FavoritesSection from "@/components/home/FavoritesSection";

export const metadata: Metadata = {
  title: "Favorites | FoxiFile",
  description: "Your saved FoxiFile tools.",
  alternates: {
    canonical: "/favorites",
  },
};

export default function FavoritesPage() {
  return (
    <main className="ff-home-page">
      <FavoritesSection />
    </main>
  );
}