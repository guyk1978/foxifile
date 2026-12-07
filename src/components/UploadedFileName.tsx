import type { CSSProperties } from "react";

type UploadedFileNameProps = {
  value: string;
  maxWidth?: CSSProperties["maxWidth"];
  focusable?: boolean;
};

export default function UploadedFileName({
  value,
  maxWidth,
  focusable = true,
}: UploadedFileNameProps) {
  const characters = Array.from(value);

  const desktopValue =
    characters.length > 25
      ? `${characters.slice(0, 24).join("")}…`
      : value;

  const mobileValue =
    characters.length > 12
      ? `${characters.slice(0, 11).join("")}…`
      : value;

  return (
    <span
      className="uploaded-file-name"
      data-full-text={value}
      title={value}
      aria-label={value}
      tabIndex={focusable ? 0 : undefined}
      style={{ maxWidth }}
    >
      <span className="uploaded-file-name__desktop">{desktopValue}</span>
      <span className="uploaded-file-name__mobile">{mobileValue}</span>
    </span>
  );
}