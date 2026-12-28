
"use client";

import useLocalization from "@/features/localization/useLocalization";
import type { ToolCategory } from "@/config/tools";
import ToolIcon from "@/components/tools/ToolIcon";
import { getToolContent } from "@/features/localization/tool-content";

type LocalizedToolHeadingProps = {
  category: ToolCategory;
  title: string;
  description: string;
  slug: string;
};

export default function LocalizedToolHeading({
  category,
  title,
  description,
  slug,
}: LocalizedToolHeadingProps) {
  const { t, language } = useLocalization();

  const categoryLabel =
    category === "pdf"
      ? t("tool.categoryPdf")
      : category === "image"
        ? t("tool.categoryImage")
        : category === "productivity"
          ? t("tool.categoryProductivity")
          : t("tool.categoryConverter");

  const isAngleConverter = slug === "angle-converter";
  const isLengthConverter = slug === "length-converter";
  const isWeightConverter = slug === "weight-converter";
  const isTemperatureConverter = slug === "temperature-converter";
  const isAreaConverter = slug === "area-converter";
  const isDataStorageConverter = slug === "data-storage-converter";
  const isEnergyConverter = slug === "energy-converter";
  const isFrequencyConverter = slug === "frequency-converter";
  const isTorqueConverter = slug === "torque-converter";
  const isFuelConsumptionConverter = slug === "fuel-consumption-converter";
  const isPowerConverter = slug === "power-converter";
  const isPressureConverter = slug === "pressure-converter";
  const isTimeConverter = slug === "time-converter";
  const isVolumeConverter = slug === "volume-converter";
  const isStickyNotes = slug === "sticky-notes";
  const isSpeedConverter = slug === "speed-converter";

  const nameKey = `tools.${slug}.name`;
  const descriptionKey = `tools.${slug}.description`;
  const translatedTitle = t(nameKey);
  const translatedDescription = t(descriptionKey);

  const extractImagesContent =
    slug === "extract-images-from-pdf"
      ? getToolContent(language, "extract-images-from-pdf")
      : null;

  const localizedTitle =
    extractImagesContent?.title ??
    (translatedTitle === nameKey ? title : translatedTitle);

  const localizedDescription =
    extractImagesContent?.intro ??
    (translatedDescription === descriptionKey ? description : translatedDescription);

  return (
    <div className="tool-heading">
      <p className="eyebrow">{categoryLabel}</p>
      <h1 className="ff-tool-title">
        <ToolIcon slug={slug} size={34} className="ff-tool-title-icon" />
        <span className="ff-tool-title-text">
        {isStickyNotes
          ? t("stickyNotes.title")
          : isAngleConverter
          ? t("angle.title")
          : isLengthConverter
            ? t("length.title")
            : isWeightConverter
              ? t("weight.title")
            : isTemperatureConverter
              ? t("temperature.title")
              : isAreaConverter
                ? t("area.title")
                : isDataStorageConverter
                  ? t("dataStorage.title")
                  : isEnergyConverter
                    ? t("energy.title")
                    : isFrequencyConverter
                      ? t("frequency.title")
                      : isTorqueConverter
                        ? t("torque.title")
                        : isFuelConsumptionConverter
                          ? t("fuelConsumption.title")
                          : isPowerConverter
                            ? t("powerConverter.title")
                            : isPressureConverter
                              ? t("pressureConverter.title")
                              : isTimeConverter
                                ? t("timeConverter.title")
                                : isVolumeConverter
                                  ? t("volumeConverter.title")
                                  : isSpeedConverter
                                    ? t("speedConverter.title")
                            : localizedTitle}
        </span>
      </h1>
      <p>
        {isStickyNotes
          ? t("stickyNotes.description")
          : isAngleConverter
          ? t("angle.description")
          : isLengthConverter
            ? t("length.description")
            : isWeightConverter
              ? t("weight.description")
            : isTemperatureConverter
              ? t("temperature.description")
              : isAreaConverter
                ? t("area.description")
                : isDataStorageConverter
                  ? t("dataStorage.description")
                  : isEnergyConverter
                    ? t("energy.description")
                    : isFrequencyConverter
                      ? t("frequency.description")
                      : isTorqueConverter
                        ? t("torque.description")
                        : isFuelConsumptionConverter
                          ? t("fuelConsumption.description")
                          : isPowerConverter
                            ? t("powerConverter.description")
                            : isPressureConverter
                              ? t("pressureConverter.description")
                              : isTimeConverter
                                ? t("timeConverter.description")
                                : isVolumeConverter
                                  ? t("volumeConverter.description")
                                  : isSpeedConverter
                                    ? t("speedConverter.description")
                            : localizedDescription}
      </p>
    </div>
  );
}
