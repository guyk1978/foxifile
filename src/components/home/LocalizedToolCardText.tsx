"use client";

import useLocalization from "@/features/localization/useLocalization";

type LocalizedToolCardTextProps = {
  slug: string;
  name: string;
  description: string;
};

export default function LocalizedToolCardText({
  slug,
  name,
  description,
}: LocalizedToolCardTextProps) {
  const { t } = useLocalization();
  const nameKey = `tools.${slug}.name`;
  const descriptionKey = `tools.${slug}.description`;
  const translatedName = t(nameKey);
  const translatedDescription = t(descriptionKey);

  return (
    <>
      <span style={{ fontWeight: 700, fontSize: "1.1rem", lineHeight: 1.3 }}>
        {translatedName === nameKey ? name : translatedName}
      </span>
      <span
        style={{
          fontSize: "0.9rem",
          lineHeight: 1.4,
          opacity: 0.85,
          fontWeight: 500,
        }}
      >
        {translatedDescription === descriptionKey
          ? description
          : translatedDescription}
      </span>
    </>
  );
}