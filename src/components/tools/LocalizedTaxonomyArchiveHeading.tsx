
"use client";

import {
  translateCategory,
  translateTag,
} from "@/features/localization/tool-taxonomy";
import useLocalization from "@/features/localization/useLocalization";

type LocalizedTaxonomyArchiveHeadingProps = {
  type: "category" | "tag";
  value: string;
};

export default function LocalizedTaxonomyArchiveHeading({
  type,
  value,
}: LocalizedTaxonomyArchiveHeadingProps) {
  const { language, t } = useLocalization();

  const displayValue =
    type === "category"
      ? translateCategory(value, language)
      : translateTag(value, language);

  const title =
    type === "category"
      ? `${t("taxonomyArchive.categoryPrefix")} ${displayValue}`
      : `${t("taxonomyArchive.tagPrefix")} ${displayValue}`;

  const description =
    type === "category"
      ? t("taxonomyArchive.categoryDescription")
      : t("taxonomyArchive.tagDescription");

  return (
    <div className="taxonomy-archive-heading">
      <h1
        id="taxonomy-archive-title"
        className="ff-home-heading taxonomy-archive-title"
      >
        {title}
      </h1>

      <p
        id="taxonomy-archive-description"
        className="taxonomy-archive-description"
      >
        {description}
      </p>
    </div>
  );
}
