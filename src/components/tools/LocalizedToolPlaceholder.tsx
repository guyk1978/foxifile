"use client";

import useLocalization from "@/features/localization/useLocalization";

type LocalizedToolPlaceholderProps = {
  toolName: string;
  accept: string;
};

export default function LocalizedToolPlaceholder({
  toolName,
  accept,
}: LocalizedToolPlaceholderProps) {
  const { t } = useLocalization();

  return (
    <section
      className="tool-workspace"
      aria-label={t("tool.workspaceLabel", { toolName })}
    >
      <label className="upload-area">
        <input type="file" accept={accept} />
        <span className="upload-title">{t("common.uploadFile")}</span>
        <span className="upload-note">{t("upload.selectFileHint")}</span>
      </label>
      <p className="processing-note">
        {t("tool.unavailable")} {t("tool.unavailableDetails")}
      </p>
      <button className="action-button" type="button" disabled>
        {t("common.comingSoon")}
      </button>
    </section>
  );
}