"use client";

import { useEffect, useMemo, useState } from "react";
import useLocalization from "@/features/localization/useLocalization";
import ToolGrid from "@/components/home/ToolGrid";
import { allTools } from "@/config/tools";

const RECENTLY_USED_KEY = "foxifile-recently-used";
const RECENTLY_USED_EVENT = "foxifile-recently-used-update";

type RecentlyUsedSectionProps = {
  open: boolean;
  onToggle: () => void;
};

function readRecentlyUsed(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(RECENTLY_USED_KEY) ?? "[]");

    if (!Array.isArray(value)) {
      return [];
    }

    return [...new Set(
      value.filter((item): item is string => typeof item === "string"),
    )].slice(0, 12);
  } catch {
    return [];
  }
}

export default function RecentlyUsedSection({
  open,
  onToggle,
}: RecentlyUsedSectionProps) {
  const { t } = useLocalization();
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);

  useEffect(() => {
    const updateRecentlyUsed = () => {
      setRecentSlugs(readRecentlyUsed());
    };

    updateRecentlyUsed();

    window.addEventListener("storage", updateRecentlyUsed);
    window.addEventListener(RECENTLY_USED_EVENT, updateRecentlyUsed);

    return () => {
      window.removeEventListener("storage", updateRecentlyUsed);
      window.removeEventListener(RECENTLY_USED_EVENT, updateRecentlyUsed);
    };
  }, []);

  const recentTools = useMemo(() => {
    const toolsBySlug = new Map(allTools.map((tool) => [tool.slug, tool]));

    return recentSlugs.flatMap((slug) => {
      const tool = toolsBySlug.get(slug);
      return tool ? [tool] : [];
    });
  }, [recentSlugs]);

  if (recentTools.length === 0) {
    return null;
  }

  return (
    <section
      className="home-tool-section home-recently-used-section home-accordion-section"
      aria-labelledby="home-recently-used-title"
    >
      <h2 id="home-recently-used-title" className="home-accordion-heading">
        <button
          type="button"
          className="home-accordion-trigger"
        id="home-recently-used-trigger"
          aria-expanded={open}
          aria-controls="home-recently-used-panel"
          onClick={onToggle}
        >
          <span className="home-accordion-label">{t("recent.title")}</span>
          <svg
            className={`home-accordion-arrow${open ? " is-open" : ""}`}
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </h2>

      <div
        id="home-recently-used-panel"
        className={`home-accordion-panel${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="home-accordion-panel-inner">
          <ToolGrid items={recentTools} showIcons carousel />
        </div>
      </div>
    </section>
  );
}