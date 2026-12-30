"use client";

import useLocalization from "@/features/localization/useLocalization";

export default function HomeHero() {
  const { t } = useLocalization();

  return (
    <section className="ff-home-hero-banner">
      <h1 className="ff-home-hero-title">
        {t("home.heroTitle")}
      </h1>

      <p className="ff-home-hero-description">
        {t("home.heroDescription")}
      </p>
    </section>
  );
}
