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
    headingClassName,
    titleClassName,
    headingStyle,
    titleStyle,
    beforeGrid,
  } = props;

  const { t, direction } = useLocalization();

  return (
    <section className={styles.container} dir={direction}>
      <div
        className={
          headingClassName
            ? `${styles.heading} ${headingClassName}`
            : styles.heading
        }
        style={headingStyle}
      >
        <h2
          className={
            titleClassName
              ? `${styles.title} ${titleClassName}`
              : styles.title
          }
          style={titleStyle}
        >
          {t("global.moreToolsYouMightLike")}
        </h2>
      </div>

      {beforeGrid}

      <ToolGrid items={items} showIcons={showIcons} maxItems={9} />
    </section>
  );
}