"use client";

import useLocalization from "@/features/localization/useLocalization";

export default function HomeTagline() {
  const { t } = useLocalization();

  return <>{t("home.tagline")}</>;
}