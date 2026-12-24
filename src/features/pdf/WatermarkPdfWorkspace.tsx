"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, DragEvent, FormEvent } from "react";
import { degrees } from "pdf-lib";
import JSZip from "jszip";
import { PDFDocument as CantooPDFDocument } from "@cantoo/pdf-lib";
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";

type WatermarkPosition =
  | "top-left" | "top-center" | "top-right"
  | "middle-left" | "center" | "middle-right"
  | "bottom-left" | "bottom-center" | "bottom-right"
  | "custom" | "diagonal";

type PageSelectionMode = "all" | "range" | "selected" | "odd" | "even";
type WatermarkTemplate = "CONFIDENTIAL" | "DRAFT" | "APPROVED" | "custom";
type SettingsMode = "shared" | "individual";
type ProcessingScope = "all" | "single";

type WatermarkConfig = {
  text: string;
  template: WatermarkTemplate;
  position: WatermarkPosition;
  customX: number;
  customY: number;
  rotation: number;
  fontSize: number;
  opacity: number;
  color: string;
  pageSelectionMode: PageSelectionMode;
  pageSelectionExpression: string;
};

type WatermarkFile = {
  id: string;
  file: File;
  pdf: PDFDocumentProxy | null;
  pageNumber: number;
  loading: boolean;
  previewError: string;
  acceptedPassword: string | null;
  passwordPromptOpen: boolean;
  passwordInput: string;
  passwordError: string;
  status: "ready" | "loading" | "processing" | "done" | "error";
  error: string;
  success: string;
  outputBlob: Blob | null;
  config: WatermarkConfig;
};

type PageSelectionResult = { pages: number[]; error: string };

const defaultConfig: WatermarkConfig = {
  text: "CONFIDENTIAL",
  template: "CONFIDENTIAL",
  position: "center",
  customX: 50,
  customY: 50,
  rotation: 0,
  fontSize: 48,
  opacity: 0.22,
  color: "#777777",
  pageSelectionMode: "all",
  pageSelectionExpression: "",
};

const cardStyle: CSSProperties = {
  background: "var(--ff-surface, #fff)",
  color: "var(--ff-text, #111)",
  border: "1px solid var(--ff-border, #e1e5eb)",
  borderRadius: 0,
  padding: 18,
  minWidth: 0,
};

const fieldStyle: CSSProperties = {
  width: "100%",
  minWidth: 0,
  boxSizing: "border-box",
  padding: "10px 12px",
  border: "1px solid var(--ff-border, #d1d5db)",
  borderRadius: 0,
  background: "var(--ff-surface, #fff)",
  color: "var(--ff-text, #111)",
  fontSize: 14,
};

const primaryButtonStyle: CSSProperties = {
  border: 0,
  borderRadius: 0,
  padding: "11px 16px",
  background: "var(--ff-primary, #2563eb)",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
};

const secondaryButtonStyle: CSSProperties = {
  border: "1px solid var(--ff-border, #d1d5db)",
  borderRadius: 0,
  padding: "9px 13px",
  background: "var(--ff-surface-soft, #f6f9fe)",
  color: "var(--ff-text, #111)",
  fontWeight: 600,
  cursor: "pointer",
};

function getSelectedPages(
  mode: PageSelectionMode,
  expression: string,
  pageCount: number,
): PageSelectionResult {
  if (!Number.isInteger(pageCount) || pageCount < 1) {
    return { pages: [], error: "The PDF page count is invalid." };
  }

  if (mode === "all") {
    return { pages: Array.from({ length: pageCount }, (_, i) => i + 1), error: "" };
  }

  if (mode === "odd" || mode === "even") {
    const pages = Array.from({ length: pageCount }, (_, i) => i + 1)
      .filter((page) => mode === "odd" ? page % 2 === 1 : page % 2 === 0);
    return pages.length
      ? { pages, error: "" }
      : { pages: [], error: "No pages match this selection." };
  }

  const value = expression.trim();
  if (!value) return { pages: [], error: "Enter the page selection." };

  if (mode === "range") {
    const match = value.match(/^(\d+)\s*-\s*(\d+)$/);
    if (!match) return { pages: [], error: "Enter a valid page range, for example 2-5." };

    const start = Number(match[1]);
    const end = Number(match[2]);

    if (start < 1 || end < 1) return { pages: [], error: "Page numbers must start at 1." };
    if (start > end) return { pages: [], error: "The range start cannot exceed its end." };
    if (end > pageCount) return { pages: [], error: `The page range cannot exceed ${pageCount}.` };

    return {
      pages: Array.from({ length: end - start + 1 }, (_, i) => start + i),
      error: "",
    };
  }

  const tokens = value.split(",").map((part) => part.trim());
  if (tokens.some((part) => !/^\d+$/.test(part))) {
    return { pages: [], error: "Enter page numbers separated by commas, for example 1, 3, 7." };
  }

  const pages = tokens.map(Number);
  if (pages.some((page) => page < 1)) {
    return { pages: [], error: "Page numbers must start at 1." };
  }
  if (pages.some((page) => page > pageCount)) {
    return { pages: [], error: `Page numbers cannot exceed ${pageCount}.` };
  }

  return { pages: [...new Set(pages)].sort((a, b) => a - b), error: "" };
}

