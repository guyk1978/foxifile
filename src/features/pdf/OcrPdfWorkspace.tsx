"use client";

import { useEffect, useRef, useState } from "react";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import { PDFDocument, setTextRenderingMode, TextRenderingMode } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import { createWorker } from "tesseract.js";
import type { PDFDocumentLoadingTask } from "pdfjs-dist";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";

type OcrLanguage = "eng" | "heb" | "eng+heb";

type OcrItem = {
  id: number;
  file: File;
  pageCount: number | null;
  language: OcrLanguage;
  status: "loading" | "pending" | "processing" | "done" | "error";
  progress: string;
  error: string;
  output: Blob | null;
  outputName: string;
};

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

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("The browser could not create the page image."));
      },
      "image/jpeg",
      0.94,
    );
  });
}

export default function OcrPdfWorkspace() {
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);
  const processingRef = useRef(false);
  const [items, setItems] = useState<OcrItem[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const relatedTools = getRelatedTools("ocr-pdf", "pdf", 12);
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  function updateItem(id: number, patch: Partial<OcrItem>) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, ...patch } : item,
      ),
    );
  }

  async function inspectFile(item: OcrItem) {
    let loadingTask: PDFDocumentLoadingTask | null = null;

    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      loadingTask = pdfjs.getDocument({
        data: new Uint8Array(await item.file.arrayBuffer()),
        disableWorkerRendering: true,
      });

      const source = await loadingTask.promise;

      if (source.numPages < 1) {
        throw new Error("The PDF does not contain any pages.");
      }

      updateItem(item.id, {
        pageCount: source.numPages,
        status: "pending",
        error: "",
      });
    } catch (caught) {
      updateItem(item.id, {
        status: "error",
        error:
          caught instanceof Error
            ? caught.message
            : "The PDF could not be opened.",
      });
    } finally {
      if (loadingTask) {
        await loadingTask.destroy().catch(() => undefined);
      }
    }
  }

  function addFiles(files: FileList | File[]) {
    const selectedFiles = Array.from(files);
    if (selectedFiles.length === 0) return;

    const newItems: OcrItem[] = selectedFiles.map((file) => {
      const isPdf =
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf");

      return {
        id: nextId.current++,
        file,
        pageCount: null,
        language: "eng+heb",
        status: isPdf ? "loading" : "error",
        progress: "",
        error: isPdf ? "" : "Please select a PDF file.",
        output: null,
        outputName: "",
      };
    });

    setItems((current) => [...current, ...newItems]);

    for (const item of newItems) {
      if (item.status === "loading") {
        void inspectFile(item);
      }
    }

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.target.files?.length) {
      addFiles(event.target.files);
    }
    event.target.value = "";
  }

  function removeItem(id: number) {
    if (processingRef.current) return;
    setItems((current) => current.filter((item) => item.id !== id));
  }

  function changeLanguage(id: number, language: OcrLanguage) {
    if (processingRef.current) return;
    updateItem(id, {
      language,
      output: null,
      outputName: "",
      status: "pending",
      error: "",
      progress: "",
    });
  }

  function downloadItem(item: OcrItem) {
    if (item.output && item.outputName) {
      downloadBlob(item.output, item.outputName);
    }
  }

  async function processOne(id: number) {
    if (processingRef.current) return;

    const item = items.find((entry) => entry.id === id);
    if (!item || item.status === "loading" || !item.pageCount) return;

    processingRef.current = true;

    updateItem(id, {
      status: "processing",
      progress: "Preparing the PDF...",
      error: "",
      output: null,
      outputName: "",
    });

    let loadingTask: PDFDocumentLoadingTask | null = null;
    let pdfDocument: import("pdfjs-dist").PDFDocumentProxy | null = null;
    let worker: Awaited<ReturnType<typeof createWorker>> | null = null;
    let completed = false;

    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      loadingTask = pdfjs.getDocument({
        data: new Uint8Array(await item.file.arrayBuffer()),
        disableWorkerRendering: true,
      });

      pdfDocument = await loadingTask.promise;

      updateItem(id, { progress: "Loading the local OCR engine..." });

      worker = await createWorker(item.language, 1, {
        workerPath: "/ocr/worker.min.js",
        corePath: "/ocr/",
        langPath: "/ocr/lang/",
        cachePath: "foxifile-ocr",
        cacheMethod: "write",
        workerBlobURL: false,
        gzip: true,
        logger: (event) => {
          if (
            event.status === "recognizing text" &&
            typeof event.progress === "number"
          ) {
            updateItem(id, {
              progress: `Recognizing text... ${Math.round(event.progress * 100)}%`,
            });
          }
        },
      });

      updateItem(id, { progress: "Loading the text font..." });

      const fontResponse = await fetch(
        "/ocr/noto-sans-hebrew-latin-400.ttf",
      );

      if (!fontResponse.ok) {
        throw new Error("The local OCR font could not be loaded.");
      }

      const fontBytes = new Uint8Array(await fontResponse.arrayBuffer());
      const outputPdf = await PDFDocument.create();
      outputPdf.registerFontkit(fontkit);

      const embeddedFont = await outputPdf.embedFont(fontBytes, {
        subset: false,
      });

      const renderScale = 1.6;
      const totalPages = pdfDocument.numPages;

      for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
        updateItem(id, {
          progress: `Rendering page ${pageNumber} of ${totalPages}...`,
        });

        const sourcePage = await pdfDocument.getPage(pageNumber);
        const viewport = sourcePage.getViewport({ scale: renderScale });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Your browser could not prepare the page canvas.");
        }

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        try {
          await sourcePage.render({
            canvas,
            viewport,
          }).promise;

          updateItem(id, {
            progress: `Recognizing text on page ${pageNumber} of ${totalPages}...`,
          });

          const result = await worker.recognize(
            canvas,
            {},
            {
              text: true,
              blocks: true,
            },
          );

          const pageWidth = viewport.width / renderScale;
          const pageHeight = viewport.height / renderScale;
          const outputPage = outputPdf.addPage([pageWidth, pageHeight]);

          const imageBlob = await canvasToBlob(canvas);
          const imageBytes = new Uint8Array(await imageBlob.arrayBuffer());
          const background = await outputPdf.embedJpg(imageBytes);

          outputPage.drawImage(background, {
            x: 0,
            y: 0,
            width: pageWidth,
            height: pageHeight,
          });

          const scaleX = pageWidth / canvas.width;
          const scaleY = pageHeight / canvas.height;

          const lines: Array<{
            words: Array<{
              text: string;
              confidence: number;
              bbox: { x0: number; y0: number; x1: number; y1: number };
            }>;
            isLtr: boolean;
          }> = [];

          for (const block of result.data.blocks ?? []) {
            for (const paragraph of block.paragraphs ?? []) {
              for (const line of paragraph.lines ?? []) {
                const words = line.words
                  .filter(
                    (word) =>
                      word.text.trim().length > 0 &&
                      word.confidence >= 10 &&
                      word.bbox.x1 > word.bbox.x0 &&
                      word.bbox.y1 > word.bbox.y0,
                  )
                  .map((word) => ({
                    text: word.text.trim(),
                    confidence: word.confidence,
                    bbox: word.bbox,
                  }));

                if (words.length > 0) {
                  lines.push({
                    words,
                    isLtr: paragraph.is_ltr,
                  });
                }
              }
            }
          }

          outputPage.pushOperators(
            setTextRenderingMode(TextRenderingMode.Invisible),
          );

          for (const line of lines) {
            const orderedWords = [...line.words].sort((a, b) =>
              line.isLtr
                ? a.bbox.x0 - b.bbox.x0
                : b.bbox.x1 - a.bbox.x1,
            );

            for (const word of orderedWords) {
              const x = word.bbox.x0 * scaleX;
              const y = pageHeight - word.bbox.y1 * scaleY;
              const height = Math.max(
                2,
                (word.bbox.y1 - word.bbox.y0) * scaleY,
              );
              const fontSize = height * 0.88;

              outputPage.drawText(word.text, {
                x,
                y,
                size: fontSize,
                font: embeddedFont,
                color: { type: "RGB", red: 0, green: 0, blue: 0 } as never,
              });
            }
          }

          outputPage.pushOperators(
            setTextRenderingMode(TextRenderingMode.Fill),
          );

          updateItem(id, {
            progress: `Completed page ${pageNumber} of ${totalPages}...`,
          });
        } finally {
          sourcePage.cleanup();
          canvas.width = 0;
          canvas.height = 0;
        }
      }

      updateItem(id, { progress: "Adding FoxiFile branding..." });

      const brandedBytes = await saveBrandedPdf(outputPdf);
      const outputBuffer = brandedBytes.buffer.slice(
        brandedBytes.byteOffset,
        brandedBytes.byteOffset + brandedBytes.byteLength,
      ) as ArrayBuffer;

      const outputBlob = new Blob([outputBuffer], {
        type: "application/pdf",
      });

      const baseName =
        item.file.name.replace(/\.pdf$/i, "").trim() || "document";
      const outputName = `${baseName}-searchable.pdf`;

      updateItem(id, {
        status: "done",
        progress: "",
        error: "",
        output: outputBlob,
        outputName,
      });

      downloadBlob(outputBlob, outputName);
      completed = true;
    } catch (caught) {
      updateItem(id, {
        status: "error",
        progress: "",
        error:
          caught instanceof Error
            ? caught.message
            : "The PDF could not be processed. Please try another file.",
      });
    } finally {
      if (worker) {
        await worker.terminate().catch(() => undefined);
      }

      if (loadingTask) {
        await loadingTask.destroy().catch(() => undefined);
      }

      if (!completed) {
        setItems((current) =>
          current.map((entry) =>
            entry.id === id && entry.status === "processing"
              ? { ...entry, status: "error", progress: "" }
              : entry,
          ),
        );
      }

      processingRef.current = false;
    }
  }

  const hasItems = items.length > 0;
  const isProcessing = items.some((item) => item.status === "processing");

  
