"use client";

import { useRef, useState, useEffect, type DragEvent as ReactDragEvent } from "react";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";

type ExportMode = "single" | "separate";

function safeBaseName(fileName: string): string {
  return fileName
    .replace(/\.pdf$/i, "")
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "_")
    .trim()
    .slice(0, 100) || "document";
}

function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function parsePageSelection(value: string, pageCount: number): number[] {
  const input = value.trim();

  if (!input) {
    throw new Error("Enter at least one page number or page range.");
  }

  const selected = new Set<number>();
  const parts = input.split(",");

  for (const rawPart of parts) {
    const part = rawPart.trim();

    if (!part) {
      throw new Error("Check the page selection. One of the entries is empty.");
    }

    const rangeMatch = part.match(/^(\d+)\s*-\s*(\d+)$/);
    const singleMatch = part.match(/^(\d+)$/);

    let start: number;
    let end: number;

    if (rangeMatch) {
      start = Number(rangeMatch[1]);
      end = Number(rangeMatch[2]);

      if (start > end) {
        throw new Error(`The range "${part}" is reversed. Use the smaller page number first.`);
      }
    } else if (singleMatch) {
      start = Number(singleMatch[1]);
      end = start;
    } else {
      throw new Error(`"${part}" is not a valid page number or range.`);
    }

    if (start < 1 || end > pageCount) {
      throw new Error(`Page numbers must be between 1 and ${pageCount}.`);
    }

    for (let page = start; page <= end; page += 1) {
      selected.add(page);
    }
  }

  return Array.from(selected).sort((a, b) => a - b);
}

