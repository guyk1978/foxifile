"use client";

import Link from "next/link";
import ToolGrid from "@/components/home/ToolGrid";
import { allTools, getCategoryUrl } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";

const sections = [
  {
    category: "pdf",
    titleKey: "home.pdfTools",
    archiveCategory: "PDF Tools",
  },
  {
    category: "image",
    titleKey: "home.imageTools",
    archiveCategory: "Image Tools",
  },
  {
    category: "converter",
    titleKey: "home.converterTools",
    archiveCategory: "Converters",
  },
  {
    category: "productivity",
    titleKey: "home.productivityTools",
    archiveCategory: "Productivity Tools",
  },
] as const;

export default function HomeToolSections() {
  const { t } = useLocalization();

  return (
    <div className="ff-home-tool-sections">
      {sections.map((section) => {
        const items = allTools.filter(
          (tool) => tool.category === section.category
        );

        if (items.length === 0) {
          return null;
        }

        const headingId = `home-${section.category}-tools-title`;

        return (
          <section
            className="ff-home-category"
            key={section.category}
            aria-labelledby={headingId}
          >
            <div className="ff-home-category-header">
              <h2 id={headingId} className="ff-home-category-title">
                {t(section.titleKey)}
              </h2>

              <Link
                className={`ff-home-category-link${items.length > 9 ? " ff-home-category-link--pulse" : ""}`}
                href={getCategoryUrl(section.archiveCategory)}
              >
                {t("home.showAllTools")}
              </Link>
            </div>

            <ToolGrid items={items} maxItems={9} />
          </section>
        );
      })}
    </div>
  );
}