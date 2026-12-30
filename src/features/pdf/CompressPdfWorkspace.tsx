"use client";

import { useEffect, useRef, useState, type DragEvent as ReactDragEvent } from "react";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "../localization/useLocalization";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "../localization/tool-content";

type CompressionLevel = "light" | "recommended" | "strong";
type ItemStatus = "pending" | "processing" | "done" | "error";

type GemaReport = {
  document?: {
    is_signed?: boolean;
    operation_blocked?: boolean;
    visual_appearance_preserved?: boolean;
  };
  images?: {
    by_action?: {
      recompressed?: number;
      downsampled?: number;
    };
  };
};

type CompressionItem = {
  id: number;
  file: File;
  level: CompressionLevel;
  status: ItemStatus;
  progress: string;
  error: string;
  message: string;
  output: Uint8Array | null;
  outputName: string;
};

type CompressionResult = {
  output: Uint8Array;
  outputName: string;
  message: string;
};

let gemaInitialization: Promise<unknown> | null = null;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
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

function downloadPdf(bytes: Uint8Array, filename: string) {
  const safeBytes = bytes.slice();
  downloadBlob(
    new Blob([safeBytes.buffer as ArrayBuffer], {
      type: "application/pdf",
    }),
    filename,
  );
}

function getCompressionErrorMessage(
  cause: unknown,
  t: (key: string, values?: Record<string, string | number>) => string,
): string {
  const rawMessage =
    cause instanceof Error
      ? cause.message
      : typeof cause === "string"
        ? cause
        : cause !== null && typeof cause === "object" && "message" in cause
          ? String(cause.message)
          : "";
  const message = rawMessage.toLowerCase();

  if (
    /password|encrypted|encryption|contraseña|protegido|mot de passe|passwort|senha|密码|パスワード/.test(
      message,
    )
  ) {
    return t("compressPdf.passwordProtected");
  }

  const protectedMessages = [
    t("compressPdf.errorSigned"),
    t("compressPdf.errorAppearance"),
    t("compressPdf.errorInvalid"),
  ];

  const matchedMessage = protectedMessages.find(
    (knownMessage) => knownMessage && rawMessage.includes(knownMessage),
  );

  if (matchedMessage) {
    return matchedMessage;
  }

  return t("compressPdf.genericError");
}
function getOutputName(filename: string): string {
  const baseName = filename.replace(/\.pdf$/i, "");
  return `${baseName}-compressed.pdf`;
}

