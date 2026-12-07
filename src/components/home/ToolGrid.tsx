
"use client";

import type { ToolDefinition } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";

type ToolGridProps = {
  items: ToolDefinition[];
  showIcons?: boolean;
  carousel?: boolean;
};

export default function ToolGrid({ items }: ToolGridProps) {
  const { t } = useLocalization();
  const tools = Array.isArray(items) ? items : [];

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
