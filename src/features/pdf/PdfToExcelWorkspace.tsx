"use client";

import { useEffect, useRef, useState } from "react";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "@/features/localization/useLocalization";
import styles from "./PdfToExcelWorkspace.module.css";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import UploadSourceMenu from "@/components/UploadSourceMenu";

type ExtractedPage = {
  pageNumber: number;
  image: string;
  rows: string[][];
};

type PdfPage = {
  getTextContent: () => Promise<{ items: unknown[] }>;
  getViewport: (options: { scale: number }) => { width: number; height: number };
  render: (options: {
    canvas: HTMLCanvasElement;
    canvasContext: CanvasRenderingContext2D;
    viewport: unknown;
  }) => { promise: Promise<void> };
  cleanup: () => void;
};

type PdfLoadingTask = {
  promise: Promise<any>;
  destroy: () => Promise<void>;
};

function extractRows(items: unknown[]): string[][] {
  const textItems = items
    .filter(
      (item): item is Record<string, any> =>
        item !== null &&
        typeof item === "object" &&
        "str" in item &&
        "transform" in item
    )
    .map((item) => ({
      text: String(item.str ?? "").trim(),
      x: Number(item.transform?.[4] ?? 0),
      y: Number(item.transform?.[5] ?? 0),
      width: Number(item.width ?? 0),
      fontSize: Math.abs(Number(item.transform?.[0] ?? 10)) || 10,
    }))
    .filter((item) => item.text.length > 0)
    .sort((a, b) => b.y - a.y || a.x - b.x);

  const visualRows: Array<typeof textItems> = [];

  for (const item of textItems) {
    let row = visualRows.find(
      (candidate) =>
        candidate.length > 0 &&
        Math.abs(candidate[0].y - item.y) <= Math.max(2.5, item.fontSize * 0.22)
    );

    if (!row) {
      row = [];
      visualRows.push(row);
    }

    row.push(item);
  }

  const result: string[][] = [];

  for (const row of visualRows) {
    row.sort((a, b) => a.x - b.x);

    const cells: string[] = [];
    let currentText = "";
    let previousRight = Number.NEGATIVE_INFINITY;
    let previousFontSize = 10;

    for (const item of row) {
      const gap = item.x - previousRight;
      const threshold = Math.max(
        14,
        Math.max(item.fontSize, previousFontSize) * 1.35
      );

      if (currentText && gap > threshold) {
        cells.push(currentText.trim());
        currentText = item.text;
      } else {
        currentText = currentText
          ? `${currentText} ${item.text}`
          : item.text;
      }

      previousRight = item.x + item.width;
      previousFontSize = item.fontSize;
    }

    if (currentText.trim()) cells.push(currentText.trim());
    if (cells.length >= 2) result.push(cells);
  }

  if (result.length < 2) return [];

  const maxColumns = Math.max(...result.map((row) => row.length));
  if (maxColumns < 2) return [];

  return result.map((row) => {
    const normalized = [...row];
    while (normalized.length < maxColumns) normalized.push("");
    return normalized;
  });
}

async function renderPageImage(
  page: PdfPage,
  scale: number,
  mime = "image/jpeg"
): Promise<string> {
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Canvas rendering is unavailable.");
  }

  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);

  await page.render({
    canvas,
    canvasContext: context,
    viewport,
  }).promise;

  const image = canvas.toDataURL(mime, 0.82);
  canvas.width = 0;
  canvas.height = 0;

  return image;
}

