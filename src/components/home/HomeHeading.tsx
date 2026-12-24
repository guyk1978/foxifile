"use client";

import useLocalization from "@/features/localization/useLocalization";

export default function HomeHeading() {
  const { t } = useLocalization();

  return (
    <div className="ff-home-intro">
      <h1 className="ff-home-hero-title">
        {t("home.heroTitle")}
      </h1>

      <p className="ff-home-hero-description">
        {t("home.heroDescription")}
      </p>

      <h2 id="home-tool-selection-title" className="ff-home-heading">
        {t("home.chooseTool")}
      </h2>
    </div>
  );
}