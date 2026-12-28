"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import JSZip from "jszip";
import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";

type ExtractedImage = {
  id: string;
  filename: string;
  width: number;
  height: number;
  pages: number[];
  blob: Blob;
  url: string;
};

type PdfImageData = {
  width?: number;
  height?: number;
  kind?: number;
  data?: Uint8Array | Uint8ClampedArray;
  bitmap?: CanvasImageSource;
};

type ImageReference = {
  id: string;
  page: PDFPageProxy;
  pages: number[];
};

type ExtractionProgress = {
  completed: number;
  total: number;
  phase: "scanning" | "extracting";
};

type ExtractionReport = {
  unsupportedInline: number;
  unsupportedMasks: number;
  unsupportedRepeats: number;
  unsupportedFormats: number;
  failedObjects: number;
};

type PdfJob = {
  id: string;
  file: File;
  pageCount: number;
  images: ExtractedImage[];
  selectedIds: Set<string>;
  loading: boolean;
  progress: ExtractionProgress | null;
  error: string;
  status: string;
  report: ExtractionReport | null;
};

const MAX_IMAGE_PIXELS = 40_000_000;

function safeBaseName(filename: string): string {
  return filename
    .replace(/\.pdf$/i, "")
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "_")
    .trim()
    .slice(0, 90) || "document";
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function canvasToPng(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("The browser could not create the PNG image."));
    }, "image/png");
  });
}

function isPdfImageData(value: unknown): value is PdfImageData {
  if (!value || typeof value !== "object") return false;
  const candidate = value as PdfImageData;
  return (
    typeof candidate.width === "number" &&
    typeof candidate.height === "number" &&
    candidate.width > 0 &&
    candidate.height > 0
  );
}

