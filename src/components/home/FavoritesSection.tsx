
"use client";

import { useEffect, useMemo, useState } from "react";
import useLocalization from "@/features/localization/useLocalization";
import ToolGrid from "@/components/home/ToolGrid";
import { allTools } from "@/config/tools";

const FAVORITES_KEY = "foxifile-favorites";

function readFavorites(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? "[]");

    return Array.isArray(value)
      ? value.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export default function FavoritesSection() {
  const { t } = useLocalization();
  const [favoriteSlugs, setFavoriteSlugs] = useState<string[]>([]);

  useEffect(() => {
    const updateFavorites = () => {
      setFavoriteSlugs(readFavorites());
    };

    updateFavorites();
    window.addEventListener("storage", updateFavorites);

    return () => {
      window.removeEventListener("storage", updateFavorites);
    };
  }, []);

  const favoriteTools = useMemo(
    () => allTools.filter((tool) => favoriteSlugs.includes(tool.slug)),
    [favoriteSlugs],
  );

  const hasFavorites = favoriteTools.length > 0;

  return (
    <section
      className="ff-home-panel"
      aria-labelledby="taxonomy-archive-title"
      aria-describedby={
        hasFavorites ? undefined : "taxonomy-archive-description"
      }
    >
      <div className="taxonomy-archive-heading">
        <h1
          id="taxonomy-archive-title"
          className="ff-home-heading taxonomy-archive-title"
        >
          {t("favorites.title")}
        </h1>

        {!hasFavorites && (
          <p
            id="taxonomy-archive-description"
            className="taxonomy-archive-description"
          >
            {t("favorites.empty")}
          </p>
        )}
      </div>

      {hasFavorites ? (
        <ToolGrid items={favoriteTools} showIcons />
      ) : (
        <p className="home-favorites-empty">
          {t("favorites.empty")}
        </p>
      )}
    </section>
  );
}
