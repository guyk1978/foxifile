"use client";

import { useRef, useState, useEffect, type DragEvent as ReactDragEvent } from "react";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "@/features/localization/useLocalization";
import {
  PDFDocument,
  StandardFonts,
  rgb,
} from "pdf-lib";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";

type NumberPosition =
  | "bottom-left"
  | "bottom-center"
  | "bottom-right"
  | "top-left"
  | "top-center"
  | "top-right";

type NumberFormat = "number" | "page-number" | "number-total" | "page-number-total";

function getNumberText(
  format: NumberFormat,
  pageNumber: number,
  totalPages: number,
  pageLabel: string,
  ofLabel: string,
): string {
  switch (format) {
    case "page-number":
      return `${pageLabel} ${pageNumber}`;
    case "number-total":
      return `${pageNumber} ${ofLabel} ${totalPages}`;
    case "page-number-total":
      return `${pageLabel} ${pageNumber} ${ofLabel} ${totalPages}`;
    default:
      return String(pageNumber);
  }
}

function getSafeBaseName(filename: string): string {
  return filename
    .replace(/\.pdf$/i, "")
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "-")
    .trim()
    .slice(0, 100) || "document";
}

function downloadPdf(bytes: Uint8Array, filename: string): void {
  const blob = new Blob([new Uint8Array(bytes)], {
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

function hexToRgb(hex: string) {
  const normalized = hex.replace("#", "");
  const value = Number.parseInt(normalized, 16);

  return rgb(
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  );
}

export default function AddPageNumbersWorkspace() {
  const { header, setHasFiles, setOpenFilePicker, setOpenUploadMenu, uploadMenuAnchorRef } = useToolFileState();
  const inputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [position, setPosition] = useState<NumberPosition>("bottom-center");
  const [fontSize, setFontSize] = useState(12);
  const [fontColor, setFontColor] = useState("#000000");
  const [numberFormat, setNumberFormat] = useState<NumberFormat>("number");
  const [startNumber, setStartNumber] = useState(1);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [previewPageUrl, setPreviewPageUrl] = useState<string | null>(null);

  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "add-page-numbers");
  const relatedTools = getRelatedTools("add-page-numbers");

  useEffect(() => {
    setHasFiles(Boolean(file));
  }, [file, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    setOpenUploadMenu(() => () => openMenuRef.current?.());
    return () => {
      setOpenFilePicker(null);
      setOpenUploadMenu(null);
    };
  }, [setOpenFilePicker, setOpenUploadMenu]);

  useEffect(() => {
    return () => {
      if (previewPageUrl) URL.revokeObjectURL(previewPageUrl);
    };
  }, [previewPageUrl]);

  // ׳¢׳“׳›׳•׳ ׳”׳×׳¦׳•׳’׳” ׳”׳׳§׳“׳™׳׳” ׳¢׳ ׳”׳׳¡׳₪׳¨׳™׳ ׳‘׳׳׳¦׳¢׳•׳× ׳¢׳™׳‘׳•׳“ ׳׳§׳•׳׳™
  useEffect(() => {
    let isMounted = true;

    async function generatePagePreview() {
      if (!file) return;

      try {
        const pdf = await PDFDocument.load(await file.arrayBuffer());
        const pages = pdf.getPages();
        const totalPages = pages.length;

        if (currentPage > totalPages) return;

        const font = await pdf.embedFont(StandardFonts.Helvetica);
        const color = hexToRgb(fontColor);

        // ׳ ׳™׳§׳•׳™ ׳¢׳׳•׳“׳™׳ ׳׳—׳¨׳™׳ ׳׳”-PDF ׳”׳–׳׳ ׳™ ׳׳×׳¦׳•׳’׳” ׳›׳“׳™ ׳׳™׳™׳¦׳¨ ׳¢׳•׳×׳§ ׳׳”׳™׳¨ ׳©׳ ׳¢׳׳•׳“ ׳‘׳•׳“׳“
        const previewPdf = await PDFDocument.create();
        const [copiedPage] = await previewPdf.copyPages(pdf, [currentPage - 1]);
        previewPdf.addPage(copiedPage);

        const page = previewPdf.getPages()[0];
        const pageNumber = startNumber + (currentPage - 1);
        const text = getNumberText(numberFormat, pageNumber, totalPages, t("addPageNumbers.formatPage"), t("addPageNumbers.of"));
        const { width, height } = page.getSize();
        const textWidth = font.widthOfTextAtSize(text, fontSize);
        const horizontalMargin = 28;

        let x = horizontalMargin;
        if (position.endsWith("center")) {
          x = (width - textWidth) / 2;
        } else if (position.endsWith("right")) {
          x = width - textWidth - horizontalMargin;
        }

        const y = position.startsWith("bottom") ? 32 : height - fontSize - 20;

        page.drawText(text, {
          x: Math.max(8, x),
          y: Math.max(24, y),
          size: fontSize,
          font,
          color,
        });

        const pdfBytes = await previewPdf.save();
        const blob = new Blob([Uint8Array.from(pdfBytes).buffer], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);

        if (isMounted) {
          if (previewPageUrl) URL.revokeObjectURL(previewPageUrl);
          setPreviewPageUrl(url);
        }
      } catch (err) {
        console.error("Failed to generate page preview:", err);
      }
    }

    void generatePagePreview();

    return () => {
      isMounted = false;
    };
  }, [file, currentPage, position, numberFormat, fontSize, fontColor, startNumber]);

  async function selectFile(selectedFile?: File) {
    if (!selectedFile) return;

    setError("");
    setStatus("");
    setFile(null);
    setPageCount(0);
    setCurrentPage(1);
    if (previewPageUrl) {
      URL.revokeObjectURL(previewPageUrl);
      setPreviewPageUrl(null);
    }

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError(t("addPageNumbers.invalidFile"));
      return;
    }

    setLoading(true);

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const pdf = await PDFDocument.load(arrayBuffer);
      const totalPages = pdf.getPageCount();

      if (totalPages < 1) {
        throw new Error(t("addPageNumbers.noPages"));
      }

      setFile(selectedFile);
      setPageCount(totalPages);
      setCurrentPage(1);
      setStatus(t("addPageNumbers.ready", { totalPages }));
    } catch (caughtError) {
      console.error("Add Page Numbers: PDF loading failed", caughtError);
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : t("addPageNumbers.openFailed"),
      );
    } finally {
      setLoading(false);
    }
  }

  async function addPageNumbers() {
    if (!file || processing) return;

    if (!Number.isInteger(startNumber) || startNumber < 1) {
      setError(t("addPageNumbers.invalidStart"));
      return;
    }

    if (!Number.isInteger(fontSize) || fontSize < 8 || fontSize > 36) {
      setError(t("addPageNumbers.invalidFontSize"));
      return;
    }

    setProcessing(true);
    setError("");
    setStatus(t("addPageNumbers.processing"));

    try {
      const pdf = await PDFDocument.load(await file.arrayBuffer());
      const pages = pdf.getPages();
      const font = await pdf.embedFont(StandardFonts.Helvetica);
      const color = hexToRgb(fontColor);
      const totalPages = pages.length;

      pages.forEach((page, index) => {
        const pageNumber = startNumber + index;
        const text = getNumberText(numberFormat, pageNumber, totalPages, t("addPageNumbers.formatPage"), t("addPageNumbers.of"));
        const { width, height } = page.getSize();
        const textWidth = font.widthOfTextAtSize(text, fontSize);
        const horizontalMargin = 28;

        let x = horizontalMargin;

        if (position.endsWith("center")) {
          x = (width - textWidth) / 2;
        } else if (position.endsWith("right")) {
          x = width - textWidth - horizontalMargin;
        }

        const y = position.startsWith("bottom")
          ? 32
          : height - fontSize - 20;

        page.drawText(text, {
          x: Math.max(8, x),
          y: Math.max(24, y),
          size: fontSize,
          font,
          color,
        });
      });

      const brandedBytes = await saveBrandedPdf(pdf);
      const filename = `${getSafeBaseName(file.name)}_numbered.pdf`;

      downloadPdf(brandedBytes, filename);
      setStatus(t("addPageNumbers.success"));
    } catch (caughtError) {
      console.error("Add Page Numbers: processing failed", caughtError);
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : t("addPageNumbers.failed"),
      );
      setStatus("");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
      <section className="tool-workspace add-page-numbers-workspace" aria-label="Add page numbers workspace" style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}>
        
        {/* ׳׳–׳•׳¨ ׳”׳¢׳׳׳” ׳‘׳¨׳•׳—׳‘ ׳׳׳ ׳¢׳ ׳×׳׳™׳›׳” ׳‘׳’׳¨׳™׳¨׳” ׳•׳©׳—׳¨׳•׳¨ */}
        {!file && !loading && (
          <div className="circle-crop-empty-state">
            <div className="tool-page-header">{header}</div>
        
        <GlobalToolUploadArea
          wrapperClassName="clean-upload-area ff-global-upload-frame"
          inputRef={inputRef}
          onChange={(event) => {
            void selectFile(event.currentTarget.files?.[0]);
            event.currentTarget.value = "";
          }}
          onFilesDrop={(files) => {
            if (files.length > 0) {
              void selectFile(files[0]);
            }
          }}
          disabled={processing || loading}
          accept=".pdf,application/pdf"
          emptyState
          instructionText={t("addPageNumbers.dropInstruction")}
          triggerLabel={file ? t("upload.replacePdf") : t("upload.uploadPdfFiles")}
          helperText={t("upload.privacy")}
          icon={
            <svg
              width="48"
              height="48"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M14 5H39L51 17V56A4 4 0 0 1 47 60H14A4 4 0 0 1 10 56V9A4 4 0 0 1 14 5Z" stroke="#FF713D" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M39 5V17H51" stroke="#FF713D" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M22 25H42M22 31H42M22 37H42" stroke="#8CC4FF" strokeWidth="1.8" strokeLinecap="round" />
              <rect x="19" y="43" width="26" height="10" rx="3" fill="#FF5722" />
              <path d="M25 48H39" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          }
        />


        {/* ׳©׳׳‘׳™ ׳”׳”׳¡׳‘׳¨ ׳׳•׳¦׳’׳™׳ ׳¨׳§ ׳›׳©׳׳™׳ ׳§׳•׳‘׳¥ */}
          </div>
        )}

        {file && (
          <div className="add-page-numbers-replace-input">
            <UploadSourceMenu
              inputRef={inputRef}
              openMenuRef={openMenuRef}
              menuAnchorRef={uploadMenuAnchorRef}
              onChange={(event) => {
                void selectFile(event.currentTarget.files?.[0]);
                event.currentTarget.value = "";
              }}
              accept=".pdf,application/pdf"
              disabled={processing || loading}
              showTrigger={false}
              showHelper={false}
            />
          </div>
        )}

        {loading && <p className="add-page-numbers-status" role="status" style={{ textAlign: "center", margin: "16px 0", color: "var(--foreground, inherit)" }}>{t("upload.loadingPdf")}</p>}

        {/* ׳₪׳¨׳™׳¡׳” ׳“׳•-׳¦׳“׳™׳× ׳‘׳¨׳•׳—׳‘ ׳׳׳: ׳₪׳§׳“׳™׳ ׳‘׳©׳׳׳ ׳•׳×׳¦׳•׳’׳” ׳׳§׳“׳™׳׳” ׳—׳™׳” ׳¢׳ ׳”׳׳¡׳₪׳¨׳™׳ ׳•׳“׳₪׳“׳•׳£ ׳׳™׳׳™׳ */}
        {file && !loading && (
          <div className="add-page-numbers-operation">
            
            {/* ׳¦׳“ ׳©׳׳׳: ׳₪׳§׳“׳™ ׳×׳₪׳¢׳•׳ ׳•׳”׳’׳“׳¨׳•׳× */}
            <div className="add-page-numbers-settings-card">
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "6px", color: "var(--foreground, var(--text-primary, inherit))" }}>{t("addPageNumbers.settingsTitle")}</h3>
                <p style={{ fontSize: "13px", opacity: 0.7, color: "var(--text-secondary, inherit)" }}>{t("addPageNumbers.settingsDescription")}</p>
              </div>

              <div className="add-page-numbers-fields">
                <label className="add-page-numbers-field">
                  <span>{t("addPageNumbers.position")}</span>
                  <select
                    value={position}
                    onChange={(event) => setPosition(event.target.value as NumberPosition)}
                    style={{ border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "6px", padding: "8px", background: "transparent", color: "inherit", fontSize: "14px", width: "100%", boxSizing: "border-box" }}
                  >
                    <option value="bottom-left" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>{t("addPageNumbers.bottomLeft")}</option>
                    <option value="bottom-center" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>{t("addPageNumbers.bottomCenter")}</option>
                    <option value="bottom-right" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>{t("addPageNumbers.bottomRight")}</option>
                    <option value="top-left" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>{t("addPageNumbers.topLeft")}</option>
                    <option value="top-center" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>{t("addPageNumbers.topCenter")}</option>
                    <option value="top-right" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>{t("addPageNumbers.topRight")}</option>
                  </select>
                </label>

                <label className="add-page-numbers-field">
                  <span>{t("addPageNumbers.numberFormat")}</span>
                  <select
                    value={numberFormat}
                    onChange={(event) => setNumberFormat(event.target.value as NumberFormat)}
                    style={{ border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "6px", padding: "8px", background: "transparent", color: "inherit", fontSize: "14px", width: "100%", boxSizing: "border-box" }}
                  >
                    <option value="number" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>1</option>
                    <option value="page-number" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>{t("addPageNumbers.formatPage")} 1</option>
                    <option value="number-total" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>{`1 ${t("addPageNumbers.of")} 10`}</option>
                    <option value="page-number-total" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>{`${t("addPageNumbers.formatPage")} 1 ${t("addPageNumbers.of")} 10`}</option>
                  </select>
                </label>

                <label className="add-page-numbers-field">
                  <span>{t("addPageNumbers.fontSize")}</span>
                  <input
                    type="number"
                    min={8}
                    max={36}
                    step={1}
                    value={fontSize}
                    onChange={(event) => setFontSize(Number(event.target.value))}
                    style={{ border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "6px", padding: "8px", background: "transparent", color: "inherit", fontSize: "14px", width: "100%", boxSizing: "border-box" }}
                  />
                </label>

                <label className="add-page-numbers-field">
                  <span>{t("addPageNumbers.fontColor")}</span>
                  <input
                    type="color"
                    value={fontColor}
                    onChange={(event) => setFontColor(event.target.value)}
                    style={{ border: "none", borderRadius: "6px", padding: "2px", background: "transparent", cursor: "pointer", width: "100%", height: "38px", boxSizing: "border-box" }}
                  />
                </label>

                <label className="add-page-numbers-field">
                  <span>{t("addPageNumbers.startNumber")}</span>
                  <input
                    type="number"
                    min={1}
                    step={1}
                    value={startNumber}
                    onChange={(event) => setStartNumber(Number(event.target.value))}
                    style={{ border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "6px", padding: "8px", background: "transparent", color: "inherit", fontSize: "14px", width: "100%", boxSizing: "border-box" }}
                  />
                </label>
              </div>

              <button
                type="button"
                className="add-page-numbers-action"
                onClick={addPageNumbers}
                disabled={processing || loading}
              >
                {processing ? t("addPageNumbers.processing") : t("addPageNumbers.addButton")}
              </button>
            </div>

            {/* ׳¦׳“ ׳™׳׳™׳: ׳×׳¦׳•׳’׳” ׳׳§׳“׳™׳׳” ׳—׳™׳” ׳¢׳ ׳”׳׳¡׳₪׳¨׳™׳ ׳•׳₪׳§׳“׳™ ׳“׳₪׳“׳•׳£ */}
            <div className="add-page-numbers-preview-column">
              <div className="add-page-numbers-preview-header">
                <div>
                  <h3 style={{ fontSize: "18px", fontWeight: "600", color: "var(--foreground, var(--text-primary, inherit))" }}>{t("addPageNumbers.previewTitle")}</h3>
                  <p style={{ fontSize: "13px", opacity: 0.7, color: "var(--text-secondary, inherit)" }}>
                    <UploadedFileName value={file.name} focusable={false} /> ֲ· {t("addPageNumbers.pageCount", { pageCount })}
                  </p>
                </div>

                {/* ׳₪׳§׳“׳™ ׳“׳₪׳“׳•׳£ ׳¢׳׳•׳“׳™׳ */}
                <div className="add-page-numbers-navigation">
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage <= 1}
                    style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid var(--border-color, rgba(125,125,125,0.3))", background: "transparent", color: "inherit", cursor: currentPage <= 1 ? "not-allowed" : "pointer", opacity: currentPage <= 1 ? 0.4 : 1, fontSize: "13px" }}
                  >
                    {t("addPageNumbers.previous")}
                  </button>
                  <span style={{ fontSize: "13px", fontWeight: "500", color: "var(--foreground, inherit)", minWidth: "75px", textAlign: "center" }}>
                    {currentPage} / {pageCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.min(pageCount, p + 1))}
                    disabled={currentPage >= pageCount}
                    style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid var(--border-color, rgba(125,125,125,0.3))", background: "transparent", color: "inherit", cursor: currentPage >= pageCount ? "not-allowed" : "pointer", opacity: currentPage >= pageCount ? 0.4 : 1, fontSize: "13px" }}
                  >
                    {t("addPageNumbers.next")}
                  </button>
                </div>
              </div>

              {/* ׳§׳•׳ ׳˜׳™׳™׳ ׳¨ ׳׳”׳¦׳’׳× ׳”׳¢׳׳•׳“ ׳”׳׳¨׳•׳ ׳“׳¨ ׳¢׳ ׳”׳׳¡׳₪׳¨׳™׳ ׳‘׳–׳׳ ׳׳׳× */}
              <div className="add-page-numbers-preview-frame">
                {previewPageUrl ? (
                  <div style={{ width: "100%", height: "100%", borderRadius: "8px", overflow: "hidden", background: "rgba(0,0,0,0.1)", display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <iframe
                      src={`${previewPageUrl}#toolbar=0&view=FitH`}
                      title={t("addPageNumbers.pagePreview", { currentPage })}
                      style={{ width: "100%", height: "100%", border: "none", borderRadius: "8px" }}
                    />
                  </div>
                ) : (
                  <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%", opacity: 0.6 }}>
                    <p>{t("addPageNumbers.generatingPreview")}</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

        {error && (
          <p className="add-page-numbers-error" role="alert">
            {error}
          </p>
        )}

        {status && !error && (
          <p className="add-page-numbers-status" role="status">
            {status}
          </p>
        )}
      </section>

      {toolContent && (
  <div className="tool-explanatory-illustration">
    <img
      src="/images/explanatory-illustration/add-page-numbers-illustration.png"
      alt="Illustration showing page numbers being added to a PDF document"
      loading="lazy"
    />
  </div>
)}
<ToolExplanation content={toolContent} />

      {relatedTools.length > 0 && (
        <RelatedToolsSection items={relatedTools} />
      )}
    </main>
  );
}

