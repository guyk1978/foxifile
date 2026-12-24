
"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import { getImageSourceBlob } from "./imageFileDecoder";
import UploadedFileName from "@/components/UploadedFileName";
import JSZip from "jszip";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import styles from "./HeicToJpgWorkspace.module.css";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

type HeicItem = {
  id: string;
  file: File;
  previewUrl: string;
  outputUrl: string;
  dimensions: string;
  quality: number;
  isConverting: boolean;
  outputSize: number | null;
  status: "pending" | "done" | "error";
  error: string;
  message: string;
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getBaseName(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, "");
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

export default function HeicToJpgWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "heic-to-jpg");
  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const initialInputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<HeicItem[]>([]);
  const [globalError, setGlobalError] = useState("");
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [isBatchBusy, setIsBatchBusy] = useState(false);
  const [isZipBusy, setIsZipBusy] = useState(false);
  const objectUrlsRef = useRef<Set<string>>(new Set());

  // ׳”׳’׳ ׳” ׳¢׳ ׳©׳׳™׳₪׳× ׳”׳›׳׳™׳ ׳›׳ ׳©׳×׳—׳–׳™׳¨ ׳×׳׳™׳“ ׳׳¢׳¨׳ ׳×׳§׳™׳ ׳•׳׳ ׳×׳§׳¨׳¡
  const relatedTools = getRelatedTools("heic-to-jpg", "image", 12) ?? [];

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current.clear();
    };
  }, []);

  function createTrackedObjectUrl(blob: Blob): string {
    const url = URL.createObjectURL(blob);
    objectUrlsRef.current.add(url);
    return url;
  }

  function revokeTrackedObjectUrl(url: string) {
    if (!url) return;
    URL.revokeObjectURL(url);
    objectUrlsRef.current.delete(url);
  }

  async function processFiles(fileList: FileList | File[]) {
    setGlobalError("");

    const selectedFiles = Array.from(fileList);

    const validFiles = selectedFiles.filter((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
      const isHeicExtension = extension === "heic" || extension === "heif";
      const isHeicMime = /^image\/hei[cf](?:-sequence)?$/i.test(file.type);

      return isHeicExtension || isHeicMime;
    });

    if (validFiles.length === 0) {
      setGlobalError(t("heicToJpg.invalidFiles"));
      return;
    }

    for (const file of validFiles) {
      try {
        const previewBlob = await getImageSourceBlob(file);
        const bitmap = await createImageBitmap(previewBlob);
        const dimensions = `${bitmap.width} ֳ— ${bitmap.height}`;
        bitmap.close();

        const newItem: HeicItem = {
          id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          file,
          previewUrl: createTrackedObjectUrl(previewBlob),
          outputUrl: "",
          dimensions,
          quality: 90,
          isConverting: false,
          outputSize: null,
          status: "pending",
          error: "",
          message: "",
        };

        setItems((current) => [...current, newItem]);
      } catch (err) {
        // ׳”׳×׳¢׳׳׳•׳× ׳׳§׳‘׳¦׳™׳ ׳₪׳’׳•׳׳™׳
      }
    }
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files) {
      await processFiles(event.target.files);
    }

    event.target.value = "";
  }

  function updateItem(id: string, update: Partial<HeicItem>) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...update } : item))
    );
  }

  async function convertSingle(id: string) {
    const target = items.find((item) => item.id === id);
    if (!target || target.isConverting) return;

    updateItem(id, { isConverting: true, error: "", message: "" });

    try {
      const { isHeic, heicTo } = await import("heic-to/next");

      if (!(await isHeic(target.file))) {
        throw new Error("HEIC_INVALID_FILE");
      }

      const jpgBlob = await heicTo({
        blob: target.file,
        type: "image/jpeg",
        quality: target.quality / 100,
      });

      if (!jpgBlob.size) {
        throw new Error("JPG_CREATION_FAILED");
      }

      if (target.outputUrl) {
        revokeTrackedObjectUrl(target.outputUrl);
      }

      updateItem(id, {
        outputUrl: createTrackedObjectUrl(jpgBlob),
        outputSize: jpgBlob.size,
        status: "done",
        message: t("heicToJpg.jpgReady"),
        isConverting: false,
      });
    } catch (err) {
      let errorMessage = t("heicToJpg.conversionFailed");

      if (err instanceof Error) {
        if (err.message === "HEIC_INVALID_FILE") {
          errorMessage = t("heicToJpg.invalidFile");
        } else if (err.message === "JPG_CREATION_FAILED") {
          errorMessage = t("heicToJpg.jpgCreationFailed");
        }
      }

      updateItem(id, {
        status: "error",
        error: errorMessage,
        isConverting: false,
      });
    }
  }

  async function convertAll() {
    if (isBatchBusy) return;

    setIsBatchBusy(true);

    const pending = items.filter((item) => item.status !== "done");

    for (const item of pending) {
      await convertSingle(item.id);
    }

    setIsBatchBusy(false);
  }

  async function downloadAllZip() {
    const completed = items.filter(
      (item) => item.status === "done" && item.outputUrl
    );

    if (completed.length === 0) return;

    setIsZipBusy(true);

    try {
      const zip = new JSZip();

      for (const item of completed) {
        const response = await fetch(item.outputUrl);
        const blob = await response.blob();
        zip.file(`${getBaseName(item.file.name)}.jpg`, blob);
      }

      const archive = await zip.generateAsync({ type: "blob" });
      downloadBlob(archive, "foxifile-converted-jpgs.zip");
    } finally {
      setIsZipBusy(false);
    }
  }

  function removeItem(id: string) {
    const removed = items.find((item) => item.id === id);

    if (removed) {
      revokeTrackedObjectUrl(removed.previewUrl);
      revokeTrackedObjectUrl(removed.outputUrl);
    }

    setItems((current) => current.filter((item) => item.id !== id));
  }

  const completedCount = items.filter((item) => item.status === "done").length;
  const isBusy =
    isBatchBusy || isZipBusy || items.some((item) => item.isConverting);

  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => {
      if (!isBusy) fileInputRef.current?.click();
    });

    return () => setOpenFilePicker(null);
  }, [isBusy, setOpenFilePicker]);

  return (
    <main className={styles.page}>
      <section
        className={`tool-workspace heic-to-jpg-workspace ${styles.workspace}`}
        aria-label={t("heicToJpg.workspaceLabel")}
        style={{
          width: "100%",
          maxWidth: "100%",
          padding: "1.5rem 1rem",
          boxSizing: "border-box",
        }}
      >
        {items.length === 0 && (
          <div className="circle-crop-empty-state">
            <div className="tool-page-header">{header}</div>

            <GlobalToolUploadArea
              inputRef={initialInputRef}
              onChange={handleFileChange}
              onFilesDrop={(files) => void processFiles(files)}
              disabled={isBusy}
              accept=".heic,.heif,image/heic,image/heif"
              multiple
              emptyState
              instructionText={t("heicToJpg.uploadInstruction")}
              triggerLabel={t("heicToJpg.uploadTrigger")}
              helperText={t("upload.privacy")}
              showTrigger
              wrapperClassName="compress-image-upload-area clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
            />
          </div>
        )}

        <GlobalToolUploadArea
          inputRef={fileInputRef}
          onChange={handleFileChange}
          onFilesDrop={(files) => void processFiles(files)}
          disabled={isBusy}
          accept=".heic,.heif,image/heic,image/heif"
          multiple
          showTrigger={false}
          showHelper={false}
        />

        {globalError && (
          <p className="pdf-error" role="alert">
            {globalError}
          </p>
        )}

        {/* ׳¡׳¨׳’׳ ׳ ׳™׳”׳•׳ ׳§׳‘׳•׳¦׳×׳™ ׳›׳©׳׳˜׳¢׳ ׳™׳ ׳§׳‘׳¦׳™׳ */}
        {items.length > 0 && (
          <div className={styles.batchToolbar}>
            <div className={styles.batchSummary}>
              {items.length === 1
                ? t("heicToJpg.selectedImage", { count: items.length })
                : t("heicToJpg.selectedImages", { count: items.length })}{" "}
              <span>
                {t("heicToJpg.convertedCount", { count: completedCount })}
              </span>
            </div>

            <div className={styles.batchActions}>
              <button
                type="button"
                onClick={convertAll}
                disabled={isBatchBusy}
                className={styles.secondaryButton}
              >
                {isBatchBusy
                  ? t("heicToJpg.converting")
                  : t("heicToJpg.convertAll")}
              </button>

              <button
                type="button"
                onClick={downloadAllZip}
                disabled={isZipBusy || completedCount === 0}
                className={styles.primaryButton}
              >
                {isZipBusy
                  ? t("heicToJpg.creatingZip")
                  : t("heicToJpg.downloadAllZip")}
              </button>
            </div>
          </div>
        )}

        {/* ׳¨׳©׳™׳׳× ׳›׳¨׳˜׳™׳¡׳™ ׳”׳§׳‘׳¦׳™׳ */}
        <div className={styles.fileList}>
          {items.map((item) => (
            <div key={item.id} className={styles.fileCard}>
              <div className={styles.cardHeader}>
                <div className={styles.fileIdentity}>
                  {item.previewUrl && (
                    <div className={styles.previewFrame}>
                      <img
                        src={item.previewUrl}
                        alt=""
                        className={styles.previewImage}
                      />
                    </div>
                  )}

                  <div>
                    <h4 className={styles.fileName}>
                      <UploadedFileName
                        value={item.file.name}
                        focusable={false}
                      />
                    </h4>

                    <span className={styles.fileDetails}>
                      {item.dimensions} ֲ· {formatBytes(item.file.size)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className={styles.removeButton}
                  aria-label={t("heicToJpg.removeImageAria")}
                >
                  {t("heicToJpg.remove")}
                </button>
              </div>

              <div className={styles.qualityRow}>
                <div className={styles.qualityControl}>
                  <label
                    htmlFor={`quality-${item.id}`}
                    className={styles.qualityLabel}
                  >
                    {t("heicToJpg.jpgQuality")} {item.quality}%
                  </label>

                  <input
                    id={`quality-${item.id}`}
                    type="range"
                    min="40"
                    max="100"
                    step="5"
                    value={item.quality}
                    disabled={item.isConverting}
                    onChange={(e) =>
                      updateItem(item.id, {
                        quality: Number(e.target.value),
                      })
                    }
                    className={styles.qualitySlider}
                  />
                </div>

                <div className={styles.fileActions}>
                  {item.status !== "done" ? (
                    <button
                      type="button"
                      onClick={() => convertSingle(item.id)}
                      disabled={item.isConverting}
                      className={styles.primaryButton}
                    >
                      {item.isConverting
                        ? t("heicToJpg.converting")
                        : t("heicToJpg.convertToJpg")}
                    </button>
                  ) : (
                    <a
                      href={item.outputUrl}
                      download={`${getBaseName(item.file.name)}.jpg`}
                      className={styles.downloadButton}
                    >
                      {t("heicToJpg.downloadJpg", {
                        size: item.outputSize
                          ? formatBytes(item.outputSize)
                          : "",
                      })}
                    </a>
                  )}
                </div>
              </div>

              {item.error && (
                <p
                  className={`${styles.statusMessage} ${styles.errorMessage}`}
                  role="alert"
                >
                  {item.error}
                </p>
              )}

              {item.message && item.status === "done" && (
                <p
                  className={`${styles.statusMessage} ${styles.successMessage}`}
                  role="status"
                >
                  {item.message}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ׳׳–׳•׳¨ ׳›׳׳™׳ ׳ ׳•׳¡׳₪׳™׳ ׳׳•׳˜׳•׳׳˜׳™ ׳‘׳×׳—׳×׳™׳× ׳”׳¢׳׳•׳“ */}
      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/heic-to-jpg-illustration.png"
            alt="Convert an HEIC image into a JPG image format"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />

      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}