async function imageObjectToPng(value: unknown): Promise<{
  blob: Blob;
  width: number;
  height: number;
} | null> {
  if (!isPdfImageData(value)) return null;

  const width = Math.floor(value.width ?? 0);
  const height = Math.floor(value.height ?? 0);

  if (width < 1 || height < 1 || width * height > MAX_IMAGE_PIXELS) {
    return null;
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D context is unavailable.");

  if (value.bitmap) {
    context.drawImage(value.bitmap, 0, 0, width, height);
    return { blob: await canvasToPng(canvas), width, height };
  }

  const data = value.data;
  if (!data) return null;

  const pixelCount = width * height;
  const imageData = context.createImageData(width, height);

  if (value.kind === 2 && data.length === pixelCount * 3) {
    for (let source = 0, target = 0; source < data.length; source += 3) {
      imageData.data[target++] = data[source];
      imageData.data[target++] = data[source + 1];
      imageData.data[target++] = data[source + 2];
      imageData.data[target++] = 255;
    }
  } else if (value.kind === 3 && data.length === pixelCount * 4) {
    imageData.data.set(data);
  } else {
    return null;
  }

  context.putImageData(imageData, 0, 0);
  return { blob: await canvasToPng(canvas), width, height };
}

function getObjectFromPage(
  page: PDFPageProxy,
  objectId: string,
): Promise<unknown> {
  return new Promise((resolve, reject) => {
    try {
      const store = objectId.startsWith("g_") ? page.commonObjs : page.objs;
      store.get(
        objectId,
        (value: unknown) => resolve(value),
        (error: unknown) => reject(
          error instanceof Error
            ? error
            : new Error("Could not resolve PDF image object."),
        ),
      );
    } catch (error) {
      reject(
        error instanceof Error
          ? error
          : new Error("Could not read PDF image object."),
      );
    }
  });
}

function getImageObjectId(args: unknown): string | null {
  if (!Array.isArray(args)) return null;
  const first = args[0];
  return typeof first === "string" && first.length > 0 ? first : null;
}

function getOperatorCounts() {
  return {
    mask: 83,
    maskGroup: 84,
    image: 85,
    inline: 86,
    inlineGroup: 87,
    repeat: 88,
    maskRepeat: 89,
  };
}

function createJobId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

async function extractPdfImages(
  file: File,
  jobId: string,
  onProgress: (progress: ExtractionProgress) => void,
  isCancelled: () => boolean,
): Promise<{
  pageCount: number;
  images: ExtractedImage[];
  report: ExtractionReport;
}> {
  let pdfDocument: PDFDocumentProxy | null = null;
  const createdUrls: string[] = [];

  const extractionReport: ExtractionReport = {
    unsupportedInline: 0,
    unsupportedMasks: 0,
    unsupportedRepeats: 0,
    unsupportedFormats: 0,
    failedObjects: 0,
  };

  try {
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

    const loadingTask = pdfjs.getDocument({
      data: await file.arrayBuffer(),
    });

    pdfDocument = await loadingTask.promise;
    if (isCancelled()) throw new Error("EXTRACTION_CANCELLED");

    const totalPages = pdfDocument.numPages;
    const operators = getOperatorCounts();
    const references = new Map<string, ImageReference>();

    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
      if (isCancelled()) throw new Error("EXTRACTION_CANCELLED");

      onProgress({
        completed: pageNumber - 1,
        total: totalPages,
        phase: "scanning",
      });

      const page = await pdfDocument.getPage(pageNumber);
      const operatorList = await page.getOperatorList();

      for (let index = 0; index < operatorList.fnArray.length; index += 1) {
        const operator = operatorList.fnArray[index];
        const args = operatorList.argsArray[index];

        if (operator === operators.inline || operator === operators.inlineGroup) {
          extractionReport.unsupportedInline += 1;
          continue;
        }

        if (
          operator === operators.mask ||
          operator === operators.maskGroup ||
          operator === operators.maskRepeat
        ) {
          extractionReport.unsupportedMasks += 1;
          continue;
        }

        if (operator === operators.repeat) {
          extractionReport.unsupportedRepeats += 1;
          continue;
        }

        if (operator !== operators.image) continue;

        const objectId = getImageObjectId(args);
        if (!objectId) {
          extractionReport.failedObjects += 1;
          continue;
        }

        const key = objectId.startsWith("g_")
          ? objectId
          : `page-${pageNumber}:${objectId}`;

        const existing = references.get(key);
        if (existing) {
          if (!existing.pages.includes(pageNumber)) {
            existing.pages.push(pageNumber);
          }
        } else {
          references.set(key, {
            id: objectId,
            page,
            pages: [pageNumber],
          });
        }
      }

      onProgress({
        completed: pageNumber,
        total: totalPages,
        phase: "scanning",
      });
    }

    const referenceList = Array.from(references.entries());
    const extracted: ExtractedImage[] = [];
    const baseName = safeBaseName(file.name);
    const uniquePrefix = jobId.slice(-6);

    for (let index = 0; index < referenceList.length; index += 1) {
      if (isCancelled()) throw new Error("EXTRACTION_CANCELLED");

      const [key, reference] = referenceList[index];

      onProgress({
        completed: index,
        total: referenceList.length,
        phase: "extracting",
      });

      try {
        const objectData = await getObjectFromPage(reference.page, reference.id);
        const converted = await imageObjectToPng(objectData);

        if (!converted) {
          extractionReport.unsupportedFormats += 1;
          continue;
        }

        const filename =
          `${baseName}-${uniquePrefix}-image-${String(extracted.length + 1).padStart(3, "0")}.png`;

        const url = URL.createObjectURL(converted.blob);
        createdUrls.push(url);

        extracted.push({
          id: `${jobId}:${key}`,
          filename,
          width: converted.width,
          height: converted.height,
          pages: reference.pages,
          blob: converted.blob,
          url,
        });
      } catch {
        extractionReport.failedObjects += 1;
      }
    }

    if (isCancelled()) throw new Error("EXTRACTION_CANCELLED");

    return {
      pageCount: totalPages,
      images: extracted,
      report: extractionReport,
    };
  } catch (error) {
    for (const url of createdUrls) URL.revokeObjectURL(url);
    throw error;
  }
}

