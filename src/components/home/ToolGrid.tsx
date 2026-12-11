
"use client";

import type { ToolDefinition } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";

type ToolGridProps = {
  items: ToolDefinition[];
  showIcons?: boolean;
  carousel?: boolean;
  maxItems?: number;
};

export default function ToolGrid({ items, maxItems }: ToolGridProps) {
  const { t } = useLocalization();
  const allTools = Array.isArray(items) ? items : [];
  const tools =
    typeof maxItems === "number"
      ? allTools.slice(0, Math.max(0, Math.floor(maxItems)))
      : allTools;

  return (
    <div className="ff-tool-grid" aria-label="Available tools">
      {tools.map((tool) => {
        const nameKey = `tools.${tool.slug}.name`;
        const translatedName = t(nameKey);

        return (
          <a
            className="ff-tool-card"
            href={`/tools/${tool.slug}`}
            key={tool.slug}
          >
            {translatedName === nameKey ? tool.name : translatedName}
          </a>
        );
      })}
    </div>
  );
}
