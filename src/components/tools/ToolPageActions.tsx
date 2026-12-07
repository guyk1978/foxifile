"use client";

import { useEffect, useState } from "react";
import useLocalization from "@/features/localization/useLocalization";

const FAVORITES_KEY = "foxifile-favorites";
const RECENTLY_USED_KEY = "foxifile-recently-used";
const RECENTLY_USED_EVENT = "foxifile-recently-used-update";

type ToolPageActionsProps = {
  slug: string;
  toolName: string;
};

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

export default function ToolPageActions({
  slug,
  toolName,
}: ToolPageActionsProps) {
  const { t } = useLocalization();
  const [isFavorite, setIsFavorite] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    setIsFavorite(readFavorites().includes(slug));
    setStatus("");
  }, [slug]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(RECENTLY_USED_KEY) ?? "[]");
      const previous = Array.isArray(stored)
        ? stored.filter((item): item is string => typeof item === "string")
        : [];

      const next = [
        slug,
        ...previous.filter((item) => item !== slug),
      ]
        .filter((item, index, items) => items.indexOf(item) === index)
        .slice(0, 12);

      localStorage.setItem(RECENTLY_USED_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(RECENTLY_USED_EVENT));
    } catch {
      // Recently used history is optional and must not interrupt the tool.
    }
  }, [slug]);

  function toggleFavorite() {
    try {
      const favorites = readFavorites();
      const nextFavorites = isFavorite
        ? favorites.filter((item) => item !== slug)
        : [...new Set([...favorites, slug])];

      localStorage.setItem(FAVORITES_KEY, JSON.stringify(nextFavorites));
      setIsFavorite(!isFavorite);
      setStatus(isFavorite ? t("actions.favoriteRemoved") : t("actions.favoriteAdded"));
    } catch {
      setStatus(t("actions.favoriteError"));
    }
  }

  async function shareTool() {
    const url = window.location.href;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${toolName} | FoxiFile`,
          text: t("actions.tryTool", { toolName }),
          url,
        });
        setStatus("");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus(t("actions.linkCopied"));
    } catch {
      window.prompt(t("actions.copyToolLink"), url);
      setStatus(t("actions.copyToolLink"));
    }
  }

  return (
    <div className="tool-page-actions">
      <button
        className={`tool-page-action tool-favorite-button${isFavorite ? " is-favorite" : ""}`}
        type="button"
        onClick={toggleFavorite}
        aria-label={isFavorite ? t("actions.removeFavoriteLabel", { toolName }) : t("actions.addFavoriteLabel", { toolName })}
        aria-pressed={isFavorite}
        title={isFavorite ? t("actions.removeFavorite") : t("actions.addFavorite")}
      >
        <svg
  className="tool-favorite-icon"
  width="21"
  height="21"
  viewBox="0 0 24 24"
  fill={isFavorite ? "currentColor" : "none"}
  stroke="currentColor"
  strokeWidth="1.8"
  strokeLinecap="round"
  strokeLinejoin="round"
  aria-hidden="true"
>
  <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.9l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
</svg>
      </button>

      <button
        className="tool-page-action tool-share-button"
        type="button"
        onClick={shareTool}
        aria-label={t("actions.shareToolLabel", { toolName })}
        title={t("actions.shareTool")}
      >
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" />
        </svg>
        <span>{t("actions.share")}</span>
      </button>

      <span className="tool-page-action-status" role="status" aria-live="polite">
        {status}
      </span>
    </div>
  );
}