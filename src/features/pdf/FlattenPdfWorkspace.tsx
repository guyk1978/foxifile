"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { PDFDocument } from "pdf-lib";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import UploadedFileName from "@/components/UploadedFileName";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import styles from "./FlattenPdfWorkspace.module.css";

type FlattenMode = "form" | "everything";
type Quality = 1.5 | 2 | 3;

const MAX_PAGE_PIXELS = 100_000_000;
const MAX_CANVAS_DIMENSION = 32767;
const PDF_POINTS_PER_CSS_PIXEL = 72 / 96;

function downloadPdf(bytes: Uint8Array, fileName: string) {
  const blob = new Blob([bytes as BlobPart], {
    type: "application/pdf",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function canvasToPng(canvas: HTMLCanvasElement): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        reject(new Error("Canvas export failed"));
        return;
      }

      try {
        resolve(new Uint8Array(await blob.arrayBuffer()));
      } catch (error) {
        reject(error);
      }
    }, "image/png");
  });
}

export default function FlattenPdfWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "flatten-pdf");
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<FlattenMode>("form");
  const [quality, setQuality] = useState<Quality>(2);
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const relatedTools = getRelatedTools("flatten-pdf", "pdf", 12);

  useEffect(() => {
    setHasFiles(file !== null);
  }, [file, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  function loadFile(selected: File) {
    if (
      !selected.name.toLowerCase().endsWith(".pdf") &&
      selected.type !== "application/pdf"
    ) {
      setError(t("flattenPdf.invalidFile"));
      return;
    }

    setFile(selected);
    setError("");
    setProgress("");
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    if (selected) loadFile(selected);
    event.target.value = "";
  }

  async function flattenFormFields() {
    if (!file) return;

    const pdf = await PDFDocument.load(await file.arrayBuffer());
    const form = pdf.getForm();

    if (form.hasXFA()) {
      setError(t("flattenPdf.xfaUnsupported"));
      return;
    }

    if (form.getFields().length === 0) {
      setError(t("flattenPdf.noFields"));
      return;
    }

    form.flatten();
    const bytes = await pdf.save();

    downloadPdf(bytes, `${file.name.replace(/\.pdf$/i, "")}-flattened.pdf`);
  }

  async function flattenEverything() {
    if (!file) return;

    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

    const loadingTask = pdfjs.getDocument({
      data: new Uint8Array(await file.arrayBuffer()),
      disableWorkerRendering: true,
    });

    try {
      const sourcePdf = await loadingTask.promise;
      const outputPdf = await PDFDocument.create();

        for (let pageNumber = 1; pageNumber <= sourcePdf.numPages; pageNumber++) {
          setProgress(
            t("flattenPdf.progress")
              .replace("{current}", String(pageNumber))
              .replace("{total}", String(sourcePdf.numPages)),
          );

          const page = await sourcePdf.getPage(pageNumber);

          const baseViewport = page.getViewport({
            scale: PDF_POINTS_PER_CSS_PIXEL,
          });

          const renderViewport = page.getViewport({
            scale: PDF_POINTS_PER_CSS_PIXEL * quality,
          });

          const width = Math.ceil(renderViewport.width);
          const height = Math.ceil(renderViewport.height);

          if (
            width > MAX_CANVAS_DIMENSION ||
            height > MAX_CANVAS_DIMENSION ||
            width * height > MAX_PAGE_PIXELS
          ) {
            throw new Error("PAGE_PIXEL_LIMIT");
          }

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;

          const context = canvas.getContext("2d");
          if (!context) throw new Error("CANVAS_CONTEXT");

          try {
            await page.render({
              canvas,
              canvasContext: context,
              viewport: renderViewport,
              annotationMode: pdfjs.AnnotationMode.ENABLE,
              background: "#ffffff",
            }).promise;

            const pngBytes = await canvasToPng(canvas);
            const embeddedImage = await outputPdf.embedPng(pngBytes);

            const outputPage = outputPdf.addPage([
              baseViewport.width,
              baseViewport.height,
            ]);

            outputPage.drawImage(embeddedImage, {
              x: 0,
              y: 0,
              width: baseViewport.width,
              height: baseViewport.height,
            });
          } finally {
            canvas.width = 0;
            canvas.height = 0;
            page.cleanup();
          }
        }

        const bytes = await outputPdf.save();
        downloadPdf(
          bytes,
          `${file.name.replace(/\.pdf$/i, "")}-flattened.pdf`,
        );
    } finally {
      await loadingTask.destroy().catch(() => undefined);
    }
  }

  async function exportPdf() {
    if (!file || isExporting) return;

    setIsExporting(true);
    setError("");
    setProgress("");

    try {
      if (mode === "form") {
        await flattenFormFields();
      } else {
        await flattenEverything();
      }
    } catch (caught) {
      if (
        caught instanceof Error &&
        caught.message === "PAGE_PIXEL_LIMIT"
      ) {
        setError(t("flattenPdf.pixelLimit"));
      } else {
        setError(t("flattenPdf.exportError"));
      }
    } finally {
      setIsExporting(false);
      setProgress("");
    }
  }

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
            instructionText={t("flattenPdf.dropFile")}
            triggerLabel={t("flattenPdf.upload")}
            helperText={t("upload.privacy")}
            disabled={isLoading}
            onChange={handleFileChange}
            onFilesDrop={(files) => {
              if (files[0]) loadFile(files[0]);
            }}
            showTrigger
          />
        </div>
      ) : (
        <>
          <div className={styles.fileHeader}>
            <div className={styles.fileInfo}>
              <UploadedFileName value={file.name} />
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => inputRef.current?.click()}
                disabled={isExporting}
              >
                {t("flattenPdf.replace")}
              </button>
              <input
                ref={inputRef}
                type="file"
                accept="application/pdf,.pdf"
                hidden
                onChange={handleFileChange}
              />
            </div>

            <button
              type="button"
              className={styles.exportButton}
              onClick={() => void exportPdf()}
              disabled={isExporting || isLoading}
            >
              {isExporting
                ? t("flattenPdf.processing")
                : t("flattenPdf.download")}
            </button>
          </div>

          <div className={styles.options}>
            <div className={styles.modeGroup}>
              <button
                type="button"
                className={mode === "form" ? styles.activeButton : styles.secondaryButton}
                aria-pressed={mode === "form"}
                onClick={() => setMode("form")}
                disabled={isExporting}
              >
                {t("flattenPdf.modeForm")}
              </button>
              <button
                type="button"
                className={mode === "everything" ? styles.activeButton : styles.secondaryButton}
                aria-pressed={mode === "everything"}
                onClick={() => setMode("everything")}
                disabled={isExporting}
              >
                {t("flattenPdf.modeEverything")}
              </button>
            </div>

            <p className={styles.description}>
              {mode === "form"
                ? t("flattenPdf.descriptionForm")
                : t("flattenPdf.descriptionEverything")}
            </p>

            {mode === "everything" && (
              <>
                <label className={styles.qualityControl}>
                  <span>{t("flattenPdf.quality")}</span>
                  <select
                    value={quality}
                    onChange={(event) =>
                      setQuality(Number(event.target.value) as Quality)
                    }
                    disabled={isExporting}
                  >
                    <option value={1.5}>{t("flattenPdf.qualityLow")}</option>
                    <option value={2}>{t("flattenPdf.qualityStandard")}</option>
                    <option value={3}>{t("flattenPdf.qualityHigh")}</option>
                  </select>
                </label>
                <p className={styles.warning}>
                  {t("flattenPdf.warningEverything")}
                </p>
              </>
            )}
          </div>

          {progress && <p className={styles.status}>{progress}</p>}
        </>
      )}

      {error && (
        <div className={styles.error} role="alert">
          <span>{error}</span>
          <button type="button" onClick={() => setError("")}>
            ֳ—
          </button>
        </div>
      )}

      {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/flatten-pdf-illustration.png"
            alt="Flatten a PDF by combining annotations, form fields and other layers into the page"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </div>
  );
}