export default function PdfToExcelWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "pdf-to-excel");
  const {
  header,
  setHasFiles,
  setOpenFilePicker,
  setOpenUploadMenu,
  uploadMenuAnchorRef,
} = useToolFileState();
  const relatedTools = getRelatedTools("pdf-to-excel", "pdf", 12);

  const inputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<ExtractedPage[]>([]);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [previewPage, setPreviewPage] = useState<number | null>(null);
  const [previewImage, setPreviewImage] = useState("");
  const [zoom, setZoom] = useState(100);
  const [previewLoading, setPreviewLoading] = useState(false);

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
    if (previewPage === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewPage(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewPage]);

  async function handleFile(selected: File | null) {
    if (!selected) return;

    if (
      selected.type !== "application/pdf" &&
      !selected.name.toLowerCase().endsWith(".pdf")
    ) {
      setError(t("pdfToExcel.invalidPdf"));
      return;
    }

    setLoading(true);
    setError("");
    setNotice("");
    setPages([]);
    setPreviewPage(null);
    setFile(selected);

    let task: PdfLoadingTask | null = null;

    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      task = pdfjs.getDocument({
        data: new Uint8Array(await selected.arrayBuffer()),
      }) as unknown as PdfLoadingTask;

      const pdf = await task.promise;
      const extracted: ExtractedPage[] = [];
      let pagesWithText = 0;

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const textContent = await page.getTextContent();

        if (
          textContent.items.some(
            (item: any) =>
              typeof item?.str === "string" && item.str.trim().length > 0
          )
        ) {
          pagesWithText += 1;
        }

        const rows = extractRows(textContent.items);
        const image = await renderPageImage(
          page as unknown as PdfPage,
          0.38
        );

        if (rows.length > 0) {
          extracted.push({ pageNumber, image, rows });
        }

        page.cleanup();
      }

      setPages(extracted);

      if (extracted.length === 0) {
        if (pagesWithText === 0) {
          setNotice(
            `${t("pdfToExcel.noText")} ${t("pdfToExcel.scannedNotice")}`
          );
        } else {
          setNotice(t("pdfToExcel.noTables"));
        }
      } else {
        setNotice(t("pdfToExcel.ready"));
      }
    } catch (caught) {
      const pdfError = caught as { name?: string; message?: string };

      if (
        pdfError.name === "PasswordException" ||
        /password|encrypted/i.test(pdfError.message ?? "")
      ) {
        setError(t("pdfToExcel.password"));
      } else {
        setError(t("pdfToExcel.error"));
      }

      setFile(null);
    } finally {
      if (task) {
        try {
          await task.destroy();
        } catch {
          // The PDF task may already have been closed.
        }
      }

      setLoading(false);
    }
  }

  async function openPreview(pageNumber: number) {
    if (!file) return;

    setPreviewPage(pageNumber);
    setPreviewLoading(true);
    setPreviewImage("");
    setZoom(100);

    let task: PdfLoadingTask | null = null;

    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      task = pdfjs.getDocument({
        data: new Uint8Array(await file.arrayBuffer()),
      }) as unknown as PdfLoadingTask;

      const pdf = await task.promise;
      const page = await pdf.getPage(pageNumber);

      const image = await renderPageImage(
        page as unknown as PdfPage,
        2,
        "image/png"
      );

      setPreviewImage(image);
      page.cleanup();
    } catch {
      setError(t("pdfToExcel.error"));
      setPreviewPage(null);
    } finally {
      if (task) {
        try {
          await task.destroy();
        } catch {
          // The PDF task may already have been closed.
        }
      }

      setPreviewLoading(false);
    }
  }

  async function exportWorkbook() {
    if (pages.length === 0 || exporting) return;

    setExporting(true);
    setError("");

    try {
      const XLSX = await import("xlsx");
      const workbook = XLSX.utils.book_new();

      for (const page of pages) {
        const worksheet = XLSX.utils.aoa_to_sheet(page.rows);

        XLSX.utils.book_append_sheet(
          workbook,
          worksheet,
          `Page ${page.pageNumber}`
        );
      }

      const baseName = (file?.name ?? "document").replace(/\.pdf$/i, "");
      XLSX.writeFile(workbook, `${baseName}.xlsx`);
    } catch {
      setError(t("pdfToExcel.error"));
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className={styles.workspace} dir={direction}>
      {!file && header}

      {!file && (
        <section className={styles.uploadSection}>
          <GlobalToolUploadArea
            inputRef={inputRef}
            accept=".pdf,application/pdf"
            emptyState
            instructionText="Drag and drop your PDF file here"
            triggerLabel="Upload PDF"
            disabled={loading}
            onChange={(event) => {
              void handleFile(event.currentTarget.files?.[0] ?? null);
              event.currentTarget.value = "";
            }}
            onFilesDrop={(dropped) => {
              if (dropped.length > 0) void handleFile(dropped[0]);
            }} wrapperClassName="ff-global-upload-frame"
          />
        </section>
      )}

      {file && (
        <section className={styles.fileSection}>
          <div className={styles.fileHeader}>
            <div className={styles.fileDetails}>
              <span className={styles.fileLabel}>
                {t("pdfToExcel.fileLabel")}
              </span>
              <strong className={styles.fileName}>{file.name}</strong>
            </div>

            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => openMenuRef.current?.()}
              disabled={loading || exporting}
            >
              {t("upload.replaceFile")}
            </button>
          </div>

          <UploadSourceMenu
  inputRef={inputRef}
  openMenuRef={openMenuRef}
  menuAnchorRef={uploadMenuAnchorRef}
  accept=".pdf,application/pdf"
  disabled={loading || exporting}
  onChange={(event) => {
    void handleFile(event.currentTarget.files?.[0] ?? null);
    event.currentTarget.value = "";
  }}
  showTrigger={false}
  showHelper={false}
/>
        </section>
      )}

      {loading && (
        <p className={styles.status}>{t("pdfToExcel.loading")}</p>
      )}

      {error && <p className={styles.error}>{error}</p>}
      {notice && <p className={styles.notice}>{notice}</p>}

      {pages.length > 0 && (
        <section className={styles.results}>
          <div className={styles.resultsHeader}>
            <div>
              <h2>{t("pdfToExcel.summary")}</h2>
              <p>{pages.length}</p>
            </div>

            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => void exportWorkbook()}
              disabled={exporting || loading}
            >
              {exporting
                ? t("pdfToExcel.exporting")
                : t("pdfToExcel.export")}
            </button>
          </div>

          <p className={styles.limitation}>
            {t("pdfToExcel.limitations")}
          </p>

          <div className={styles.pageGrid}>
            {pages.map((page) => (
              <button
                type="button"
                className={styles.pageCard}
                key={page.pageNumber}
                onClick={() => void openPreview(page.pageNumber)}
              >
                <img
                  src={page.image}
                  alt={`${t("pdfToExcel.page")} ${page.pageNumber}`}
                />
                <span>
                  {t("pdfToExcel.page")} {page.pageNumber}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {previewPage !== null && (
        <div
          className={styles.previewOverlay}
          role="dialog"
          aria-modal="true"
          aria-label={t("pdfToExcel.preview")}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setPreviewPage(null);
            }
          }}
        >
          <div className={styles.previewDialog}>
            <div className={styles.previewHeader}>
              <strong>
                {t("pdfToExcel.page")} {previewPage}
              </strong>

              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => setPreviewPage(null)}
              >
                {t("pdfToExcel.close")}
              </button>
            </div>

            <div className={styles.previewControls}>
              <label htmlFor="pdf-excel-zoom">
                {t("pdfToExcel.zoom")}
              </label>

              <input
                id="pdf-excel-zoom"
                type="range"
                min="50"
                max="400"
                step="10"
                value={zoom}
                onChange={(event) => setZoom(Number(event.target.value))}
              />

              <span>{zoom}%</span>
            </div>

            <div className={styles.previewViewport}>
              {previewLoading ? (
                <p className={styles.status}>
                  {t("pdfToExcel.loading")}
                </p>
              ) : previewImage ? (
                <img
                  src={previewImage}
                  alt={`${t("pdfToExcel.page")} ${previewPage}`}
                  style={{ width: `${zoom}%` }}
                />
              ) : null}
            </div>
          </div>
        </div>
      )}
    {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/pdf-to-excel-illustration.png"
            alt="Convert a PDF table into an editable Excel spreadsheet"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
    <RelatedToolsSection items={relatedTools} />
    </div>
  );
}