export default function ExtractImagesFromPdfWorkspace() {
  const { t, language } = useLocalization();
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);
  const jobsRef = useRef<PdfJob[]>([]);
  const queueRef = useRef<Promise<void>>(Promise.resolve());
  const cancelledJobsRef = useRef<Set<string>>(new Set());
  const objectUrlsRef = useRef<Set<string>>(new Set());

  const [jobs, setJobs] = useState<PdfJob[]>([]);
  const [activeJobId, setActiveJobId] = useState("");
  const [isZipping, setIsZipping] = useState(false);
  const [zipError, setZipError] = useState("");

  const toolContent = getToolContent(language, "extract-images-from-pdf");
  const relatedTools = getRelatedTools("extract-images-from-pdf", "pdf", 12);

  jobsRef.current = jobs;

  const updateJob = useCallback(
    (jobId: string, update: Partial<PdfJob>) => {
      setJobs((previous) =>
        previous.map((job) =>
          job.id === jobId ? { ...job, ...update } : job,
        ),
      );
    },
    [],
  );

  const revokeJobImages = useCallback((job: PdfJob) => {
    for (const image of job.images) {
      URL.revokeObjectURL(image.url);
      objectUrlsRef.current.delete(image.url);
    }
  }, []);

  const processJob = useCallback(
    async (job: PdfJob) => {
      if (cancelledJobsRef.current.has(job.id)) return;

      updateJob(job.id, {
        loading: true,
        error: "",
        status: t("extractImagesFromPdf.opening"),
        progress: null,
      });

      try {
        const result = await extractPdfImages(
          job.file,
          job.id,
          (progress) => {
            if (!cancelledJobsRef.current.has(job.id)) {
              updateJob(job.id, { progress });
            }
          },
          () => cancelledJobsRef.current.has(job.id),
        );

        if (cancelledJobsRef.current.has(job.id)) {
          for (const image of result.images) URL.revokeObjectURL(image.url);
          return;
        }

        for (const image of result.images) {
          objectUrlsRef.current.add(image.url);
        }

        updateJob(job.id, {
          pageCount: result.pageCount,
          images: result.images,
          selectedIds: new Set(result.images.map((image) => image.id)),
          report: result.report,
          loading: false,
          progress: null,
          status: result.images.length > 0
            ? t("extractImagesFromPdf.foundImages", { count: result.images.length })
            : t("extractImagesFromPdf.noImages"),
        });
      } catch (cause) {
        if (cancelledJobsRef.current.has(job.id)) return;

        updateJob(job.id, {
          loading: false,
          progress: null,
          error: cause instanceof Error
            ? cause.message
            : t("extractImagesFromPdf.processingError"),
        });
      }
    },
    [t, updateJob],
  );

  const addFiles = useCallback(
    (fileList: FileList | File[]) => {
      const incoming = Array.from(fileList);
      const accepted: PdfJob[] = [];

      for (const file of incoming) {
        if (
          file.type !== "application/pdf" &&
          !file.name.toLowerCase().endsWith(".pdf")
        ) {
          continue;
        }

        if (file.size === 0) continue;

        const alreadyAdded = jobsRef.current.some(
          (job) =>
            job.file.name === file.name &&
            job.file.size === file.size &&
            job.file.lastModified === file.lastModified,
        );

        if (alreadyAdded) continue;

        accepted.push({
          id: createJobId(),
          file,
          pageCount: 0,
          images: [],
          selectedIds: new Set(),
          loading: false,
          progress: null,
          error: "",
          status: "",
          report: null,
        });
      }

      if (accepted.length === 0) return;

      setJobs((previous) => [...previous, ...accepted]);
      setActiveJobId((previous) => previous || accepted[0].id);

      queueRef.current = queueRef.current.then(async () => {
        for (const job of accepted) {
          if (!cancelledJobsRef.current.has(job.id)) {
            await processJob(job);
          }
        }
      });
    },
    [processJob],
  );

  const removeJob = useCallback(
    (jobId: string) => {
      cancelledJobsRef.current.add(jobId);

      const job = jobsRef.current.find((item) => item.id === jobId);
      if (job) revokeJobImages(job);

      setJobs((previous) => {
        const next = previous.filter((item) => item.id !== jobId);
        setActiveJobId((current) => {
          if (current !== jobId) return current;
          return next[0]?.id ?? "";
        });
        return next;
      });
    },
    [revokeJobImages],
  );

  useEffect(() => {
    if (inputRef.current) inputRef.current.multiple = true;
  }, []);

  useEffect(() => {
    setHasFiles(jobs.length > 0);
  }, [jobs.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  useEffect(() => {
    return () => {
      for (const url of objectUrlsRef.current) URL.revokeObjectURL(url);
      objectUrlsRef.current.clear();
      for (const job of jobsRef.current) cancelledJobsRef.current.add(job.id);
    };
  }, []);

  const activeJob = jobs.find((job) => job.id === activeJobId) ?? jobs[0] ?? null;
  const allImages = useMemo(
    () => jobs.flatMap((job) => job.images),
    [jobs],
  );
  const selectedImages = useMemo(
    () =>
      jobs.flatMap((job) =>
        job.images.filter((image) => job.selectedIds.has(image.id)),
      ),
    [jobs],
  );
  const loadingCount = jobs.filter((job) => job.loading).length;

  function toggleImage(jobId: string, imageId: string) {
    setJobs((previous) =>
      previous.map((job) => {
        if (job.id !== jobId) return job;
        const selectedIds = new Set(job.selectedIds);
        if (selectedIds.has(imageId)) selectedIds.delete(imageId);
        else selectedIds.add(imageId);
        return { ...job, selectedIds };
      }),
    );
  }

  function selectAll() {
    setJobs((previous) =>
      previous.map((job) => ({
        ...job,
        selectedIds: new Set(job.images.map((image) => image.id)),
      })),
    );
  }

  function clearSelection() {
    setJobs((previous) =>
      previous.map((job) => ({ ...job, selectedIds: new Set<string>() })),
    );
  }

  async function downloadSelectedZip() {
    if (selectedImages.length === 0 || isZipping) return;

    setIsZipping(true);
    setZipError("");

    try {
      const zip = new JSZip();

      for (const image of selectedImages) {
        zip.file(image.filename, image.blob);
      }

      const blob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 5 },
      });

      downloadBlob(blob, "foxifile-extracted-images.zip");
    } catch (cause) {
      setZipError(
        cause instanceof Error
          ? cause.message
          : t("extractImagesFromPdf.zipError"),
      );
    } finally {
      setIsZipping(false);
    }
  }

  const unsupportedCount = activeJob?.report
    ? activeJob.report.unsupportedInline +
      activeJob.report.unsupportedMasks +
      activeJob.report.unsupportedRepeats +
      activeJob.report.unsupportedFormats +
      activeJob.report.failedObjects
    : 0;

  return (
    <main className="extract-images-from-pdf-workspace">
      <section
        className="tool-workspace"
        aria-label={t("extractImagesFromPdf.ariaLabel")}
      >
        {jobs.length > 0 && (
          <GlobalToolUploadArea
            inputRef={inputRef}
            accept="application/pdf,.pdf"
            emptyState={false}
            showTrigger={false}
            showHelper={false}
            onChange={(event) => {
              if (event.target.files) addFiles(event.target.files);
              event.target.value = "";
            }}
            onFilesDrop={(files) => addFiles(files)}
            disabled={isZipping}
          />
        )}

        {jobs.length === 0 ? (
          <>
            <div className="tool-page-header">{header}</div>
            <div className="extract-pdf-empty">
            <GlobalToolUploadArea
              inputRef={inputRef}
              accept="application/pdf,.pdf"
              emptyState
              multiple
              instructionText={t("extractImagesFromPdf.uploadInstruction")}
              triggerLabel={t("extractImagesFromPdf.choosePdf")}
              wrapperClassName="clean-upload-area ff-global-upload-frame"
              onChange={(event) => {
                if (event.target.files) addFiles(event.target.files);
                event.target.value = "";
              }}
              onFilesDrop={(files) => addFiles(files)}
              disabled={isZipping}
              showTrigger
            />
            </div>
          </>
        ) : (
          <>
            <div className="extract-pdf-layout">
              <aside className="extract-pdf-sidebar">
                <div className="extract-pdf-sidebar-heading">
                  <div>
                    <strong>{t("extractImagesFromPdf.pdfFile")}</strong>
                    <span>{jobs.length}</span>
                  </div>
                </div>

                <div className="extract-pdf-job-list">
                  {jobs.map((job) => (
                    <article
                      key={job.id}
                      className={`extract-pdf-job${activeJob?.id === job.id ? " is-active" : ""}`}
                    >
                      <button
                        type="button"
                        className="extract-pdf-job-select"
                        onClick={() => setActiveJobId(job.id)}
                        aria-pressed={activeJob?.id === job.id}
                      >
                        <span className="extract-pdf-job-icon" aria-hidden="true">PDF</span>
                        <span className="extract-pdf-job-info">
                          <strong><UploadedFileName value={job.file.name} focusable={false} /></strong>
                          <small>
                            {job.loading
                              ? t("extractImagesFromPdf.extracting")
                              : `${job.pageCount} ${t("extractImagesFromPdf.pages")} · ${job.images.length}`}
                          </small>
                          <small>{formatFileSize(job.file.size)}</small>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="extract-pdf-remove"
                        onClick={() => removeJob(job.id)}
                        disabled={job.loading && loadingCount === 1}
                        aria-label={`${t("extractImagesFromPdf.removePdf")} ${job.file.name}`}
                      >
                        ×
                      </button>
                      {job.loading && job.progress && (
                        <div className="extract-pdf-job-progress">
                          <span
                            style={{
                              width: `${job.progress.total > 0
                                ? (job.progress.completed / job.progress.total) * 100
                                : 0}%`,
                            }}
                          />
                        </div>
                      )}
                    </article>
                  ))}
                </div>

                <div className="extract-pdf-sidebar-footer">
                  <strong>
                    {selectedImages.length} {t("extractImagesFromPdf.selected")}
                  </strong>
                  <button
                    type="button"
                    onClick={selectAll}
                    disabled={allImages.length === 0}
                  >
                    {t("extractImagesFromPdf.selectAll")}
                  </button>
                  <button
                    type="button"
                    onClick={clearSelection}
                    disabled={selectedImages.length === 0}
                  >
                    {t("extractImagesFromPdf.clearSelection")}
                  </button>
                  <button
                    type="button"
                    className="extract-pdf-download-all"
                    onClick={() => void downloadSelectedZip()}
                    disabled={selectedImages.length === 0 || isZipping}
                  >
                    {isZipping
                      ? t("extractImagesFromPdf.creatingZip")
                      : `${t("extractImagesFromPdf.downloadSelected")} (${selectedImages.length})`}
                  </button>
                  {zipError && <p role="alert">{zipError}</p>}
                </div>
              </aside>

              <section className="extract-pdf-preview">
                {activeJob && (
                  <>
                    <div className="extract-pdf-preview-heading">
                      <div>
                        <strong><UploadedFileName value={activeJob.file.name} focusable={false} /></strong>
                        <span>
                          {activeJob.pageCount} {t("extractImagesFromPdf.pages")} · {activeJob.images.length} {t("extractImagesFromPdf.extractedPlural")}
                        </span>
                      </div>
                      {activeJob.images.length > 0 && (
                        <span className="extract-pdf-selection-count">
                          {activeJob.selectedIds.size} {t("extractImagesFromPdf.selected")}
                        </span>
                      )}
                    </div>

                    {activeJob.loading && (
                      <p role="status" className="processing-note">
                        {activeJob.progress?.phase === "scanning"
                          ? `${t("extractImagesFromPdf.scanning")}: ${activeJob.progress.completed} / ${activeJob.progress.total}`
                          : activeJob.progress?.phase === "extracting"
                            ? `${t("extractImagesFromPdf.extracting")}: ${activeJob.progress.completed} / ${activeJob.progress.total}`
                            : t("extractImagesFromPdf.preparing")}
                      </p>
                    )}

                    {activeJob.status && (
                      <p role="status" className="extract-pdf-status">{activeJob.status}</p>
                    )}

                    {activeJob.error && (
                      <p role="alert" className="extract-pdf-error">{activeJob.error}</p>
                    )}

                    {activeJob.images.length > 0 ? (
                      <div className="extract-pdf-image-grid">
                        {activeJob.images.map((image) => {
                          const selected = activeJob.selectedIds.has(image.id);
                          return (
                            <article
                              key={image.id}
                              className={`extract-pdf-image-card${selected ? " is-selected" : ""}`}
                            >
                              <div className="extract-pdf-image-preview">
                                <img
                                  src={image.url}
                                  alt={`${t("extractImagesFromPdf.extractedImage")} ${image.filename}`}
                                  loading="lazy"
                                />
                              </div>
                              <div className="extract-pdf-image-details">
                                <label>
                                  <input
                                    type="checkbox"
                                    checked={selected}
                                    onChange={() => toggleImage(activeJob.id, image.id)}
                                  />
                                  <strong>{image.filename}</strong>
                                </label>
                                <span>{image.width} × {image.height}</span>
                                <span>
                                  {image.pages.length === 1
                                    ? `${t("extractImagesFromPdf.page")} ${image.pages[0]}`
                                    : `${t("extractImagesFromPdf.pages")} ${image.pages.join(", ")}`}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => downloadBlob(image.blob, image.filename)}
                                >
                                  {t("extractImagesFromPdf.downloadPng")}
                                </button>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    ) : (
                      !activeJob.loading && (
                        <div className="extract-pdf-no-images">
                          <p>{activeJob.status || t("extractImagesFromPdf.noImages")}</p>
                        </div>
                      )
                    )}

                    {activeJob.report && unsupportedCount > 0 && (
                      <section className="extract-pdf-limitations">
                        <strong>{t("extractImagesFromPdf.someNotExported")}</strong>
                        <ul>
                          {activeJob.report.unsupportedInline > 0 && (
                            <li>{t("extractImagesFromPdf.inlineImages")}: {activeJob.report.unsupportedInline}</li>
                          )}
                          {activeJob.report.unsupportedMasks > 0 && (
                            <li>{t("extractImagesFromPdf.imageMasks")}: {activeJob.report.unsupportedMasks}</li>
                          )}
                          {activeJob.report.unsupportedRepeats > 0 && (
                            <li>{t("extractImagesFromPdf.repeatedOperators")}: {activeJob.report.unsupportedRepeats}</li>
                          )}
                          {activeJob.report.unsupportedFormats > 0 && (
                            <li>{t("extractImagesFromPdf.unsupportedFormats")}: {activeJob.report.unsupportedFormats}</li>
                          )}
                          {activeJob.report.failedObjects > 0 && (
                            <li>{t("extractImagesFromPdf.unreadableObjects")}: {activeJob.report.failedObjects}</li>
                          )}
                        </ul>
                        <p>{t("extractImagesFromPdf.reconstructionNotice")}</p>
                      </section>
                    )}
                  </>
                )}
              </section>
            </div>
          </>
        )}

      </section>

      <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/extract-images-from-pdf-illustration.png"
          alt="Extract images from PDF illustration"
          loading="lazy"
        />
      </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}
