"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";
import { PDFDocument } from "pdf-lib";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import UploadedFileName from "@/components/UploadedFileName";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "../localization/useLocalization";
import styles from "./CropPdfWorkspace.module.css";
import UploadSourceMenu from "@/components/UploadSourceMenu";

type CropRect = { x: number; y: number; width: number; height: number };
type Interaction = {
  mode: "draw" | "move" | "resize";
  startX: number;
  startY: number;
  initial: CropRect | null;
};

const DEFAULT_MARGINS = { top: 0, bottom: 0, left: 0, right: 0 };

function clamp(value: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

function parsePageRange(value: string, pageCount: number): number[] | null {
  const pages = new Set<number>();
  const parts = value.split(",").map((part) => part.trim());

  if (!parts.length || parts.some((part) => !part)) return null;

  for (const part of parts) {
    const match = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(part);
    if (!match) return null;

    const first = Number(match[1]);
    const last = Number(match[2] ?? match[1]);

    if (
      !Number.isInteger(first) ||
      !Number.isInteger(last) ||
      first < 1 ||
      last < first ||
      last > pageCount
    ) return null;

    for (let page = first; page <= last; page++) pages.add(page - 1);
  }

  return [...pages].sort((a, b) => a - b);
}

export default function CropPdfWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "crop-pdf");
  const {
  header,
  setHasFiles,
  setOpenFilePicker,
  setOpenUploadMenu,
  uploadMenuAnchorRef,
} = useToolFileState();

  const [file, setFile] = useState<File | null>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [mode, setMode] = useState<"margins" | "free">("margins");
  const [allPages, setAllPages] = useState(true);
  const [pageRange, setPageRange] = useState("1");
  const [margins, setMargins] = useState(DEFAULT_MARGINS);
  const [selection, setSelection] = useState<CropRect | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const taskRef = useRef<PDFDocumentLoadingTask | null>(null);
  const interactionRef = useRef<Interaction | null>(null);

  const relatedTools = getRelatedTools("crop-pdf", "pdf", 12);

  useEffect(() => {
    setHasFiles(file !== null);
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
      void taskRef.current?.destroy().catch(() => undefined);
    };
  }, []);

  const renderPreview = useCallback(async () => {
    if (!pdf || !canvasRef.current) return;

    try {
      const page = await pdf.getPage(1);
      const viewport = page.getViewport({ scale: 1.35, rotation: 0 });
      const canvas = canvasRef.current;
      if (!canvas) return;

      const context = canvas.getContext("2d");
      if (!context) throw new Error(t("cropPdf.previewError"));

      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      await page.render({ canvas, canvasContext: context, viewport }).promise;
    } catch {
      setError(t("cropPdf.previewError"));
    }
  }, [pdf, t]);

  useEffect(() => {
    void renderPreview();
  }, [renderPreview]);

  async function loadPdf(selected: File) {
    if (
      !selected.name.toLowerCase().endsWith(".pdf") &&
      selected.type !== "application/pdf"
    ) {
      setError(t("cropPdf.invalidFile"));
      return;
    }

    setIsLoading(true);
    setError("");
    setPdf(null);
    setSelection(null);

    try {
      await taskRef.current?.destroy().catch(() => undefined);

      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      const task = pdfjs.getDocument({
        data: new Uint8Array(await selected.arrayBuffer()),
        disableWorkerRendering: true,
      });

      taskRef.current = task;
      const document = await task.promise;

      setFile(selected);
      setPdf(document);
      setPageCount(document.numPages);
      setPageRange(`1-${document.numPages}`);
    } catch {
      setError(t("cropPdf.loadError"));
    } finally {
      setIsLoading(false);
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    if (selected) void loadPdf(selected);
    event.target.value = "";
  }

  function getPoint(event: ReactPointerEvent<SVGSVGElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    return {
      x: clamp((event.clientX - bounds.left) / bounds.width),
      y: clamp((event.clientY - bounds.top) / bounds.height),
    };
  }

  function handlePointerDown(event: ReactPointerEvent<SVGSVGElement>) {
    if (mode !== "free") return;
    event.preventDefault();

    const point = getPoint(event);
    const target = (event.target as SVGElement).getAttribute("data-handle");
    const interactionMode =
      target === "resize" ? "resize" :
      target === "move" && selection ? "move" : "draw";

    interactionRef.current = {
      mode: interactionMode,
      startX: point.x,
      startY: point.y,
      initial: selection,
    };

    event.currentTarget.setPointerCapture(event.pointerId);

    if (interactionMode === "draw") {
      setSelection({ x: point.x, y: point.y, width: 0, height: 0 });
    }
  }

  function handlePointerMove(event: ReactPointerEvent<SVGSVGElement>) {
    const interaction = interactionRef.current;
    if (!interaction) return;

    const point = getPoint(event);
    const dx = point.x - interaction.startX;
    const dy = point.y - interaction.startY;

    if (interaction.mode === "draw") {
      setSelection({
        x: Math.min(interaction.startX, point.x),
        y: Math.min(interaction.startY, point.y),
        width: Math.abs(dx),
        height: Math.abs(dy),
      });
      return;
    }

    if (!interaction.initial) return;

    if (interaction.mode === "move") {
      const initial = interaction.initial;
      setSelection({
        ...initial,
        x: clamp(initial.x + dx, 0, 1 - initial.width),
        y: clamp(initial.y + dy, 0, 1 - initial.height),
      });
    } else {
      const initial = interaction.initial;
      setSelection({
        ...initial,
        width: clamp(initial.width + dx, 0.02, 1 - initial.x),
        height: clamp(initial.height + dy, 0.02, 1 - initial.y),
      });
    }
  }

  function handlePointerUp() {
    interactionRef.current = null;
    setSelection((current) => {
      if (!current || current.width < 0.02 || current.height < 0.02) return null;
      return current;
    });
  }

  function updateMargin(
    side: keyof typeof DEFAULT_MARGINS,
    value: string,
  ) {
    const number = value === "" ? 0 : Number(value);
    if (!Number.isFinite(number) || number < 0) return;
    setMargins((current) => ({ ...current, [side]: number }));
  }

  async function exportPdf() {
    if (!file || !pdf || isExporting) return;

    setError("");

    const selectedPages = allPages
      ? Array.from({ length: pageCount }, (_, index) => index)
      : parsePageRange(pageRange, pageCount);

    if (!selectedPages || selectedPages.length === 0) {
      setError(t("cropPdf.invalidRange"));
      return;
    }

    if (mode === "free" && (
      !selection ||
      selection.width < 0.02 ||
      selection.height < 0.02
    )) {
      setError(t("cropPdf.noSelection"));
      return;
    }

    setIsExporting(true);

    try {
      const output = await PDFDocument.load(await file.arrayBuffer());

      for (const index of selectedPages) {
        const page = output.getPage(index);
        const box = page.getCropBox();
        let x: number;
        let y: number;
        let width: number;
        let height: number;

        if (mode === "margins") {
          const factor = 72 / 25.4;
          const left = margins.left * factor;
          const right = margins.right * factor;
          const top = margins.top * factor;
          const bottom = margins.bottom * factor;

          x = box.x + left;
          y = box.y + bottom;
          width = box.width - left - right;
          height = box.height - top - bottom;
        } else {
          const rect = selection!;
          x = box.x + rect.x * box.width;
          y = box.y + (1 - rect.y - rect.height) * box.height;
          width = rect.width * box.width;
          height = rect.height * box.height;
        }

        if (
          width <= 1 ||
          height <= 1 ||
          x < box.x - 0.01 ||
          y < box.y - 0.01 ||
          x + width > box.x + box.width + 0.01 ||
          y + height > box.y + box.height + 0.01
        ) {
          throw new Error(t("cropPdf.invalidMargins"));
        }

        page.setCropBox(x, y, width, height);
      }

      const bytes = await output.save();
      const blob = new Blob([new Uint8Array(bytes).buffer as ArrayBuffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      const baseName = file.name.replace(/\.pdf$/i, "");

      anchor.href = url;
      anchor.download = `${baseName}-cropped.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : t("cropPdf.exportError"),
      );
    } finally {
      setIsExporting(false);
    }
  }

  const marginFields: {
    key: keyof typeof DEFAULT_MARGINS;
    label: string;
  }[] = [
    { key: "top", label: t("cropPdf.top") },
    { key: "bottom", label: t("cropPdf.bottom") },
    { key: "left", label: t("cropPdf.left") },
    { key: "right", label: t("cropPdf.right") },
  ];

  return (
    <div className={styles.workspace}>
      {file === null ? (
        <div className={styles.emptyState}>
          <div className="tool-page-header">{header}</div>
          <GlobalToolUploadArea
            inputRef={inputRef}
            wrapperClassName={["ff-global-upload-frame", (styles.uploadArea)].filter(Boolean).join(" ")}
            accept="application/pdf,.pdf"
            emptyState
            instructionText={t("cropPdf.dropFile")}
            triggerLabel={t("cropPdf.upload")}
            helperText={t("upload.privacy")}
            disabled={isLoading}
            onChange={handleFileChange}
            onFilesDrop={(files) => {
              if (files[0]) void loadPdf(files[0]);
            }}
            showTrigger
          />
          {isLoading && <p className={styles.status}>{t("cropPdf.loading")}</p>}
        </div>
      ) : (
        <>
          <div className={styles.fileHeader}>
            <div className={styles.fileInfo}>
              <UploadedFileName value={file.name} />
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => openMenuRef.current?.()}
              >
                {t("cropPdf.replace")}
              </button>
              <UploadSourceMenu
  inputRef={inputRef}
  openMenuRef={openMenuRef}
  menuAnchorRef={uploadMenuAnchorRef}
  onChange={handleFileChange}
  accept="application/pdf,.pdf"
  disabled={isLoading || isExporting}
  showTrigger={false}
  showHelper={false}
/>
            </div>
            <button
              type="button"
              className={styles.exportButton}
              onClick={() => void exportPdf()}
              disabled={isExporting || isLoading}
            >
              {isExporting ? t("cropPdf.processing") : t("cropPdf.download")}
            </button>
          </div>

          <div className={styles.toolbar}>
            <div className={styles.modeGroup}>
              <button
                type="button"
                className={mode === "margins" ? styles.activeButton : styles.secondaryButton}
                aria-pressed={mode === "margins"}
                onClick={() => setMode("margins")}
              >
                {t("cropPdf.marginMode")}
              </button>
              <button
                type="button"
                className={mode === "free" ? styles.activeButton : styles.secondaryButton}
                aria-pressed={mode === "free"}
                onClick={() => setMode("free")}
              >
                {t("cropPdf.freeMode")}
              </button>
            </div>

            {mode === "margins" ? (
              <div className={styles.marginGrid}>
                {marginFields.map((field) => (
                  <label key={field.key} className={styles.controlLabel}>
                    {field.label} (mm)
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      value={margins[field.key]}
                      onChange={(event) =>
                        updateMargin(field.key, event.target.value)
                      }
                    />
                  </label>
                ))}
              </div>
            ) : (
              <div className={styles.freeControls}>
                <p>{t("cropPdf.freeInstructions")}</p>
                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={() => setSelection(null)}
                >
                  {t("cropPdf.resetSelection")}
                </button>
              </div>
            )}
          </div>

          <div className={styles.pageSettings}>
            <label className={styles.checkLabel}>
              <input
                type="checkbox"
                checked={allPages}
                onChange={(event) => setAllPages(event.target.checked)}
              />
              {t("cropPdf.allPages")}
            </label>
            <label className={styles.rangeLabel}>
              {t("cropPdf.pageRange")}
              <input
                type="text"
                value={pageRange}
                disabled={allPages}
                placeholder={t("cropPdf.rangePlaceholder")}
                onChange={(event) => setPageRange(event.target.value)}
              />
            </label>
            <span>{t("cropPdf.pageCount", { count: pageCount })}</span>
          </div>

          <div className={styles.previewHeading}>
            <strong>{t("cropPdf.preview")}</strong>
            <span>{t("cropPdf.firstPagePreview")}</span>
          </div>

          <div className={styles.canvasViewport}>
            <div className={styles.pageShell}>
              <canvas ref={canvasRef} className={styles.pdfCanvas} />
              {mode === "free" && (
                <svg
                  ref={svgRef}
                  className={styles.selectionLayer}
                  viewBox="0 0 1000 1000"
                  preserveAspectRatio="none"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                >
                  {selection && (
                    <>
                      <rect
                        x={selection.x * 1000}
                        y={selection.y * 1000}
                        width={selection.width * 1000}
                        height={selection.height * 1000}
                        className={styles.cropSelection}
                        data-handle="move"
                      />
                      <rect
                        x={selection.x * 1000}
                        y={selection.y * 1000}
                        width={selection.width * 1000}
                        height={selection.height * 1000}
                        className={styles.selectionBorder}
                        pointerEvents="none"
                      />
                      <circle
                        cx={(selection.x + selection.width) * 1000}
                        cy={(selection.y + selection.height) * 1000}
                        r="13"
                        className={styles.resizeHandle}
                        data-handle="resize"
                      />
                    </>
                  )}
                </svg>
              )}
            </div>
          </div>

          {error && (
            <div className={styles.error} role="alert">
              <span>{error}</span>
              <button type="button" onClick={() => setError("")}>
                ֳ—
              </button>
            </div>
          )}
        </>
      )}

      {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/crop-pdf-illustration.png"
            alt="Crop a PDF page by adjusting its boundaries and removing unwanted margins"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </div>
  );
}