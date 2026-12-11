"use client";

import { useMemo, useState } from "react";
import type { ToolDefinition } from "@/config/tools";
import ToolGrid from "@/components/home/ToolGrid";
import LocalizedTaxonomyArchiveHeading from "@/components/tools/LocalizedTaxonomyArchiveHeading";
import useLocalization from "@/features/localization/useLocalization";

type CategoryToolGridProps = {
  items: ToolDefinition[];
  categoryName: string;
};

export default function CategoryToolGrid({
  items,
  categoryName,
}: CategoryToolGridProps) {
  const { language, t } = useLocalization();
  const [isSorted, setIsSorted] = useState(false);

  const collator = useMemo(
    () =>
      new Intl.Collator(language, {
        sensitivity: "base",
        numeric: true,
      }),
    [language]
  );

  const displayedItems = useMemo(() => {
    if (!isSorted) {
      return items;
    }

    const getLocalizedName = (tool: ToolDefinition) => {
      const key = `tools.${tool.slug}.name`;
      const translated = t(key);
      return translated === key ? tool.name : translated;
    };

    return [...items].sort((a, b) =>
      collator.compare(getLocalizedName(a), getLocalizedName(b))
    );
  }, [items, isSorted, collator, t]);

  return (
    <>
      <div className="ff-category-tools-header">
        <div className="ff-category-tools-heading">
          <LocalizedTaxonomyArchiveHeading
            type="category"
            value={categoryName}
          />
        </div>

        <button
          type="button"
          className="ff-category-sort-button"
          onClick={() => setIsSorted((current) => !current)}
          aria-pressed={isSorted}
        >
          {t(
            isSorted
              ? "taxonomyArchive.restoreOrder"
              : "taxonomyArchive.sortAlphabetically"
          )}
        </button>
      </div>

      <ToolGrid items={displayedItems} />
    </>
  );
}