"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import { PDFDocument } from "pdf-lib";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "@/features/localization/useLocalization";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

function downloadPdf(bytes: Uint8Array, filename: string) {
  const blob = new Blob([bytes.buffer as ArrayBuffer], {
    type: "application/pdf",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function fileKey(file: File) {
  return `${file.name}-${file.size}-${file.lastModified}-${file.type}`;
}

function validateImages(files: File[], unsupportedPrefix: string) {
  const unsupported = files.filter((file) => {
    const name = file.name.toLowerCase();
    return !(
      file.type === "image/jpeg" ||
      file.type === "image/png" ||
      name.endsWith(".jpg") ||
      name.endsWith(".jpeg") ||
      name.endsWith(".png")
    );
  });

  if (unsupported.length > 0) {
    throw new Error(
      unsupportedPrefix + unsupported.map((file) => file.name).join(", "),
    );
  }
}

async function createBrandedPdf(files: File[], unsupportedPrefix: string) {
  validateImages(files, unsupportedPrefix);

  const pdf = await PDFDocument.create();
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 36;
  const availableWidth = pageWidth - margin * 2;
  const availableHeight = pageHeight - margin * 2;

  for (const file of files) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const name = file.name.toLowerCase();

    const image =
      name.endsWith(".png") || file.type === "image/png"
        ? await pdf.embedPng(bytes)
        : await pdf.embedJpg(bytes);

    const scale = Math.min(
      availableWidth / image.width,
      availableHeight / image.height,
    );

    const width = image.width * scale;
    const height = image.height * scale;

    const page = pdf.addPage([pageWidth, pageHeight]);
    page.drawImage(image, {
      x: (pageWidth - width) / 2,
      y: (pageHeight - height) / 2,
      width,
      height,
    });
  }

  return saveBrandedPdf(pdf);
}

function pdfFilename(file: File) {
  return file.name.replace(/\.(jpe?g|png)$/i, "") + ".pdf";
}

export default function ImagesToPdfWorkspace() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
  const [processing, setProcessing] = useState<string | null>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const relatedTools = getRelatedTools("images-to-pdf", "pdf", 12);
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "images-to-pdf");

  useEffect(() => {
    setHasFiles(files.length > 0);
  }, [files.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  const isProcessing = processing !== null;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const urls: Record<string, string> = {};

    for (const file of files) {
      urls[fileKey(file)] = URL.createObjectURL(file);
    }

    setImageUrls(urls);

    return () => {
      Object.values(urls).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  useEffect(() => {
    if (previewIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPreviewIndex(null);
      } else if (event.key === "ArrowLeft") {
        setPreviewIndex((current) =>
          current === null ? null : Math.max(current - 1, 0),
        );
      } else if (event.key === "ArrowRight") {
        setPreviewIndex((current) =>
          current === null ? null : Math.min(current + 1, files.length - 1),
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewIndex, files.length]);

  function addFiles(selectedFiles: File[]) {
    setFiles((current) => {
      const existing = new Set(current.map(fileKey));
      const additions = selectedFiles.filter((file) => {
        const key = fileKey(file);
        if (existing.has(key)) return false;
        existing.add(key);
        return true;
      });
      return [...current, ...additions];
    });

    setError("");
    setMessage("");
  }

  function moveFile(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= files.length) return;

    setFiles((current) => {
      const updated = [...current];
      [updated[index], updated[targetIndex]] = [
        updated[targetIndex],
        updated[index],
      ];
      return updated;
    });

    setError("");
    setMessage("");
  }

  function removeFile(index: number) {
    setFiles((current) => current.filter((_, i) => i !== index));

    setPreviewIndex((current) => {
      if (current === null) return null;
      if (current === index) return null;
      if (current > index) return current - 1;
      return current;
    });

    setError("");
    setMessage("");
  }

  async function handleConvertAll() {
    if (files.length === 0 || isProcessing) return;

    setProcessing("all");
    setError("");
    setMessage("");

    try {
      const brandedBytes = await createBrandedPdf(files, t("imagesToPdf.unsupported"));
      const outputName =
        files.length === 1
          ? pdfFilename(files[0])
          : "images.pdf";

      downloadPdf(brandedBytes, outputName);
      setMessage(t("imagesToPdf.success"));
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("imagesToPdf.failure"),
      );
    } finally {
      setProcessing(null);
    }
  }

  async function handleDownloadOne(file: File) {
    if (isProcessing) return;

    setProcessing(fileKey(file));
    setError("");
    setMessage("");

    try {
      const brandedBytes = await createBrandedPdf([file], t("imagesToPdf.unsupported"));
      downloadPdf(brandedBytes, pdfFilename(file));
      setMessage(t("imagesToPdf.successFor") + " " + file.name);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("imagesToPdf.failureFor") + " " + file.name + " to PDF.",
      );
    } finally {
      setProcessing(null);
    }
  }

  return (
  <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
    <section className="tool-workspace images-to-pdf-workspace" aria-label={t("imagesToPdf.workspace")} style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}>
      {files.length === 0 ? (
        <div className="images-to-pdf-empty-state">
          <div className="tool-page-header">{header}</div>
          <GlobalToolUploadArea
            inputRef={inputRef}
            multiple
            accept="image/jpeg,image/png,.jpg,.jpeg,.png"
            emptyState
            instructionText={t("imagesToPdf.instruction")}
            triggerLabel={t("upload.uploadImages")}
            helperText={t("imagesToPdf.helper")}
            wrapperClassName="images-to-pdf-upload-area clean-upload-area ff-global-upload-frame"
            onChange={(event) => {
              const selectedFiles = Array.from(event.currentTarget.files ?? []);
              event.currentTarget.value = "";
              void addFiles(selectedFiles);
            }}
            onFilesDrop={(files) => {
              void addFiles(Array.from(files));
            }}
            disabled={isProcessing}
            showTrigger
          />
        </div>
      ) : (
        <div className="images-to-pdf-replace-input">
          <GlobalToolUploadArea
            inputRef={inputRef}
            multiple
            accept="image/jpeg,image/png,.jpg,.jpeg,.png"
            showTrigger={false}
            showHelper={false}
            disabled={isProcessing}
            onChange={(event) => {
              const selectedFiles = Array.from(event.currentTarget.files ?? []);
              event.currentTarget.value = "";
              void addFiles(selectedFiles);
            }}
            onFilesDrop={(files) => {
              void addFiles(Array.from(files));
            }} wrapperClassName="ff-global-upload-frame"
          />
        </div>
      )}

      {files.length > 0 && (
        <div
          className="images-to-pdf-list"
          aria-label={t("imagesToPdf.selected")}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "16px",
            width: "100%",
            boxSizing: "border-box",
            marginTop: "24px"
          }}
        >
          {files.map((file, index) => {
            const key = fileKey(file);
            const imageUrl = imageUrls[key];

            return (
              <div
                className="images-to-pdf-row"
                key={key}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  background: "var(--card-bg, rgba(255, 255, 255, 0.03))",
                  border: "1px solid var(--border-color, rgba(125, 125, 125, 0.2))",
                  borderRadius: "12px",
                  padding: "16px",
                  boxSizing: "border-box",
                  minWidth: "0",
                  gap: "12px"
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", width: "100%" }}>
                  <button
                    className="images-to-pdf-thumbnail"
                    type="button"
                    onClick={() => setPreviewIndex(index)}
                    disabled={!imageUrl || isProcessing}
                    aria-label={t("imagesToPdf.preview") + " " + file.name}
                    style={{
                      background: "rgba(0,0,0,0.1)",
                      border: "1px solid var(--border-color, rgba(125, 125, 125, 0.15))",
                      borderRadius: "8px",
                      padding: "4px",
                      cursor: "pointer",
                      width: "100%",
                      height: "110px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden"
                    }}
                  >
                    {imageUrl && (
                      <img
                        src={imageUrl}
                        alt=""
                        style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", borderRadius: "4px" }}
                      />
                    )}
                  </button>

                  <span
                    className="images-to-pdf-filename"
                    title={file.name}
                    style={{
                      fontSize: "13px",
                      fontWeight: "500",
                      color: "var(--text-primary, inherit)",
                      width: "100%",
                      textAlign: "center",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    }}
                  >
                    {index + 1}. <UploadedFileName value={file.name} focusable={false} />
                  </span>
                </div>

                <div
                  className="images-to-pdf-row-actions"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    width: "100%",
                    borderTop: "1px solid var(--border-color, rgba(125,125,125,0.15))",
                    paddingTop: "10px"
                  }}
                >
                  <div style={{ display: "flex", gap: "6px", width: "100%" }}>
                    <button
                      type="button"
                      disabled={isProcessing || index === 0}
                      onClick={() => moveFile(index, -1)}
                      aria-label={t("imagesToPdf.moveUp") + " " + file.name}
                      style={{ flex: 1, padding: "5px", fontSize: "11px", borderRadius: "4px", background: "var(--button-bg, rgba(125,125,125,0.15))", border: "none", color: "var(--text-primary, inherit)", cursor: "pointer" }}
                    >
                      {t("imagesToPdf.moveUp")} &#8593;
                    </button>
                    <button
                      type="button"
                      disabled={isProcessing || index === files.length - 1}
                      onClick={() => moveFile(index, 1)}
                      aria-label={t("imagesToPdf.moveDown") + " " + file.name}
                      style={{ flex: 1, padding: "5px", fontSize: "11px", borderRadius: "4px", background: "var(--button-bg, rgba(125,125,125,0.15))", border: "none", color: "var(--text-primary, inherit)", cursor: "pointer" }}
                    >
                      {t("imagesToPdf.moveDown")} ↓
                    </button>
                  </div>

                  <div style={{ display: "flex", gap: "6px", width: "100%" }}>
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => removeFile(index)}
                      aria-label={`Remove ${file.name}`}
                      style={{ flex: 1, padding: "6px", fontSize: "12px", borderRadius: "6px", background: "rgba(244, 67, 54, 0.15)", border: "1px solid rgba(244, 67, 54, 0.4)", color: "#ef4444", cursor: "pointer", fontWeight: "bold" }}
                    >
                      {t("common.delete")}
                    </button>
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => void handleDownloadOne(file)}
                      style={{ flex: 1.5, padding: "6px", fontSize: "12px", borderRadius: "6px", background: "#ff5722", border: "none", color: "#fff", cursor: "pointer", fontWeight: "bold" }}
                    >
                      {processing === key ? t("imagesToPdf.creating") : t("common.downloadPdf")}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {files.length > 0 && (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "24px" }}>
          <button
            className="action-button pdf-action-button images-to-pdf-convert-button"
            type="button"
            disabled={isProcessing}
            onClick={() => void handleConvertAll()}
            style={{ padding: "12px 28px", fontSize: "15px", fontWeight: "bold", background: "#ff5722", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer" }}
          >
            {processing === "all" ? t("imagesToPdf.creatingPdf") : t("imagesToPdf.convertAll")}
          </button>
        </div>
      )}

      {error && <p className="pdf-error" role="alert" style={{ textAlign: "center", marginTop: "12px", color: "#ef4444" }}>{error}</p>}
      {message && <p className="pdf-success" role="status" style={{ textAlign: "center", marginTop: "12px", color: "#10b981" }}>{message}</p>}

      {isMounted && previewIndex !== null && files[previewIndex] && createPortal((
        <div
          className="images-to-pdf-preview-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setPreviewIndex(null);
            }
          }}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 99999, padding: "20px" }}
        >
          <section
            className="images-to-pdf-preview-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={t("imagesToPdf.previewDialog")}
            style={{ background: "var(--card-bg, #121214)", border: "1px solid var(--border-color, rgba(255,255,255,0.2))", borderRadius: "14px", padding: "20px", width: "100%", maxWidth: "800px", height: "85vh", display: "flex", flexDirection: "column", gap: "16px", boxSizing: "border-box" }}
          >
            <header className="images-to-pdf-preview-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", color: "var(--text-primary, #fff)", fontWeight: "bold", fontSize: "16px", flexShrink: 0, borderBottom: "1px solid var(--border-color, rgba(255,255,255,0.1))", paddingBottom: "10px" }}>
              <span>
                {previewIndex + 1} {t("imagesToPdf.of")} {files.length}: <UploadedFileName value={files[previewIndex].name} />
              </span>
              <button
                type="button"
                onClick={() => setPreviewIndex(null)}
                aria-label={t("common.close")}
                style={{ background: "#ff5722", border: "none", color: "#fff", padding: "6px 14px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}
              >
                {t("common.close")} &#215;
              </button>
            </header>

            <div className="images-to-pdf-preview-stage" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
              <button
                type="button"
                onClick={() =>
                  setPreviewIndex((current) =>
                    current === null ? null : Math.max(current - 1, 0),
                  )
                }
                disabled={previewIndex === 0}
                aria-label={t("imagesToPdf.previous")}
                style={{ position: "absolute", left: "10px", background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", fontSize: "24px", padding: "10px 16px", borderRadius: "8px", cursor: "pointer" }}
              >
                ג€¹
              </button>

              <img
                className="images-to-pdf-preview-image"
                src={imageUrls[fileKey(files[previewIndex])]}
                alt={files[previewIndex].name}
                style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", borderRadius: "6px" }}
              />

              <button
                type="button"
                onClick={() =>
                  setPreviewIndex((current) =>
                    current === null
                      ? null
                      : Math.min(current + 1, files.length - 1),
                  )
                }
                disabled={previewIndex === files.length - 1}
                aria-label={t("imagesToPdf.next")}
                style={{ position: "absolute", right: "10px", background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", fontSize: "24px", padding: "10px 16px", borderRadius: "8px", cursor: "pointer" }}
              >
                ג€÷
              </button>
            </div>
          </section>
        </div>
      ), document.body)}
    </section>

    {/* ׳׳–׳•׳¨ ׳›׳׳™׳ ׳ ׳•׳¡׳₪׳™׳ ׳׳•׳˜׳•׳׳˜׳™ ׳‘׳×׳—׳×׳™׳× ׳”׳¢׳׳•׳“ */}

  {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/images-to-pdf-illustration.png"
            alt="Combine multiple images into one PDF document"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
  <RelatedToolsSection items={relatedTools} />

  </main>
);
}
