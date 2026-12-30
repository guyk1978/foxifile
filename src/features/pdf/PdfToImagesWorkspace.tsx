
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import JSZip from "jszip";
import type { PDFDocumentLoadingTask } from "pdfjs-dist";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

type ImageFormat = "png" | "jpg";
type SelectionMode = "all" | "range" | "specific";

type ImageResult = {
  pageNumber: number;
  filename: string;
  blob: Blob;
  url: string;
};

type ConversionProgress = {
  completed: number;
  total: number;
  phase: string;
  isPageConversion?: boolean;
};

type PdfToImagesTranslate = ReturnType<typeof useLocalization>["t"];

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  t: PdfToImagesTranslate,
  quality?: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error(t("pdfToImages.imageCreationFailed")));
      },
      mimeType,
      quality,
    );
  });
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getBaseName(filename: string) {
  return filename.replace(/\.pdf$/i, "").trim() || "document";
}

function parsePageExpression(
  value: string,
  pageCount: number,
  t: PdfToImagesTranslate,
): number[] {
  const pages = new Set<number>();

  for (const rawPart of value.split(",")) {
    const part = rawPart.trim();
    if (!part) continue;

    const rangeMatch = part.match(/^(\d+)\s*-\s*(\d+)$/);

    if (rangeMatch) {
      const start = Number(rangeMatch[1]);
      const end = Number(rangeMatch[2]);

      if (
        !Number.isInteger(start) ||
        !Number.isInteger(end) ||
        start < 1 ||
        end < start ||
        end > pageCount
      ) {
        throw new Error(
          t("pdfToImages.invalidPageRange", { range: part }),
        );
      }

      for (let page = start; page <= end; page++) pages.add(page);
      continue;
    }

    if (!/^\d+$/.test(part)) {
      throw new Error(
        t("pdfToImages.invalidPageSelection", { selection: part }),
      );
    }

    const page = Number(part);
    if (page < 1 || page > pageCount) {
      throw new Error(
        t("pdfToImages.pageOutOfDocument", { page }),
      );
    }

    pages.add(page);
  }

  if (pages.size === 0) {
    throw new Error(t("pdfToImages.enterPageNumber"));
  }

  return [...pages].sort((a, b) => a - b);
}