export default function ExtractPdfPagesWorkspace() {
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [selectedPages, setSelectedPages] = useState<Set<number>>(new Set());
  const [rangeInput, setRangeInput] = useState("");
  const [exportMode, setExportMode] = useState<ExportMode>("single");
  const [isLoading, setIsLoading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const relatedTools = getRelatedTools("extract-pdf-pages");

  useEffect(() => {
    setHasFiles(Boolean(file));
  }, [file, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);
  const selectedPageList = Array.from(selectedPages).sort((a, b) => a - b);

  async function selectFile(nextFile?: File): Promise<void> {
    setError("");
    setStatus("");
    setFile(null);
    setPageCount(0);
    setSelectedPages(new Set());
    setRangeInput("");

    if (!nextFile) return;

    if (
      nextFile.type !== "application/pdf" &&
      !nextFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a PDF file.");
      return;
    }

    setIsLoading(true);

    try {
      const document = await PDFDocument.load(await nextFile.arrayBuffer());
      const count = document.getPageCount();

      if (count < 1) {
        throw new Error("This PDF does not contain any pages.");
      }

      setFile(nextFile);
      setPageCount(count);
      setSelectedPages(new Set(Array.from({ length: count }, (_, index) => index + 1)));
      setStatus(`${count} pages loaded. All pages are selected.`);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "The PDF could not be opened. Please try another file."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function togglePage(pageNumber: number): void {
    setSelectedPages((previous) => {
      const next = new Set(previous);

      if (next.has(pageNumber)) {
        next.delete(pageNumber);
      } else {
        next.add(pageNumber);
      }

      return next;
    });

    setError("");
    setStatus("");
  }

  function applyPageRange(): void {
    try {
      const pages = parsePageSelection(rangeInput, pageCount);
      setSelectedPages(new Set(pages));
      setError("");
      setStatus(`${pages.length} ${pages.length === 1 ? "page" : "pages"} selected.`);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "The page selection is invalid."
      );
      setStatus("");
    }
  }

  function selectAllPages(): void {
    setSelectedPages(new Set(Array.from({ length: pageCount }, (_, index) => index + 1)));
    setError("");
    setStatus("All pages selected.");
  }

  function clearSelection(): void {
    setSelectedPages(new Set());
    setError("");
    setStatus("Page selection cleared.");
  }

  async function extractPages(): Promise<void> {
    if (!file || selectedPageList.length === 0 || isProcessing) return;

    setIsProcessing(true);
    setError("");
    setStatus("Preparing your PDF files...");

    const baseName = safeBaseName(file.name);

    try {
      const source = await PDFDocument.load(await file.arrayBuffer());

      if (exportMode === "single") {
        const output = await PDFDocument.create();
        const copiedPages = await output.copyPages(
          source,
          selectedPageList.map((page) => page - 1)
        );

        copiedPages.forEach((page) => output.addPage(page));

        const bytes = await saveBrandedPdf(output);
        const blob = new Blob([new Uint8Array(bytes)], {
          type: "application/pdf",
        });

        downloadBlob(blob, `${baseName}_extracted.pdf`);
        setStatus(`${selectedPageList.length} pages extracted into one PDF.`);
      } else {
        const zip = new JSZip();

        for (let index = 0; index < selectedPageList.length; index += 1) {
          const pageNumber = selectedPageList[index];
          setStatus(`Creating PDF ${index + 1} of ${selectedPageList.length}...`);

          const output = await PDFDocument.create();
          const [copiedPage] = await output.copyPages(source, [pageNumber - 1]);

          output.addPage(copiedPage);

          const bytes = await saveBrandedPdf(output);
          zip.file(`${baseName}_page_${pageNumber}.pdf`, bytes);
        }

        setStatus("Creating ZIP archive...");

        const zipBlob = await zip.generateAsync({
          type: "blob",
          compression: "DEFLATE",
          compressionOptions: { level: 6 },
        });

        downloadBlob(zipBlob, `${baseName}_extracted_pages.zip`);
        setStatus(`${selectedPageList.length} individual PDFs are ready in your ZIP file.`);
      }
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Something went wrong while extracting the PDF pages."
      );
      setStatus("");
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
      <section className="extract-pdf-pages-workspace" style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}>
        
        {!file && !isLoading && (
          <div className="circle-crop-empty-state">
  <div className="tool-page-header">{header}</div>

  <GlobalToolUploadArea
    inputRef={inputRef}
    wrapperClassName="clean-upload-area"
    onChange={(event) => {
      void selectFile(event.currentTarget.files?.[0]);
      event.currentTarget.value = "";
    }}
    onFilesDrop={(files) => {
      const droppedFile = files[0];
      if (droppedFile) void selectFile(droppedFile);
    }}
    disabled={isProcessing || isLoading}
    accept=".pdf,application/pdf"
    emptyState
    instructionText="Drag and drop your PDF files here"
    triggerLabel="Upload PDF files"
    helperText="Your files are processed locally in your browser and are not uploaded."
  />
</div>
        )}

        {file && (
          <div className="add-page-numbers-replace-input">
            <UploadSourceMenu
              inputRef={inputRef}
              onChange={(event) => {
                void selectFile(event.currentTarget.files?.[0]);
                event.currentTarget.value = "";
              }}
              accept=".pdf,application/pdf"
              disabled={isProcessing || isLoading}
              showTrigger={false}
              showHelper={false}
            />
          </div>
        )}
        {isLoading && <p role="status" style={{ textAlign: "center", margin: "16px 0", color: "var(--foreground, inherit)" }}>Loading PDF...</p>}

        {/* פריסה דו-צדית ברוחב מלא: פקדים בשמאל וכרטיסי עמודים מימין */}
        {file && !isLoading && (
          <div className="extract-pdf-pages-operation" style={{ display: "grid", gridTemplateColumns: "420px 1fr", gap: "24px", marginTop: "24px", alignItems: "start", width: "100%", maxWidth: "100%", boxSizing: "border-box", minWidth: 0 }}>
            
            {/* צד שמאל: פקדי תפעול והגדרות */}
            <div className="extract-pdf-pages-settings-card" style={{ border: "1px solid var(--border-color, rgba(128,128,128,0.2))", borderRadius: "12px", padding: "20px", display: "flex", flexDirection: "column", gap: "20px", background: "var(--card-bg, inherit)", minWidth: 0, overflow: "hidden" }}>
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "6px", color: "var(--foreground, var(--text-primary, inherit))" }}>Page selection</h3>
                <p style={{ fontSize: "13px", opacity: 0.7, color: "var(--text-secondary, inherit)" }}>{selectedPageList.length} of {pageCount} pages selected</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "14px", borderTop: "1px solid var(--border-color, rgba(128,128,128,0.2))", paddingTop: "16px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="extract-pdf-pages-range-input" style={{ fontSize: "12px", opacity: 0.8 }}>
                    Enter page numbers or ranges
                  </label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <input
                      id="extract-pdf-pages-range-input"
                      type="text"
                      value={rangeInput}
                      onChange={(event) => setRangeInput(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") applyPageRange();
                      }}
                      placeholder="Example: 1, 3-5, 8"
                      disabled={isProcessing}
                      style={{ flex: 1, border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "6px", padding: "8px", background: "transparent", color: "inherit", fontSize: "14px", boxSizing: "border-box" }}
                    />
                    <button
                      type="button"
                      onClick={applyPageRange}
                      disabled={isProcessing || !rangeInput.trim()}
                      style={{ padding: "8px 16px", borderRadius: "6px", background: "var(--border-color, rgba(128,128,128,0.2))", border: "none", cursor: "pointer", fontWeight: "600", fontSize: "13px", color: "inherit" }}
                    >
                      Apply
                    </button>
                  </div>
                  <span style={{ fontSize: "11px", opacity: 0.6 }}>Use commas to separate pages and hyphens to define ranges.</span>
                </div>

                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    type="button"
                    onClick={selectAllPages}
                    disabled={isProcessing}
                    style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", background: "transparent", cursor: "pointer", fontSize: "12px", color: "inherit" }}
                  >
                    Select all
                  </button>
                  <button
                    type="button"
                    onClick={clearSelection}
                    disabled={isProcessing}
                    style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", background: "transparent", cursor: "pointer", fontSize: "12px", color: "inherit" }}
                  >
                    Clear selection
                  </button>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "8px" }}>
                  <span style={{ fontSize: "12px", opacity: 0.8, fontWeight: "600" }}>Export options</span>
                  <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer", fontSize: "13px" }}>
                    <input
                      type="radio"
                      name="extract-pdf-pages-mode"
                      value="single"
                      checked={exportMode === "single"}
                      onChange={() => setExportMode("single")}
                      disabled={isProcessing}
                      style={{ marginTop: "2px" }}
                    />
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      <strong style={{ fontWeight: "600" }}>One PDF file</strong>
                      <small style={{ opacity: 0.7 }}>Combine all selected pages into a single PDF.</small>
                    </span>
                  </label>

                  <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer", fontSize: "13px" }}>
                    <input
                      type="radio"
                      name="extract-pdf-pages-mode"
                      value="separate"
                      checked={exportMode === "separate"}
                      onChange={() => setExportMode("separate")}
                      disabled={isProcessing}
                      style={{ marginTop: "2px" }}
                    />
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      <strong style={{ fontWeight: "600" }}>Separate PDF files</strong>
                      <small style={{ opacity: 0.7 }}>Create one PDF per selected page and download in a ZIP.</small>
                    </span>
                  </label>
                </div>
              </div>

              <button
                type="button"
                onClick={extractPages}
                disabled={selectedPageList.length === 0 || isProcessing}
                style={{
                  width: "100%",
                  padding: "12px",
                  background: "#ff5722",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: selectedPageList.length === 0 || isProcessing ? "not-allowed" : "pointer",
                  opacity: selectedPageList.length === 0 || isProcessing ? 0.6 : 1,
                  marginTop: "8px"
                }}
              >
                {isProcessing
                  ? "Extracting..."
                  : exportMode === "single"
                    ? "Extract selected pages"
                    : "Extract pages as separate PDFs"}
              </button>
            </div>

            {/* צד ימין: אזור כרטיסי העמודים */}
            <div className="extract-pdf-pages-preview-card" style={{ border: "1px solid var(--border-color, rgba(128,128,128,0.2))", borderRadius: "12px", padding: "20px", background: "var(--card-bg, inherit)", display: "flex", flexDirection: "column", gap: "16px", minWidth: 0, boxSizing: "border-box" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3 style={{ fontSize: "16px", fontWeight: "600", margin: 0, color: "var(--foreground, var(--text-primary, inherit))" }}>Document Pages</h3>
                <span style={{ fontSize: "13px", opacity: 0.7 }}>Click on pages to select or deselect</span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))",
                  gap: "12px",
                  maxHeight: "550px",
                  overflowY: "auto",
                  paddingRight: "4px"
                }}
              >
                {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                  (pageNumber) => {
                    const selected = selectedPages.has(pageNumber);

                    return (
                      <button
                        key={pageNumber}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => togglePage(pageNumber)}
                        disabled={isProcessing}
                        title={`Page ${pageNumber}${selected ? ", selected" : ""}`}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "16px 8px",
                          borderRadius: "8px",
                          border: selected ? "2px solid #ff5722" : "1px solid var(--border-color, rgba(128,128,128,0.3))",
                          background: selected ? "rgba(255, 87, 34, 0.12)" : "var(--card-bg, inherit)",
                          cursor: "pointer",
                          color: "inherit",
                          transition: "all 0.15s ease"
                        }}
                      >
                        <span style={{ fontSize: "18px", fontWeight: "700", marginBottom: "4px" }}>
                          {pageNumber}
                        </span>
                        <span style={{ fontSize: "11px", opacity: 0.7, fontWeight: "500" }}>
                          {selected ? "Selected" : "Select"}
                        </span>
                      </button>
                    );
                  }
                )}
              </div>
            </div>

          </div>
        )}

        {error && (
          <p role="alert" style={{ color: "#ef4444", fontSize: "13px", marginTop: "16px", textAlign: "center" }}>
            {error}
          </p>
        )}

        {status && !error && (
          <p role="status" style={{ color: "#10b981", fontSize: "13px", marginTop: "16px", textAlign: "center" }}>
            {status}
          </p>
        )}
      </section>

      {relatedTools.length > 0 && (
  <section style={{ padding: "3rem 1rem 1.5rem 1rem", maxWidth: "1600px", margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
    <RelatedToolsSection
      items={relatedTools}
      headingStyle={{ marginBottom: "1.25rem", textAlign: "center" }}
      titleStyle={{
        fontSize: "1.75rem",
        fontWeight: 700,
        color: "var(--foreground, var(--text-primary, inherit))",
        letterSpacing: "-0.01em",
      }}
    />
  </section>
)}
    </main>
  );
}