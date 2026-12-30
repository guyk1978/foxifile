"use client";

import type { ToolDefinition } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";
import ToolIcon from "@/components/tools/ToolIcon";
import { useGlobalToolUpload } from "@/components/tools/GlobalToolUploadProvider";

type ToolGridProps = {
  items: ToolDefinition[];
  showIcons?: boolean;
  carousel?: boolean;
  maxItems?: number;
};

export default function ToolGrid({ items, showIcons = true, carousel = false, maxItems }: ToolGridProps) {
  const { t } = useLocalization();
  const { openToolUpload } = useGlobalToolUpload();
  const allTools = Array.isArray(items) ? items : [];
  const tools =
    typeof maxItems === "number"
      ? allTools.slice(0, Math.max(0, Math.floor(maxItems)))
      : allTools;

  return (
    <div className={`ff-tool-grid${carousel ? " ff-tool-grid--carousel" : ""}`} aria-label="Available tools">
      {tools.map((tool) => {
        const nameKey = `tools.${tool.slug}.name`;
        const translatedName = t(nameKey);
        const displayName = translatedName === nameKey ? tool.name : translatedName;
        const isWide = Array.from(displayName.trim()).length > 11;

        return (
          <a
            className={`ff-tool-card${isWide ? " ff-tool-card--wide" : ""}`}
            href={`/tools/${tool.slug}`}
            key={tool.slug}
            onClick={(event) => {
              if (
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              ) {
                return;
              }

              if (openToolUpload(tool.slug)) {
                event.preventDefault();
              }
            }}
          >
            {showIcons && <ToolIcon slug={tool.slug} size={36} className="ff-tool-card-icon" />}
            <span className="ff-tool-card-name">
              {displayName}
            </span>
          </a>
        );
      })}
    </div>
  );
}