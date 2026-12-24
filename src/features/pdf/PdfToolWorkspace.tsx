"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import { PDFDocument, degrees } from "pdf-lib";
import JSZip from "jszip";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "../localization/useLocalization";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";

type PdfEntry = {
  id: string;
  file: File;
};

type OrganizedPage = {
  id: string;
  sourceIndex: number;
  rotation: number;
};

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function safeBaseName(filename: string) {
  return filename.replace(/\.pdf$/i, "").replace(/[<>:"/\\|?*]+/g, "-");
}

function parseRanges(value: string, pageCount: number, t: (key: string, values?: Record<string, string | number>) => string): number[][] {
  const groups = value.split(",").map((part) => part.trim()).filter(Boolean);

  if (!groups.length) {
    throw new Error(t("splitPdf.rangeRequired"));
  }

  return groups.map((group) => {
    const match = group.match(/^(\d+)(?:\s*-\s*(\d+))?$/);

    if (!match) {
      throw new Error(t("splitPdf.invalidRange", { range: group }));
    }

    const start = Number(match[1]);
    const end = Number(match[2] ?? match[1]);

    if (
      !Number.isInteger(start) ||
      !Number.isInteger(end) ||
      start < 1 ||
      end < start ||
      end > pageCount
    ) {
      throw new Error(t("splitPdf.rangeOutOfBounds", { range: group, count: pageCount }));
    }

    return Array.from({ length: end - start + 1 }, (_, index) => start - 1 + index);
  });
}

export default function PdfToolWorkspace({ slug }: { slug: string }) {
  const { t, language } = useLocalization();
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();
  const [files, setFiles] = useState<PdfEntry[]>([]);
  const [rangeText, setRangeText] = useState("1-1");
  const [pages, setPages] = useState<OrganizedPage[]>([]);
  const [pageCount, setPageCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const relatedTools = getRelatedTools(slug, "pdf", 12);
  

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setHasFiles(files.length > 0);
  }, [files.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  const isMerge = slug === "merge-pdf";
  const isSplit = slug === "split-pdf";
  const toolContent = isMerge
    ? getToolContent(language, "merge-pdf")
    : isSplit
      ? getToolContent(language, "split-pdf")
      : null;
  const isOrganize = slug === "organize-pdf";

  const actionLabel = useMemo(() => {
    if (isMerge) return t("mergePdf.mergePdfs");
    if (isSplit) return t("splitPdf.actionLabel");
    return "Save organized PDF";
  }, [isMerge, isSplit, t]);

  function addFiles(incomingFiles: FileList | File[]) {
    setError("");
    setMessage("");

    const incoming = Array.from(incomingFiles).filter(
      (file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"),
    );

    if (!incoming.length) {
      setError(isMerge ? t("mergePdf.invalidFiles") : isSplit ? t("splitPdf.invalidFiles") : "Please choose valid PDF files.");
      return;
    }

    if (isMerge) {
      setFiles((current) => [
        ...current,
        ...incoming.map((file) => ({
          id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
          file,
        })),
      ]);
      return;
    }

    const file = incoming[0];
    setFiles([{ id: `${file.name}-${file.size}`, file }]);

    if (isSplit || isOrganize) {
      void (async () => {
        try {
          const document = await PDFDocument.load(await file.arrayBuffer());
          const count = document.getPageCount();
          setPageCount(count);

          if (isOrganize) {
            setPages(
              document.getPages().map((page, index) => ({
                id: `page-${index}-${Date.now()}`,
                sourceIndex: index,
                rotation: page.getRotation().angle,
              })),
            );
          } else {
            setRangeText(`1-${count}`);
          }
        } catch {
          setError(isSplit ? t("splitPdf.pdfOpenError") : "The PDF could not be opened. It may be damaged or password-protected.");
        }
      })();
    }
  }

  function movePage(index: number, direction: -1 | 1) {
    setPages((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function rotatePage(index: number) {
    setPages((current) =>
      current.map((page, pageIndex) =>
        pageIndex === index
          ? { ...page, rotation: (page.rotation + 90) % 360 }
          : page,
      ),
    );
  }

  function removePage(index: number) {
    setPages((current) => current.filter((_, pageIndex) => pageIndex !== index));
  }

  async function processMerge() {
    if (files.length < 2) {
      throw new Error(isMerge ? t("mergePdf.minimumFiles") : "Choose at least two PDF files to merge.");
    }

    const output = await PDFDocument.create();

    for (const entry of files) {
      const source = await PDFDocument.load(await entry.file.arrayBuffer());
      const copiedPages = await output.copyPages(source, source.getPageIndices());
      copiedPages.forEach((page) => output.addPage(page));
    }

    const bytes = await saveBrandedPdf(output);
    downloadBlob(new Blob([Uint8Array.from(bytes).buffer], { type: "application/pdf" }), "foxifile-merged.pdf");
    setMessage(t("mergePdf.success"));
  }

  async function processSplit() {
    if (!files[0]) throw new Error(t("splitPdf.fileRequired"));

    const source = await PDFDocument.load(await files[0].file.arrayBuffer());
    const ranges = parseRanges(rangeText, source.getPageCount(), t);

    const zip = new JSZip();
    const base = safeBaseName(files[0].file.name);

    for (let index = 0; index < ranges.length; index += 1) {
      const output = await PDFDocument.create();
      const copiedPages = await output.copyPages(source, ranges[index]);
      copiedPages.forEach((page) => output.addPage(page));

      const bytes = await saveBrandedPdf(output);
      const label = ranges[index].length === 1
        ? `page-${ranges[index][0] + 1}`
        : `pages-${ranges[index][0] + 1}-${ranges[index][ranges[index].length - 1] + 1}`;

      zip.file(`${base}-${label}.pdf`, bytes);
    }

    const archive = await zip.generateAsync({ type: "blob" });
    downloadBlob(archive, `${base}-split.zip`);
    setMessage(t("splitPdf.success"));
  }

  async function processOrganize() {
    if (!files[0]) throw new Error("Choose a PDF file first.");
    if (!pages.length) throw new Error("Keep at least one page in the document.");

    const source = await PDFDocument.load(await files[0].file.arrayBuffer());
    const output = await PDFDocument.create();

    for (const item of pages) {
      const [page] = await output.copyPages(source, [item.sourceIndex]);
      page.setRotation(degrees(item.rotation));
      output.addPage(page);
    }

    const bytes = await saveBrandedPdf(output);
    downloadBlob(
      new Blob([Uint8Array.from(bytes).buffer], { type: "application/pdf" }),
      `${safeBaseName(files[0].file.name)}-organized.pdf`,
    );
    setMessage("Your organized PDF is ready.");
  }

  async function runTool() {
    setBusy(true);
    setError("");
    setMessage("");

    try {
      if (isMerge) await processMerge();
      else if (isSplit) await processSplit();
      else await processOrganize();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : isMerge ? t("mergePdf.genericError") : isSplit ? t("splitPdf.genericError") : "Something went wrong while processing the PDF.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
      <section className="tool-workspace remove-background-workspace" aria-label={isMerge ? t("mergePdf.workspaceLabel") : isSplit ? t("splitPdf.workspaceLabel") : "Remove background workspace"} style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}>
      {/* ׳׳–׳•׳¨ ׳”׳¢׳׳׳” ׳¢׳ ׳×׳׳™׳›׳” ׳‘׳’׳¨׳™׳¨׳” ׳•׳©׳—׳¨׳•׳¨ (Drag & Drop) */}
      {/* ׳׳–׳•׳¨ ׳”׳¢׳׳׳” ׳¢׳ ׳×׳׳™׳›׳” ׳‘׳’׳¨׳™׳¨׳” ׳•׳©׳—׳¨׳•׳¨ */}
      <div
        className={isMerge ? "circle-crop-empty-state" : undefined}
        style={{ display: isMerge && files.length > 0 ? "none" : undefined }}
      >
          
          
          {isMerge && <div className="tool-page-header">{header}</div>}

          <GlobalToolUploadArea
            wrapperClassName={["ff-global-upload-frame", (isMerge
                ? "compress-pdf-upload-area clean-upload-area circle-crop-empty-upload"
                : "merge-pdf-upload-area clean-upload-area")].filter(Boolean).join(" ")}
            inputRef={inputRef}
            accept=".pdf,application/pdf"
            multiple={isMerge}
            triggerLabel="Upload PDF files"
            emptyState
            instructionText="Drag and drop your PDF files here"
            helperText="Your files are processed locally in your browser and are not uploaded."
            onChange={(event) => {
              if (event.currentTarget.files) {
                void addFiles(event.currentTarget.files);
              }
              event.currentTarget.value = "";
            }}
            onFilesDrop={(files) => {
              void addFiles(files);
            }}
            disabled={busy}
            showTrigger={!files.length}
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
                  <path d="M8 7H25L32 14V35H8V11A4 4 0 0 1 12 7Z" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M25 7V14H32" stroke="#2563EB" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M32 29H47L55 37V57A3 3 0 0 1 52 60H32Z" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M47 29V37H55" stroke="#2563EB" strokeWidth="2" strokeLinejoin="round" />
                  <rect x="11" y="17" width="17" height="9" rx="2" fill="#2563EB" />
                  <path d="M14 23V20H15.5A1.5 1.5 0 0 1 15.5 23H14M19 23V20H20A1.5 1.5 0 0 1 20 23H19" stroke="white" strokeWidth="1" strokeLinecap="round" />
                  <rect x="35" y="40" width="17" height="9" rx="2" fill="#2563EB" />
                  <path d="M38 46V43H39.5A1.5 1.5 0 0 1 39.5 46H38M43 46V43H44A1.5 1.5 0 0 1 44 46H43" stroke="white" strokeWidth="1" strokeLinecap="round" />
                  <path d="M21 39L29 47L36 39M29 47V34" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            }
          />

        </div>

      {/* ׳׳“׳•׳¨ ׳”׳¡׳‘׳¨׳™׳ ׳׳¢׳•׳¦׳‘ ׳‘׳ 3 ׳—׳׳§׳™׳ (How it works) ׳׳׳•׳§׳ ׳׳×׳—׳× ׳׳׳–׳•׳¨ ׳”׳¢׳׳׳” */}
      

      {files.length > 0 && (
        <div className="pdf-file-list" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px", width: "100%", maxWidth: "100%", boxSizing: "border-box", margin: "24px 0" }}>
          {files.map((entry, index) => (
            <div 
              className="pdf-file-row" 
              key={entry.id} 
              style={{ 
                display: "flex", 
                flexDirection: "column", 
                alignItems: "center",
                textAlign: "center",
                gap: "14px", 
                padding: "20px", 
                background: "var(--card-bg, rgba(255, 255, 255, 0.03))", // ׳׳•׳×׳׳ ׳׳›׳”׳” ׳•׳׳‘׳”׳™׳¨ ׳׳•׳˜׳•׳׳˜׳™׳×
                border: "1px solid var(--border-color, rgba(125, 125, 125, 0.2))", // ׳’׳‘׳•׳ ׳“׳™׳ ׳׳™
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.04)",
                borderRadius: "14px", 
                width: "100%", 
                boxSizing: "border-box" 
              }}
            >
              {/* ׳׳™׳™׳§׳•׳ PDF ׳’׳“׳•׳ ׳•׳׳¢׳•׳¦׳‘ */}
              <div style={{ width: "56px", height: "56px", borderRadius: "12px", background: "rgba(37, 99, 235, 0.08)", color: "#2563EB", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2px" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="12" y1="18" x2="12" y2="12"></line>
                  <line x1="9" y1="15" x2="15" y2="15"></line>
                </svg>
              </div>

              <span style={{ fontWeight: 600, fontSize: "14px", wordBreak: "break-all", color: "var(--text-primary, inherit)" }}>
                {index + 1}. <UploadedFileName value={entry.file.name} focusable={false} />
              </span>

              {isMerge && (
                <div className="pdf-row-actions" style={{ display: "flex", gap: "8px", alignItems: "center", width: "100%", justifyContent: "center", marginTop: "4px" }}>
                  <button 
                    type="button" 
                    onClick={() => setFiles((current) => {
                      if (index === 0) return current;
                      const next = [...current];
                      [next[index - 1], next[index]] = [next[index], next[index - 1]];
                      return next;
                    })} 
                    disabled={index === 0} 
                    style={{ padding: "6px 14px", cursor: "pointer", background: "var(--button-bg, rgba(125,125,125,0.15))", border: "1px solid var(--border-color, rgba(125,125,125,0.3))", borderRadius: "6px", color: "var(--text-primary, inherit)", fontWeight: "bold" }}
                  >
                    {"\u2191"}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setFiles((current) => {
                      if (index >= current.length - 1) return current;
                      const next = [...current];
                      [next[index], next[index + 1]] = [next[index + 1], next[index]];
                      return next;
                    })} 
                    disabled={index === files.length - 1} 
                    style={{ padding: "6px 14px", cursor: "pointer", background: "var(--button-bg, rgba(125,125,125,0.15))", border: "1px solid var(--border-color, rgba(125,125,125,0.3))", borderRadius: "6px", color: "var(--text-primary, inherit)", fontWeight: "bold" }}
                  >
                    {"\u2193"}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setFiles((current) => current.filter((item) => item.id !== entry.id))} 
                    style={{ padding: "6px 14px", cursor: "pointer", color: "#ef4444", background: "transparent", border: "1px solid rgba(239, 68, 68, 0.4)", borderRadius: "6px", fontWeight: "600" }}
                  >
                    {isMerge ? t("mergePdf.remove") : "Remove"}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {isSplit && files.length > 0 && (
        <div className="pdf-options" style={{ margin: "20px 0" }}>
          <label htmlFor="pdf-page-ranges" style={{ color: "var(--text-primary, inherit)", fontWeight: "600" }}> {t("splitPdf.pageRanges")}</label>
          <input
            id="pdf-page-ranges"
            value={rangeText}
            onChange={(event) => setRangeText(event.target.value)}
            placeholder={t("splitPdf.rangePlaceholder")}
            style={{ width: "100%", padding: "10px", marginTop: "6px", borderRadius: "8px", border: "1px solid var(--border-color, rgba(125,125,125,0.3))", background: "var(--card-bg, transparent)", color: "inherit", boxSizing: "border-box" }}
          />
          <p style={{ fontSize: "13px", opacity: 0.7, marginTop: "6px", color: "var(--text-primary, inherit)" }}>{t("splitPdf.documentPages", { count: pageCount })}</p>
        </div>
      )}

      {isOrganize && files.length > 0 && (
        <div className="pdf-options" style={{ margin: "20px 0" }}>
          <p className="pdf-page-count" style={{ color: "var(--text-primary, inherit)", fontWeight: "600" }}>{pages.length} of {pageCount} pages selected</p>
          <div className="pdf-pages-list" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px", marginTop: "12px" }}>
            {pages.map((page, index) => (
              <div className="pdf-page-row" key={page.id} style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "12px", background: "var(--card-bg, rgba(255,255,255,0.02))", border: "1px solid var(--border-color, rgba(255,255,255,0.08))", borderRadius: "8px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-primary, inherit)" }}>
                  <span>Page {page.sourceIndex + 1}</span>
                  <span>{page.rotation}ֲ°</span>
                </div>
                <div className="pdf-row-actions" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  <button type="button" onClick={() => movePage(index, -1)} disabled={index === 0} style={{ padding: "4px 8px", cursor: "pointer" }}>
                    {"\u2191"}
                  </button>
                  <button type="button" onClick={() => movePage(index, 1)} disabled={index === pages.length - 1} style={{ padding: "4px 8px", cursor: "pointer" }}>ג†’</button>
                  <button type="button" onClick={() => rotatePage(index)} style={{ padding: "4px 8px", cursor: "pointer" }}>Rotate 90ֲ°</button>
                  <button type="button" onClick={() => removePage(index)} style={{ marginLeft: "auto", padding: "4px 8px", cursor: "pointer", color: "#ef4444" }}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {files.length > 0 && (
        <div style={{ display: "flex", justifyContent: "center", width: "100%", marginTop: "24px" }}>
          <button
            className="action-button pdf-action-button"
            type="button"
            onClick={() => void runTool()}
            disabled={busy || files.length === 0 || (isMerge && files.length < 2)}
            style={{ width: "auto", minWidth: "220px", padding: "12px 32px", background: "#2563EB", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", fontSize: "15px" }}
          >
            {busy ? (isMerge ? t("mergePdf.processing") : isSplit ? t("splitPdf.processing") : "Processing...") : actionLabel}
          </button>
        </div>
      )}

      {error && <p className="pdf-error" role="alert" style={{ color: "#ef4444", textAlign: "center", marginTop: "12px" }}>{error}</p>}
      {message && <p className="pdf-success" role="status" style={{ color: "#10b981", textAlign: "center", marginTop: "12px" }}>{message}</p>}
    </section>

      {/* ׳׳–׳•׳¨ ׳›׳׳™׳ ׳ ׳•׳¡׳₪׳™׳ ׳׳•׳˜׳•׳׳˜׳™ ׳‘׳×׳—׳×׳™׳× ׳”׳¢׳׳•׳“ */}

  {toolContent && <div className="tool-explanatory-illustration">
  <img
    src="/images/explanatory-illustration/merge-pdf-illustration.png"
    alt="Illustration showing multiple PDF files being combined into one document"
    loading="lazy"
  />
</div>}
{toolContent && <ToolExplanation content={toolContent} />}

  <RelatedToolsSection items={relatedTools} />

    </main>
  );
}
