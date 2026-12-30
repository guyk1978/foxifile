"use client";

import useLocalization from "@/features/localization/useLocalization";

type HomeHeadingProps = {
  showHeroContent?: boolean;
};

export default function HomeHeading({
  showHeroContent = true,
}: HomeHeadingProps) {
  const { t } = useLocalization();

  return (
    <div className={showHeroContent ? "ff-home-intro" : "ff-home-tools-heading"}>
      {showHeroContent && (
        <>
          <h1 className="ff-home-hero-title">
            {t("home.heroTitle")}
          </h1>

          <p className="ff-home-hero-description">
            {t("home.heroDescription")}
          </p>
        </>
      )}

      <h2 id="home-tool-selection-title" className="ff-home-heading">
        {t("home.chooseTool")}
      </h2>
    </div>
  );
}
