
"use client";

import { useEffect, useRef, useState } from "react";
import useLocalization from "@/features/localization/useLocalization";
import UploadedFileName from "@/components/UploadedFileName";
import type {
  ChangeEventHandler,
  ReactNode,
  RefObject,
} from "react";

type UploadSourceMenuProps = {
  inputRef: RefObject<HTMLInputElement | null>;
  onChange: ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  showTrigger?: boolean;
  showHelper?: boolean;
  helperText?: string;
  accept?: string;
  multiple?: boolean;
  triggerLabel?: string;
  triggerFileName?: string;
  icon?: ReactNode;
  emptyState?: boolean;
  instructionText?: string;
};

const futureSources = [
  { label: "Google Drive", key: "upload.googleDrive" },
  { label: "Dropbox", key: "upload.dropbox" },
  { label: "OneDrive", key: "upload.oneDrive" },
  { label: "From URL", key: "upload.fromUrl" },
] as const;

const instructionTranslationKeys: Record<string, string> = {
  "Drag and drop your CSV files here": "upload.dropCsvFiles",
  "Drag and drop your EPUB files here": "upload.dropEpubFiles",
  "Drag and drop your Excel files here": "upload.dropExcelFiles",
  "Drag and drop your M4A audio files here": "upload.dropAudioFiles",
  "Drag and drop your MOV video files here": "upload.dropVideoFiles",
  "Drag and drop your MP4 video files here": "upload.dropVideoFiles",
  "Drag and drop your WAV audio files here": "upload.dropAudioFiles",
  "Drag and drop your images here": "upload.dropImages",
  "Drag and drop your image files here": "upload.dropImages",
  "Drag and drop your PDF files here": "upload.dropPdfFiles",
  "Drag and drop your PDF file here": "upload.dropPdfFile",
  "Drag and drop your PDF here": "upload.dropPdfFile",
  "Drag and drop your Word documents here": "upload.dropWordDocuments",
};

export default function UploadSourceMenu({
  inputRef,
  onChange,
  disabled = false,
  showTrigger = true,
  showHelper = showTrigger,
  accept = "image/*,.heic,.heif",
  multiple = false,
  triggerLabel,
  triggerFileName,
  icon,
  emptyState = false,
  instructionText,
}: UploadSourceMenuProps) {
  const { t } = useLocalization();

  const resolvedHelperText = t("upload.privacy");

  const triggerTranslationKeys: Record<string, string> = {
    "Upload images": "upload.uploadImages",
    "Upload image files": "upload.uploadImages",
    "Loading images...": "upload.loadingImages",
    "Upload HEIC images": "upload.uploadHeicImages",
    "Upload CSV files": "upload.uploadCsvFiles",
    "Add more CSV files": "upload.addMoreCsvFiles",
    "Upload PDF": "upload.uploadPdf",
    "Upload a PDF": "upload.uploadPdf",
    "Upload PDF files": "upload.uploadPdfFiles",
    "Replace PDF": "upload.replacePdf",
    "Loading PDF...": "upload.loadingPdf",
    "Reading PDF...": "upload.readingPdf",
    "Upload Original PDF": "upload.uploadOriginalPdf",
    "Upload Updated PDF": "upload.uploadUpdatedPdf",
    "Upload Word files": "upload.uploadWordFiles",
    "Upload M4A audio files": "upload.uploadM4aAudioFiles",
    "Upload WAV audio files": "upload.uploadWavAudioFiles",
    "Upload MOV videos": "upload.uploadMovVideos",
    "Upload MP4 videos": "upload.uploadMp4Videos",
  };

  const resolvedTriggerLabel = triggerLabel
    ? triggerTranslationKeys[triggerLabel]
      ? t(triggerTranslationKeys[triggerLabel])
      : triggerLabel
    : t("common.uploadFile");

  const resolvedInstructionText = instructionText
    ? instructionTranslationKeys[instructionText]
      ? t(instructionTranslationKeys[instructionText])
      : instructionText
    : undefined;

  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function openComputerPicker() {
    setIsOpen(false);
    inputRef.current?.click();
  }

  return (
    <div
      className={`upload-source-menu${emptyState ? " upload-source-menu--empty-state" : ""}`}
      ref={menuRef}
    >
      <input
        ref={inputRef}
        className="upload-source-input"
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={onChange}
        disabled={disabled}
        tabIndex={-1}
        aria-hidden="true"
      />

      {showTrigger && (
        <>
          <div className="upload-source-cloud" aria-hidden="true">
            {icon ? (
              icon
            ) : (
              <svg
                viewBox="0 0 24 24"
                focusable="false"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.25"
                  d="M12 3v13m0 0l-4-4m4 4l4-4M4.5 16.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h15c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5h-1.5"
                />
              </svg>
            )}
          </div>

          {resolvedInstructionText && (
            <div className="upload-source-copy">
              <p className="upload-source-instruction">
                {resolvedInstructionText}
              </p>

              {showHelper && resolvedHelperText && (
                <p className="upload-source-helper">
                  <svg
                    className="lock-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  <span>{resolvedHelperText}</span>
                </p>
              )}
            </div>
          )}

          <div className="upload-source-control">
            <button
              type="button"
              className="upload-source-primary"
              onClick={() => setIsOpen((current) => !current)}
              disabled={disabled}
              aria-haspopup="menu"
              aria-expanded={isOpen}
              title={triggerFileName || resolvedTriggerLabel}
              aria-label={
                triggerFileName
                  ? `${triggerFileName}. ${t("upload.options")}`
                  : resolvedTriggerLabel
              }
            >
              {triggerFileName ? (
                <UploadedFileName
                  value={triggerFileName}
                  focusable={false}
                />
              ) : (
                <span>{resolvedTriggerLabel}</span>
              )}

              <span
                className="upload-source-chevron"
                aria-hidden="true"
              >
                <svg viewBox="0 0 16 16" focusable="false">
                  <path d="m4 6 4 4 4-4" />
                </svg>
              </span>
            </button>

            {isOpen && (
              <div className="upload-source-dropdown" role="menu">
                <button
                  type="button"
                  className="upload-source-option"
                  role="menuitem"
                  onClick={openComputerPicker}
                  disabled={disabled}
                >
                  {t("upload.fromComputer")}
                </button>

                <div className="upload-source-divider" />

                {futureSources.map((source) => (
                  <button
                    key={source.key}
                    type="button"
                    className="upload-source-option is-unavailable"
                    role="menuitem"
                    disabled
                    aria-disabled="true"
                  >
                    <span>{t(source.key)}</span>
                    <span className="upload-source-coming-soon">
                      {t("common.comingSoon")}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {!instructionText && !emptyState && showHelper && resolvedHelperText && (
        <p className="upload-source-helper">
          <svg
            className="lock-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          <span>{resolvedHelperText}</span>
        </p>
      )}
    </div>
  );
}
