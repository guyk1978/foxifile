"use client";

import type { CSSProperties, ReactNode } from "react";
import type { ToolDefinition } from "@/config/tools";
import ToolGrid from "@/components/home/ToolGrid";
import useLocalization from "@/features/localization/useLocalization";
import styles from "./RelatedToolsSection.module.css";

type RelatedToolsSectionProps = {
  items: ToolDefinition[];
  showIcons?: boolean;
  headingClassName?: string;
  titleClassName?: string;
  headingStyle?: CSSProperties;
  titleStyle?: CSSProperties;
  beforeGrid?: ReactNode;
};

export default function RelatedToolsSection(
  props: RelatedToolsSectionProps
) {
  const {
    items,
    showIcons = true,
    beforeGrid,
  } = props;

  const { t, direction } = useLocalization();

  return (
    <section className={styles.container} dir={direction}>
      <div className={styles.heading}>
        <h2 className={styles.title}>
          {t("global.moreToolsYouMightLike")}
        </h2>
      </div>

      {beforeGrid}

      <ToolGrid items={items} showIcons={showIcons} maxItems={9} />
    </section>
  );
}