function getAnchor(position: WatermarkPosition, customX: number, customY: number) {
  if (position === "custom") {
    return { x: customX / 100, y: customY / 100, horizontal: "center", vertical: "center" };
  }
  if (position === "center" || position === "diagonal") {
    return { x: 0.5, y: 0.5, horizontal: "center", vertical: "center" };
  }

  const anchors: Record<string, { x: number; y: number; horizontal: string; vertical: string }> = {
    "top-left": { x: 0.08, y: 0.08, horizontal: "left", vertical: "top" },
    "top-center": { x: 0.5, y: 0.08, horizontal: "center", vertical: "top" },
    "top-right": { x: 0.92, y: 0.08, horizontal: "right", vertical: "top" },
    "middle-left": { x: 0.08, y: 0.5, horizontal: "left", vertical: "center" },
    "middle-right": { x: 0.92, y: 0.5, horizontal: "right", vertical: "center" },
    "bottom-left": { x: 0.08, y: 0.92, horizontal: "left", vertical: "bottom" },
    "bottom-center": { x: 0.5, y: 0.92, horizontal: "center", vertical: "bottom" },
    "bottom-right": { x: 0.92, y: 0.92, horizontal: "right", vertical: "bottom" },
  };
  return anchors[position];
}

async function createWatermarkedPdf(
  file: File,
  password: string | null,
  config: WatermarkConfig,
  pageCount: number,
): Promise<{ bytes: Uint8Array; pageTotal: number }> {
  const selection = getSelectedPages(
    config.pageSelectionMode,
    config.pageSelectionExpression,
    pageCount,
  );
  if (selection.error) throw new Error(selection.error);

  const watermarkText = config.text.trim();
  if (!watermarkText) throw new Error("Please enter watermark text.");

  const inputBytes = new Uint8Array(await file.arrayBuffer());
  const pdfDocument = await CantooPDFDocument.load(
    inputBytes,
    password !== null ? { password } : undefined,
  );
  const pages = pdfDocument.getPages();

  const fontFace = new FontFace(
    "FoxiFileWatermark",
    'url("/ocr/noto-sans-hebrew-latin-400.ttf")',
  );
  await fontFace.load();
  document.fonts.add(fontFace);

  const renderScale = 3;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Unable to create the watermark canvas.");

  const canvasFontSize = config.fontSize * renderScale;
  context.font = `bold ${canvasFontSize}px FoxiFileWatermark, Arial, sans-serif`;
  const textMetrics = context.measureText(watermarkText);
  const horizontalPadding = canvasFontSize * 0.3;
  const verticalPadding = canvasFontSize * 0.55;

  canvas.width = Math.ceil(textMetrics.width + horizontalPadding * 2);
  canvas.height = Math.ceil(canvasFontSize + verticalPadding * 2);

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.font = `bold ${canvasFontSize}px FoxiFileWatermark, Arial, sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";

  const firstStrongCharacter = watermarkText.match(/[\u0590-\u05FF\u0600-\u06FFA-Za-z]/);
  const isRtl = firstStrongCharacter !== null &&
    /[\u0590-\u05FF\u0600-\u06FF]/.test(firstStrongCharacter[0]);

  context.direction = isRtl ? "rtl" : "ltr";
  context.globalAlpha = config.opacity;
  context.fillStyle = config.color;
  context.fillText(watermarkText, canvas.width / 2, canvas.height / 2);

  const watermarkPng = await new Promise<Uint8Array>((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        reject(new Error("Unable to render the watermark image."));
        return;
      }
      try {
        resolve(new Uint8Array(await blob.arrayBuffer()));
      } catch (error) {
        reject(error);
      }
    }, "image/png");
  });

  const watermarkImage = await pdfDocument.embedPng(watermarkPng);
  const selectedPages = new Set(selection.pages);

  for (const [index, page] of pages.entries()) {
    if (!selectedPages.has(index + 1)) continue;

    const { width, height } = page.getSize();
    const fitScale = Math.min(1, (width - 24) / (watermarkImage.width / renderScale));
    const imageWidth = (watermarkImage.width / renderScale) * fitScale;
    const imageHeight = (watermarkImage.height / renderScale) * fitScale;
    const anchor = getAnchor(config.position, config.customX, config.customY);

    const horizontalFactor = anchor.horizontal === "left" ? 0 :
      anchor.horizontal === "right" ? 1 : 0.5;
    const verticalFactor = anchor.vertical === "top" ? 1 :
      anchor.vertical === "bottom" ? 0 : 0.5;

    const x = width * anchor.x - imageWidth * horizontalFactor;
    const y = height * (1 - anchor.y) - imageHeight * verticalFactor;

    page.drawImage(watermarkImage, {
      x,
      y,
      width: imageWidth,
      height: imageHeight,
      rotate: degrees(config.rotation),
    });
  }

  const brandedBytes = await saveBrandedPdf(
    pdfDocument as unknown as Parameters<typeof saveBrandedPdf>[0],
  );

  return { bytes: brandedBytes, pageTotal: selection.pages.length };
}

export default function WatermarkPdfWorkspace() {
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "watermark-pdf");
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nextId = useRef(1);
  const loadingTasksRef = useRef(new Map<string, PDFDocumentLoadingTask>());
  const passwordUpdatesRef = useRef(new Map<string, (password: string) => void>());
  const passwordAttemptsRef = useRef(new Map<string, string>());
  const processingRef = useRef(false);

  const [items, setItems] = useState<WatermarkFile[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [settingsMode, setSettingsMode] = useState<SettingsMode>("shared");
  const [processingScope, setProcessingScope] = useState<ProcessingScope>("all");
  const [sharedConfig, setSharedConfig] = useState<WatermarkConfig>({ ...defaultConfig });
  const [dragging, setDragging] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [busy, setBusy] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);
  const [zipError, setZipError] = useState("");
  const [previewError, setPreviewError] = useState("");

  const relatedTools = useMemo(
    () => getRelatedTools("watermark-pdf", "pdf", 12),
    [],
  );

  const activeItem = items.find((item) => item.id === activeId) ?? null;
  const activeConfig = settingsMode === "shared"
    ? sharedConfig
    : activeItem?.config ?? defaultConfig;

  const pageSelection = activeItem?.pdf
    ? getSelectedPages(
        activeConfig.pageSelectionMode,
        activeConfig.pageSelectionExpression,
        activeItem.pdf.numPages,
      )
    : { pages: [], error: "" };

  const isCurrentPageSelected = pageSelection.pages.includes(activeItem?.pageNumber ?? 1);

  const updateItem = useCallback((
    id: string,
    update: Partial<WatermarkFile> | ((item: WatermarkFile) => WatermarkFile),
  ) => {
    setItems((current) => current.map((item) => {
      if (item.id !== id) return item;
      return typeof update === "function" ? update(item) : { ...item, ...update };
    }));
  }, []);

  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  useEffect(() => {
    return () => {
      for (const task of loadingTasksRef.current.values()) {
        void task.destroy().catch(() => undefined);
      }
      loadingTasksRef.current.clear();
    };
  }, []);

  async function loadFile(id: string, file: File) {
    updateItem(id, { loading: true, status: "loading", error: "", previewError: "" });

    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      const task = pdfjs.getDocument({
        data: new Uint8Array(await file.arrayBuffer()),
        disableWorkerRendering: true,
      });

      loadingTasksRef.current.set(id, task);

      task.onPassword = (updatePassword: (password: string) => void, reason: number) => {
        passwordUpdatesRef.current.set(id, updatePassword);
        updateItem(id, {
          passwordPromptOpen: true,
          passwordError: reason === pdfjs.PasswordResponses.INCORRECT_PASSWORD
            ? "Incorrect password. Please try again."
            : "",
          passwordInput: "",
        });
      };

      const pdf = await task.promise;
      const acceptedPassword = passwordAttemptsRef.current.get(id) ?? null;
      passwordAttemptsRef.current.delete(id);
      passwordUpdatesRef.current.delete(id);

      updateItem(id, {
        pdf,
        loading: false,
        status: "ready",
        acceptedPassword,
        passwordPromptOpen: false,
        passwordInput: "",
        passwordError: "",
      });
    } catch (caught) {
      updateItem(id, {
        loading: false,
        status: "error",
        error: caught instanceof Error
          ? caught.message
          : "The PDF could not be opened. It may be damaged or password-protected.",
      });
    }
  }

  function addFiles(fileList: FileList | File[]) {
    const selected = Array.from(fileList);
    const validFiles = selected.filter((file) =>
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"),
    );
    const invalidCount = selected.length - validFiles.length;

    if (invalidCount > 0) {
      setUploadError(`${invalidCount} file(s) were skipped. Please select PDF files only.`);
    } else {
      setUploadError("");
    }

    if (!validFiles.length) return;

    const newItems = validFiles.map((file) => {
      const id = `watermark-${nextId.current++}`;
      return {
        id,
        file,
        pdf: null,
        pageNumber: 1,
        loading: true,
        previewError: "",
        acceptedPassword: null,
        passwordPromptOpen: false,
        passwordInput: "",
        passwordError: "",
        status: "loading" as const,
        error: "",
        success: "",
        outputBlob: null,
        config: { ...defaultConfig },
      };
    });

    setItems((current) => [...current, ...newItems]);
    setActiveId((current) => current ?? newItems[0].id);
    newItems.forEach((item) => void loadFile(item.id, item.file));
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.target.files?.length) addFiles(event.target.files);
    event.target.value = "";
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    if (event.dataTransfer.files.length) addFiles(event.dataTransfer.files);
  }

  function removeFile(id: string) {
    const task = loadingTasksRef.current.get(id);
    if (task) {
      void task.destroy().catch(() => undefined);
      loadingTasksRef.current.delete(id);
    }
    passwordUpdatesRef.current.delete(id);
    passwordAttemptsRef.current.delete(id);

    setItems((current) => {
      const next = current.filter((item) => item.id !== id);
      if (activeId === id) setActiveId(next[0]?.id ?? null);
      return next;
    });
  }

  function updateActiveConfig(patch: Partial<WatermarkConfig>) {
    if (settingsMode === "shared") {
      setSharedConfig((current) => ({ ...current, ...patch }));
    } else if (activeItem) {
      updateItem(activeItem.id, (item) => ({
        ...item,
        config: { ...item.config, ...patch },
      }));
    }
  }

  function changeSettingsMode(mode: SettingsMode) {
    if (mode === settingsMode) return;
    if (mode === "individual" && activeItem) {
      updateItem(activeItem.id, (item) => ({ ...item, config: { ...sharedConfig } }));
    }
    setSettingsMode(mode);
  }

  function copySettingsToAll() {
    if (!activeItem) return;
    const source = settingsMode === "shared" ? sharedConfig : activeItem.config;
    setItems((current) => current.map((item) => ({
      ...item,
      config: { ...source },
    })));
    setSettingsMode("individual");
  }

  function handlePasswordSubmit(id: string, event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const item = items.find((entry) => entry.id === id);
    const updatePassword = passwordUpdatesRef.current.get(id);
    if (!item || !updatePassword || !item.passwordInput) return;

    passwordAttemptsRef.current.set(id, item.passwordInput);
    passwordUpdatesRef.current.delete(id);
    updateItem(id, { passwordPromptOpen: false, passwordError: "", passwordInput: "" });
    updatePassword(item.passwordInput);
  }

  async function processOne(item: WatermarkFile, config: WatermarkConfig) {
    if (!item.pdf) {
      updateItem(item.id, {
        status: "error",
        error: "Wait for the PDF to finish loading.",
        outputBlob: null,
      });
      return;
    }

    updateItem(item.id, {
      status: "processing",
      error: "",
      success: "",
      outputBlob: null,
    });

    let stage = "reading the source PDF";
    try {
      stage = "creating the watermarked PDF";
      const result = await createWatermarkedPdf(
        item.file,
        item.acceptedPassword,
        config,
        item.pdf.numPages,
      );

      stage = "preparing the result";
      const outputBuffer = result.bytes.buffer.slice(
        result.bytes.byteOffset,
        result.bytes.byteOffset + result.bytes.byteLength,
      ) as ArrayBuffer;

      const outputBlob = new Blob([outputBuffer], { type: "application/pdf" });

      updateItem(item.id, {
        status: "done",
        success: `Watermark added to ${result.pageTotal} page(s).`,
        error: "",
        outputBlob,
      });
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Unknown error";
      updateItem(item.id, {
        status: "error",
        error: `Unable to complete while ${stage}: ${message}`,
        success: "",
        outputBlob: null,
      });
    }
  }

  function downloadProcessedFile(item: WatermarkFile) {
    if (!item.outputBlob) return;

    const url = URL.createObjectURL(item.outputBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${item.file.name.replace(/\.pdf$/i, "")}-watermarked.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  async function downloadAllProcessed() {
    const successfulItems = items.filter((item) => item.outputBlob);
    if (!successfulItems.length || zipBusy) return;

    setZipBusy(true);
    setZipError("");

    try {
      const zip = new JSZip();
      const usedNames = new Set<string>();

      for (const item of successfulItems) {
        if (!item.outputBlob) continue;

        const stem = item.file.name.replace(/\.pdf$/i, "");
        const baseName = `${stem}-watermarked.pdf`;
        let fileName = baseName;
        let suffix = 2;

        while (usedNames.has(fileName.toLowerCase())) {
          fileName = `${stem}-watermarked (${suffix++}).pdf`;
        }

        usedNames.add(fileName.toLowerCase());
        zip.file(fileName, item.outputBlob);
      }

      const zipBlob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(zipBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "watermarked-pdfs.zip";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Unknown error";
      setZipError(`Unable to create ZIP: ${message}`);
    } finally {
      setZipBusy(false);
    }
  }

  async function runProcessing() {
    if (processingRef.current || !items.length) return;

    const targets = processingScope === "single"
      ? items.filter((item) => item.id === activeId)
      : items;

    if (!targets.length) return;

    if (settingsMode === "shared" && !sharedConfig.text.trim()) {
      setUploadError("Please enter watermark text.");
      return;
    }

    if (settingsMode === "individual" && targets.some((item) => !item.config.text.trim())) {
      setUploadError("Enter watermark text for every PDF you want to process.");
      return;
    }

    if (targets.some((item) => !item.pdf)) {
      setUploadError("Wait for all selected PDF files to finish loading and unlocking.");
      return;
    }

    processingRef.current = true;
    setBusy(true);
    setUploadError("");

    try {
      for (const item of targets) {
        const config = settingsMode === "shared" ? sharedConfig : item.config;
        await processOne(item, config);
      }
    } finally {
      processingRef.current = false;
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!activeItem?.pdf || !canvasRef.current) return;

    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    async function renderPreview() {
      try {
        setPreviewError("");
        const page = await activeItem!.pdf!.getPage(activeItem!.pageNumber);
        if (cancelled || !canvasRef.current) return;

        const viewport = page.getViewport({ scale: 0.82 });
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Unable to create the PDF preview.");

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        renderTask = page.render({ canvas, canvasContext: context, viewport });
        await renderTask.promise;
        page.cleanup();
      } catch (caught) {
        if (!cancelled &&
          (!(caught instanceof Error) || caught.name !== "RenderingCancelledException")) {
          setPreviewError(caught instanceof Error ? caught.message : "Unable to render this PDF page.");
        }
      }
    }

    void renderPreview();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [activeItem?.pdf, activeItem?.pageNumber]);

  const anchor = getAnchor(
    activeConfig.position,
    activeConfig.customX,
    activeConfig.customY,
  );

  const overlayTransform = `translate(${
    anchor.horizontal === "left" ? "0" : anchor.horizontal === "right" ? "-100%" : "-50%"
  }, ${
    anchor.vertical === "top" ? "0" : anchor.vertical === "bottom" ? "-100%" : "-50%"
  }) rotate(${activeConfig.rotation}deg)`;



return (
  <main style={{ width: "100%", maxWidth: 1200, margin: "0 auto", padding: "24px 16px 48px", boxSizing: "border-box", color: "var(--ff-text, #111)" }}>
    {items.length === 0 && (
      <div className="circle-crop-empty-state">
        <div className="tool-page-header">{header}</div>

        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={handleFileChange}
          onFilesDrop={addFiles}
          accept=".pdf,application/pdf"
          multiple
          emptyState
          instructionText={t("watermarkPdf.uploadInstruction")}
          triggerLabel={t("watermarkPdf.uploadButton")}
          showTrigger
          wrapperClassName="compress-pdf-upload-area clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
        />
      </div>
    )}

    {items.length > 0 && (
      <>
        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={handleFileChange}
          onFilesDrop={addFiles}
          accept=".pdf,application/pdf"
          multiple
          showTrigger={false}
          showHelper={false} wrapperClassName="ff-global-upload-frame"
        />

        <section style={{ ...cardStyle, marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 18 }}>{t("watermarkPdf.pdfFiles")}</h2>
              <p style={{ margin: "4px 0 0", color: "var(--ff-text-muted, #666)", fontSize: 13 }}>
                {t("watermarkPdf.filesAdded", { count: items.length })}
              </p>
            </div>
            <button type="button" style={secondaryButtonStyle} onClick={() => inputRef.current?.click()} disabled={busy}>
              {t("watermarkPdf.addMorePdfs")}
            </button>
          </div>

          <div style={{ display: "grid", gap: 8 }}>
            {items.map((item, index) => (
              <div
                key={item.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr) auto auto",
                  alignItems: "center",
                  gap: 10,
                  padding: 11,
                  border: `1px solid ${item.id === activeId ? "var(--ff-primary, #2563eb)" : "var(--ff-border, #e1e5eb)"}`,
                  background: item.id === activeId ? "var(--ff-surface-soft, #f6f9fe)" : "var(--ff-surface, #fff)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  style={{ border: 0, padding: 0, background: "transparent", color: "inherit", textAlign: "left", minWidth: 0, cursor: "pointer" }}
                >
                  <strong style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 14 }}>
                    {index + 1}. <UploadedFileName value={item.file.name} focusable={false} />
                  </strong>
                  <span style={{ display: "block", marginTop: 4, fontSize: 12, color: "var(--ff-text-muted, #666)" }}>
                    {(item.file.size / 1024 / 1024).toFixed(2)} MB ֲ· {item.pdf
                      ? t("watermarkPdf.pageCount", { count: item.pdf.numPages })
                      : item.loading
                        ? t("watermarkPdf.statusLoading")
                        : item.status}
                  </span>
                </button>
                <span style={{ fontSize: 12, color: item.status === "error" ? "#b42318" : "var(--ff-text-muted, #666)" }}>
                  {item.loading
                    ? t("watermarkPdf.statusLoading")
                    : item.status === "processing"
                      ? t("watermarkPdf.statusProcessing")
                      : item.status === "done"
                        ? t("watermarkPdf.statusReady")
                        : item.status === "error"
                          ? t("watermarkPdf.statusError")
                          : item.pdf
                            ? t("watermarkPdf.statusLoaded")
                            : ""}
                </span>
                <button type="button" style={secondaryButtonStyle} onClick={() => removeFile(item.id)} disabled={busy} aria-label={t("watermarkPdf.removeFileAria", { name: item.file.name })}>
                  {t("common.delete")}
                </button>
              </div>
            ))}
          </div>

          {uploadError && <p role="alert" style={{ color: "#b42318", margin: "12px 0 0", fontSize: 13 }}>{uploadError}</p>}
        </section>

        {items.filter((item) => item.passwordPromptOpen).map((item) => (
          <form
            key={`password-${item.id}`}
            onSubmit={(event) => handlePasswordSubmit(item.id, event)}
            style={{ ...cardStyle, marginBottom: 16, display: "grid", gap: 10 }}
          >
            <strong>{t("watermarkPdf.unlockTitle", { name: item.file.name })}</strong>
            <p style={{ margin: 0, fontSize: 13, color: "var(--ff-text-muted, #666)" }}>
              {t("watermarkPdf.passwordProtected")}
            </p>
            <input
              type="password"
              autoComplete="current-password"
              value={item.passwordInput}
              onChange={(event) => updateItem(item.id, { passwordInput: event.target.value })}
              placeholder={t("watermarkPdf.enterPdfPassword")}
              style={fieldStyle}
            />
            {item.passwordError && <p role="alert" style={{ color: "#b42318", margin: 0 }}>{item.passwordError}</p>}
            <div>
              <button type="submit" style={primaryButtonStyle}>{t("tools.unlock-pdf.name")}</button>
            </div>
          </form>
        ))}

        {activeItem && (
          <>
            <div className="watermark-pdf-layout" style={{ display: "grid", gridTemplateColumns: "minmax(300px, 0.85fr) minmax(0, 1.15fr)", gap: 16, alignItems: "start" }}>
              <section style={{ display: "grid", gap: 12, minWidth: 0 }}>
                <div style={cardStyle}>
                  <h2 style={{ margin: "0 0 12px", fontSize: 18 }}>{t("watermarkPdf.settingsTitle")}</h2>

                  <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
                    {t("watermarkPdf.settingsMode")}
                    <select
                      value={settingsMode}
                      onChange={(event) => changeSettingsMode(event.target.value as SettingsMode)}
                      style={fieldStyle}
                    >
                      <option value="shared">{t("watermarkPdf.sharedSettings")}</option>
                      <option value="individual">{t("watermarkPdf.individualSettings")}</option>
                    </select>
                  </label>

                  <button
                    type="button"
                    style={{ ...secondaryButtonStyle, width: "100%", marginTop: 10 }}
                    onClick={copySettingsToAll}
                  >
                    {t("watermarkPdf.copySettingsToAll")}
                  </button>

                  <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
                    <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
                      {t("watermarkPdf.watermarkTemplate")}
                      <select
                        value={activeConfig.template}
                        onChange={(event) => {
                          const template = event.target.value as WatermarkTemplate;
                          updateActiveConfig({
                            template,
                            ...(template !== "custom" ? { text: template } : {}),
                          });
                        }}
                        style={fieldStyle}
                      >
                        <option value="CONFIDENTIAL">CONFIDENTIAL</option>
                        <option value="DRAFT">DRAFT</option>
                        <option value="APPROVED">APPROVED</option>
                        <option value="custom">{t("watermarkPdf.custom")}</option>
                      </select>
                    </label>

                    <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
                      {t("watermarkPdf.watermarkText")}
                      <input
                        type="text"
                        maxLength={120}
                        value={activeConfig.text}
                        onChange={(event) => updateActiveConfig({ text: event.target.value, template: "custom" })}
                        placeholder={t("watermarkPdf.watermarkTextPlaceholder")}
                        style={fieldStyle}
                      />
                    </label>

                    <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
                      {t("imageCollage.position")}
                      <select
                        value={activeConfig.position}
                        onChange={(event) => {
                          const position = event.target.value as WatermarkPosition;
                          updateActiveConfig({
                            position,
                            ...(position === "diagonal" ? { rotation: -35 } : {}),
                          });
                        }}
                        style={fieldStyle}
                      >
                        <option value="top-left">{t("watermarkPdf.topLeft")}</option>
                        <option value="top-center">{t("watermarkPdf.topCenter")}</option>
                        <option value="top-right">{t("watermarkPdf.topRight")}</option>
                        <option value="middle-left">{t("watermarkPdf.middleLeft")}</option>
                        <option value="center">{t("watermarkPdf.center")}</option>
                        <option value="middle-right">{t("watermarkPdf.middleRight")}</option>
                        <option value="bottom-left">{t("watermarkPdf.bottomLeft")}</option>
                        <option value="bottom-center">{t("watermarkPdf.bottomCenter")}</option>
                        <option value="bottom-right">{t("watermarkPdf.bottomRight")}</option>
                        <option value="diagonal">{t("watermarkPdf.diagonal")}</option>
                        <option value="custom">{t("watermarkPdf.customPosition")}</option>
                      </select>
                    </label>

                    {activeConfig.position === "custom" && (
                      <>
                        <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
                          {t("watermarkPdf.horizontalPosition")}: {activeConfig.customX}%
                          <input
                            type="range"
                            min="8"
                            max="92"
                            value={activeConfig.customX}
                            onChange={(event) => updateActiveConfig({ customX: Number(event.target.value) })}
                          />
                        </label>
                        <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
                          {t("watermarkPdf.verticalPosition")}: {activeConfig.customY}%
                          <input
                            type="range"
                            min="8"
                            max="92"
                            value={activeConfig.customY}
                            onChange={(event) => updateActiveConfig({ customY: Number(event.target.value) })}
                          />
                        </label>
                      </>
                    )}

                    <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
                      {t("watermarkPdf.fontSize")}: {activeConfig.fontSize}px
                      <input
                        type="range"
                        min="12"
                        max="120"
                        step="1"
                        value={activeConfig.fontSize}
                        onChange={(event) => updateActiveConfig({ fontSize: Number(event.target.value) })}
                      />
                    </label>

                    <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
                      {t("watermarkPdf.opacity")}: {Math.round(activeConfig.opacity * 100)}%
                      <input
                        type="range"
                        min="0.05"
                        max="1"
                        step="0.01"
                        value={activeConfig.opacity}
                        onChange={(event) => updateActiveConfig({ opacity: Number(event.target.value) })}
                      />
                    </label>

                    <label style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 12, fontSize: 13, fontWeight: 600 }}>
                      {t("watermarkPdf.watermarkColor")}
                      <input
                        type="color"
                        value={activeConfig.color}
                        onChange={(event) => updateActiveConfig({ color: event.target.value })}
                        aria-label={t("watermarkPdf.watermarkColor")}
                        style={{ width: 54, height: 36, padding: 2, border: "1px solid var(--ff-border, #d1d5db)", background: "transparent" }}
                      />
                    </label>

                    <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
                      {t("watermarkPdf.rotation")}: {activeConfig.rotation}ֲ°
                      <input
                        type="range"
                        min="-180"
                        max="180"
                        step="1"
                        value={activeConfig.rotation}
                        onChange={(event) => updateActiveConfig({ rotation: Number(event.target.value) })}
                      />
                    </label>

                    <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
                      {t("watermarkPdf.pageSelection")}
                      <select
                        value={activeConfig.pageSelectionMode}
                        onChange={(event) => updateActiveConfig({ pageSelectionMode: event.target.value as PageSelectionMode })}
                        style={fieldStyle}
                      >
                        <option value="all">{t("cropPdf.allPages")}</option>
                        <option value="range">{t("watermarkPdf.pageRange")}</option>
                        <option value="selected">{t("watermarkPdf.selectedPages")}</option>
                        <option value="odd">{t("watermarkPdf.oddPages")}</option>
                        <option value="even">{t("watermarkPdf.evenPages")}</option>
                      </select>
                    </label>

                    {(activeConfig.pageSelectionMode === "range" || activeConfig.pageSelectionMode === "selected") && (
                      <input
                        type="text"
                        value={activeConfig.pageSelectionExpression}
                        onChange={(event) => updateActiveConfig({ pageSelectionExpression: event.target.value })}
                        placeholder={activeConfig.pageSelectionMode === "range"
                          ? t("watermarkPdf.exampleRange")
                          : t("watermarkPdf.examplePages")}
                        aria-label={t("watermarkPdf.pageNumbersAria")}
                        style={fieldStyle}
                      />
                    )}

                    {activeItem.pdf && (
                      <p style={{ margin: 0, fontSize: 12, color: pageSelection.error ? "#b42318" : "var(--ff-text-muted, #666)" }}>
                        {pageSelection.error || t("watermarkPdf.pagesSelected", { count: pageSelection.pages.length })}
                      </p>
                    )}
                  </div>
                </div>

                <div style={cardStyle}>
                  <h3 style={{ margin: "0 0 10px", fontSize: 16 }}>{t("watermarkPdf.processingTitle")}</h3>

                  <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
                    {t("watermarkPdf.applyWatermarkTo")}
                    <select
                      value={processingScope}
                      onChange={(event) => setProcessingScope(event.target.value as ProcessingScope)}
                      style={fieldStyle}
                    >
                      <option value="all">{t("watermarkPdf.allPdfFiles")}</option>
                      <option value="single">{t("watermarkPdf.selectedPdfOnly")}</option>
                    </select>
                  </label>

                  <p style={{ fontSize: 12, color: "var(--ff-text-muted, #666)", lineHeight: 1.5 }}>
                    {settingsMode === "shared"
                      ? t("watermarkPdf.sharedDescription")
                      : t("watermarkPdf.individualDescription")}
                  </p>

                  <button
                    type="button"
                    style={{ ...primaryButtonStyle, width: "100%", opacity: busy ? 0.65 : 1 }}
                    disabled={busy || items.some((item) => item.loading) || !activeItem.pdf}
                    onClick={() => void runProcessing()}
                  >
                    {busy
                      ? t("watermarkPdf.processingPdfs")
                      : processingScope === "single"
                        ? t("watermarkPdf.applySelectedPdf")
                        : t("watermarkPdf.applyAllPdfs")}
                  </button>
                </div>
              </section>

              <section style={cardStyle}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 18 }}>{t("watermarkPdf.previewTitle")}</h2>
                    <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--ff-text-muted, #666)" }}>
                      {activeItem.file.name}
                    </p>
                  </div>
                  {activeItem.pdf && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <button
                        type="button"
                        style={secondaryButtonStyle}
                        onClick={() => updateItem(activeItem.id, { pageNumber: Math.max(1, activeItem.pageNumber - 1) })}
                        disabled={activeItem.pageNumber <= 1}
                      >
                        {t("watermarkPdf.previous")}
                      </button>
                      <span style={{ fontSize: 13, whiteSpace: "nowrap" }}>
                        {activeItem.pageNumber} / {activeItem.pdf.numPages}
                      </span>
                      <button
                        type="button"
                        style={secondaryButtonStyle}
                        onClick={() => updateItem(activeItem.id, { pageNumber: Math.min(activeItem.pdf!.numPages, activeItem.pageNumber + 1) })}
                        disabled={activeItem.pageNumber >= activeItem.pdf.numPages}
                      >
                        {t("watermarkPdf.next")}
                      </button>
                    </div>
                  )}
                </div>

                {activeItem.loading && <p>{t("watermarkPdf.loadingPdfPreview")}</p>}
                {!activeItem.loading && !activeItem.pdf && (
                  <p style={{ color: "#b42318" }}>{activeItem.error || t("watermarkPdf.previewUnavailable")}</p>
                )}

                {activeItem.pdf && (
                  <div style={{ overflow: "auto", maxHeight: 650, background: "var(--ff-surface-soft, #f6f9fe)", padding: 12, display: "flex", justifyContent: "center" }}>
                    <div style={{ position: "relative", width: "fit-content", maxWidth: "100%", lineHeight: 0, boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}>
                      <canvas ref={canvasRef} style={{ display: "block", maxWidth: "100%", height: "auto" }} />
                      {activeConfig.text.trim() && isCurrentPageSelected && (
                        <div aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
                          <span
                            dir="auto"
                            style={{
                              position: "absolute",
                              left: `${anchor.x * 100}%`,
                              top: `${anchor.y * 100}%`,
                              transform: overlayTransform,
                              transformOrigin: "center",
                              fontSize: `clamp(10px, ${activeConfig.fontSize * 0.82}px, 120px)`,
                              fontWeight: 700,
                              color: activeConfig.color,
                              opacity: activeConfig.opacity,
                              whiteSpace: "nowrap",
                              lineHeight: 1,
                              maxWidth: "90%",
                            }}
                          >
                            {activeConfig.text}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
                {previewError && <p role="alert" style={{ color: "#b42318", fontSize: 13 }}>{previewError}</p>}
                {activeItem.previewError && <p role="alert" style={{ color: "#b42318" }}>{activeItem.previewError}</p>}
              </section>
            </div>

            <section style={{ ...cardStyle, marginTop: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
                <h2 style={{ margin: 0, fontSize: 18 }}>{t("watermarkPdf.resultsTitle")}</h2>
                {items.some((item) => item.outputBlob) && (
                  <button
                    type="button"
                    onClick={() => void downloadAllProcessed()}
                    disabled={zipBusy || busy}
                    style={{
                      padding: "9px 14px",
                      border: "1px solid #2563eb",
                      background: "#2563eb",
                      color: "#fff",
                      cursor: zipBusy || busy ? "not-allowed" : "pointer",
                      opacity: zipBusy || busy ? 0.65 : 1,
                    }}
                  >
                    {zipBusy ? t("watermarkPdf.preparingZip") : t("watermarkPdf.downloadAllZip")}
                  </button>
                )}
              </div>

              {zipError && (
                <p role="alert" style={{ margin: "0 0 10px", color: "#b42318", fontSize: 13 }}>
                  {zipError}
                </p>
              )}

              <div style={{ display: "grid", gap: 8 }}>
                {items.map((item) => (
                  <div
                    key={`result-${item.id}`}
                    style={{
                      padding: 12,
                      border: "1px solid var(--ff-border, #e1e5eb)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ minWidth: 0, flex: "1 1 220px" }}>
                      <strong style={{ display: "block", fontSize: 13, overflowWrap: "anywhere" }}>
                        {item.file.name}
                      </strong>
                      {item.status === "processing" && (
                        <p style={{ margin: "6px 0 0", fontSize: 13 }}>{t("watermarkPdf.addingWatermark")}</p>
                      )}
                      {item.success && (
                        <p role="status" style={{ margin: "6px 0 0", color: "#166534", fontSize: 13 }}>
                          {item.success}
                        </p>
                      )}
                      {item.error && (
                        <p role="alert" style={{ margin: "6px 0 0", color: "#b42318", fontSize: 13 }}>
                          {item.error}
                        </p>
                      )}
                    </div>

                    {item.outputBlob && (
                      <button
                        type="button"
                        onClick={() => downloadProcessedFile(item)}
                        style={{
                          padding: "8px 12px",
                          border: "1px solid #2563eb",
                          background: "#2563eb",
                          color: "#fff",
                          cursor: "pointer",
                          flexShrink: 0,
                        }}
                      >
                        {t("common.downloadPdf")}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </>
    )}

    {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/watermark-pdf-illustration.png"
            alt="Add a watermark across the pages of a PDF document"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
    <RelatedToolsSection items={relatedTools} />
  </main>
);

}