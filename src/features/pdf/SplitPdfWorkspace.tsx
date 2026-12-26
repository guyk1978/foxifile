"use client";

import { useEffect, useRef, useState, type DragEvent as ReactDragEvent } from "react";
import useLocalization from "../localization/useLocalization";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";

type SplitPage = {
  id: string;
  sourceIndex: number;
  preview: string;
};

type SplitGroup = {
  id: string;
  name: string;
  pages: SplitPage[];
};

type SplitDocument = {
  id: string;
  file: File;
  groups: SplitGroup[];
};

type SplitOutput = {
  documentId: string;
  groupId: string;
  filename: string;
  blob: Blob;
};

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

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function SplitPdfWorkspace() {
  const { t, language } = useLocalization();
  const { header, setHasFiles, setOpenFilePicker, setOpenUploadMenu, uploadMenuAnchorRef } = useToolFileState();
  const [documents, setDocuments] = useState<SplitDocument[]>([]);
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);

  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [outputFiles, setOutputFiles] = useState<SplitOutput[]>([]);
  const [previewPage, setPreviewPage] = useState<number | null>(null);
  const [largePreviewSrc, setLargePreviewSrc] = useState("");
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState("");
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  useEffect(() => {
    setHasFiles(documents.length > 0);
  }, [documents.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    setOpenUploadMenu(() => () => openMenuRef.current?.());
    return () => {
      setOpenFilePicker(null);
      setOpenUploadMenu(null);
    };
  }, [setOpenFilePicker, setOpenUploadMenu]);

  const selectedDocument =
    documents.find((item) => item.id === selectedDocumentId) ?? null;
  const file = selectedDocument?.file ?? null;
  const groups = selectedDocument?.groups ?? [];

  const toolContent = getToolContent(language, "split-pdf");
  const relatedTools = getRelatedTools("split-pdf", "pdf", 12);


  const inputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);
  const draggedPageRef = useRef<string | null>(null);

  const pageCount = groups.reduce((total, group) => total + group.pages.length, 0);

  function invalidateResult() {
    setZipBlob(null);
    setOutputFiles([]);
    setMessage("");
  }

  async function renderPreviews(selected: File): Promise<SplitPage[]> {
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

    const task = pdfjs.getDocument({
      data: new Uint8Array(await selected.arrayBuffer()),
      disableWorkerRendering: true,
    });

    try {
      const pdf = await task.promise;
      const result: SplitPage[] = [];

      for (let index = 1; index <= pdf.numPages; index += 1) {
        const page = await pdf.getPage(index);
        const viewport = page.getViewport({ scale: 0.42 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error(t("splitPdf.group.previewError"));
        }

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        await page.render({ canvas, viewport }).promise;

        result.push({
          id: createId(),
          sourceIndex: index - 1,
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

  async function renderLargePreview(selected: File, pageIndex: number): Promise<string> {
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

    const task = pdfjs.getDocument({
      data: new Uint8Array(await selected.arrayBuffer()),
      disableWorkerRendering: true,
    });

    try {
      const pdf = await task.promise;
      const page = await pdf.getPage(pageIndex + 1);
      const viewport = page.getViewport({ scale: 6 });
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");

      if (!context) {
        throw new Error(t("splitPdf.group.enlargedPreviewError"));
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

  async function openPagePreview(pageIndex: number) {
    if (!file) return;

    setPreviewPage(pageIndex);
    setLargePreviewSrc("");
    setPreviewError("");
    setPreviewLoading(true);

    try {
      const image = await renderLargePreview(file, pageIndex);
      setLargePreviewSrc(image);
    } catch (cause) {
      setPreviewError(
        cause instanceof Error
          ? cause.message
          : t("splitPdf.group.previewRenderError"),
      );
    } finally {
      setPreviewLoading(false);
    }
  }

  function closePagePreview() {
    setPreviewPage(null);
    setLargePreviewSrc("");
    setPreviewError("");
    setPreviewLoading(false);
  }

  function selectDocument(documentId: string) {
    if (documentId === selectedDocumentId) return;

    setSelectedDocumentId(documentId);
    closePagePreview();
    setError("");
  }

  function removeDocument(documentId: string) {
    if (busy || loading) return;

    const remainingDocuments = documents.filter(
      (item) => item.id !== documentId,
    );

    if (remainingDocuments.length === documents.length) return;

    invalidateResult();
    setDocuments(remainingDocuments);

    if (selectedDocumentId === documentId) {
      setSelectedDocumentId(remainingDocuments[0]?.id ?? null);
    }

    closePagePreview();
    setError("");
  }

  useEffect(() => {
    if (previewPage === null) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closePagePreview();
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [previewPage]);

  async function handleFiles(files: FileList | File[]) {
    const selectedFiles = Array.from(files);
    if (!selectedFiles.length) return;

    setError("");
    setMessage("");
    setLoading(true);

    const loadedDocuments: SplitDocument[] = [];
    let totalLoadedPages = 0;
    let firstError = "";

    try {
      for (const selected of selectedFiles) {
        try {
          if (
            selected.type !== "application/pdf" &&
            !selected.name.toLowerCase().endsWith(".pdf")
          ) {
            throw new Error(t("splitPdf.group.invalidSelection"));
          }

          const pdfDocument = await PDFDocument.load(
            await selected.arrayBuffer(),
          );
          const count = pdfDocument.getPageCount();

          if (!count) {
            throw new Error(t("splitPdf.group.noPages"));
          }

          const previews = await renderPreviews(selected);

          if (previews.length !== count) {
            throw new Error(t("splitPdf.group.incompletePreviews"));
          }

          loadedDocuments.push({
            id: createId(),
            file: selected,
            groups: [{ id: createId(), name: "PDF 1", pages: previews }],
          });

          totalLoadedPages += count;
        } catch (cause) {
          if (!firstError) {
            firstError =
              cause instanceof Error
                ? cause.message
                : t("splitPdf.group.openPreviewError");
          }
        }
      }

      if (loadedDocuments.length > 0) {
        invalidateResult();
        setDocuments((current) => [...current, ...loadedDocuments]);
        setSelectedDocumentId(
          loadedDocuments[loadedDocuments.length - 1].id,
        );
        setMessage(
          t("splitPdf.group.pagesLoaded", { count: totalLoadedPages }),
        );
      }

      if (firstError) {
        setError(firstError);
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleFile(selected: File | null) {
    if (selected) {
      await handleFiles([selected]);
    }
  }

  function handleDragOver(event: ReactDragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.stopPropagation();
    setIsDraggingOver(true);
  }

  function handleDragLeave(event: ReactDragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.stopPropagation();
    setIsDraggingOver(false);
  }

  function handleDropFile(event: ReactDragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.stopPropagation();
    setIsDraggingOver(false);

    const droppedFiles = event.dataTransfer.files;
    if (droppedFiles?.length) {
      void handleFiles(droppedFiles);
    }
  }

  function updateDocumentGroups(
    documentId: string,
    updater: (current: SplitGroup[]) => SplitGroup[],
  ) {
    setDocuments((current) =>
      current.map((item) =>
        item.id === documentId
          ? { ...item, groups: updater(item.groups) }
          : item,
      ),
    );


  }

  function addGroup(documentId = selectedDocumentId ?? "") {
    if (!documentId) return;
    invalidateResult();

    const newGroup: SplitGroup = {
      id: createId(),
      name: `PDF ${(documents.find((item) => item.id === documentId)?.groups.length ?? 0) + 1}`,
      pages: [],
    };

    updateDocumentGroups(documentId, (current) => [...current, newGroup]);
  }

  function renameGroup(
    groupId: string,
    name: string,
    documentId = selectedDocumentId ?? "",
  ) {
    if (!documentId) return;
    invalidateResult();

    updateDocumentGroups(documentId, (current) =>
      current.map((group) =>
        group.id === groupId ? { ...group, name } : group,
      ),
    );
  }

  function removeGroup(
    groupId: string,
    documentId = selectedDocumentId ?? "",
  ) {
    if (!documentId) return;
    invalidateResult();

    const replacementGroupId = createId();

    updateDocumentGroups(documentId, (current) => {
      const target = current.find((group) => group.id === groupId);
      if (!target) return current;

      const remaining = current.filter((group) => group.id !== groupId);

      if (!remaining.length) {
        return [{ id: replacementGroupId, name: "PDF 1", pages: target.pages }];
      }

      if (target.pages.length) {
        remaining[0] = {
          ...remaining[0],
          pages: [...remaining[0].pages, ...target.pages],
        };
      }

      return remaining.map((group, index) => ({
        ...group,
        name: `PDF ${index + 1}`,
      }));
    });
  }

  function movePage(
    pageId: string,
    targetGroupId: string,
    targetIndex?: number,
    documentId = selectedDocumentId ?? "",
  ) {
    if (!documentId) return;
    invalidateResult();

    updateDocumentGroups(documentId, (current) => {
      let moving: SplitPage | undefined;

      const withoutPage = current.map((group) => ({
        ...group,
        pages: group.pages.filter((page) => {
          if (page.id === pageId) {
            moving = page;
            return false;
          }
          return true;
        }),
      }));

      if (!moving) return current;

      return withoutPage.map((group) => {
        if (group.id !== targetGroupId) return group;

        const nextPages = [...group.pages];
        const position =
          targetIndex === undefined
            ? nextPages.length
            : Math.max(0, Math.min(targetIndex, nextPages.length));

        nextPages.splice(position, 0, moving!);
        return { ...group, pages: nextPages };
      });
    });
  }

  function handlePageDrop(
    event: React.DragEvent<HTMLElement>,
    groupId: string,
    pageId?: string,
    documentId = selectedDocumentId ?? "",
  ) {
    event.preventDefault();
    const draggedId = draggedPageRef.current;
    draggedPageRef.current = null;

    if (!documentId || !draggedId || draggedId === pageId) return;

    const targetDocument = documents.find((item) => item.id === documentId);
    const targetGroups = targetDocument?.groups ?? groups;
    const group = targetGroups.find((item) => item.id === groupId);
    const targetIndex = pageId
      ? group?.pages.findIndex((page) => page.id === pageId)
      : undefined;

    movePage(
      draggedId,
      groupId,
      targetIndex !== undefined && targetIndex >= 0
        ? targetIndex
        : undefined,
      documentId,
    );
  }

  async function processSplit() {
    if (!documents.length) {
      throw new Error(t("splitPdf.fileRequired"));
    }

    const zip = new JSZip();
    const generatedFiles: SplitOutput[] = [];
    let totalOutputCount = 0;

    for (let documentIndex = 0; documentIndex < documents.length; documentIndex += 1) {
      const currentDocument = documents[documentIndex];
      const currentGroups = currentDocument.groups;
      const activeGroups = currentGroups.filter((group) => group.pages.length > 0);

      if (!activeGroups.length) {
        throw new Error(t("splitPdf.group.atLeastOnePage"));
      }

      const allPages = currentGroups.flatMap((group) => group.pages);
      const uniquePages = new Set(allPages.map((page) => page.sourceIndex));

      if (uniquePages.size !== allPages.length) {
        throw new Error(t("splitPdf.group.duplicatePage"));
      }

      const sourcePdf = await PDFDocument.load(
        await currentDocument.file.arrayBuffer(),
      );
      const base = safeBaseName(currentDocument.file.name);
      const documentFolder = `${documentIndex + 1}-${base}`;

      for (let index = 0; index < activeGroups.length; index += 1) {
        const group = activeGroups[index];
        const output = await PDFDocument.create();

        const sourceIndices = group.pages.map((page) => page.sourceIndex);
        const copiedPages = await output.copyPages(sourcePdf, sourceIndices);
        copiedPages.forEach((page) => output.addPage(page));

        const bytes = await saveBrandedPdf(output);
        const safeGroupName = group.name
          .trim()
          .replace(/[<>:"/\\|?*]+/g, "-")
          .replace(/\s+/g, "-")
          .slice(0, 50) || `PDF-${index + 1}`;

        const filename = `${base}-${index + 1}-${safeGroupName}.pdf`;
        zip.file(`${documentFolder}/${filename}`, bytes);

        const pdfBuffer = bytes.buffer.slice(
          bytes.byteOffset,
          bytes.byteOffset + bytes.byteLength,
        ) as ArrayBuffer;

        generatedFiles.push({
          documentId: currentDocument.id,
          groupId: group.id,
          filename,
          blob: new Blob([pdfBuffer], { type: "application/pdf" }),
        });

        totalOutputCount += 1;
      }
    }

    const archive = await zip.generateAsync({ type: "blob" });
    setOutputFiles(generatedFiles);
    setZipBlob(archive);
    setMessage(t("splitPdf.group.filesReady", { count: totalOutputCount }));
  }

  async function runTool() {
    setBusy(true);
    setError("");
    setMessage("");
    setZipBlob(null);
    setOutputFiles([]);

    try {
      await processSplit();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : t("splitPdf.genericError"),
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="split-pdf-redesign" style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
      <section className="tool-workspace remove-background-workspace" aria-label={t("splitPdf.workspaceLabel")} style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}>
      {/* ׳׳–׳•׳¨ ׳”׳¢׳׳׳” ׳¢׳ ׳×׳׳™׳›׳” ׳‘׳’׳¨׳™׳¨׳” ׳•׳©׳—׳¨׳•׳¨ (Drag & Drop) */}
      {documents.length === 0 && !loading && (
        <div className="circle-crop-empty-state">
          <div className="tool-page-header">{header}</div>
          <GlobalToolUploadArea
  inputRef={inputRef}
  wrapperClassName="clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
  onChange={(event) => {
    void handleFiles(event.currentTarget.files ?? []);
    event.currentTarget.value = "";
  }}
  onFilesDrop={(files) => {
    void handleFiles(files);
  }}
  multiple
  accept=".pdf,application/pdf"
  emptyState
  instructionText="Drag and drop your PDF files here"
  triggerLabel={t("splitPdf.group.uploadPrompt")}
  helperText={t("upload.privacy")}
  disabled={busy || loading}
  icon={
    <div style={{ width: "100px", height: "100px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
      <svg width="96" height="96" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 5H39L51 17V56A4 4 0 0 1 47 60H14A4 4 0 0 1 10 56V9A4 4 0 0 1 14 5Z" stroke="#2563EB" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M39 5V17H51" stroke="#2563EB" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="17" y="22" width="30" height="13" rx="3" fill="#2563EB" />
        <path d="M21 31V26H23A1.7 1.7 0 0 1 23 29H21M27 31V26H28.5A2.5 2.5 0 0 1 28.5 31H27M34 26H32V31M32 28.5H34" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 39V44M32 44L21 51M32 44L43 51" stroke="#2563EB" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="13" y="49" width="16" height="10" rx="2" fill="#2563EB" stroke="#2563EB" strokeWidth="1" />
        <rect x="35" y="49" width="16" height="10" rx="2" fill="#2563EB" stroke="#2563EB" strokeWidth="1" />
        <path d="M18 54H24M40 54H46" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  }
/>
          </div>

      )}

      {documents.length > 0 && (
        <div className="split-pdf-replace-input">
          <UploadSourceMenu
            inputRef={inputRef}
            openMenuRef={openMenuRef}
            menuAnchorRef={uploadMenuAnchorRef}
            onChange={(event) => {
              void handleFiles(event.currentTarget.files ?? []);
              event.currentTarget.value = "";
            }}
            multiple
            accept=".pdf,application/pdf"
            disabled={busy || loading}
            showTrigger={false}
            showHelper={false}
          />
        </div>
      )}
      {(loading || busy) && (
        <p className="split-pdf-status" role="status" style={{ textAlign: "center", margin: "20px 0", color: "var(--text-primary, currentColor)" }}>
          {loading ? t("splitPdf.group.loadingPages") : t("splitPdf.group.creatingFiles")}
        </p>
      )}

      {file && !loading && (
        <div className="split-pdf-controls" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "16px 0", background: "var(--card-bg, rgba(255,255,255,0.02))", border: "1px solid var(--border-color, rgba(125,125,125,0.2))", borderRadius: "12px", padding: "16px", boxSizing: "border-box" }}>
          <div className="split-pdf-summary" style={{ display: "flex", gap: "12px", color: "var(--text-primary, inherit)", fontSize: "14px" }}>
            <strong><UploadedFileName value={file.name} focusable={false} /></strong>
            <span>{t("splitPdf.group.summary", { pages: pageCount, groups: groups.filter((group) => group.pages.length > 0).length })}</span>
          </div>
          <button
            type="button"
            className="split-pdf-add-group"
            onClick={() => addGroup()}
            disabled={busy}
            style={{ padding: "8px 16px", background: "#2563EB", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}
          >
            {t("splitPdf.group.addGroup")}
          </button>
        </div>
      )}

      {file && !loading && (
        <div className="split-pdf-editor-layout">
          <aside className="split-pdf-document-list">
            {documents.map((document, index) => {
              const documentPageCount = document.groups.reduce(
                (total, group) => total + group.pages.length,
                0,
              );
              const isSelected = document.id === selectedDocumentId;

              return (
                <div
                  className={`split-pdf-document-item${isSelected ? " is-active" : ""}`}
                  key={document.id}
                >
                  <button
                    type="button"
                    className="split-pdf-document-select"
                    onClick={() => selectDocument(document.id)}
                    disabled={busy || loading}
                    aria-pressed={isSelected}
                  >
                    <span className="split-pdf-document-index">{index + 1}</span>
                    <span className="split-pdf-document-info">
                      <strong><UploadedFileName value={document.file.name} focusable={false} /></strong>
                      <span>{t("splitPdf.group.pageCount", { count: documentPageCount })}</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="split-pdf-document-remove"
                    onClick={() => removeDocument(document.id)}
                    disabled={busy || loading}
                    aria-label={t("compressPdf.removeFile", { file: document.file.name })}
                    title={t("compressPdf.removeFile", { file: document.file.name })}
                  >
                    {t("common.delete")}
                  </button>
                </div>
              );
            })}
          </aside>
          <div className="split-pdf-document-editor">
            <div className="split-pdf-groups" style={{ width: "100%", maxWidth: "100%", display: "flex", flexDirection: "column", gap: "24px", boxSizing: "border-box" }}>
          {groups.map((group, groupIndex) => (
            <section
              className="split-pdf-group"
              key={group.id}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => handlePageDrop(event, group.id)}
              style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", background: "var(--card-bg, rgba(255,255,255,0.02))", border: "1px solid var(--border-color, rgba(125,125,125,0.2))", borderRadius: "12px", padding: "16px" }}
            >
              <header className="split-pdf-group-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <div className="split-pdf-group-title" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <input
                    aria-label={t("splitPdf.group.name", { name: group.name })}
                    value={group.name}
                    maxLength={50}
                    onChange={(event) => renameGroup(group.id, event.target.value)}
                    disabled={busy}
                    style={{ padding: "6px 10px", borderRadius: "6px", background: "var(--card-bg, transparent)", border: "1px solid var(--border-color, rgba(125,125,125,0.3))", color: "var(--text-primary, inherit)", fontWeight: "bold" }}
                  />
                  <span style={{ fontSize: "13px", opacity: 0.7, color: "var(--text-primary, inherit)" }}>{t("splitPdf.group.pageCount", { count: group.pages.length })}</span>
                </div>

                <div className="split-pdf-group-actions" style={{ display: "flex", gap: "8px" }}>
                  {outputFiles.find((output) => output.documentId === selectedDocumentId && output.groupId === group.id) && (
                    <button
                      type="button"
                      className="split-pdf-group-download"
                      disabled={busy}
                      onClick={() => {
                        const output = outputFiles.find((item) => item.documentId === selectedDocumentId && item.groupId === group.id);
                        if (output) downloadBlob(output.blob, output.filename);
                      }}
                      style={{ padding: "6px 12px", background: "#10b981", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", fontSize: "12px" }}
                    >
                      {t("splitPdf.group.download")}
                    </button>
                  )}

                  <button
                    type="button"
                    className="split-pdf-remove-group"
                    onClick={() => removeGroup(group.id)}
                    disabled={busy || groups.length === 1}
                    style={{ padding: "6px 12px", background: "transparent", border: "1px solid rgba(239, 68, 68, 0.4)", color: "#ef4444", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", fontSize: "12px" }}
                  >
                    {t("splitPdf.group.removeGroup")}
                  </button>
                </div>
              </header>

              <div
                className="split-pdf-page-list"
                style={{
  display: "grid",
  gridTemplateColumns: "repeat(7, minmax(0, 1fr))", // ׳©׳•׳ ׳” ׳-10 ׳-7
  gap: "14px", // ׳”׳’׳“׳׳ ׳• ׳׳¢׳˜ ׳׳× ׳”׳¨׳•׳•׳— ׳‘׳™׳ ׳”׳›׳¨׳˜׳™׳¡׳™׳ ׳‘׳”׳×׳׳׳” ׳׳’׳•׳“׳
  width: "100%",
  maxWidth: "100%",
  boxSizing: "border-box"
}}
              >
                {group.pages.map((page, pageIndex) => (
  <div
    className="split-pdf-page-row"
    key={page.id}
    draggable={!busy}
    onDragStart={() => {
      draggedPageRef.current = page.id;
    }}
    onDragEnd={() => {
      draggedPageRef.current = null;
    }}
    onDragOver={(event) => event.preventDefault()}
    onDrop={(event) => handlePageDrop(event, group.id, page.id)}
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "stretch",
      background: "var(--card-bg, rgba(255, 255, 255, 0.03))",
      border: "1px solid var(--border-color, rgba(125, 125, 125, 0.2))",
      borderRadius: "8px",
      width: "100%",
      boxSizing: "border-box",
      overflow: "hidden",
      textAlign: "center"
    }}
  >
    {/* ׳׳¡׳₪׳¨ ׳”׳¢׳׳•׳“ ׳׳׳¢׳׳” */}
    <span className="split-pdf-page-number" style={{ fontWeight: 600, fontSize: "12px", padding: "8px 4px 6px 4px", color: "var(--text-primary, currentColor)" }}>
      {t("splitPdf.group.pageLabel", { number: page.sourceIndex + 1 })}
    </span>

    {/* ׳×׳׳•׳ ׳× ׳”-Thumbnail ׳¢׳ ׳¨׳§׳¢ ׳׳₪׳•׳¨ ׳‘׳”׳™׳¨ */}
    <div style={{ padding: "0 8px 6px 8px", boxSizing: "border-box" }}>
      <button
        type="button"
        className="split-pdf-preview-trigger"
        onClick={() => void openPagePreview(page.sourceIndex)}
        disabled={busy}
        aria-label={`Enlarge page ${page.sourceIndex + 1}`}
        style={{ background: "transparent", border: "none", cursor: "pointer", padding: 0, width: "100%", display: "flex", justifyContent: "center" }}
      >
        <img
          className="split-pdf-thumbnail"
          src={page.preview}
          alt=""
          style={{ width: "100%", height: "140px", objectFit: "contain", borderRadius: "6px", border: "1px solid var(--border-color, rgba(125,125,125,0.2))", background: "#f3f4f6", boxSizing: "border-box" }}
        />
      </button>
    </div>

    {/* ׳¡׳¨׳’׳ ׳›׳₪׳×׳•׳¨׳™׳ ׳›׳×׳•׳ ׳׳•׳’׳“׳ */}
    <div className="split-pdf-page-actions" style={{ display: "flex", gap: "6px", alignItems: "center", justifyContent: "center", background: "#2563EB", padding: "6px 8px", boxSizing: "border-box", width: "100%" }}>
      <span className="split-pdf-drag-handle" aria-hidden="true" title={t("splitPdf.group.dragToReorder")} style={{ cursor: "grab", color: "#ffffff", fontSize: "14px", padding: "0 4px", fontWeight: "bold" }}>⋮⋮</span>
      <button
        type="button"
        onClick={() => movePage(page.id, group.id, pageIndex - 1)}
        disabled={busy || pageIndex === 0}
        aria-label={`Move page ${page.sourceIndex + 1} left`}
        style={{ flex: 1, padding: "6px 0", fontSize: "14px", borderRadius: "4px", background: "#ffffff", border: "none", color: "#000000", fontWeight: "bold", cursor: "pointer" }}
      >←
      </button>
      <button
        type="button"
        onClick={() => movePage(page.id, group.id, pageIndex + 1)}
        disabled={busy || pageIndex === group.pages.length - 1}
        aria-label={`Move page ${page.sourceIndex + 1} right`}
        style={{ flex: 1, padding: "6px 0", fontSize: "14px", borderRadius: "4px", background: "#ffffff", border: "none", color: "#000000", fontWeight: "bold", cursor: "pointer" }}
      >→
      </button>
    </div>

    {/* ׳×׳₪׳¨׳™׳˜ ׳‘׳—׳™׳¨׳× ׳§׳‘׳•׳¦׳” ׳©׳™׳•׳©׳‘ ׳¦׳׳•׳“ ׳׳—׳׳•׳˜׳™׳ ׳׳׳ ׳¨׳•׳•׳— */}
    {groups.length > 1 && (
      <select
        aria-label={t("splitPdf.group.moveToAnotherPdf", { number: page.sourceIndex + 1 })}
        value={group.id}
        disabled={busy}
        onChange={(event) =>
          movePage(page.id, event.target.value)
        }
        style={{
          height: "34px",
          padding: "0 8px",
          fontSize: "12px",
          width: "100%",
          background: "#121214",
          color: "#ffffff",
          border: "none",
          borderTop: "none", // ׳׳•׳ ׳¢ ׳§׳• ׳”׳₪׳¨׳“׳” ׳׳™׳•׳×׳¨
          borderRadius: "0", // ׳׳™׳™׳©׳¨ ׳§׳• ׳¢׳ ׳”׳¡׳¨׳’׳ ׳”׳›׳×׳•׳
          borderBottomLeftRadius: "8px",
          borderBottomRightRadius: "8px",
          boxSizing: "border-box",
          cursor: "pointer",
          fontWeight: "500"
        }}
      >
        {groups.map((option, index) => (
          <option key={option.id} value={option.id}>
            {t("splitPdf.group.moveTo", { name: option.name || `PDF ${index + 1}` })}
          </option>
        ))}
      </select>
    )}
  </div>
))}

                {group.pages.length === 0 && (
                  <div className="split-pdf-empty-group" style={{ gridColumn: "1 / -1", textAlign: "center", padding: "30px", opacity: 0.6, color: "var(--text-primary, inherit)" }}>
                    {t("splitPdf.group.emptyGroup")}
                  </div>
                )}
              </div>
            </section>
          ))}
            </div>
          </div>
        </div>
      )}

      {file && !loading && (
        <p className="processing-note" style={{ textAlign: "center", marginTop: "16px", fontSize: "13px", opacity: 0.7, color: "var(--text-primary, inherit)" }}>
          {t("upload.privacy")}
        </p>
      )}

      {file && !loading && (
        <div className="merge-pdf-action-row" style={{ display: "flex", justifyContent: "center", width: "100%", marginTop: "24px" }}>
          <button
            className="action-button pdf-action-button merge-pdf-action-button"
            type="button"
            onClick={() => void runTool()}
            disabled={busy || loading || pageCount === 0}
            style={{ width: "auto", minWidth: "220px", padding: "12px 32px", background: "#2563EB", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", fontSize: "15px" }}
          >
            {busy ? t("splitPdf.processing") : t("splitPdf.actionLabel")}
          </button>

          {zipBlob && (
            <button
              className="merge-pdf-download-button"
              type="button"
              onClick={() => downloadBlob(zipBlob, `${documents.length === 1 ? safeBaseName(documents[0].file.name) : "split-pdf-results"}-split.zip`)}
              style={{ marginLeft: "12px", padding: "12px 24px", background: "#10b981", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", fontSize: "15px" }}
            >
              {t("splitPdf.group.downloadZip")}
            </button>
          )}
        </div>
      )}

      {previewPage !== null && (
        <div
          className="split-pdf-preview-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePagePreview();
          }}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 99999,
            padding: "20px",
            boxSizing: "border-box"
          }}
        >
          <section
            className="split-pdf-preview-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`Page ${previewPage + 1} preview`}
            style={{
              background: "var(--card-bg, #121214)",
              border: "1px solid var(--border-color, rgba(255,255,255,0.2))",
              borderRadius: "14px",
              padding: "16px",
              width: "100%",
              maxWidth: "750px",
              height: "78vh",
              marginTop: "90px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              boxSizing: "border-box",
              boxShadow: "0 20px 50px rgba(0,0,0,0.8)"
            }}
          >
            <header className="split-pdf-preview-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", color: "var(--text-primary, #fff)", fontWeight: "bold", fontSize: "16px", flexShrink: 0, borderBottom: "1px solid var(--border-color, rgba(255,255,255,0.1))", paddingBottom: "10px" }}>
              <span>{t("splitPdf.group.enlargedPageTitle", { number: previewPage + 1 })}</span>
              <button
                type="button"
                onClick={closePagePreview}
                aria-label={t("splitPdf.group.closePreview")}
                style={{
                  background: "#2563EB",
                  border: "none",
                  color: "#fff",
                  padding: "8px 18px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "14px",
                  boxShadow: "0 4px 12px rgba(37, 99, 235, 0.18)"
                }}
              >
                {t("splitPdf.group.closePreview")} ג•
              </button>
            </header>

            {previewLoading && (
              <p className="split-pdf-status" role="status" style={{ textAlign: "center", margin: "auto" }}>
                {t("splitPdf.group.renderingPreview")}
              </p>
            )}

            {previewError && (
              <p className="pdf-error" role="alert" style={{ color: "#ef4444" }}>{previewError}</p>
            )}

            {largePreviewSrc && !previewLoading && (
              <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden", display: "flex", justifyContent: "center", alignItems: "flex-start", background: "var(--card-bg, #0a0a0c)", borderRadius: "8px", padding: "40px 20px", boxSizing: "border-box" }}>
                <img
                  className="split-pdf-preview-image"
                  src={largePreviewSrc}
                  alt={t("splitPdf.group.enlargedPageAlt", { number: previewPage + 1 })}
                  style={{
                    width: "600px",
                    height: "auto",
                    transform: "scale(1.5)",
                    transformOrigin: "top center",
                    objectFit: "contain",
                    borderRadius: "4px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
                  }}
                />
              </div>
            )}
          </section>
        </div>
      )}

      {error && <p className="pdf-error" role="alert" style={{ color: "#ef4444", textAlign: "center", marginTop: "12px" }}>{error}</p>}
      {message && <p className="pdf-success" role="status" style={{ color: "#10b981", textAlign: "center", marginTop: "12px" }}>{message}</p>}
    </section>

      {/* ׳׳–׳•׳¨ ׳›׳׳™׳ ׳ ׳•׳¡׳₪׳™׳ ׳׳•׳˜׳•׳׳˜׳™ ׳‘׳×׳—׳×׳™׳× ׳”׳¢׳׳•׳“ */}

  <div className="tool-explanatory-illustration">
  <img
    src="/images/explanatory-illustration/split-pdf-illustration.png"
    alt="Illustration showing one PDF document being split into multiple files"
    loading="lazy"
  />
</div>
<ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />

    </main>
  );
}