return (
  <main
    style={{
      width: "100%",
      maxWidth: "1200px",
      margin: "0 auto",
      boxSizing: "border-box",
      padding: "0 16px 48px",
    }}
  >
    <section
      className="tool-workspace"
      aria-label="OCR PDF workspace"
      style={{
        width: "100%",
        boxSizing: "border-box",
        padding: "24px 0",
      }}
    >
      {!hasItems && (
        <>
          <div className="tool-page-header">{header}</div>

          <GlobalToolUploadArea
            inputRef={inputRef}
            onChange={handleFileChange}
            onFilesDrop={addFiles}
            disabled={false}
            showTrigger
            showHelper
            emptyState
            multiple
            accept="application/pdf,.pdf"
            instructionText="Drag and drop your PDF files here"
            helperText="Your files are processed locally in your browser and are not uploaded."
            triggerLabel="Upload PDF files"
            wrapperClassName="ocr-pdf-upload-area clean-upload-area"
          />
        </>
      )}

      {hasItems && (
        <div style={{ display: "none" }}>
          <GlobalToolUploadArea
            inputRef={inputRef}
            onChange={handleFileChange}
            onFilesDrop={addFiles}
            disabled={false}
            showTrigger={false}
            showHelper={false}
            multiple
            accept="application/pdf,.pdf"
          />
        </div>
      )}

      {hasItems && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "16px",
          }}
        >
          {items.map((item) => (
            <article
              key={item.id}
              style={{
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "20px",
                background: "var(--surface, #FFFFFF)",
                color: "var(--text, #111111)",
                border: "1px solid var(--border, #E1E5EB)",
                borderRadius: 0,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "var(--muted, #666666)",
                      marginBottom: "6px",
                    }}
                  >
                    PDF document
                  </div>
                  <div
                    className="protect-pdf-filename"
                    style={{ overflowWrap: "anywhere" }}
                  >
                    <UploadedFileName
                      value={item.file.name}
                      focusable={false}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  disabled={isProcessing || item.status === "loading"}
                  aria-label={`Remove ${item.file.name}`}
                  title="Remove file"
                  style={{
                    flexShrink: 0,
                    padding: "6px 10px",
                    border: "1px solid var(--border, #E1E5EB)",
                    background: "transparent",
                    color: "inherit",
                    borderRadius: 0,
                    cursor:
                      isProcessing || item.status === "loading"
                        ? "not-allowed"
                        : "pointer",
                    opacity:
                      isProcessing || item.status === "loading" ? 0.5 : 1,
                  }}
                >
                  Remove
                </button>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "7px",
                }}
              >
                <label
                  htmlFor={`ocr-language-${item.id}`}
                  style={{ fontSize: "14px", fontWeight: 600 }}
                >
                  Recognition language
                </label>
                <select
                  id={`ocr-language-${item.id}`}
                  value={item.language}
                  disabled={isProcessing || item.status === "loading"}
                  onChange={(event) =>
                    changeLanguage(
                      item.id,
                      event.target.value as OcrLanguage,
                    )
                  }
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "10px",
                    background: "var(--surface, #FFFFFF)",
                    color: "var(--text, #111111)",
                    border: "1px solid var(--border, #E1E5EB)",
                    borderRadius: 0,
                    fontSize: "14px",
                  }}
                >
                  <option value="eng+heb">English and Hebrew</option>
                  <option value="eng">English</option>
                  <option value="heb">Hebrew</option>
                </select>
              </div>

              {item.pageCount !== null && (
                <p style={{ margin: 0, fontSize: "14px" }}>
                  {item.pageCount} page(s) detected.
                </p>
              )}

              <div
                role="status"
                aria-live="polite"
                style={{
                  minHeight: "20px",
                  fontSize: "14px",
                  color:
                    item.status === "error"
                      ? "#dc2626"
                      : "var(--muted, #666666)",
                }}
              >
                {item.status === "loading" && "Loading and checking PDF..."}
                {item.status === "pending" && "Ready for OCR"}
                {item.status === "processing" && item.progress}
                {item.status === "done" && "OCR completed successfully."}
                {item.status === "error" && item.error}
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                  marginTop: "auto",
                }}
              >
                <button
                  type="button"
                  onClick={() => void processOne(item.id)}
                  disabled={
                    isProcessing ||
                    item.status === "loading" ||
                    item.pageCount === null
                  }
                  style={{
                    flex: "1 1 160px",
                    padding: "12px 14px",
                    background: "#2563eb",
                    color: "#ffffff",
                    border: "1px solid #2563eb",
                    borderRadius: 0,
                    fontWeight: 600,
                    cursor: "pointer",
                    opacity:
                      isProcessing ||
                      item.status === "loading" ||
                      item.pageCount === null
                        ? 0.55
                        : 1,
                  }}
                >
                  {item.status === "processing"
                    ? "Processing..."
                    : item.status === "done"
                      ? "Run OCR again"
                      : "Make PDF searchable"}
                </button>

                {item.output && (
                  <button
                    type="button"
                    onClick={() => downloadItem(item)}
                    style={{
                      flex: "1 1 140px",
                      padding: "12px 14px",
                      background: "var(--surface, #FFFFFF)",
                      color: "var(--text, #111111)",
                      border: "1px solid var(--border, #E1E5EB)",
                      borderRadius: 0,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Download searchable PDF
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {isProcessing && (
        <p
          role="status"
          aria-live="polite"
          style={{
            margin: "18px 0 0",
            textAlign: "center",
            fontSize: "14px",
            color: "var(--muted, #666666)",
          }}
        >
          One PDF is being processed. You can add more files while it runs.
        </p>
      )}
    </section>

    <section style={{ padding: "3rem 1rem 1.5rem 1rem", maxWidth: "1600px", margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
  <RelatedToolsSection
    items={relatedTools}
    headingStyle={{
      marginBottom: "1.25rem",
      textAlign: "center",
    }}
    titleStyle={{
      fontSize: "1.75rem",
      fontWeight: 700,
      color: "inherit",
      letterSpacing: "-0.01em",
    }}
  />
</section>
  </main>
);

}