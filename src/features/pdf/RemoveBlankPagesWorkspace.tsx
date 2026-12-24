"use client";

import { useEffect, useRef, useState } from "react";
type PdfJsDocument = import("pdfjs-dist").PDFDocumentProxy;
type PdfJsLoadingTask = ReturnType<typeof import("pdfjs-dist").getDocument>;
type PdfJsRenderTask = ReturnType<import("pdfjs-dist").PDFPageProxy["render"]>;
import { PDFDocument } from "pdf-lib";
import useLocalization from "@/features/localization/useLocalization";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";import styles from "./RemoveBlankPagesWorkspace.module.css";

type PageStatus = "blank" | "suspicious" | "content";
type WorkMode = "automatic" | "review";

type ScannedPage = {
  sourceIndex: number;
  preview: string;
  status: PageStatus;
  nonWhitePercent: number;
  selected: boolean;
};

const SCAN_SCALE = 1.5;
const BLANK_THRESHOLD_PERCENT = 0.1;
const SUSPICIOUS_THRESHOLD_PERCENT = 0.5;
const MAX_CANVAS_PIXELS = 25_000_000;
const MAX_CANVAS_DIMENSION = 32767;

function safeBaseName(filename: string) {
  return filename.replace(/\.pdf$/i, "").replace(/[<>:"/\\|?*]+/g, "-");
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getPageStatus(percent: number): PageStatus {
  if (percent <= BLANK_THRESHOLD_PERCENT) return "blank";
  if (percent <= SUSPICIOUS_THRESHOLD_PERCENT) return "suspicious";
  return "content";
}

function createThumbnail(canvas: HTMLCanvasElement) {
  const thumbnail = document.createElement("canvas");
  const maxWidth = 150;
  const ratio = Math.min(1, maxWidth / canvas.width);

  thumbnail.width = Math.max(1, Math.round(canvas.width * ratio));
  thumbnail.height = Math.max(1, Math.round(canvas.height * ratio));

  const context = thumbnail.getContext("2d");
  if (!context) {
    throw new Error("removeBlankPages.thumbnailError");
  }

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, thumbnail.width, thumbnail.height);
  context.drawImage(canvas, 0, 0, thumbnail.width, thumbnail.height);

  const result = thumbnail.toDataURL("image/jpeg", 0.72);
  thumbnail.width = 0;
  thumbnail.height = 0;

  return result;
}

function analyzeCanvas(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    throw new Error("removeBlankPages.canvasError");
  }

  const totalPixels = canvas.width * canvas.height;
  let nonWhitePixels = 0;

  // Read the canvas in small vertical chunks to limit temporary memory use.
  // A pixel is non-white if any RGB channel is below 245.
  // This white safety margin helps avoid classifying faint marks as blank.
  const chunkRows = 128;

  for (let y = 0; y < canvas.height; y += chunkRows) {
    const rows = Math.min(chunkRows, canvas.height - y);
    const pixels = context.getImageData(
      0,
      y,
      canvas.width,
      rows
    ).data;

    for (let offset = 0; offset < pixels.length; offset += 4) {
      if (
        pixels[offset] < 245 ||
        pixels[offset + 1] < 245 ||
        pixels[offset + 2] < 245
      ) {
        nonWhitePixels += 1;
      }
    }
  }

  return (nonWhitePixels / totalPixels) * 100;
}

export default function RemoveBlankPagesWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "remove-blank-pages");
  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();

  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<ScannedPage[]>([]);
  const [mode, setMode] = useState<WorkMode>("automatic");
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [scanComplete, setScanComplete] = useState(false);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [outputName, setOutputName] = useState("");
  const [previewPage, setPreviewPage] = useState<number | null>(null);
  const [previewZoom, setPreviewZoom] = useState(100);
  const [previewDocument, setPreviewDocument] = useState<PdfJsDocument | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState("");
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const previewLoadingTaskRef = useRef<PdfJsLoadingTask | null>(null);
  const previewRenderTaskRef = useRef<PdfJsRenderTask | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const loadingTaskRef = useRef<{ destroy: () => Promise<void> } | null>(null);
  const relatedTools = getRelatedTools("remove-blank-pages", "pdf", 12);

  const blankCount = pages.filter((page) => page.status === "blank").length;
  const suspiciousCount = pages.filter((page) => page.status === "suspicious").length;
  const selectedCount = pages.filter((page) => page.selected).length;
  const remainingCount = pages.length - selectedCount;

  useEffect(() => {
    setHasFiles(Boolean(file));
  }, [file, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  useEffect(() => {
    return () => {
      const task = loadingTaskRef.current;
      loadingTaskRef.current = null;
      if (task) void task.destroy().catch(() => undefined);

      const previewRender = previewRenderTaskRef.current;
      previewRenderTaskRef.current = null;
      if (previewRender) {
        try {
          previewRender.cancel();
        } catch {
          // The render may already have completed.
        }
      }

      const previewTask = previewLoadingTaskRef.current;
      previewLoadingTaskRef.current = null;
      if (previewTask) void previewTask.destroy().catch(() => undefined);
    };
  }, []);

  useEffect(() => {
    if (previewPage === null || !file) {
      setPreviewDocument(null);
      setPreviewLoading(false);
      return;
    }

    let cancelled = false;
    let task: PdfJsLoadingTask | null = null;

    setPreviewLoading(true);
    setPreviewError("");
    setPreviewDocument(null);

    void (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        if (cancelled) return;

        task = pdfjs.getDocument({
          data: new Uint8Array(await file.arrayBuffer()),
          disableWorkerRendering: true,
        });

        previewLoadingTaskRef.current = task;
        const document = await task.promise;

        if (cancelled) {
          await task.destroy().catch(() => undefined);
          return;
        }

        setPreviewDocument(document);
      } catch {
        if (!cancelled) {
          setPreviewError(t("splitPdf.group.enlargedPreviewError"));
          setPreviewLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;

      const render = previewRenderTaskRef.current;
      previewRenderTaskRef.current = null;
      if (render) {
        try {
          render.cancel();
        } catch {
          // The render may already have completed.
        }
      }

      if (task && previewLoadingTaskRef.current === task) {
        previewLoadingTaskRef.current = null;
        void task.destroy().catch(() => undefined);
      }
    };
  }, [previewPage, file, t]);

  useEffect(() => {
    if (previewPage === null || !previewDocument) return;

    let cancelled = false;
    let pageProxy: import("pdfjs-dist").PDFPageProxy | null = null;

    const render = async () => {
      const canvas = previewCanvasRef.current;
      if (!canvas) return;

      setPreviewLoading(true);
      setPreviewError("");

      try {
        pageProxy = await previewDocument.getPage(previewPage + 1);
        if (cancelled) {
          pageProxy.cleanup();
          return;
        }

        const viewport = pageProxy.getViewport({
          scale: 1.5 * previewZoom / 100,
        });
        const width = Math.ceil(viewport.width);
        const height = Math.ceil(viewport.height);

        if (
          width > MAX_CANVAS_DIMENSION ||
          height > MAX_CANVAS_DIMENSION ||
          width * height > MAX_CANVAS_PIXELS
        ) {
          throw new Error("preview-too-large");
        }

        const context = canvas.getContext("2d");
        if (!context) throw new Error("preview-canvas-error");

        canvas.width = width;
        canvas.height = height;

        const renderTask = pageProxy.render({
          canvas,
          canvasContext: context,
          viewport,
          background: "#ffffff",
        });

        previewRenderTaskRef.current = renderTask;
        await renderTask.promise;

        if (!cancelled) setPreviewLoading(false);
      } catch (cause) {
        if (!cancelled) {
          setPreviewError(t("splitPdf.group.enlargedPreviewError"));
          setPreviewLoading(false);
        }
      } finally {
        if (previewRenderTaskRef.current) {
          previewRenderTaskRef.current = null;
        }
        pageProxy?.cleanup();
      }
    };

    void render();

    return () => {
      cancelled = true;
      const renderTask = previewRenderTaskRef.current;
      previewRenderTaskRef.current = null;

      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // The render may already have completed.
        }
      }
      pageProxy?.cleanup();
    };
  }, [previewPage, previewZoom, previewDocument, t]);

  function closePreview() {
    setPreviewPage(null);
    setPreviewDocument(null);
    setPreviewError("");
    setPreviewLoading(false);
  }

  function openPreview(sourceIndex: number) {
    setPreviewZoom(100);
    setPreviewError("");
    setPreviewPage(sourceIndex);
  }

  function invalidateOutput() {
    setOutputBlob(null);
    setOutputName("");
    setMessage("");
  }

  async function scanPdf(selected: File): Promise<ScannedPage[]> {
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

    const loadingTask = pdfjs.getDocument({
      data: new Uint8Array(await selected.arrayBuffer()),
      disableWorkerRendering: true,
    });

    loadingTaskRef.current = loadingTask;

    try {
      const pdf = await loadingTask.promise;
      const results: ScannedPage[] = [];

      for (let index = 1; index <= pdf.numPages; index += 1) {
        const page = await pdf.getPage(index);
        const viewport = page.getViewport({ scale: SCAN_SCALE });
        const width = Math.ceil(viewport.width);
        const height = Math.ceil(viewport.height);
        const pixelCount = width * height;

        if (
          width > MAX_CANVAS_DIMENSION ||
          height > MAX_CANVAS_DIMENSION ||
          pixelCount > MAX_CANVAS_PIXELS
        ) {
          page.cleanup();
          throw new Error("removeBlankPages.pageTooLarge");
        }

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d", {
          willReadFrequently: true,
        });

        if (!context) {
          page.cleanup();
          throw new Error("removeBlankPages.canvasError");
        }

        canvas.width = width;
        canvas.height = height;

        try {
          await page.render({
            canvas,
            canvasContext: context,
            viewport,
            annotationMode: pdfjs.AnnotationMode.ENABLE,
            background: "#ffffff",
          }).promise;

          const nonWhitePercent = analyzeCanvas(canvas);
          const status = getPageStatus(nonWhitePercent);
          const preview = createThumbnail(canvas);

          results.push({
            sourceIndex: index - 1,
            preview,
            status,
            nonWhitePercent,
            selected: status === "blank",
          });
        } finally {
          page.cleanup();
          canvas.width = 0;
          canvas.height = 0;
        }
      }

      return results;
    } finally {
      if (loadingTaskRef.current === loadingTask) {
        loadingTaskRef.current = null;
      }
      await loadingTask.destroy().catch(() => undefined);
    }
  }

  async function handleFile(selected: File | null) {
    if (!selected) return;

    if (
      selected.type !== "application/pdf" &&
      !selected.name.toLowerCase().endsWith(".pdf")
    ) {
      setError(t("removeBlankPages.invalidFile"));
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");
    closePreview();
    setFile(null);
    setPages([]);
    setScanComplete(false);
    invalidateOutput();

    const previousTask = loadingTaskRef.current;
    if (previousTask) {
      loadingTaskRef.current = null;
      await previousTask.destroy().catch(() => undefined);
    }

    try {
      const scanned = await scanPdf(selected);

      setFile(selected);
      setPages(scanned);
      setScanComplete(true);

      if (scanned.length === 0) {
        setMessage(t("removeBlankPages.noPages"));
      } else if (!scanned.some((page) => page.status === "blank")) {
        setMessage(t("removeBlankPages.noBlankPages"));
      } else {
        setMessage(t("removeBlankPages.scanComplete"));
      }
    } catch (cause) {
      setError(
        cause instanceof Error && cause.message.startsWith("removeBlankPages.")
          ? t(cause.message)
          : t("removeBlankPages.scanError"),
      );
    } finally {
      setLoading(false);
    }
  }

  function togglePage(sourceIndex: number) {
    setPages((current) =>
      current.map((page) =>
        page.sourceIndex === sourceIndex
          ? { ...page, selected: !page.selected }
          : page,
      ),
    );
    invalidateOutput();
  }

  function selectAll() {
    setPages((current) => current.map((page) => ({ ...page, selected: true })));
    invalidateOutput();
  }

  function deselectAll() {
    setPages((current) => current.map((page) => ({ ...page, selected: false })));
    invalidateOutput();
  }

  function changeMode(nextMode: WorkMode) {
    setMode(nextMode);
    setError("");
    invalidateOutput();

    if (nextMode === "automatic") {
      setPages((current) =>
        current.map((page) => ({
          ...page,
          selected: page.status === "blank",
        })),
      );
    }
  }

  async function exportPdf() {
    if (!file || !scanComplete) {
      setError(t("removeBlankPages.noFile"));
      return;
    }

    if (selectedCount === 0) {
      setError(t("removeBlankPages.nothingSelected"));
      return;
    }

    if (remainingCount <= 0) {
      setError(t("removeBlankPages.keepOnePage"));
      return;
    }

    setBusy(true);
    setError("");
    setMessage("");
    invalidateOutput();

    try {
      const source = await PDFDocument.load(await file.arrayBuffer());
      const output = await PDFDocument.create();
      const retainedIndexes = pages
        .filter((page) => !page.selected)
        .map((page) => page.sourceIndex);

      const copiedPages = await output.copyPages(source, retainedIndexes);
      copiedPages.forEach((page) => output.addPage(page));

      const bytes = await output.save();
      const blob = new Blob([Uint8Array.from(bytes)], {
        type: "application/pdf",
      });

      const filename = `${safeBaseName(file.name)}-cleaned.pdf`;
      setOutputBlob(blob);
      setOutputName(filename);
      setMessage(t("removeBlankPages.ready"));
    } catch {
      setError(t("removeBlankPages.exportError"));
    } finally {
      setBusy(false);
    }
  }

  const statusLabel = (status: PageStatus) => {
    if (status === "blank") return t("removeBlankPages.blank");
    if (status === "suspicious") return t("removeBlankPages.suspicious");
    return t("removeBlankPages.content");
  };

  return (
    <main className={styles.page}>
      <section className={styles.workspace}>
        {!file && (
          <div className={styles.emptyState}>
            <div className={styles.pageHeader}>{header}</div>
            <GlobalToolUploadArea
              inputRef={inputRef}
              wrapperClassName={["ff-global-upload-frame", (styles.uploadArea)].filter(Boolean).join(" ")}
              accept=".pdf,application/pdf"
              emptyState
              instructionText={t("removeBlankPages.dropFile")}
              triggerLabel={t("removeBlankPages.upload")}
              helperText={t("upload.privacy")}
              disabled={loading || busy}
              onChange={(event) => {
                void handleFile(event.currentTarget.files?.[0] ?? null);
                event.currentTarget.value = "";
              }}
              onFilesDrop={(files) => {
                if (files.length > 0) void handleFile(files[0]);
              }}
            />
          </div>
        )}

        {loading && (
          <p className={styles.status} role="status">
            {t("removeBlankPages.scanning")}
          </p>
        )}

        {file && (
          <>
            <div className={styles.fileHeader}>
              <div className={styles.fileInfo}>
                <strong>{file.name}</strong>
                <span>{t("removeBlankPages.pageCount").replace("{count}", String(pages.length))}</span>
              </div>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => inputRef.current?.click()}
                disabled={loading || busy}
              >
                {t("removeBlankPages.replace")}
              </button>
              <GlobalToolUploadArea
                inputRef={inputRef}
                accept=".pdf,application/pdf"
                showTrigger={false}
                showHelper={false}
                disabled={loading || busy}
                onChange={(event) => {
                  void handleFile(event.currentTarget.files?.[0] ?? null);
                  event.currentTarget.value = "";
                }}
                onFilesDrop={(files) => {
                  if (files.length > 0) void handleFile(files[0]);
                }} wrapperClassName="ff-global-upload-frame"
              />
            </div>

            {scanComplete && (
              <>
                <div className={styles.modeGroup} role="group" aria-label={t("removeBlankPages.mode")}>
                  <button
                    type="button"
                    className={mode === "automatic" ? styles.activeButton : styles.secondaryButton}
                    onClick={() => changeMode("automatic")}
                    disabled={busy}
                  >
                    {t("removeBlankPages.automatic")}
                  </button>
                  <button
                    type="button"
                    className={mode === "review" ? styles.activeButton : styles.secondaryButton}
                    onClick={() => changeMode("review")}
                    disabled={busy}
                  >
                    {t("removeBlankPages.review")}
                  </button>
                </div>

                <div className={styles.summary}>
                  <div>
                    <span>{t("removeBlankPages.blankPages")}</span>
                    <strong>{blankCount}</strong>
                  </div>
                  <div>
                    <span>{t("removeBlankPages.suspiciousPages")}</span>
                    <strong>{suspiciousCount}</strong>
                  </div>
                  <div>
                    <span>{t("removeBlankPages.toRemove")}</span>
                    <strong>{selectedCount}</strong>
                  </div>
                  <div>
                    <span>{t("removeBlankPages.toKeep")}</span>
                    <strong>{remainingCount}</strong>
                  </div>
                </div>

                {mode === "automatic" && (
                  <p className={styles.description}>
                    {t("removeBlankPages.automaticDescription")}
                  </p>
                )}

                {mode === "review" && (
                  <>
                    <p className={styles.description}>
                      {t("removeBlankPages.reviewDescription")}
                    </p>
                    <div className={styles.selectionControls}>
                      <button type="button" className={styles.secondaryButton} onClick={selectAll} disabled={busy}>
                        {t("removeBlankPages.selectAll")}
                      </button>
                      <button type="button" className={styles.secondaryButton} onClick={deselectAll} disabled={busy}>
                        {t("removeBlankPages.deselectAll")}
                      </button>
                    </div>

                    <div className={styles.pageGrid}>
                      {pages.map((page) => (
                        <label
                          key={page.sourceIndex}
                          className={`${styles.pageCard} ${page.selected ? styles.pageSelected : ""}`}
                        >
                          <div className={styles.pageCardHeader}>
                            <input
                              type="checkbox"
                              checked={page.selected}
                              onChange={() => togglePage(page.sourceIndex)}
                              disabled={busy}
                            />
                            <span>{t("removeBlankPages.pageNumber").replace("{count}", String(page.sourceIndex + 1))}</span>
                          </div>
                          <button
                            type="button"
                            className={styles.previewTrigger}
                            onClick={(event) => {
                              event.preventDefault();
                              event.stopPropagation();
                              openPreview(page.sourceIndex);
                            }}
                            disabled={busy}
                            aria-label={t("splitPdf.group.enlargedPageTitle").replace("{number}", String(page.sourceIndex + 1))}
                          >
                            <img
                              src={page.preview}
                              alt={t("removeBlankPages.pagePreview").replace("{page}", String(page.sourceIndex + 1))}
                            />
                          </button>
                          <span className={`${styles.statusBadge} ${styles[page.status]}`}>
                            {statusLabel(page.status)}
                          </span>
                          <small>
                            {page.nonWhitePercent.toFixed(3)}%
                          </small>
                        </label>
                      ))}
                    </div>
                  </>
                )}

                {mode === "automatic" && (
                  <div className={styles.automaticSummary}>
                    <p>{t("removeBlankPages.automaticSelected").replace("{count}", String(selectedCount))}</p>
                    {suspiciousCount > 0 && (
                      <p className={styles.warning}>{t("removeBlankPages.suspiciousWarning")}</p>
                    )}
                  </div>
                )}

                <div className={styles.actionRow}>
                  <button
                    type="button"
                    className={styles.exportButton}
                    onClick={() => void exportPdf()}
                    disabled={busy || loading || selectedCount === 0 || remainingCount === 0}
                  >
                    {busy ? t("removeBlankPages.processing") : t("removeBlankPages.removeAndDownload")}
                  </button>

                  {outputBlob && (
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={() => downloadBlob(outputBlob, outputName)}
                    >
                      {t("removeBlankPages.download")}
                    </button>
                  )}
                </div>
              </>
            )}
          </>
        )}

        {error && <p className={styles.error} role="alert">{error}</p>}
        {message && <p className={styles.message} role="status">{message}</p>}

        {previewPage !== null && (
          <div
            className={styles.previewOverlay}
            role="dialog"
            aria-modal="true"
            aria-label={t("splitPdf.group.enlargedPageTitle").replace("{number}", String(previewPage + 1))}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closePreview();
            }}
          >
            <div className={styles.previewDialog}>
              <div className={styles.previewHeader}>
                <h2>
                  {t("splitPdf.group.enlargedPageTitle").replace("{number}", String(previewPage + 1))}
                </h2>
                <button
                  type="button"
                  className={styles.previewClose}
                  onClick={closePreview}
                  aria-label={t("splitPdf.group.closePreview")}
                >
                  ֳ—
                </button>
              </div>

              <div className={styles.previewZoomControl}>
                <label htmlFor="remove-blank-pages-zoom">
                  {t("pdfToExcel.zoom")}
                </label>
                <input
                  id="remove-blank-pages-zoom"
                  type="range"
                  min="50"
                  max="400"
                  step="10"
                  value={previewZoom}
                  onChange={(event) => setPreviewZoom(Number(event.target.value))}
                />
                <span>{previewZoom}%</span>
              </div>

              <div className={styles.previewViewport}>
                {previewLoading && (
                  <p className={styles.previewStatus} role="status">
                    {t("splitPdf.group.renderingPreview")}
                  </p>
                )}
                {previewError && (
                  <p className={styles.previewStatus} role="alert">
                    {previewError}
                  </p>
                )}
                <canvas
                  ref={previewCanvasRef}
                  className={styles.previewCanvas}
                  aria-label={t("splitPdf.group.enlargedPageAlt").replace("{number}", String(previewPage + 1))}
                />
              </div>

              <div className={styles.previewNavigation}>
                <button
                  type="button"
                  className={styles.secondaryButton}
                  disabled={previewPage <= 0}
                  onClick={() => setPreviewPage((current) => current === null ? null : Math.max(0, current - 1))}
                >
                  {t("removeBlankPages.pageNumber").replace("{count}", String(Math.max(1, previewPage)))}
                </button>
                <span>
                  {t("removeBlankPages.pageNumber").replace("{count}", String(previewPage + 1))}
                  {" / "}
                  {pages.length}
                </span>
                <button
                  type="button"
                  className={styles.secondaryButton}
                  disabled={previewPage >= pages.length - 1}
                  onClick={() => setPreviewPage((current) => current === null ? null : Math.min(pages.length - 1, current + 1))}
                >
                  {t("removeBlankPages.pageNumber").replace("{count}", String(Math.min(pages.length, previewPage + 2)))}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/remove-blank-pages-illustration.png"
            alt="Remove empty pages from a PDF while keeping pages that contain content"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}