"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument, degrees } from "pdf-lib";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";

type OrganizedPage = {
  id: string;
  sourceIndex: number;
  rotation: number;
  preview: string;
};

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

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

export default function OrganizePdfWorkspace() {
  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "organize-pdf");
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<OrganizedPage[]>([]);
  const [positionDrafts, setPositionDrafts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [outputName, setOutputName] = useState("");
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const [previewPage, setPreviewPage] = useState<OrganizedPage | null>(null);
  const [largePreviewSrc, setLargePreviewSrc] = useState("");
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState("");
  const [zoomLevel, setZoomLevel] = useState(100);
  const relatedTools = getRelatedTools("organize-pdf", "pdf", 12);


  const inputRef = useRef<HTMLInputElement>(null);
  const draggedPageRef = useRef<string | null>(null);

  useEffect(() => {
    setHasFiles(Boolean(file));
  }, [file, setHasFiles]);
  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  function invalidateResult() {
    setOutputBlob(null);
    setOutputName("");
    setMessage("");
  }

  async function renderThumbnails(selected: File): Promise<OrganizedPage[]> {
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

    const task = pdfjs.getDocument({
      data: new Uint8Array(await selected.arrayBuffer()),
      disableWorkerRendering: true,
    });

    try {
      const pdf = await task.promise;
      const result: OrganizedPage[] = [];

      for (let index = 1; index <= pdf.numPages; index += 1) {
        const page = await pdf.getPage(index);
        const viewport = page.getViewport({ scale: 0.38 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("The browser could not create page thumbnails.");
        }

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        await page.render({ canvas, viewport }).promise;

        result.push({
          id: createId(),
          sourceIndex: index - 1,
          rotation: ((page.rotate % 360) + 360) % 360,
          preview: canvas.toDataURL("image/jpeg", 0.78),
        });

        page.cleanup();
        canvas.width = 0;
        canvas.height = 0;
      }

      return result;
    } finally {
      await task.destroy();
    }
  }

  async function renderLargePreview(selected: File, sourceIndex: number) {
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

    const task = pdfjs.getDocument({
      data: new Uint8Array(await selected.arrayBuffer()),
      disableWorkerRendering: true,
    });

    try {
      const pdf = await task.promise;
      const page = await pdf.getPage(sourceIndex + 1);

      const viewport = page.getViewport({ scale: 4.55 });

      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");

      if (!context) {
        throw new Error("The browser could not create the enlarged preview.");
      }

      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);

      await page.render({ canvas, viewport }).promise;

      const image = canvas.toDataURL("image/png");

      page.cleanup();
      canvas.width = 0;
      canvas.height = 0;

      return image;
    } finally {
      await task.destroy();
    }
  }

  async function handleFile(selected: File | null) {
    if (!selected) return;

    if (
      selected.type !== "application/pdf" &&
      !selected.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please choose a valid PDF file.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");
    setFile(null);
    setPages([]);
    setPositionDrafts({});
    invalidateResult();

    try {
      const renderedPages = await renderThumbnails(selected);

      if (!renderedPages.length) {
        throw new Error("This PDF does not contain any pages.");
      }

      setFile(selected);
      setPages(renderedPages);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "The PDF could not be opened. It may be damaged or password-protected.",
      );
    } finally {
      setLoading(false);
    }
  }

  function movePage(sourceId: string, targetId: string) {
    if (sourceId === targetId) return;

    setPages((current) => {
      const sourceIndex = current.findIndex((page) => page.id === sourceId);
      const targetIndex = current.findIndex((page) => page.id === targetId);

      if (sourceIndex < 0 || targetIndex < 0) return current;

      const next = [...current];
      const [moved] = next.splice(sourceIndex, 1);
      next.splice(targetIndex, 0, moved);

      return next;
    });

    setPositionDrafts({});
    invalidateResult();
  }


  function movePageToPosition(sourceId: string, requestedPosition: number) {
    const sourceIndex = pages.findIndex((page) => page.id === sourceId);

    if (
      sourceIndex < 0 ||
      !Number.isInteger(requestedPosition) ||
      requestedPosition < 1 ||
      requestedPosition > pages.length ||
      sourceIndex === requestedPosition - 1
    ) {
      return;
    }

    setPages((current) => {
      const currentSourceIndex = current.findIndex((page) => page.id === sourceId);

      if (
        currentSourceIndex < 0 ||
        requestedPosition < 1 ||
        requestedPosition > current.length
      ) {
        return current;
      }

      const next = [...current];
      const [moved] = next.splice(currentSourceIndex, 1);
      next.splice(requestedPosition - 1, 0, moved);

      return next;
    });

    setPositionDrafts({});
    invalidateResult();
  }
function rotatePage(id: string) {
    setPages((current) =>
      current.map((page) =>
        page.id === id
          ? { ...page, rotation: (page.rotation + 90) % 360 }
          : page,
      ),
    );

    invalidateResult();
  }

  function removePage(id: string) {
    setPages((current) => current.filter((page) => page.id !== id));
    invalidateResult();
  }

  async function openPreview(page: OrganizedPage) {
    if (!file) return;

    setPreviewPage(page);
    setLargePreviewSrc("");
    setPreviewError("");
    setPreviewLoading(true);
    setZoomLevel(100);

    try {
      const image = await renderLargePreview(file, page.sourceIndex);
      setLargePreviewSrc(image);
    } catch (cause) {
      setPreviewError(
        cause instanceof Error
          ? cause.message
          : "The page preview could not be rendered.",
      );
    } finally {
      setPreviewLoading(false);
    }
  }

  function closePreview() {
    setPreviewPage(null);
    setLargePreviewSrc("");
    setPreviewError("");
    setPreviewLoading(false);
  }

  useEffect(() => {
    if (!previewPage) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") closePreview();
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [previewPage]);

  async function saveOrganizedPdf() {
    if (!file) {
      setError("Choose a PDF file first.");
      return;
    }

    if (!pages.length) {
      setError("Keep at least one page in the document.");
      return;
    }

    setBusy(true);
    setError("");
    setMessage("");
    setOutputBlob(null);
    setOutputName("");

    try {
      const source = await PDFDocument.load(await file.arrayBuffer());
      const output = await PDFDocument.create();

      for (const item of pages) {
        const [page] = await output.copyPages(source, [item.sourceIndex]);
        page.setRotation(degrees(item.rotation));
        output.addPage(page);
      }

      const bytes = await saveBrandedPdf(output);
      const blob = new Blob([Uint8Array.from(bytes)], {
        type: "application/pdf",
      });
      const filename = `${safeBaseName(file.name)}-organized.pdf`;

      setOutputBlob(blob);
      setOutputName(filename);
      setMessage("Your organized PDF is ready to download.");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "The PDF could not be saved.",
      );
    } finally {
      setBusy(false);
    }
  }



return (
  <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
    <section
      className="tool-workspace remove-background-workspace"
      aria-label={t("organizePdf.workspaceLabel")}
      style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}
    >
      <div
        className="circle-crop-empty-state"
        style={{ display: file ? "none" : undefined }}
      >
          <div className="tool-page-header">{header}</div>

          <GlobalToolUploadArea
            inputRef={inputRef}
            wrapperClassName="organize-pdf-upload-area clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
            accept=".pdf,application/pdf"
            emptyState
            instructionText={t("organizePdf.dropInstruction")}
            triggerLabel={t("organizePdf.uploadPdf")}
            helperText={t("organizePdf.privacyNotice")}
            disabled={loading || busy}
            onChange={(event) => {
              void handleFile(event.currentTarget.files?.[0] ?? null);
              event.currentTarget.value = "";
            }}
            onFilesDrop={(files) => {
              if (files.length > 0) {
                void handleFile(files[0]);
              }
            }}
            icon={
              <div style={{ width: "100px", height: "100px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                <svg
                  width="96"
                  height="96"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ width: "100%", height: "100%" }}
                >
                  <path d="M14 5H39L51 17V56A4 4 0 0 1 47 60H14A4 4 0 0 1 10 56V9A4 4 0 0 1 14 5Z" stroke="#FF713D" strokeWidth="2.2" strokeLinejoin="round" />
                  <path d="M39 5V17H51" stroke="#FF713D" strokeWidth="2.2" strokeLinejoin="round" />
                  <rect x="17" y="23" width="30" height="12" rx="3" fill="#FF5722" />
                  <path d="M21 31V26H23A1.7 1.7 0 0 1 23 29H21M27 31V26H28.5A2.5 2.5 0 0 1 28.5 31H27M34 26H32V31M32 28.5H34" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="17" y="40" width="30" height="5" rx="2.5" fill="#1768C4" />
                  <rect x="17" y="49" width="30" height="5" rx="2.5" fill="#FF713D" />
                  <circle cx="22" cy="42.5" r="1" fill="white" />
                  <circle cx="22" cy="51.5" r="1" fill="white" />
                  <path d="M27 42.5H42M27 51.5H42" stroke="white" strokeWidth="1" strokeLinecap="round" />
                </svg>
              </div>
            }
          />
      </div>

      {loading && (
        <p className="organize-pdf-status" role="status" style={{ textAlign: "center", margin: "20px 0", color: "var(--text-primary, currentColor)" }}>
          {t("organizePdf.preparingPreviews")}
        </p>
      )}

      {/* How it works */}
      {file && (
        <>
          <div className="organize-pdf-replace-input">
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
                if (files.length > 0) {
                  void handleFile(files[0]);
                }
              }}
            />
          </div>

          <div className="organize-pdf-replace-control">
            <button
              type="button"
              className="organize-pdf-replace-button"
              onClick={() => inputRef.current?.click()}
              disabled={loading || busy}
            >
              {t("organizePdf.uploadDifferent")}
            </button>
          </div>
        </>
      )}

      {pages.length > 0 && (
        <>
          <div
            className="organize-pdf-toolbar"
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "16px 0", color: "var(--text-primary, currentColor)", fontWeight: "bold" }}
          >
            <span>{t("organizePdf.pageCount", { count: pages.length })}</span>
            <span>{t("organizePdf.reorderInstruction")}</span>
          </div>

          <div
            className="foxifile-10-col-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
              gap: "6px",
              width: "100%",
              maxWidth: "100%",
              boxSizing: "border-box"
            }}
          >
            {pages.map((page, index) => (
              <article
                key={page.id}
                draggable
                onDragStart={(event) => {
                  draggedPageRef.current = page.id;
                  event.dataTransfer.effectAllowed = "move";
                  event.dataTransfer.setData("text/plain", page.id);
                }}
                onDragOver={(event) => {
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "move";
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  const sourceId =
                    draggedPageRef.current ||
                    event.dataTransfer.getData("text/plain");
                  if (sourceId) movePage(sourceId, page.id);
                  draggedPageRef.current = null;
                }}
                onDragEnd={() => {
                  draggedPageRef.current = null;
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  alignItems: "stretch",
                  background: "var(--card-bg, rgba(255, 255, 255, 0.03))",
                  border: "1px solid var(--border-color, rgba(125, 125, 125, 0.2))",
                  borderRadius: "6px",
                  overflow: "hidden",
                  textAlign: "center",
                  boxSizing: "border-box",
                  minWidth: "0",
                  height: "140px"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "2px 4px", fontSize: "8px", fontWeight: 600, color: "var(--text-primary, currentColor)" }}>
                  <span>{index + 1}</span>
                  <span style={{ opacity: 0.6 }}>O{page.sourceIndex + 1}</span>
                </div>

                <div style={{ padding: "0 2px 2px 2px", boxSizing: "border-box", flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minWidth: "0" }}>
                  <button
                    type="button"
                    onClick={() => void openPreview(page)}
                    aria-label={t("organizePdf.previewPage", { page: index + 1 })}
                    style={{ background: "transparent", border: "none", cursor: "pointer", padding: 0, width: "100%", display: "flex", justifyContent: "center" }}
                  >
                    <img
                      src={page.preview}
                      alt={t("organizePdf.pageAlt", { page: page.sourceIndex + 1 })}
                      style={{
                        width: "100%",
                        height: "85px",
                        objectFit: "contain",
                        borderRadius: "3px",
                        border: "1px solid var(--border-color, rgba(125,125,125,0.2))",
                        backgroundColor: "var(--card-bg, #ffffff)",
                        transform: `rotate(${page.rotation}deg)`,
                        boxSizing: "border-box"
                      }}
                    />
                  </button>
                </div>

                <div className="organize-pdf-page-actions">
  <button
    type="button"
    className="organize-pdf-action-button organize-pdf-rotate-button"
    onClick={() => rotatePage(page.id)}
    disabled={busy}
    aria-label={t("organizePdf.rotatePage", { page: index + 1 })}
    title={t("organizePdf.rotate90")}
  >
    ↻
  </button>

  <button
    type="button"
    className="organize-pdf-action-button organize-pdf-remove-button"
    onClick={() => removePage(page.id)}
    disabled={busy}
    aria-label={t("organizePdf.removePage", { page: index + 1 })}
    title={t("organizePdf.removePageTitle")}
  >
    ×
  </button>

  <input
    className="organize-pdf-position-input"
    type="number"
    min={1}
    max={pages.length}
    step={1}
    value={positionDrafts[page.id] ?? String(index + 1)}
    disabled={busy}
    aria-label={t("organizePdf.positionLabel")}
    title={t("organizePdf.positionLabel")}
    onChange={(event) =>
      setPositionDrafts((current) => ({
        ...current,
        [page.id]: event.target.value,
      }))
    }
    onKeyDown={(event) => {
      if (event.key === "Enter") {
        const raw = positionDrafts[page.id] ?? String(index + 1);
        const position = Number(raw);

        if (
          raw.trim() !== "" &&
          Number.isInteger(position) &&
          position >= 1 &&
          position <= pages.length
        ) {
          movePageToPosition(page.id, position);
        }
      }
    }}
  />

  <button
    type="button"
    className="organize-pdf-position-apply"
    onClick={() => {
      const raw = positionDrafts[page.id] ?? String(index + 1);
      const position = Number(raw);

      if (
        raw.trim() !== "" &&
        Number.isInteger(position) &&
        position >= 1 &&
        position <= pages.length
      ) {
        movePageToPosition(page.id, position);
      }
    }}
    disabled={
      busy ||
      (positionDrafts[page.id] ?? String(index + 1)).trim() === "" ||
      !Number.isInteger(Number(positionDrafts[page.id] ?? String(index + 1))) ||
      Number(positionDrafts[page.id] ?? String(index + 1)) < 1 ||
      Number(positionDrafts[page.id] ?? String(index + 1)) > pages.length ||
      Number(positionDrafts[page.id] ?? String(index + 1)) === index + 1
    }
    aria-label={t("organizePdf.applyPosition")}
    title={t("organizePdf.applyPosition")}
  >
    ✓
  </button>
</div></article>
            ))}
          </div>

          <div className="organize-pdf-save-row" style={{ display: "flex", gap: "12px", marginTop: "24px", justifyContent: "center" }}>
            <button
              className="action-button organize-pdf-save-button"
              type="button"
              onClick={() => void saveOrganizedPdf()}
              disabled={busy || loading || pages.length === 0}
              style={{ background: "#ff5722", color: "#fff", border: "none", padding: "12px 24px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", fontSize: "15px" }}
            >
              {busy ? t("organizePdf.processing") : t("organizePdf.save")}
            </button>

            {outputBlob && (
              <button
                className="organize-pdf-download-button"
                type="button"
                onClick={() => downloadBlob(outputBlob, outputName)}
                style={{ background: "#10b981", color: "#fff", border: "none", padding: "12px 24px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", fontSize: "15px" }}
              >
                {t("common.downloadPdf")}
              </button>
            )}
          </div>
        </>
      )}

      {error && <p className="pdf-error" role="alert" style={{ color: "#ef4444", textAlign: "center", marginTop: "12px" }}>{error}</p>}
      {message && <p className="pdf-success" role="status" style={{ color: "#10b981", textAlign: "center", marginTop: "12px" }}>{message}</p>}

      {previewPage && (
        <div
          className="organize-pdf-preview-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePreview();
          }}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 99999, padding: "20px", boxSizing: "border-box" }}
        >
          <section
            className="organize-pdf-preview-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={t("organizePdf.originalPagePreview", { page: previewPage.sourceIndex + 1 })}
            style={{ background: "var(--card-bg, #121214)", border: "1px solid var(--border-color, rgba(255,255,255,0.2))", borderRadius: "14px", padding: "20px", width: "100%", maxWidth: "850px", height: "88vh", display: "flex", flexDirection: "column", gap: "16px", boxSizing: "border-box" }}
          >
            <header className="organize-pdf-preview-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", color: "var(--text-primary, #fff)", fontWeight: "bold", fontSize: "16px", flexShrink: 0, borderBottom: "1px solid var(--border-color, rgba(255,255,255,0.1))", paddingBottom: "10px", boxSizing: "border-box" }}>
              <span>{t("organizePdf.originalPagePreview", { page: previewPage.sourceIndex + 1 })}</span>

              <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgba(125,125,125,0.15)", padding: "4px 10px", borderRadius: "6px" }}>
                <span style={{ fontSize: "12px", opacity: 0.8 }}>
                  {t("organizePdf.zoom", { level: zoomLevel })}
                </span>
                <input
                  type="range"
                  min="100"
                  max="300"
                  step="10"
                  value={zoomLevel}
                  onChange={(e) => setZoomLevel(Number(e.target.value))}
                  style={{ cursor: "pointer", accentColor: "#ff5722", width: "110px" }}
                  aria-label={t("organizePdf.zoom", { level: zoomLevel })}
                />
                <button
                  type="button"
                  onClick={() => setZoomLevel(100)}
                  style={{ background: "transparent", border: "1px solid var(--border-color, rgba(125,125,125,0.3))", color: "inherit", padding: "2px 6px", borderRadius: "4px", fontSize: "10px", cursor: "pointer" }}
                  title={t("organizePdf.resetZoom")}
                >
                  {t("organizePdf.resetZoom")}
                </button>
              </div>

              <button
                type="button"
                onClick={closePreview}
                aria-label={t("organizePdf.closePreview")}
                style={{ background: "#ff5722", border: "none", color: "#fff", padding: "8px 16px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }}
              >
                {t("organizePdf.closePreview")} ×
              </button>
            </header>

            {previewLoading && (
              <p className="organize-pdf-status" style={{ textAlign: "center", margin: "auto" }}>
                {t("organizePdf.renderingPreview")}
              </p>
            )}

            {previewError && (
              <p className="pdf-error" role="alert">{previewError}</p>
            )}

            {largePreviewSrc && !previewLoading && (
              <div style={{ flex: 1, overflow: "auto", display: "flex", justifyContent: "center", alignItems: "flex-start", background: "var(--card-bg, #0a0a0c)", borderRadius: "8px", padding: "20px", boxSizing: "border-box" }}>
                <img
                  className="organize-pdf-preview-image"
                  src={largePreviewSrc}
                  alt={t("organizePdf.enlargedPageAlt", { page: previewPage.sourceIndex + 1 })}
                  style={{
                    width: `${zoomLevel}%`,
                    maxWidth: "none",
                    height: "auto",
                    objectFit: "contain",
                    borderRadius: "4px",
                    transform: `rotate(${previewPage.rotation}deg)`,
                    boxSizing: "border-box",
                    transition: "width 0.1s ease-out"
                  }}
                />
              </div>
            )}
          </section>
        </div>
      )}
    </section>

    {/* More tools */}

    {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/organize-pdf-illustration.png"
            alt="Organize PDF pages by moving them into a new order"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />

  </main>
);


}