async function compressPdfFile(
  file: File,
  level: CompressionLevel,
  t: (key: string, values?: Record<string, string | number>) => string,
  onProgress: (message: string) => void,
): Promise<CompressionResult> {
  const input = new Uint8Array(await file.arrayBuffer());

  onProgress(t("compressPdf.progressLoading"));

  const gema = await import("gema-wasm");

  if (!gemaInitialization) {
    gemaInitialization = gema.default({
      module_or_path: new URL(
        "/wasm/gema_wasm_bg.wasm",
        window.location.origin,
      ),
    }).catch((cause) => {
      gemaInitialization = null;
      throw cause;
    });
  }

  await gemaInitialization;

  const profiles: Record<CompressionLevel, string> = {
    light: "printer",
    recommended: "ebook",
    strong: "screen",
  };

  onProgress(t("compressPdf.progressAnalyzingCompressing"));

  const result = gema.compress_with_report(
    input,
    profiles[level],
    {
      signatures: "strict",
      dedupe_images: true,
      max_memory_bytes: 256 * 1024 * 1024,
    },
    ({ phase }: { phase: string }) => {
      if (phase === "analyzing") onProgress(t("compressPdf.progressAnalyzing"));
      if (phase === "optimizing") onProgress(t("compressPdf.progressOptimizing"));
      if (phase === "rewriting") onProgress(t("compressPdf.progressRebuilding"));
      if (phase === "done") onProgress(t("compressPdf.progressFinalizing"));
    },
  ) as { output: Uint8Array; report: GemaReport };

  const documentReport = result.report.document;

  if (documentReport?.is_signed || documentReport?.operation_blocked) {
    throw new Error(
      t("compressPdf.errorSigned"),
    );
  }

  if (documentReport?.visual_appearance_preserved === false) {
    throw new Error(
      t("compressPdf.errorAppearance"),
    );
  }

  if (!(result.output instanceof Uint8Array) || result.output.length === 0) {
    throw new Error(t("compressPdf.errorInvalid"));
  }

  onProgress(t("compressPdf.progressBranding"));

  const pdf = await PDFDocument.load(result.output);
  const branded = await saveBrandedPdf(pdf);

  const originalSize = file.size;
  const finalSize = branded.length;
  const difference = originalSize - finalSize;
  const percentage =
    originalSize > 0 ? Math.abs((difference / originalSize) * 100) : 0;

  const message =
    difference > 0
      ? t("compressPdf.resultReduced", { percent: percentage.toFixed(1), old: formatBytes(originalSize), new: formatBytes(finalSize) })
      : difference < 0
        ? t("compressPdf.resultLarger", { percent: percentage.toFixed(1), old: formatBytes(originalSize), new: formatBytes(finalSize) })
        : t("compressPdf.resultUnchanged", { size: formatBytes(finalSize) });

  const imageStats = result.report.images?.by_action;
  const imageMessage = imageStats
    ? ` ${t("compressPdf.resultImageStats", { recompressed: imageStats.recompressed ?? 0, downsampled: imageStats.downsampled ?? 0 })}`
    : "";

  return {
    output: branded,
    outputName: getOutputName(file.name),
    message: `${message}${imageMessage}`,
  };
}

function uniqueZipName(filename: string, usedNames: Set<string>): string {
  const dot = filename.lastIndexOf(".");
  const base = dot > 0 ? filename.slice(0, dot) : filename;
  const extension = dot > 0 ? filename.slice(dot) : "";
  let candidate = filename;
  let suffix = 2;

  while (usedNames.has(candidate.toLowerCase())) {
    candidate = `${base} (${suffix})${extension}`;
    suffix += 1;
  }

  usedNames.add(candidate.toLowerCase());
  return candidate;
}

