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
import { PDFDocument, rgb } from "pdf-lib";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "@/features/localization/useLocalization";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import UploadedFileName from "@/components/UploadedFileName";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import { getRelatedTools } from "@/config/tools";
import styles from "./AnnotatePdfWorkspace.module.css";

type ToolMode =
  | "select"
  | "highlight"
  | "note"
  | "freehand"
  | "line"
  | "arrow"
  | "rectangle";

type Point = {
  x: number;
  y: number;
};

type Annotation = {
  id: string;
  type: Exclude<ToolMode, "select">;
  points: Point[];
  color: string;
  width: number;
  text?: string;
};

type HistoryEntry = {
  page: number;
  annotations: Annotation[];
};

const COLORS = [
  "#FACC15",
  "#EF4444",
  "#2563EB",
  "#16A34A",
  "#A855F7",
  "#111111",
];

const MODES: { id: ToolMode; labelKey: string }[] = [
  { id: "select", labelKey: "annotatePdf.mode.select" },
  { id: "highlight", labelKey: "annotatePdf.mode.highlight" },
  { id: "note", labelKey: "annotatePdf.mode.note" },
  { id: "freehand", labelKey: "annotatePdf.mode.freehand" },
  { id: "line", labelKey: "annotatePdf.mode.line" },
  { id: "arrow", labelKey: "annotatePdf.mode.arrow" },
  { id: "rectangle", labelKey: "annotatePdf.mode.rectangle" },
];

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function getPath(points: Point[]) {
  if (points.length === 0) return "";

  return points
    .map((point, index) =>
      `${index === 0 ? "M" : "L"} ${point.x * 1000} ${point.y * 1000}`,
    )
    .join(" ");
}

function AnnotationShape({
  annotation,
  selected,
  onSelect,
}: {
  annotation: Annotation;
  selected: boolean;
  onSelect: () => void;
}) {
  const first = annotation.points[0];
  const last = annotation.points[annotation.points.length - 1];

  if (!first || !last) return null;

  const common = {
    stroke: annotation.color,
    strokeWidth: annotation.width * 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    vectorEffect: "non-scaling-stroke" as const,
  };

  return (
    <g
      className={selected ? styles.selectedAnnotation : undefined}
      onPointerDown={(event) => {
        event.stopPropagation();
        onSelect();
      }}
    >
      {annotation.type === "highlight" && (
        <rect
          x={Math.min(first.x, last.x) * 1000}
          y={Math.min(first.y, last.y) * 1000}
          width={Math.max(0.002, Math.abs(last.x - first.x)) * 1000}
          height={Math.max(0.002, Math.abs(last.y - first.y)) * 1000}
          fill={annotation.color}
          fillOpacity={0.38}
          stroke="none"
        />
      )}

      {annotation.type === "rectangle" && (
        <rect
          x={Math.min(first.x, last.x) * 1000}
          y={Math.min(first.y, last.y) * 1000}
          width={Math.max(0.002, Math.abs(last.x - first.x)) * 1000}
          height={Math.max(0.002, Math.abs(last.y - first.y)) * 1000}
          fill="none"
          {...common}
        />
      )}

      {(annotation.type === "line" || annotation.type === "arrow") && (
        <>
          <line
            x1={first.x * 1000}
            y1={first.y * 1000}
            x2={last.x * 1000}
            y2={last.y * 1000}
            {...common}
          />
          {annotation.type === "arrow" && (
            <polygon
              points={`${last.x * 1000},${last.y * 1000} ${
                (last.x - (last.x - first.x) * 0.12 - (last.y - first.y) * 0.06) * 1000
              },${
                (last.y - (last.y - first.y) * 0.12 + (last.x - first.x) * 0.06) * 1000
              } ${
                (last.x - (last.x - first.x) * 0.12 + (last.y - first.y) * 0.06) * 1000
              },${
                (last.y - (last.y - first.y) * 0.12 - (last.x - first.x) * 0.06) * 1000
              }`}
              fill={annotation.color}
            />
          )}
        </>
      )}

      {annotation.type === "freehand" && (
        <path d={getPath(annotation.points)} fill="none" {...common} />
      )}

      {annotation.type === "note" && (
        <g>
          <rect
            x={first.x * 1000}
            y={first.y * 1000}
            width="190"
            height="64"
            rx="5"
            fill="#FFF7CC"
            stroke={annotation.color}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x={first.x * 1000 + 9}
            y={first.y * 1000 + 24}
            fill="#222222"
            fontSize="17"
            style={{ userSelect: "none" }}
          >
            {(annotation.text ?? "").slice(0, 80)}
          </text>
        </g>
      )}

      {selected && (
        <circle
          cx={last.x * 1000}
          cy={last.y * 1000}
          r="7"
          fill="#2563EB"
          stroke="white"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      )}
    </g>
  );
}

