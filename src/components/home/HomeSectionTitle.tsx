"use client";

import useLocalization from "@/features/localization/useLocalization";

type HomeSectionTitleProps = {
  translationKey:
    | "home.pdfTools"
    | "home.imageTools"
    | "home.converterTools"
    | "home.productivityTools";
};

export default function HomeSectionTitle({
  translationKey,
}: HomeSectionTitleProps) {
  const { t } = useLocalization();

  return <>{t(translationKey)}</>;
}