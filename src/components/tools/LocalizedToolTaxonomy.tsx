"use client";

import { getCategoryUrl, getTagUrl } from "@/config/tools";
import {
  translateCategory,
  translateTag,
} from "@/features/localization/tool-taxonomy";
import useLocalization from "@/features/localization/useLocalization";

type LocalizedToolTaxonomyProps = {
  categories?: string[];
  tags?: string[];
};

export default function LocalizedToolTaxonomy({
  categories,
  tags,
}: LocalizedToolTaxonomyProps) {
  const { language, t } = useLocalization();

  if ((!categories || categories.length === 0) && (!tags || tags.length === 0)) {
    return null;
  }

  return (
    <div className="taxonomy-metadata">
      {categories && categories.length > 0 && (
        <div className="taxonomy-group taxonomy-group--categories">
          <span className="taxonomy-label">{t("tool.categories")}</span>
          <div className="taxonomy-items">
            {categories.map((category) => (
              <a
                key={category}
                href={getCategoryUrl(category)}
                className="taxonomy-chip taxonomy-chip--category"
              >
                {translateCategory(category, language)}
              </a>
            ))}
          </div>
        </div>
      )}

      {tags && tags.length > 0 && (
        <div className="taxonomy-group taxonomy-group--tags">
          <span className="taxonomy-label">{t("tool.tags")}</span>
          <div className="taxonomy-items">
            {tags.map((tag) => (
              <a
                key={tag}
                href={getTagUrl(tag)}
                className="taxonomy-chip taxonomy-chip--tag"
              >
                {translateTag(tag, language)}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}