export default function AnnotatePdfWorkspace() {
  const { header, setHasFiles, setOpenFilePicker, setOpenUploadMenu, uploadMenuAnchorRef } = useToolFileState();
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "annotate-pdf");

  const [file, setFile] = useState<File | null>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [mode, setMode] = useState<ToolMode>("highlight");
  const [color, setColor] = useState(COLORS[0]);
  const [lineWidth, setLineWidth] = useState(3);
  const [annotations, setAnnotations] = useState<Record<number, Annotation[]>>({});
  const [draft, setDraft] = useState<Annotation | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState("");

  const pdfInputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pageShellRef = useRef<HTMLDivElement>(null);
  const loadingTaskRef = useRef<PDFDocumentLoadingTask | null>(null);
  const activePointerRef = useRef<number | null>(null);

  const relatedTools = getRelatedTools("annotate-pdf", "pdf", 12);
  const currentAnnotations = annotations[pageNumber] ?? [];

  useEffect(() => {
    setHasFiles(file !== null);
  }, [file, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => pdfInputRef.current?.click());
    setOpenUploadMenu(() => () => openMenuRef.current?.());
    return () => {
      setOpenFilePicker(null);
      setOpenUploadMenu(null);
    };
  }, [setOpenFilePicker, setOpenUploadMenu]);

  useEffect(() => {
    return () => {
      void loadingTaskRef.current?.destroy().catch(() => undefined);
    };
  }, []);

  const renderPage = useCallback(async () => {
    if (!pdf || !canvasRef.current) return;

    try {
      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale: 1.35 });
      const canvas = canvasRef.current;
      if (!canvas) return;

      const context = canvas.getContext("2d");
      if (!context) throw new Error(t("annotatePdf.error.pageDisplay"));

      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.style.width = `${viewport.width}px`;
      canvas.style.height = `${viewport.height}px`;

      await page.render({ canvas, canvasContext: context, viewport }).promise;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t("annotatePdf.error.renderPage"));
    }
  }, [pdf, pageNumber]);

  useEffect(() => {
    void renderPage();
  }, [renderPage]);

  async function loadPdf(selected: File) {
    if (!selected.name.toLowerCase().endsWith(".pdf") &&
        selected.type !== "application/pdf") {
      setError(t("annotatePdf.error.selectPdf"));
      return;
    }

    setIsLoading(true);
    setError("");
    setAnnotations({});
    setHistory([]);
    setSelectedId(null);
    setPageNumber(1);
    setPdf(null);

    try {
      await loadingTaskRef.current?.destroy().catch(() => undefined);

      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      const task = pdfjs.getDocument({
        data: new Uint8Array(await selected.arrayBuffer()),
        disableWorkerRendering: true,
      });

      loadingTaskRef.current = task;
      const document = await task.promise;

      setFile(selected);
      setPdf(document);
      setPageCount(document.numPages);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t("annotatePdf.error.openPdf"));
    } finally {
      setIsLoading(false);
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    if (selected) void loadPdf(selected);
    event.target.value = "";
  }

  function pointFromEvent(event: ReactPointerEvent<HTMLDivElement>): Point | null {
    const shell = pageShellRef.current;
    if (!shell) return null;

    const rect = shell.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    return {
      x: clamp((event.clientX - rect.left) / rect.width),
      y: clamp((event.clientY - rect.top) / rect.height),
    };
  }

  function pushHistory() {
    setHistory((previous) => [
      ...previous.slice(-49),
      {
        page: pageNumber,
        annotations: [...currentAnnotations],
      },
    ]);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (mode === "select") return;

    const point = pointFromEvent(event);
    if (!point) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    activePointerRef.current = event.pointerId;

    if (mode === "note") {
      const text = window.prompt(t("annotatePdf.prompt.note"));
      if (!text?.trim()) return;

      pushHistory();
      const annotation: Annotation = {
        id: createId(),
        type: "note",
        points: [point],
        color,
        width: lineWidth,
        text: text.trim(),
      };

      setAnnotations((previous) => ({
        ...previous,
        [pageNumber]: [...(previous[pageNumber] ?? []), annotation],
      }));
      setSelectedId(annotation.id);
      return;
    }

    setSelectedId(null);
    setDraft({
      id: createId(),
      type: mode,
      points: [point, point],
      color,
      width: lineWidth,
    });
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draft || activePointerRef.current !== event.pointerId) return;

    const point = pointFromEvent(event);
    if (!point) return;

    setDraft((previous) => {
      if (!previous) return null;

      if (previous.type === "freehand") {
        return { ...previous, points: [...previous.points, point] };
      }

      return { ...previous, points: [previous.points[0], point] };
    });
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (activePointerRef.current !== event.pointerId) return;

    activePointerRef.current = null;

    if (draft) {
      pushHistory();
      setAnnotations((previous) => ({
        ...previous,
        [pageNumber]: [...(previous[pageNumber] ?? []), draft],
      }));
      setSelectedId(draft.id);
      setDraft(null);
    }
  }

  function undo() {
    const previous = history[history.length - 1];
    if (!previous) return;

    setAnnotations((current) => ({
      ...current,
      [previous.page]: previous.annotations,
    }));
    setHistory((current) => current.slice(0, -1));
    setSelectedId(null);
  }

  function deleteSelected() {
    if (!selectedId) return;

    pushHistory();
    setAnnotations((previous) => ({
      ...previous,
      [pageNumber]: (previous[pageNumber] ?? []).filter(
        (annotation) => annotation.id !== selectedId,
      ),
    }));
    setSelectedId(null);
  }

  async function exportPdf() {
    if (!file || !pdf) return;

    setIsExporting(true);
    setError("");

    try {
      const output = await PDFDocument.load(await file.arrayBuffer());

      for (let index = 0; index < output.getPageCount(); index++) {
        const pageNumberToExport = index + 1;
        const pageAnnotations = annotations[pageNumberToExport] ?? [];
        if (pageAnnotations.length === 0) continue;

        const pdfPage = output.getPage(index);
        const pageSize = pdfPage.getSize();
        const scale = 2;

        const exportCanvas = document.createElement("canvas");
        exportCanvas.width = Math.ceil(pageSize.width * scale);
        exportCanvas.height = Math.ceil(pageSize.height * scale);

        const context = exportCanvas.getContext("2d");
        if (!context) throw new Error(t("annotatePdf.error.prepare"));

        context.scale(exportCanvas.width, exportCanvas.height);
        context.lineCap = "round";
        context.lineJoin = "round";

        for (const annotation of pageAnnotations) {
          const first = annotation.points[0];
          const last = annotation.points[annotation.points.length - 1];
          if (!first || !last) continue;

          context.strokeStyle = annotation.color;
          context.fillStyle = annotation.color;
          context.lineWidth = annotation.width / Math.max(pageSize.width, pageSize.height);
          context.globalAlpha = annotation.type === "highlight" ? 0.38 : 1;

          if (annotation.type === "highlight") {
            context.fillRect(
              Math.min(first.x, last.x),
              Math.min(first.y, last.y),
              Math.abs(last.x - first.x),
              Math.abs(last.y - first.y),
            );
          } else if (annotation.type === "rectangle") {
            context.strokeRect(
              Math.min(first.x, last.x),
              Math.min(first.y, last.y),
              Math.abs(last.x - first.x),
              Math.abs(last.y - first.y),
            );
          } else if (annotation.type === "note") {
            context.globalAlpha = 1;
            context.fillStyle = "#FFF7CC";
            context.fillRect(first.x, first.y, 0.19, 0.055);
            context.strokeStyle = annotation.color;
            context.strokeRect(first.x, first.y, 0.19, 0.055);
            context.fillStyle = "#222222";
            context.font = `${0.014}px sans-serif`;
            context.fillText(annotation.text ?? "", first.x + 0.008, first.y + 0.025, 0.17);
          } else {
            context.beginPath();
            context.moveTo(first.x, first.y);

            for (const point of annotation.points.slice(1)) {
              context.lineTo(point.x, point.y);
            }

            context.stroke();

            if (annotation.type === "arrow") {
              const angle = Math.atan2(last.y - first.y, last.x - first.x);
              const head = 0.018;

              context.beginPath();
              context.moveTo(last.x, last.y);
              context.lineTo(
                last.x - head * Math.cos(angle - Math.PI / 6),
                last.y - head * Math.sin(angle - Math.PI / 6),
              );
              context.lineTo(
                last.x - head * Math.cos(angle + Math.PI / 6),
                last.y - head * Math.sin(angle + Math.PI / 6),
              );
              context.closePath();
              context.fill();
            }
          }
        }

        context.globalAlpha = 1;

        const png = await new Promise<Uint8Array>((resolve, reject) => {
          exportCanvas.toBlob(async (blob) => {
            if (!blob) {
              reject(new Error(t("annotatePdf.error.encode")));
              return;
            }

            resolve(new Uint8Array(await blob.arrayBuffer()));
          }, "image/png");
        });

        const image = await output.embedPng(png);
        pdfPage.drawImage(image, {
          x: 0,
          y: 0,
          width: pageSize.width,
          height: pageSize.height,
        });
      }

      const bytes = await output.save();
      const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      const baseName = file.name.replace(/\.pdf$/i, "");

      anchor.href = url;
      anchor.download = `${baseName}-annotated.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : t("annotatePdf.error.export"),
      );
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <div className={styles.workspace}>
      {file === null ? (
        <div className={styles.emptyState}>
          <div className="tool-page-header">{header}</div>
          <GlobalToolUploadArea
            inputRef={pdfInputRef}
            wrapperClassName={["ff-global-upload-frame", (styles.uploadArea)].filter(Boolean).join(" ")}
            accept="application/pdf,.pdf"
            emptyState
            instructionText="Drag and drop your PDF file here"
            triggerLabel="Upload PDF"
            helperText="Your files are processed locally in your browser and are not uploaded."
            disabled={isLoading}
            onChange={handleFileChange}
            onFilesDrop={(files) => {
              if (files[0]) void loadPdf(files[0]);
            }}
            showTrigger
          />
          {isLoading && <p className={styles.status}>Loading PDFג€¦</p>}
        </div>
      ) : (
        <>
          <div className={styles.fileHeader}>
            <div className={styles.fileInfo}>
              <UploadedFileName value={file.name} />
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => pdfInputRef.current?.click()}
              >
                {t("upload.replacePdf")}</button>
              <UploadSourceMenu
                inputRef={pdfInputRef}
                openMenuRef={openMenuRef}
                menuAnchorRef={uploadMenuAnchorRef}
                onChange={handleFileChange}
                accept="application/pdf,.pdf"
                disabled={isLoading}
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
              {isExporting ? t("annotatePdf.status.preparing") : t("common.downloadPdf")}
            </button>
          </div>

          <div className={styles.toolbar} role="toolbar" aria-label={t("annotatePdf.toolbar")}>
            <div className={styles.toolGroup}>
              {MODES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  title={t(item.labelKey)}
                  aria-label={t(item.labelKey)}
                  aria-pressed={mode === item.id}
                  className={`${styles.toolButton} ${
                    mode === item.id ? styles.activeTool : ""
                  }`}
                  onClick={() => setMode(item.id)}
                >
                  <small>{t(item.labelKey)}</small>
                </button>
              ))}
            </div>

            <div className={styles.toolGroup}>
              <label className={styles.controlLabel}>{t("annotatePdf.color")}<div className={styles.colorOptions}>
                  {COLORS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      aria-label={t("annotatePdf.chooseColor", { color: item })}
                      aria-pressed={color === item}
                      className={styles.colorButton}
                      style={{ backgroundColor: item }}
                      onClick={() => setColor(item)}
                    />
                  ))}
                  <input
                    type="color"
                    aria-label={t("annotatePdf.customColor")}
                    value={color}
                    onChange={(event) => setColor(event.target.value)}
                  />
                </div>
              </label>

              <label className={styles.controlLabel}>{t("annotatePdf.thickness")}<select
                  value={lineWidth}
                  onChange={(event) => setLineWidth(Number(event.target.value))}
                >
                  <option value={1}>{t("annotatePdf.thin")}</option>
                  <option value={3}>{t("annotatePdf.medium")}</option>
                  <option value={6}>{t("annotatePdf.thick")}</option>
                  <option value={10}>{t("annotatePdf.extraThick")}</option>
                </select>
              </label>
            </div>

            <div className={styles.toolGroup}>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={undo}
                disabled={history.length === 0}
              >
                {t("imageCollage.undo")}</button>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={deleteSelected}
                disabled={!selectedId}
              >
                {t("common.delete")}
              </button>
            </div>
          </div>

          <div className={styles.pageNavigation}>
            <button
              type="button"
              className={styles.secondaryButton}
              disabled={pageNumber <= 1}
              onClick={() => {
                setPageNumber((current) => Math.max(1, current - 1));
                setSelectedId(null);
              }}
            >{t("annotatePdf.previous")}</button>
            <span>
              {t("annotatePdf.pageOf", { page: pageNumber, total: pageCount })}
            </span>
            <button
              type="button"
              className={styles.secondaryButton}
              disabled={pageNumber >= pageCount}
              onClick={() => {
                setPageNumber((current) => Math.min(pageCount, current + 1));
                setSelectedId(null);
              }}
            >{t("annotatePdf.next")}</button>
          </div>

          <div className={styles.canvasViewport}>
            <div
              ref={pageShellRef}
              className={`${styles.pageShell} ${
                mode !== "select" ? styles.drawingMode : ""
              }`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <canvas ref={canvasRef} className={styles.pdfCanvas} />
              <svg
                className={styles.annotationLayer}
                viewBox="0 0 1000 1000"
                preserveAspectRatio="none"
                aria-label={t("annotatePdf.layer")}
              >
                {currentAnnotations.map((annotation) => (
                  <AnnotationShape
                    key={annotation.id}
                    annotation={annotation}
                    selected={selectedId === annotation.id}
                    onSelect={() => {
                      if (mode === "select") setSelectedId(annotation.id);
                    }}
                  />
                ))}
                {draft && (
                  <AnnotationShape
                    annotation={draft}
                    selected={false}
                    onSelect={() => undefined}
                  />
                )}
              </svg>
            </div>
          </div>
        </>
      )}

      {error && (
        <div className={styles.error} role="alert">
          {error}
          <button type="button" onClick={() => setError("")} aria-label={t("annotatePdf.dismissError")}>
            ֳ—
          </button>
        </div>
      )}

      {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/annotate-pdf-illustration.png"
            alt="Annotate a PDF with highlights, arrows, freehand marks and comments"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </div>
  );
}