export default function CompressPdfWorkspace() {
  const { language, t } = useLocalization();
  const toolContent = getToolContent(language, "compress-pdf");
  const { header, setHasFiles, setOpenFilePicker, setOpenUploadMenu, uploadMenuAnchorRef } = useToolFileState();
  const inputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);
  const nextId = useRef(1);
  const processingRef = useRef(false);
  const [items, setItems] = useState<CompressionItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);
  const [batchProgress, setBatchProgress] = useState("");
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const relatedTools = getRelatedTools("compress-pdf", "pdf", 12);

  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    setOpenUploadMenu(() => () => openMenuRef.current?.());
    return () => {
      setOpenFilePicker(null);
      setOpenUploadMenu(null);
    };
  }, [setOpenFilePicker, setOpenUploadMenu]);

  function addFiles(files: FileList | File[]) {
    const selected = Array.from(files);
    const validFiles = selected.filter((file) =>
      file.name.toLowerCase().endsWith(".pdf"),
    );

    const rejectedCount = selected.length - validFiles.length;

    if (validFiles.length > 0) {
      const additions: CompressionItem[] = validFiles.map((file) => ({
        id: nextId.current++,
        file,
        level: "recommended",
        status: "pending",
        progress: "",
        error: "",
        message: "",
        output: null,
        outputName: getOutputName(file.name),
      }));

      setItems((current) => [...current, ...additions]);
    }

    if (rejectedCount > 0) {
      setBatchProgress(
        t("compressPdf.skippedFiles", { count: rejectedCount }),
      );
    } else if (validFiles.length > 0) {
      setBatchProgress("");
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

  function handleDrop(event: ReactDragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.stopPropagation();
    setIsDraggingOver(false);

    const droppedFiles = event.dataTransfer.files;
    if (droppedFiles && droppedFiles.length > 0) {
      addFiles(droppedFiles);
    }
  }

  function updateItem(id: number, update: Partial<CompressionItem>) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, ...update } : item,
      ),
    );
  }

  function changeLevel(id: number, level: CompressionLevel) {
    if (busy) return;
    updateItem(id, {
      level,
      status: "pending",
      progress: "",
      error: "",
      message: "",
      output: null,
      outputName: getOutputName(
        items.find((item) => item.id === id)?.file.name ?? "file.pdf",
      ),
    });
  }

  async function compressOne(id: number) {
    if (processingRef.current) return;

    const item = items.find((entry) => entry.id === id);
    if (!item || item.status === "done") return;

    processingRef.current = true;
    setBusy(true);

    updateItem(id, {
      status: "processing",
      progress: t("compressPdf.preparingPdf"),
      error: "",
      message: "",
      output: null,
    });

    try {
      const result = await compressPdfFile(item.file, item.level, t, (progress) => {
        updateItem(id, { progress });
      });

      updateItem(id, {
        status: "done",
        progress: "",
        error: "",
        message: result.message,
        output: result.output,
        outputName: result.outputName,
      });
    } catch (cause) {
      updateItem(id, {
        status: "error",
        progress: "",
        error: getCompressionErrorMessage(cause, t),
        output: null,
      });
    } finally {
      setPreparing(false);
      processingRef.current = false;
      setBusy(false);
    }
  }

  async function compressAll() {
    if (processingRef.current) return;

    const pendingItems = items.filter((item) => item.status !== "done");
    if (pendingItems.length === 0) return;

    processingRef.current = true;
    setBusy(true);


    let completed = 0;
    let failed = 0;

    try {
      for (const item of pendingItems) {
        setBatchProgress(
          t("compressPdf.processingFile", { current: completed + failed + 1, total: pendingItems.length, file: item.file.name }),
        );
        updateItem(item.id, {
          status: "processing",
          progress: t("compressPdf.preparingPdf"),
          error: "",
          message: "",
          output: null,
        });

        try {
          const result = await compressPdfFile(
            item.file,
            item.level, t,
            (progress) => updateItem(item.id, { progress }),
          );

          updateItem(item.id, {
            status: "done",
            progress: "",
            error: "",
            message: result.message,
            output: result.output,
            outputName: result.outputName,
          });
          completed += 1;
        } catch (cause) {
          updateItem(item.id, {
            status: "error",
            progress: "",
            error: getCompressionErrorMessage(cause, t),
            output: null,
          });
          failed += 1;
        }
      }

      setBatchProgress(
        t("compressPdf.finished", { completed, failed }),
      );
    } finally {
      setPreparing(false);
      processingRef.current = false;
      setBusy(false);
    }
  }

  async function downloadAllZip() {
    if (processingRef.current || zipBusy) return;

    const completedItems = items.filter(
      (item) => item.status === "done" && item.output,
    );
    if (completedItems.length === 0) return;

    setZipBusy(true);

    try {
      const zip = new JSZip();
      const usedNames = new Set<string>();

      for (const item of completedItems) {
        if (!item.output) continue;
        const name = uniqueZipName(item.outputName, usedNames);
        zip.file(name, item.output);
      }

      const blob = await zip.generateAsync({ type: "blob" });
      downloadBlob(blob, "foxifile-compressed-pdfs.zip");
    } catch (cause) {
      setBatchProgress(t("compressPdf.zipError"));
    } finally {
      setZipBusy(false);
    }
  }

  function removeItem(id: number) {
    if (busy || zipBusy) return;
    setItems((current) => current.filter((item) => item.id !== id));
  }

  const completedCount = items.filter(
    (item) => item.status === "done" && item.output,
  ).length;
  const pendingCount = items.filter((item) => item.status !== "done").length;

  return (
    <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
      <section className="tool-workspace remove-background-workspace" aria-label={t("compressPdf.workspaceLabel")} style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}>
      {/* ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ³ֲ·׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג€ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ©׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨ (Drag & Drop) */}
      {items.length === 0 && (
        <div className="circle-crop-empty-state">
          <div className="tool-page-header">{header}</div>
          <GlobalToolUploadArea
    wrapperClassName="compress-pdf-upload-area clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
    inputRef={inputRef}
    accept=".pdf,application/pdf"
    multiple
    emptyState
    instructionText={t("compressPdf.dropInstruction")}
    triggerLabel={t("upload.uploadPdfFiles")}
    helperText={t("compressPdf.localProcessingNotice")}
    onChange={(event) => {
      if (event.currentTarget.files) {
        void addFiles(event.currentTarget.files);
      }
      event.currentTarget.value = "";
    }}
    onFilesDrop={(files) => {
      void addFiles(files);
    }}
    disabled={busy || zipBusy}
    showTrigger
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
          <path d="M14 5H39L51 17V56A4 4 0 0 1 47 60H14A4 4 0 0 1 10 56V9A4 4 0 0 1 14 5Z" fill="none" stroke="#477FE5" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M39 5V17H51" stroke="#477FE5" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="17" y="23" width="30" height="15" rx="3" fill="#477FCB" />
          <path d="M21 34V27H23.8A2 2 0 0 1 23.8 31H21M28 34V27H30A3.5 3.5 0 0 1 30 34H28M37 27H34V34M34 30.5H36.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 45H27M23 41L27 45L23 49M46 45H37M41 41L37 45L41 49" stroke="#477FE5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 41V51M28 47L32 51L36 47" stroke="#8CC4FF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    }
  />
</div>

      )}

      {items.length > 0 && (
        <div className="compress-pdf-replace-input">
          <UploadSourceMenu
            inputRef={inputRef}
            openMenuRef={openMenuRef}
            menuAnchorRef={uploadMenuAnchorRef}
            accept=".pdf,application/pdf"
            multiple
            showTrigger={false}
            showHelper={false}
            disabled={busy || zipBusy}
            onChange={(event) => {
              if (event.currentTarget.files) addFiles(event.currentTarget.files);
              event.currentTarget.value = "";
            }}
          />
        </div>
      )}


      {items.length > 0 && (
        <>
          <div className="compress-pdf-toolbar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "16px 0", background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "12px", padding: "16px", boxSizing: "border-box" }}>
            <div className="compress-pdf-count" style={{ display: "flex", gap: "12px", color: "var(--text-primary, inherit)", fontSize: "16px", fontWeight: "600" }}>
              {t(items.length === 1 ? "compressPdf.fileCountSingle" : "compressPdf.fileCountPlural", { count: items.length })}
              <span style={{ fontWeight: "normal", opacity: 0.7 }}>{t("compressPdf.completedCount", { count: completedCount })}</span>
            </div>
            <div className="compress-pdf-toolbar-actions" style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                className="compress-pdf-secondary-button"
                onClick={() => inputRef.current?.click()}
                disabled={busy || zipBusy}
                style={{ padding: "9px 16px", background: "#f3f4f6", border: "1px solid #d1d5db", borderRadius: "6px", cursor: "pointer", fontWeight: "600", color: "#111827", fontSize: "14px" }}
              >
                {t("compressPdf.addMoreFiles")}
              </button>
              <button
                type="button"
                className={completedCount === 0 ? "compress-pdf-primary-button" : "compress-pdf-secondary-button"}
                onClick={() => void compressAll()}
                disabled={busy || pendingCount === 0}
                style={{ padding: "9px 16px", background: "#f3f4f6", border: "1px solid #d1d5db", borderRadius: "6px", cursor: "pointer", fontWeight: "600", color: "#111827", fontSize: "14px" }}
              >
                {preparing ? t("compressPdf.preparing") : busy ? t("compressPdf.processing") : t("compressPdf.compressAll")}
              </button>
              <button
                type="button"
                className={completedCount > 0 ? "compress-pdf-primary-button" : "compress-pdf-secondary-button"}
                onClick={() => void downloadAllZip()}
                disabled={busy || zipBusy || completedCount === 0}
                style={{ padding: "8px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}
              >
                {zipBusy ? t("compressPdf.creatingZip") : t("compressPdf.downloadAllZip")}
              </button>
            </div>
          </div>

          {preparing && (
            <div className="compress-pdf-preparation" role="status" aria-label={t("compressPdf.preparingCompression")} style={{ margin: "16px 0", textAlign: "center", color: "var(--text-primary, inherit)" }}>
              <div className="compress-pdf-preparation-track">
                <div className="compress-pdf-preparation-fill" />
              </div>
              <span>{t("compressPdf.preparingCompression")}</span>
            </div>
          )}

          {/* ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ³ג€”׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג€ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ: 3 ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ³ֲ·׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳²ֲ»ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ©׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ³ֲ·׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ */}
          {/* ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ³ג€”׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג€ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ: 3 ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ³ֲ·׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳²ֲ»ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ©׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ³ֲ·׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ, ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג€ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ§׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ³ג€”׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ§׳³ֲ³ײ²ֲ³׳²ֲ»ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ§ */}
          {/* ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ³ג€”׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג€ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ: 3 ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ³ֲ·׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳²ֲ»ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ©׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ³ֲ·׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ, ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג€ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ§׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ³ג€”׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ§׳³ֲ³ײ²ֲ³׳²ֲ»ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ§ */}
          <div className="compress-pdf-multi-list" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px", width: "100%", maxWidth: "100%", boxSizing: "border-box" }}>
            {items.map((item) => (
              <article 
                className="compress-pdf-multi-item" 
                key={item.id} 
                style={{ 
                  width: "100%", 
                  boxSizing: "border-box",
                  background: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "10px",
                  padding: "18px 16px", // ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ³ג€”׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¦׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¦׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ³ֲ·׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ³ֲ·׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳²ֲ»ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: "8px", // ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ§׳³ֲ³ײ²ֲ³׳²ֲ»ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ»ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ
                  height: "fit-content", // ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¢ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג€ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.04)"
                }}
              >
                {/* ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ©׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ: ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ©׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ§׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¥ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ³ֲ·׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ³ג€”׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ */}
                <div className="compress-pdf-item-top" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                  <span className="compress-pdf-item-name" title={item.file.name} style={{ fontWeight: 600, fontSize: "15px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "#111827", maxWidth: "220px" }}>
                    <UploadedFileName value={item.file.name} focusable={false} />
                  </span>
                  <button
                    type="button"
                    className="compress-pdf-remove-button"
                    onClick={() => removeItem(item.id)}
                    disabled={busy || zipBusy}
                    aria-label={t("compressPdf.removeFile", { file: item.file.name })}
                    style={{ background: "#F3F4F6", border: "1px solid #DCE3ED", color: "#64748B", padding: "4px 8px", borderRadius: "4px", cursor: "pointer", fontSize: "12px", fontWeight: "600" }}
                  >
                    {t("compressPdf.remove")}
                  </button>
                </div>

                {/* ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ§׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ PDF ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג€ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ©׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€ (80x80) */}
                <div className="compress-pdf-file-icon" style={{ width: "80px", height: "80px", borderRadius: "16px", background: "#EAF1FF", color: "#2563EB", display: "flex", alignItems: "center", justifyContent: "center", margin: "0" }}>
                  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="12" y1="18" x2="12" y2="12"></line>
                    <line x1="9" y1="15" x2="15" y2="15"></line>
                  </svg>
                </div>

                {/* ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ³ג€”׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ§׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ³ֲ·׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ³ג€”׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ³ג€”׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ */}
                <div className="compress-pdf-item-controls" style={{ display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
                  <label className="compress-pdf-level-control" style={{ display: "flex", flexDirection: "column", gap: "2px", textAlign: "left" }}>
                    <span style={{ fontSize: "13px", opacity: 1, color: "#374151" }}>{t("compressPdf.compressionLevel")}</span>
                    <select
                      value={item.level}
                      onChange={(event) =>
                        changeLevel(item.id, event.target.value as CompressionLevel)
                      }
                      disabled={busy || zipBusy}
                      style={{ padding: "9px 10px", borderRadius: "6px", background: "#ffffff", border: "1px solid #d1d5db", color: "#111827", fontSize: "14px", cursor: "pointer", width: "100%", boxSizing: "border-box" }}
                    >
                      <option value="light">{t("compressPdf.levelLight")}</option>
                      <option value="recommended">{t("compressPdf.levelRecommended")}</option>
                      <option value="strong">{t("compressPdf.levelStrong")}</option>
                    </select>
                  </label>

                  <div className="compress-pdf-item-action" style={{ width: "100%" }}>
                    {item.status === "done" && item.output ? (
                      <button
                        type="button"
                        className="compress-pdf-primary-button"
                        onClick={() => downloadPdf(item.output!, item.outputName)}
                        disabled={busy || zipBusy}
                        style={{ width: "100%", padding: "9px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "6px", fontWeight: "600", cursor: "pointer", fontSize: "14px" }}
                      >
                        {t("compressPdf.downloadPdf")}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="compress-pdf-primary-button"
                        onClick={() => void compressOne(item.id)}
                        disabled={busy || zipBusy || item.status === "processing"}
                        style={{ width: "100%", padding: "7px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer", fontSize: "13px" }}
                      >
                        {preparing ? t("compressPdf.preparing") : item.status === "processing" ? t("compressPdf.processing") : item.status === "error" ? t("compressPdf.tryAgain") : t("compressPdf.compress")}
                      </button>
                    )}
                  </div>
                </div>

                {/* ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳²ֲ»ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ»ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€ */}
                {item.status === "processing" && (
                  <p className="compress-pdf-item-status" role="status" style={{ fontSize: "11px", opacity: 0.8, color: "var(--text-primary, inherit)", margin: 0 }}>
                    {item.progress || t("compressPdf.processing")}
                  </p>
                )}
                {item.status === "pending" && (
                  <p className="compress-pdf-item-status" style={{ fontSize: "11px", opacity: 0.6, color: "var(--text-primary, inherit)", margin: 0 }}>{t("compressPdf.ready")}</p>
                )}
                {item.status === "done" && (
                  <p className="compress-pdf-item-success" role="status" style={{ fontSize: "11px", color: "#10b981", margin: 0, fontWeight: "500" }}>
                    {item.message}
                  </p>
                )}
                {item.status === "error" && (
                  <p className="compress-pdf-item-error" role="alert" style={{ fontSize: "11px", color: "#ef4444", margin: 0 }}>
                    {item.error}
                  </p>
                )}
              </article>
            ))}
          </div>
        </>
      )}

      {batchProgress && (
        <p className="compress-pdf-batch-status" role="status" style={{ textAlign: "center", marginTop: "16px", fontSize: "13px", color: "var(--text-primary, inherit)" }}>
          {batchProgress}
        </p>
      )}
    </section>

      {/* ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¨ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ³ֲ·׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¡׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ³ג€”׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ»ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ»ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ»ֲ׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬׳’ג‚¬ֲ׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€׳³ֲ³ײ²ֲ³׳³ג€™׳’ג‚¬ֲײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ³׳’ג‚¬ג€ ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ¢׳³ֲ³ײ²ֲ³׳²ֲ²ײ²ֲ׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ¢׳³ֲ³ײ²ֲ³׳³ג€™׳’ג€ֲ¬ײ²ֲ */}

        <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/compress-pdf-illustration.png"
          alt="Reduce PDF file size while keeping documents easy to share"
        />
      </div>
<ToolExplanation content={toolContent} />
  <RelatedToolsSection items={relatedTools} />

    </main>
  );
}

