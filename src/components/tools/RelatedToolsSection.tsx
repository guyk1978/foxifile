
"use client";

import type { CSSProperties, ReactNode } from "react";
import type { ToolDefinition } from "@/config/tools";
import ToolGrid from "@/components/home/ToolGrid";
import useLocalization from "@/features/localization/useLocalization";

type RelatedToolsSectionProps = {
  items: ToolDefinition[];
  showIcons?: boolean;
  headingClassName?: string;
  titleClassName?: string;
  headingStyle?: CSSProperties;
  titleStyle?: CSSProperties;
  beforeGrid?: ReactNode;
};

export default function RelatedToolsSection({
  items,
  showIcons = true,
  headingClassName,
  titleClassName,
  headingStyle,
  titleStyle,
  beforeGrid,
}: RelatedToolsSectionProps) {
  const { t } = useLocalization();

  return (
    <>
      <div className={headingClassName} style={headingStyle}>
        <h2 className={titleClassName} style={titleStyle}>
          {t("global.moreToolsYouMightLike")}
        </h2>
      </div>

      {beforeGrid}

      <ToolGrid items={items} showIcons={showIcons} maxItems={9} />
    </>
  );
}