export default function PdfToImagesWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "pdf-to-images");
  const inputRef = useRef<HTMLInputElement>(null);
  const cancelRef = useRef(false);
  const zipCancelRef = useRef(false);
  const isZippingRef = useRef(false);
  const resultUrlsRef = useRef<string[]>([]);
  const previewUrlsRef = useRef<Record<number, string>>({});

  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [format, setFormat] = useState<ImageFormat>("png");
  const [dpi, setDpi] = useState("150");
  const [quality, setQuality] = useState(90);
  const [selectionMode, setSelectionMode] = useState<SelectionMode>("all");
  const [rangeValue, setRangeValue] = useState("1-3");
  const [specificValue, setSpecificValue] = useState("");

  const [pageThumbs, setPageThumbs] = useState<Record<number, string>>({});
  const [hdPreviews, setHdPreviews] = useState<Record<number, string>>({});
  const [results, setResults] = useState<ImageResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [isZipCancelRequested, setIsZipCancelRequested] = useState(false);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const relatedTools = getRelatedTools("pdf-to-images", "pdf", 12);
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  useEffect(() => {
    setHasFiles(file !== null);
  }, [file, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  const [previewPage, setPreviewPage] = useState<number | null>(null);
  const [previewZoom, setPreviewZoom] = useState(100);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [progress, setProgress] = useState<ConversionProgress | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    return () => {
      resultUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      Object.values(previewUrlsRef.current).forEach((url) =>
        URL.revokeObjectURL(url),
      );
    };
  }, []);

  const selectedPages = useMemo(() => {
    if (!pageCount) return [];

    if (selectionMode === "all") {
      return Array.from({ length: pageCount }, (_, index) => index + 1);
    }

    if (selectionMode === "range") {
      try {
        return parsePageExpression(rangeValue, pageCount, t);
      } catch {
        return [];
      }
    }

    try {
      return parsePageExpression(specificValue, pageCount, t);
    } catch {
      return [];
    }
  }, [pageCount, selectionMode, rangeValue, specificValue, t]);

  const selectionError = useMemo(() => {
    if (!pageCount || selectionMode === "all") return "";

    try {
      if (selectionMode === "range") {
        parsePageExpression(rangeValue, pageCount, t);
      } else {
        parsePageExpression(specificValue, pageCount, t);
      }
      return "";
    } catch (caught) {
      return caught instanceof Error
        ? caught.message
        : t("pdfToImages.invalidPageSelectionFallback");
    }
  }, [pageCount, selectionMode, rangeValue, specificValue, t]);

  async function loadPdfFile(selected: File) {
    if (
      selected.type !== "application/pdf" &&
      !selected.name.toLowerCase().endsWith(".pdf")
    ) {
      setError(t("pdfToImages.selectPdf"));
      return;
    }

    setError("");
    setMessage("");
    setProgress(null);
    setPreviewPage(null);
    setPageCount(null);
    setPageThumbs({});
    setHdPreviews({});
    setResults([]);
    resultUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    resultUrlsRef.current = [];
    Object.values(previewUrlsRef.current).forEach((url) =>
      URL.revokeObjectURL(url),
    );
    previewUrlsRef.current = {};

    setFile(selected);
    setSpecificValue("");
    setSelectionMode("all");
    setIsLoading(true);

    let loadingTask: PDFDocumentLoadingTask | null = null;

    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      loadingTask = pdfjs.getDocument({
        data: new Uint8Array(await selected.arrayBuffer()),
        disableWorkerRendering: true,
      });

      const pdfDocument = await loadingTask.promise;
      setPageCount(pdfDocument.numPages);

      const thumbnails: Record<number, string> = {};

      for (
        let pageNumber = 1;
        pageNumber <= pdfDocument.numPages;
        pageNumber++
      ) {
        const page = await pdfDocument.getPage(pageNumber);
        const viewport = page.getViewport({ scale: 0.22 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          page.cleanup();
          continue;
        }

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        try {
          await page.render({ canvas, viewport }).promise;
          thumbnails[pageNumber] = canvas.toDataURL("image/jpeg", 0.65);
        } finally {
          page.cleanup();
          canvas.width = 0;
          canvas.height = 0;
        }

        setPageThumbs({ ...thumbnails });
      }
    } catch (caught) {
      setFile(null);
      setPageCount(null);
      setPageThumbs({});
      setError(
        caught instanceof Error
          ? caught.message
          : t("pdfToImages.pdfOpenFailed"),
      );
    } finally {
      if (loadingTask) {
        await loadingTask.destroy().catch(() => undefined);
      }
      setIsLoading(false);
    }
  }

  async function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const selected = event.target.files?.[0] ?? null;
    if (inputRef.current) inputRef.current.value = "";
    if (selected) {
      void loadPdfFile(selected);
    }
  }

  // ׳˜׳¢׳™׳ ׳× ׳¢׳׳•׳“ ׳¡׳₪׳¦׳™׳₪׳™ ׳‘׳—׳“׳•׳× ׳’׳‘׳•׳”׳” (HD) ׳¢׳‘׳•׳¨ ׳”-Modal
  useEffect(() => {
    if (previewPage === null || !file) return;
    if (hdPreviews[previewPage]) return;

    let isCancelled = false;

    async function loadHdPreview() {
      setIsPreviewLoading(true);
      let loadingTask: PDFDocumentLoadingTask | null = null;

      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        loadingTask = pdfjs.getDocument({
          data: new Uint8Array(await file!.arrayBuffer()),
          disableWorkerRendering: true,
        });

        const pdfDoc = await loadingTask.promise;
        const page = await pdfDoc.getPage(previewPage!);
        const viewport = page.getViewport({ scale: 2.0 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (context) {
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          await page.render({ canvas, viewport }).promise;

          if (!isCancelled) {
            const blob = await canvasToBlob(
              canvas,
              "image/jpeg",
              t,
              0.92,
            );
            const url = URL.createObjectURL(blob);
            previewUrlsRef.current[previewPage!] = url;
            setHdPreviews((current) => ({
              ...current,
              [previewPage!]: url,
            }));
          }
        }

        page.cleanup();
      } catch {
        // ׳”׳×׳¢׳׳׳•׳× ׳׳©׳’׳™׳׳•׳× ׳˜׳¢׳™׳ ׳× ׳×׳¦׳•׳’׳” ׳׳§׳“׳™׳׳”
      } finally {
        if (loadingTask) {
          await loadingTask.destroy().catch(() => undefined);
        }
        if (!isCancelled) setIsPreviewLoading(false);
      }
    }

    loadHdPreview();

    return () => {
      isCancelled = true;
    };
  }, [previewPage, file, hdPreviews, t]);

  function togglePage(pageNumber: number) {
    if (!pageCount) return;

    setSelectionMode("specific");
    setSpecificValue((current) => {
      let pages: number[] = [];

      try {
        pages = parsePageExpression(current, pageCount, t);
      } catch {
        pages = [];
      }

      const nextPages = pages.includes(pageNumber)
        ? pages.filter((page) => page !== pageNumber)
        : [...pages, pageNumber];

      return nextPages.sort((a, b) => a - b).join(", ");
    });

    setError("");
    setMessage("");
  }

  function selectAllPages() {
    if (!pageCount) return;

    setSelectionMode("specific");
    setSpecificValue(
      Array.from({ length: pageCount }, (_, index) => index + 1).join(", "),
    );
  }

  function clearSelection() {
    setSelectionMode("specific");
    setSpecificValue("");
  }

  async function handleConvert() {
    if (
      !file ||
      !pageCount ||
      isProcessing ||
      isZipping ||
      isZippingRef.current ||
      isLoading ||
      selectionError ||
      selectedPages.length === 0
    ) {
      return;
    }

    cancelRef.current = false;
    setIsProcessing(true);
    setError("");
    setMessage("");
    setProgress({
      completed: 0,
      total: selectedPages.length,
      phase: t("pdfToImages.preparingPdf"),
    });

    let loadingTask: PDFDocumentLoadingTask | null = null;
    let pdfDocument: import("pdfjs-dist").PDFDocumentProxy | null = null;
    const converted: ImageResult[] = [];

    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      loadingTask = pdfjs.getDocument({
        data: new Uint8Array(await file.arrayBuffer()),
        disableWorkerRendering: true,
      });

      pdfDocument = await loadingTask.promise;

      const imageMime = format === "png" ? "image/png" : "image/jpeg";
      const extension = format;
      const renderScale = Number(dpi) / 72;
      const baseName = getBaseName(file.name);

      for (let index = 0; index < selectedPages.length; index++) {
        if (cancelRef.current) break;

        const pageNumber = selectedPages[index];

        setProgress({
          completed: index,
          total: selectedPages.length,
          phase: t("pdfToImages.convertingPage", {
            page: pageNumber,
            total: pageCount,
          }),
          isPageConversion: true,
        });

        const page = await pdfDocument.getPage(pageNumber);
        const viewport = page.getViewport({ scale: renderScale });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          page.cleanup();
          throw new Error(t("pdfToImages.canvasPrepareFailed"));
        }

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        try {
          await page.render({ canvas, viewport }).promise;

          if (cancelRef.current) continue;

          const blob = await canvasToBlob(
            canvas,
            imageMime,
            t,
            format === "jpg" ? quality / 100 : undefined,
          );

          const filename = `${baseName}-page-${String(pageNumber).padStart(3, "0")}.${extension}`;
          const url = URL.createObjectURL(blob);
          resultUrlsRef.current.push(url);

          converted.push({ pageNumber, filename, blob, url });
          setResults([...converted]);
        } finally {
          page.cleanup();
          canvas.width = 0;
          canvas.height = 0;
        }
      }

      if (cancelRef.current) {
        setMessage(
          converted.length
            ? t("pdfToImages.conversionCancelledWithCount", {
                count: converted.length,
              })
            : t("pdfToImages.conversionCancelled"),
        );
      } else {
        setMessage(
          t("pdfToImages.conversionSuccess", {
            count: converted.length,
            format: format.toUpperCase(),
          }),
        );
      }
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("pdfToImages.conversionFailed"),
      );
    } finally {
      if (loadingTask) {
        await loadingTask.destroy().catch(() => undefined);
      }
      setProgress(null);
      setIsProcessing(false);
      cancelRef.current = false;
    }
  }

  async function handleDownloadAll() {
    if (
      results.length === 0 ||
      isProcessing ||
      isLoading ||
      isZippingRef.current
    ) {
      return;
    }

    isZippingRef.current = true;
    zipCancelRef.current = false;
    setIsZipping(true);
    setIsZipCancelRequested(false);
    setError("");
    setMessage("");
    setProgress({
      completed: 0,
      total: 100,
      phase: t("pdfToImages.preparingZip"),
    });

    const resultsToZip = [...results];
    const zipFilename = `${getBaseName(file?.name ?? "document")}-images.zip`;

    try {
      const zip = new JSZip();
      resultsToZip.forEach((result) =>
        zip.file(result.filename, result.blob),
      );

      const archive = await zip.generateAsync(
        { type: "blob", compression: "STORE" },
        (metadata) => {
          if (!zipCancelRef.current) {
            setProgress({
              completed: Math.round(metadata.percent),
              total: 100,
              phase: t("pdfToImages.creatingZip"),
            });
          }
        },
      );

      if (zipCancelRef.current) {
        setMessage(t("pdfToImages.zipCancelled"));
      } else {
        downloadBlob(archive, zipFilename);
        setMessage(t("pdfToImages.zipReady"));
      }
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("pdfToImages.zipFailed"),
      );
    } finally {
      setProgress(null);
      setIsZipping(false);
      setIsZipCancelRequested(false);
      isZippingRef.current = false;
      zipCancelRef.current = false;
    }
  }

  function cancelOperation() {
    if (isZippingRef.current) {
      if (zipCancelRef.current) return;

      zipCancelRef.current = true;
      setIsZipCancelRequested(true);
      setProgress((current) =>
        current
          ? {
              ...current,
              phase: t("pdfToImages.finishingCancellation"),
            }
          : current,
      );
      return;
    }

    cancelRef.current = true;
    setProgress((current) =>
      current
        ? {
            ...current,
            phase: t("pdfToImages.cancelling"),
          }
        : current,
    );
  }

  const progressPercent = progress
    ? Math.min(
        100,
        Math.round(
          (progress.completed / Math.max(progress.total, 1)) * 100,
        ),
      )
    : 0;

  return (
    <main
      style={{
        width: "100%",
        maxWidth: "100%",
        boxSizing: "border-box",
        paddingBottom: "4rem",
      }}
    >
      <section
        className="tool-workspace pdf-to-images-workspace"
        aria-label={t("pdfToImages.workspaceLabel")}
        style={{
          width: "100%",
          maxWidth: "100%",
          padding: "1.5rem 1rem",
          boxSizing: "border-box",
        }}
      >
        {file === null ? (
          <div className="pdf-to-images-empty-state">
            <div className="tool-page-header">{header}</div>
            <GlobalToolUploadArea
              inputRef={inputRef}
              accept="application/pdf,.pdf"
              emptyState
              instructionText={t("pdfToImages.uploadInstruction")}
              triggerLabel={t("pdfToImages.uploadButton")}
              helperText={t("pdfToImages.privacyNotice")}
              wrapperClassName="pdf-to-images-upload-area clean-upload-area ff-global-upload-frame"
              onChange={(event) => void handleFileChange(event)}
              onFilesDrop={(files) => {
                const selected = files[0];
                if (selected) void loadPdfFile(selected);
              }}
              disabled={isLoading || isProcessing || isZipping}
              showTrigger
            />
          </div>
        ) : (
          <div className="pdf-to-images-replace-input">
            <GlobalToolUploadArea
              inputRef={inputRef}
              accept="application/pdf,.pdf"
              showTrigger={false}
              showHelper={false}
              onChange={(event) => void handleFileChange(event)}
              onFilesDrop={(files) => {
                const selected = files[0];
                if (selected) void loadPdfFile(selected);
              }}
              disabled={isLoading || isProcessing || isZipping} wrapperClassName="ff-global-upload-frame"
            />
          </div>
        )}

        {isLoading && (
          <p
            className="processing-note"
            role="status"
            style={{ textAlign: "center", marginTop: "20px" }}
          >
            {t("pdfToImages.preparingPages")}
          </p>
        )}

        {file && pageCount !== null && (
          <>
            <div
              className="pdf-to-images-file-info"
              style={{
                background: "var(--card-bg, rgba(255,255,255,0.02))",
                border: "1px solid var(--border-color, rgba(125,125,125,0.2))",
                borderRadius: "12px",
                padding: "16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "24px",
              }}
            >
              <div className="pdf-to-images-file-name" title={file.name}>
                <span
                  className="pdf-to-images-file-label"
                  style={{
                    fontSize: "12px",
                    opacity: 0.7,
                    display: "block",
                  }}
                >
                  {t("pdfToImages.pdfFile")}
                </span>
                <strong
                  style={{
                    fontSize: "14px",
                    color: "var(--text-primary, inherit)",
                  }}
                >
                  <UploadedFileName value={file.name} focusable={false} />
                </strong>
              </div>

              <div
                className="pdf-to-images-file-meta"
                style={{
                  display: "flex",
                  gap: "16px",
                  fontSize: "13px",
                  opacity: 0.8,
                }}
              >
                <span>{t("pdfToImages.pageCount", { count: pageCount })}</span>
                <span>{formatFileSize(file.size)}</span>
              </div>
            </div>

            <div
              className="pdf-to-images-settings"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "16px",
                marginTop: "20px",
              }}
            >
              <section
                className="pdf-to-images-panel"
                aria-label={t("pdfToImages.pageSelection")}
                style={{
                  background: "var(--card-bg, rgba(255,255,255,0.02))",
                  border: "1px solid var(--border-color, rgba(125,125,125,0.2))",
                  borderRadius: "12px",
                  padding: "16px",
                }}
              >
                <div
                  className="pdf-to-images-panel-heading"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "12px",
                  }}
                >
                  <h3 style={{ fontSize: "15px", fontWeight: "600", margin: 0 }}>
                    {t("pdfToImages.selectPages")}
                  </h3>
                  <span style={{ fontSize: "13px", opacity: 0.7 }}>
                    {t("pdfToImages.selectedCount", {
                      count: selectedPages.length,
                    })}
                  </span>
                </div>

                <div
                  className="pdf-to-images-selection-modes"
                  style={{
                    display: "flex",
                    gap: "16px",
                    marginBottom: "12px",
                    fontSize: "13px",
                  }}
                >
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="radio"
                      name="pdf-image-selection"
                      checked={selectionMode === "all"}
                      onChange={() => setSelectionMode("all")}
                      disabled={isProcessing || isZipping}
                    />
                    {t("pdfToImages.allPages")}
                  </label>

                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="radio"
                      name="pdf-image-selection"
                      checked={selectionMode === "range"}
                      onChange={() => setSelectionMode("range")}
                      disabled={isProcessing || isZipping}
                    />
                    {t("pdfToImages.pageRangeMode")}
                  </label>

                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="radio"
                      name="pdf-image-selection"
                      checked={selectionMode === "specific"}
                      onChange={() => setSelectionMode("specific")}
                      disabled={isProcessing || isZipping}
                    />
                    {t("pdfToImages.specificPages")}
                  </label>
                </div>

                {selectionMode === "range" && (
                  <label
                    className="pdf-to-images-field"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      marginBottom: "12px",
                    }}
                  >
                    <span style={{ fontSize: "12px", opacity: 0.8 }}>
                      {t("pdfToImages.pageRangeLabel")}
                    </span>
                    <input
                      value={rangeValue}
                      onChange={(event) => setRangeValue(event.target.value)}
                      placeholder={t("pdfToImages.pageRangeExample")}
                      disabled={isProcessing || isZipping}
                      style={{
                        padding: "8px",
                        borderRadius: "6px",
                        background: "transparent",
                        border: "1px solid var(--border-color, rgba(125,125,125,0.3))",
                        color: "inherit",
                      }}
                    />
                  </label>
                )}

                {selectionMode === "specific" && (
                  <label
                    className="pdf-to-images-field"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      marginBottom: "12px",
                    }}
                  >
                    <span style={{ fontSize: "12px", opacity: 0.8 }}>
                      {t("pdfToImages.pageNumbersLabel")}
                    </span>
                    <input
                      value={specificValue}
                      onChange={(event) =>
                        setSpecificValue(event.target.value)
                      }
                      placeholder={t("pdfToImages.pageNumbersExample")}
                      disabled={isProcessing || isZipping}
                      style={{
                        padding: "8px",
                        borderRadius: "6px",
                        background: "transparent",
                        border: "1px solid var(--border-color, rgba(125,125,125,0.3))",
                        color: "inherit",
                      }}
                    />
                  </label>
                )}

                <div
                  className="pdf-to-images-selection-actions"
                  style={{ display: "flex", gap: "8px" }}
                >
                  <button
                    type="button"
                    onClick={selectAllPages}
                    disabled={isProcessing || isZipping}
                    style={{
                      padding: "6px 12px",
                      fontSize: "12px",
                      borderRadius: "6px",
                      background: "rgba(125,125,125,0.1)",
                      border: "none",
                      color: "inherit",
                      cursor: "pointer",
                    }}
                  >
                    {t("pdfToImages.selectAll")}
                  </button>

                  <button
                    type="button"
                    onClick={clearSelection}
                    disabled={isProcessing || isZipping}
                    style={{
                      padding: "6px 12px",
                      fontSize: "12px",
                      borderRadius: "6px",
                      background: "rgba(125,125,125,0.1)",
                      border: "none",
                      color: "inherit",
                      cursor: "pointer",
                    }}
                  >
                    {t("pdfToImages.clearSelection")}
                  </button>
                </div>

                {selectionError && (
                  <p
                    className="pdf-error"
                    style={{
                      color: "#ef4444",
                      fontSize: "12px",
                      marginTop: "6px",
                    }}
                  >
                    {selectionError}
                  </p>
                )}
              </section>

              <section
                className="pdf-to-images-panel"
                aria-label={t("pdfToImages.imageSettings")}
                style={{
                  background: "var(--card-bg, rgba(255,255,255,0.02))",
                  border: "1px solid var(--border-color, rgba(125,125,125,0.2))",
                  borderRadius: "12px",
                  padding: "16px",
                }}
              >
                <h3
                  style={{
                    fontSize: "15px",
                    fontWeight: "600",
                    margin: "0 0 12px 0",
                  }}
                >
                  {t("pdfToImages.imageSettings")}
                </h3>

                <label
                  className="pdf-to-images-field"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    marginBottom: "12px",
                  }}
                >
                  <span style={{ fontSize: "12px", opacity: 0.8 }}>
                    {t("pdfToImages.imageFormat")}
                  </span>
                  <select
                    value={format}
                    onChange={(event) =>
                      setFormat(event.target.value as ImageFormat)
                    }
                    disabled={isProcessing || isZipping}
                    style={{
                      padding: "8px",
                      borderRadius: "6px",
                      background: "var(--card-bg, transparent)",
                      border: "1px solid var(--border-color, rgba(125,125,125,0.3))",
                      color: "inherit",
                    }}
                  >
                    <option value="png">PNG</option>
                    <option value="jpg">JPG</option>
                  </select>
                </label>

                <label
                  className="pdf-to-images-field"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    marginBottom: "12px",
                  }}
                >
                  <span style={{ fontSize: "12px", opacity: 0.8 }}>
                    {t("pdfToImages.resolution")}
                  </span>
                  <select
                    value={dpi}
                    onChange={(event) => setDpi(event.target.value)}
                    disabled={isProcessing || isZipping}
                    style={{
                      padding: "8px",
                      borderRadius: "6px",
                      background: "var(--card-bg, transparent)",
                      border: "1px solid var(--border-color, rgba(125,125,125,0.3))",
                      color: "inherit",
                    }}
                  >
                    <option value="96">96 DPI</option>
                    <option value="150">150 DPI</option>
                    <option value="200">200 DPI</option>
                    <option value="300">300 DPI</option>
                  </select>
                </label>

                {format === "jpg" && (
                  <label
                    className="pdf-to-images-quality"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                    }}
                  >
                    <span style={{ fontSize: "12px", opacity: 0.8 }}>
                      {t("pdfToImages.jpgQuality")}{" "}
                      <strong>{quality}%</strong>
                    </span>
                    <input
                      type="range"
                      min="60"
                      max="100"
                      step="1"
                      value={quality}
                      onChange={(event) =>
                        setQuality(Number(event.target.value))
                      }
                      disabled={isProcessing || isZipping}
                      style={{
                        accentColor: "var(--ff-primary)",
                        width: "100%",
                      }}
                    />
                  </label>
                )}
              </section>
            </div>

            <section
              className="pdf-to-images-gallery-section"
              aria-label={t("pdfToImages.pages")}
              style={{ marginTop: "24px" }}
            >
              <div
                className="pdf-to-images-panel-heading"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    margin: 0,
                  }}
                >
                  {t("pdfToImages.pages")}
                </h3>
                <span style={{ fontSize: "12px", opacity: 0.7 }}>
                  {t("pdfToImages.galleryHint")}
                </span>
              </div>

              <div
                className="pdf-to-images-gallery"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: "16px",
                  width: "100%",
                  boxSizing: "border-box",
                }}
              >
                {Array.from({ length: pageCount }, (_, index) => {
                  const pageNumber = index + 1;
                  const isSelected = selectedPages.includes(pageNumber);

                  return (
                    <div
                      className={`pdf-to-images-page-card${isSelected ? " is-selected" : ""}`}
                      key={pageNumber}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        background: "var(--card-bg, rgba(255, 255, 255, 0.03))",
                        border: isSelected
                          ? "2px solid var(--ff-primary)"
                          : "1px solid var(--border-color, rgba(125, 125, 125, 0.2))",
                        borderRadius: "12px",
                        padding: "16px",
                        boxSizing: "border-box",
                        minWidth: "0",
                        width: "100%",
                        gap: "12px",
                        position: "relative",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => togglePage(pageNumber)}
                        disabled={isProcessing || isZipping}
                        aria-pressed={isSelected}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "10px",
                          width: "100%",
                          padding: 0,
                        }}
                      >
                        <span
                          className="pdf-to-images-page-check"
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            top: "10px",
                            left: "10px",
                            color: isSelected
                              ? "var(--ff-primary)"
                              : "transparent",
                            fontWeight: "bold",
                          }}
                        >
                          {isSelected ? "\u2713" : ""}
                        </span>

                        <div
                          style={{
                            background: "rgba(0,0,0,0.1)",
                            border: "1px solid var(--border-color, rgba(125,125,125,0.15))",
                            borderRadius: "8px",
                            padding: "4px",
                            width: "100%",
                            height: "120px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            overflow: "hidden",
                          }}
                        >
                          {pageThumbs[pageNumber] ? (
                            <img
                              src={pageThumbs[pageNumber]}
                              alt={t("pdfToImages.pagePreviewAlt", {
                                page: pageNumber,
                              })}
                              style={{
                                maxWidth: "100%",
                                maxHeight: "100%",
                                objectFit: "contain",
                                borderRadius: "4px",
                              }}
                            />
                          ) : (
                            <span
                              className="pdf-to-images-thumbnail-placeholder"
                              style={{ fontSize: "12px", opacity: 0.6 }}
                            >
                              {t("pdfToImages.loading")}
                            </span>
                          )}
                        </div>

                        <span
                          className="pdf-to-images-page-number"
                          style={{
                            fontSize: "13px",
                            fontWeight: "500",
                            color: "var(--text-primary, inherit)",
                          }}
                        >
                          {t("pdfToImages.pageLabel", {
                            page: pageNumber,
                          })}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPreviewPage(pageNumber)}
                        disabled={isProcessing || isZipping}
                        style={{
                          width: "100%",
                          padding: "6px",
                          fontSize: "12px",
                          borderRadius: "6px",
                          background: "var(--button-bg, rgba(125,125,125,0.15))",
                          border: "none",
                          color: "var(--text-primary, inherit)",
                          cursor: "pointer",
                          fontWeight: "500",
                        }}
                      >
                        &#128269; {t("pdfToImages.hdPreview")}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            <div
              className="pdf-to-images-convert-row"
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: "24px",
                gap: "12px",
              }}
            >
              <button
                className="action-button pdf-to-images-convert-button"
                type="button"
                disabled={
                  isLoading ||
                  isProcessing ||
                  isZipping ||
                  selectedPages.length === 0 ||
                  Boolean(selectionError)
                }
                onClick={() => void handleConvert()}
                style={{
                  padding: "12px 28px",
                  fontSize: "15px",
                  fontWeight: "bold",
                  background: "var(--ff-primary)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                {t("pdfToImages.convertToImages")}
              </button>

              {(isProcessing || isZipping) && (
                <button
                  className="pdf-to-images-cancel-button"
                  type="button"
                  onClick={cancelOperation}
                  disabled={isZipCancelRequested}
                  style={{
                    padding: "12px 20px",
                    background: "#ef4444",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  {isZipping
                    ? isZipCancelRequested
                      ? t("pdfToImages.cancelling")
                      : t("pdfToImages.cancelZip")
                    : t("pdfToImages.cancel")}
                </button>
              )}
            </div>
          </>
        )}

        {progress && (
          <div
            className="pdf-to-images-progress"
            role="status"
            aria-live="polite"
            style={{
              marginTop: "20px",
              background: "var(--card-bg, rgba(255,255,255,0.02))",
              border: "1px solid var(--border-color, rgba(125,125,125,0.2))",
              borderRadius: "12px",
              padding: "16px",
            }}
          >
            <div
              className="pdf-to-images-progress-heading"
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px",
                fontSize: "13px",
              }}
            >
              <span>{progress.phase}</span>
              <strong>{progressPercent}%</strong>
            </div>

            <div
              className="pdf-to-images-progress-track"
              style={{
                width: "100%",
                height: "8px",
                background: "rgba(125,125,125,0.2)",
                borderRadius: "4px",
                overflow: "hidden",
              }}
            >
              <span
                style={{
                  display: "block",
                  height: "100%",
                  width: `${progressPercent}%`,
                  background: "var(--ff-primary)",
                  transition: "width 0.2s ease",
                }}
              />
            </div>

            {progress.total !== 100 && (
              <span
                className="pdf-to-images-progress-count"
                style={{
                  display: "block",
                  marginTop: "6px",
                  fontSize: "12px",
                  opacity: 0.7,
                }}
              >
                {t("pdfToImages.progressPageCount", {
                  completed: Math.min(
                    progress.completed +
                      (progress.isPageConversion ? 1 : 0),
                    progress.total,
                  ),
                  total: progress.total,
                })}
              </span>
            )}
          </div>
        )}

        {results.length > 0 && (
          <section
            className="pdf-to-images-results"
            aria-label={t("pdfToImages.convertedImages")}
            style={{ marginTop: "32px" }}
          >
            <div
              className="pdf-to-images-panel-heading"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    margin: 0,
                  }}
                >
                  {t("pdfToImages.convertedImages")}
                </h3>
                <span style={{ fontSize: "12px", opacity: 0.7 }}>
                  {t("pdfToImages.imagesReady", {
                    count: results.length,
                  })}
                </span>
              </div>

              <button
                className="pdf-to-images-download-all"
                type="button"
                onClick={() => void handleDownloadAll()}
                disabled={isProcessing || isZipping || Boolean(progress)}
                style={{
                  padding: "8px 16px",
                  background: "var(--ff-primary)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                {t("pdfToImages.downloadAllZip")}
              </button>
            </div>

            <div
              className="pdf-to-images-result-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "16px",
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              {results.map((result) => (
                <article
                  className="pdf-to-images-result-card"
                  key={result.pageNumber}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: "var(--card-bg, rgba(255, 255, 255, 0.03))",
                    border: "1px solid var(--border-color, rgba(125, 125, 125, 0.2))",
                    borderRadius: "12px",
                    padding: "16px",
                    boxSizing: "border-box",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      background: "rgba(0,0,0,0.1)",
                      border: "1px solid var(--border-color, rgba(125,125,125,0.15))",
                      borderRadius: "8px",
                      padding: "4px",
                      width: "100%",
                      height: "120px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={result.url}
                      alt={result.filename}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                        borderRadius: "4px",
                      }}
                    />
                  </div>

                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: "500",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                    title={result.filename}
                  >
                    {result.filename}
                  </div>

                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      type="button"
                      onClick={() =>
                        downloadBlob(result.blob, result.filename)
                      }
                      style={{
                        flex: 1,
                        padding: "6px",
                        fontSize: "12px",
                        borderRadius: "6px",
                        background: "var(--ff-primary)",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer",
                        fontWeight: "500",
                      }}
                    >
                      {t("pdfToImages.download")}
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreviewPage(result.pageNumber)}
                      style={{
                        padding: "6px 10px",
                        fontSize: "12px",
                        borderRadius: "6px",
                        background: "var(--button-bg, rgba(125,125,125,0.15))",
                        border: "none",
                        color: "var(--text-primary, inherit)",
                        cursor: "pointer",
                      }}
                      aria-label={t("pdfToImages.hdPreview")}
                    >
                      &#128269;
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {previewPage !== null && (
          <div
            onClick={() => setPreviewPage(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 9999,
              padding: "20px",
            }}
          >
            <div
              onClick={(event) => event.stopPropagation()}
              style={{
                background: "var(--card-bg, #1e1e1e)",
                border: "1px solid var(--border-color, rgba(255,255,255,0.15))",
                borderRadius: "16px",
                padding: "24px",
                maxWidth: "1100px",
                width: "100%",
                maxHeight: "90vh",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <h3 style={{ margin: 0, fontSize: "16px" }}>
                  {t("pdfToImages.previewTitle", {
                    page: previewPage,
                  })}
                </h3>

                <button
                  type="button"
                  onClick={() => setPreviewPage(null)}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "20px",
                    color: "inherit",
                    cursor: "pointer",
                  }}
                  aria-label={t("pdfToImages.cancel")}
                >
                  &#215;
                </button>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  width: "100%",
                }}
              >
                <label
                  htmlFor="pdf-preview-zoom"
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  {t("pdfToImages.zoom")}
                </label>

                <input
                  id="pdf-preview-zoom"
                  type="range"
                  min="50"
                  max="400"
                  step="10"
                  value={previewZoom}
                  onChange={(event) =>
                    setPreviewZoom(Number(event.target.value))
                  }
                  aria-label={t("pdfToImages.previewZoom")}
                  style={{
                    flex: 1,
                    accentColor: "var(--ff-primary)",
                    cursor: "pointer",
                  }}
                />

                <span
                  style={{
                    minWidth: "48px",
                    textAlign: "right",
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  {previewZoom}%
                </span>
              </div>

              <div
                style={{
                  flex: 1,
                  display: "block",
                  minHeight: "350px",
                  maxHeight: "60vh",
                  overflow: "auto",
                  background: "rgba(0,0,0,0.2)",
                  borderRadius: "8px",
                  padding: "12px",
                  boxSizing: "border-box",
                }}
              >
                {isPreviewLoading && !hdPreviews[previewPage] ? (
                  <p>{t("pdfToImages.loadingHdPreview")}</p>
                ) : hdPreviews[previewPage] ? (
                  <img
                    src={hdPreviews[previewPage]}
                    alt={t("pdfToImages.pagePreviewAlt", {
                      page: previewPage,
                    })}
                    style={{
                      display: "block",
                      width: `${previewZoom}%`,
                      maxWidth: "none",
                      height: "auto",
                      objectFit: "contain",
                      margin: "0 auto",
                    }}
                  />
                ) : (
                  <p>{t("pdfToImages.previewUnavailable")}</p>
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <button
                  type="button"
                  disabled={previewPage <= 1}
                  onClick={() =>
                    setPreviewPage((page) =>
                      page !== null && page > 1 ? page - 1 : page,
                    )
                  }
                  style={{
                    padding: "8px 16px",
                    borderRadius: "6px",
                    background: "rgba(125,125,125,0.2)",
                    border: "none",
                    color: "inherit",
                    cursor: "pointer",
                  }}
                >
                  {t("pdfToImages.previousPage")}
                </button>

                <span style={{ fontSize: "13px", opacity: 0.8 }}>
                  {t("pdfToImages.pageOfTotal", {
                    page: previewPage,
                    total: pageCount ?? 0,
                  })}
                </span>

                <button
                  type="button"
                  disabled={
                    pageCount !== null && previewPage >= pageCount
                  }
                  onClick={() =>
                    setPreviewPage((page) =>
                      page !== null &&
                      pageCount !== null &&
                      page < pageCount
                        ? page + 1
                        : page,
                    )
                  }
                  style={{
                    padding: "8px 16px",
                    borderRadius: "6px",
                    background: "rgba(125,125,125,0.2)",
                    border: "none",
                    color: "inherit",
                    cursor: "pointer",
                  }}
                >
                  {t("pdfToImages.nextPage")}
                </button>
              </div>
            </div>
          </div>
        )}

        {(error || message) && (
          <div style={{ marginTop: "16px", textAlign: "center" }}>
            {error && (
              <p
                style={{ color: "#ef4444", fontSize: "14px" }}
                role="alert"
              >
                {error}
              </p>
            )}
            {message && (
              <p
                style={{ color: "#10b981", fontSize: "14px" }}
                role="status"
              >
                {message}
              </p>
            )}
          </div>
        )}
      </section>

      {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/pdf-to-images-illustration.png"
            alt="Convert each page of a PDF into a separate image file"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}
