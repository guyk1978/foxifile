"use client";

import useLocalization from "@/features/localization/useLocalization";

export default function HomeHeading() {
  const { t } = useLocalization();

  return (
    <h1 id="home-tool-selection-title" className="ff-home-heading">
      {t("home.chooseTool")}
    </h1>
  );
}