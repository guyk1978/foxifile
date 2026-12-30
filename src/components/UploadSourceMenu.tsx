
"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { createPortal } from "react-dom";
import useLocalization from "@/features/localization/useLocalization";
import UploadedFileName from "@/components/UploadedFileName";
import {
  openGoogleDrivePicker,
  prepareGoogleDrivePicker,
} from "@/lib/google-drive";
import {
  openDropboxChooser,
  prepareDropboxChooser,
} from "@/lib/dropbox";
import type {
  ChangeEventHandler,
  FormEvent,
  ReactNode,
  RefObject,
} from "react";
import { downloadFileFromUrl, UrlFileError } from "@/lib/url-file";

type UploadSourceMenuProps = {
  inputRef: RefObject<HTMLInputElement | null>;
  openMenuRef?: RefObject<(() => void) | null>;
  menuAnchorRef?: RefObject<HTMLElement | null>;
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
  openMenuRef,
  menuAnchorRef,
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
  const [isToolbarOpen, setIsToolbarOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const localInputRef = useRef<HTMLInputElement>(null);
  const [menuPosition, setMenuPosition] = useState<
    { mobile: true } | { mobile: false; top: number; left: number } | null
  >(null);

  useImperativeHandle(openMenuRef, () => () => {
    if (!disabled) {
      setIsToolbarOpen(true);
      setIsOpen(true);
    }
  }, [disabled]);
  const [googleDriveStatus, setGoogleDriveStatus] = useState<
    "loading" | "ready" | "error"
  >("loading");
  const [googleDriveLoading, setGoogleDriveLoading] = useState(false);
  const [dropboxStatus, setDropboxStatus] = useState<
    "loading" | "ready" | "error"
  >("loading");
  const [dropboxLoading, setDropboxLoading] = useState(false);
  const [showUrlForm, setShowUrlForm] = useState(false);
  const [urlValue, setUrlValue] = useState("");
  const [urlLoading, setUrlLoading] = useState(false);
  const [urlError, setUrlError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    let active = true;
    setGoogleDriveStatus("loading");

    void prepareGoogleDrivePicker()
      .then(() => {
        if (active) setGoogleDriveStatus("ready");
      })
      .catch(() => {
        if (active) setGoogleDriveStatus("error");
      });

    return () => {
      active = false;
    };
  }, [isOpen]);
  useEffect(() => {
    if (!isOpen) return;

    let active = true;
    setDropboxStatus("loading");

    void prepareDropboxChooser()
      .then(() => {
        if (active) setDropboxStatus("ready");
      })
      .catch(() => {
        if (active) setDropboxStatus("error");
      });

    return () => {
      active = false;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setMenuPosition(null);
      return;
    }

    function updateMenuPosition() {
      if (window.innerWidth <= 680) {
        setMenuPosition({ mobile: true });
        return;
      }

      const anchor = isToolbarOpen
        ? menuAnchorRef?.current
        : triggerRef.current;

      const activeAnchor = anchor ?? menuRef.current;

      if (!activeAnchor) {
        setMenuPosition({ mobile: true });
        return;
      }

      const rect = activeAnchor.getBoundingClientRect();
      const width = Math.min(280, window.innerWidth - 24);
      const direction = window.getComputedStyle(activeAnchor).direction;

      const desiredLeft =
        direction === "rtl" ? rect.right - width : rect.left;

      const maxLeft = Math.max(12, window.innerWidth - width - 12);
      const left = Math.max(12, Math.min(desiredLeft, maxLeft));

      const dropdownHeight =
        dropdownRef.current?.getBoundingClientRect().height ?? 360;

      const preferredTop = rect.bottom + 7;
      const availableBottom = window.innerHeight - 12;

      const top =
        preferredTop + dropdownHeight <= availableBottom
          ? preferredTop
          : Math.max(12, rect.top - dropdownHeight - 7);

      setMenuPosition({
        mobile: false,
        top,
        left,
      });
    }

    updateMenuPosition();

    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);

    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [isOpen, isToolbarOpen, menuAnchorRef]);
  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target) &&
        !dropdownRef.current?.contains(event.target) &&
        !menuAnchorRef?.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (showUrlForm) {
          setShowUrlForm(false);
          setUrlError("");
        } else {
          setIsOpen(false);
        }
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, showUrlForm, menuAnchorRef]);

  const setFileInputRef = (element: HTMLInputElement | null) => {
    localInputRef.current = element;
    inputRef.current = element;
  };

  function retryGoogleDrivePreparation() {
    setGoogleDriveStatus("loading");

    void prepareGoogleDrivePicker()
      .then(() => setGoogleDriveStatus("ready"))
      .catch(() => setGoogleDriveStatus("error"));
  }

  async function openGoogleDrive() {
    if (googleDriveStatus !== "ready" || googleDriveLoading) return;

    setGoogleDriveLoading(true);

    try {
      const files = await openGoogleDrivePicker({ accept, multiple });

      if (files.length === 0) return;

      const input = localInputRef.current;
      if (!input) {
        throw new Error("The upload input is unavailable.");
      }

      const transfer = new DataTransfer();
      files.forEach((file) => transfer.items.add(file));

      input.value = "";
      input.files = transfer.files;
      input.dispatchEvent(new Event("change", { bubbles: true }));

      setIsOpen(false);
    } catch {
      setGoogleDriveStatus("error");
    } finally {
      setGoogleDriveLoading(false);
    }
  }

  function handleGoogleDriveClick() {
    if (googleDriveLoading || googleDriveStatus === "loading") return;

    if (googleDriveStatus !== "ready") {
      retryGoogleDrivePreparation();
      return;
    }

    void openGoogleDrive();
  }

  function retryDropboxPreparation() {
    setDropboxStatus("loading");

    void prepareDropboxChooser()
      .then(() => setDropboxStatus("ready"))
      .catch(() => setDropboxStatus("error"));
  }

  function handleDropboxClick() {
    if (dropboxLoading || dropboxStatus === "loading") return;

    if (dropboxStatus !== "ready") {
      retryDropboxPreparation();
      return;
    }

    setDropboxLoading(true);

    void openDropboxChooser({ accept, multiple })
      .then((files) => {
        if (files.length === 0) return;

        const input = localInputRef.current;
        if (!input) {
          throw new Error("The upload input is unavailable.");
        }

        const transfer = new DataTransfer();
        files.forEach((file) => transfer.items.add(file));

        input.value = "";
        input.files = transfer.files;
        input.dispatchEvent(new Event("change", { bubbles: true }));

        setIsOpen(false);
      })
      .catch(() => {
        setDropboxStatus("error");
      })
      .finally(() => {
        setDropboxLoading(false);
      });
  }

  async function handleUrlSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (urlLoading || disabled) return;

    setUrlLoading(true);
    setUrlError("");

    try {
      const file = await downloadFileFromUrl(urlValue, accept);

      const input = localInputRef.current;
      if (!input) {
        throw new Error("The upload input is unavailable.");
      }

      const transfer = new DataTransfer();
      transfer.items.add(file);

      input.value = "";
      input.files = transfer.files;
      input.dispatchEvent(new Event("change", { bubbles: true }));

      setUrlValue("");
      setShowUrlForm(false);
      setIsOpen(false);
    } catch (error) {
      if (error instanceof UrlFileError) {
        const errorKeys: Record<string, string> = {
          invalidUrl: "upload.urlInvalid",
          cors: "upload.urlCors",
          tooLarge: "upload.urlTooLarge",
          unsupportedType: "upload.urlUnsupported",
          failed: "upload.urlFailed",
        };

        setUrlError(t(errorKeys[error.code] || "upload.urlFailed"));
      } else {
        setUrlError(t("upload.urlFailed"));
      }
    } finally {
      setUrlLoading(false);
    }
  }

  function openComputerPicker() {
    setIsOpen(false);
    localInputRef.current?.click();
  }

  return (
    <div
      className={`upload-source-menu${emptyState ? " upload-source-menu--empty-state" : ""}`}
      ref={menuRef}
    >
      <input
        ref={setFileInputRef}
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

        </>
      )}

      <div className="upload-source-control">
        {showTrigger && (
          <button
              type="button"
              className="upload-source-primary"
              ref={triggerRef}
              onClick={() => {
    setIsToolbarOpen(false);
    setIsOpen((current) => !current);
  }}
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
        )}

        {isOpen && (() => {
          const dropdown = (
            <div
              className="upload-source-modal-backdrop"
              onClick={() => setIsOpen(false)}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  event.preventDefault();
                }
              }}
            >
              <div
                ref={dropdownRef}
                className="upload-source-dropdown upload-source-modal"
                role="dialog"
                aria-modal="true"
                aria-label={t("upload.options")}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="upload-source-modal-header">
                  <h2>{t("upload.options")}</h2>
                  <button
                    type="button"
                    className="upload-source-modal-close"
                    onClick={() => {
                      setIsOpen(false);
                      setShowUrlForm(false);
                      setUrlError("");
                    }}
                    aria-label={t("common.cancel")}
                    title={t("common.cancel")}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="m18 6-12 12M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="upload-source-modal-grid">
                <button
                  type="button"
                  className="upload-source-option"
                  onClick={openComputerPicker}
                  disabled={disabled}
                >
                  <span className="upload-source-option-label">
                    <svg
                      className="upload-source-option-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <rect x="3" y="4" width="18" height="13" rx="2"
                        stroke="#4285F4" strokeWidth="1.8" />
                      <path d="M8 21h8M12 17v4"
                        stroke="#64748B" strokeWidth="1.8"
                        strokeLinecap="round" />
                      <path d="M7 8h4"
                        stroke="#34A853" strokeWidth="1.8"
                        strokeLinecap="round" />
                    </svg>
                    <span>{t("upload.fromComputer")}</span>
                  </span>
                </button>

                <div className="upload-source-divider" />

                <button
                  type="button"
                  className="upload-source-option"
                  onClick={handleGoogleDriveClick}
                  disabled={
                    disabled ||
                    googleDriveLoading ||
                    googleDriveStatus === "loading"
                  }
                >
                  <span className="upload-source-option-label">
                    <svg
                      className="upload-source-option-icon"
                      viewBox="0 0 32 30"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M10 3h6l-10 18H0z" fill="#00832D" />
                      <path d="M16 3h6l10 18h-6z" fill="#FFBA00" />
                      <path d="M6 21h26l-3.3 6H9.3z" fill="#0066DA" />
                    </svg>
                    <span>
                      {googleDriveLoading
                        ? t("upload.googleDriveLoading")
                        : googleDriveStatus === "loading"
                          ? t("upload.googleDrivePreparing")
                          : t("upload.googleDrive")}
                    </span>
                  </span>
                  {(googleDriveStatus === "loading" || googleDriveLoading) && (
                    <span className="upload-source-coming-soon">
                      {t("upload.googleDrivePreparing")}
                    </span>
                  )}
                </button>

                {googleDriveStatus === "error" && (
                  <p className="upload-source-helper" role="alert">
                    {t("upload.googleDriveError")}
                  </p>
                )}

                <button
                  type="button"
                  className="upload-source-option"
                  onClick={handleDropboxClick}
                  disabled={
                    disabled ||
                    dropboxLoading ||
                    dropboxStatus === "loading"
                  }
                >
                  <span className="upload-source-option-label">
                    <svg
                      className="upload-source-option-icon"
                      viewBox="0 0 32 30"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M10 2 16 8 10 14 4 8z" fill="#0061FF" />
                      <path d="M22 2 28 8 22 14 16 8z" fill="#0061FF" />
                      <path d="M10 14 16 20 10 26 4 20z" fill="#0061FF" />
                      <path d="M22 14 28 20 22 26 16 20z" fill="#0061FF" />
                    </svg>
                    <span>
                      {dropboxLoading
                        ? t("upload.dropboxLoading")
                        : dropboxStatus === "loading"
                          ? t("upload.dropboxPreparing")
                          : t("upload.dropbox")}
                    </span>
                  </span>
                  {(dropboxStatus === "loading" || dropboxLoading) && (
                    <span className="upload-source-coming-soon">
                      {t("upload.dropboxPreparing")}
                    </span>
                  )}
                </button>

                {dropboxStatus === "error" && (
                  <p className="upload-source-helper" role="alert">
                    {t("upload.dropboxError")}
                  </p>
                )}
                <button
                  type="button"
                  className="upload-source-option"
                  disabled={disabled || urlLoading}
                  onClick={() => {
                    setShowUrlForm((current) => !current);
                    setUrlError("");
                  }}
                  aria-expanded={showUrlForm}
                >
                  <span className="upload-source-option-label">
                    <svg
                      className="upload-source-option-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.72" />
                      <path d="M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.72-1.72" />
                    </svg>
                    <span>{t("upload.fromUrl")}</span>
                  </span>
                </button>

                {showUrlForm && (
                  <form
                    className="upload-source-url-form"
                    onSubmit={handleUrlSubmit}
                    role="group"
                  >
                    <label htmlFor="upload-source-url">
                      {t("upload.urlPrompt")}
                    </label>
                    <input
                      id="upload-source-url"
                      type="url"
                      value={urlValue}
                      onChange={(event) => setUrlValue(event.target.value)}
                      placeholder={t("upload.urlPlaceholder")}
                      dir="ltr"
                      autoFocus
                      autoComplete="url"
                      required
                      disabled={urlLoading}
                    />
                    <p className="upload-source-url-hint">
                      {t("upload.urlHint")}
                    </p>

                    {urlError && (
                      <p className="upload-source-url-error" role="alert">
                        {urlError}
                      </p>
                    )}

                    <div className="upload-source-url-actions">
                      <button
                        type="button"
                        className="upload-source-url-cancel"
                        onClick={() => {
                          setShowUrlForm(false);
                          setUrlError("");
                        }}
                        disabled={urlLoading}
                      >
                        {t("common.cancel")}
                      </button>
                      <button
                        type="submit"
                        className="upload-source-url-submit"
                        disabled={!urlValue.trim() || urlLoading}
                      >
                        {urlLoading
                          ? t("upload.urlDownloading")
                          : t("upload.urlDownload")}
                      </button>
                    </div>
                  </form>
                )}
                </div>
              </div>
            </div>
          );

          if (!menuPosition) return null;

          return createPortal(dropdown, document.body);
        })()}
      </div>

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
