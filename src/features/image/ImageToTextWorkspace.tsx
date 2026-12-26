"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import { getImageSourceBlob } from "./imageFileDecoder";
import { recognizeImageText } from "./imageOcr";
import JSZip from "jszip";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import styles from "./ImageToTextWorkspace.module.css";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";


const LANGUAGES = [
  { code: "eng", label: "English" },
  { code: "heb", label: "Hebrew" },
  { code: "ara", label: "Arabic" },
  { code: "spa", label: "Spanish" },
  { code: "fra", label: "French" },
  { code: "deu", label: "German" },
  { code: "ita", label: "Italian" },
  { code: "por", label: "Portuguese" },
  { code: "rus", label: "Russian" },
  { code: "chi_sim", label: "Chinese (Simplified)" },
  { code: "jpn", label: "Japanese" },
] as const;

const MAX_FILE_SIZE = 40 * 1024 * 1024;
const MAX_IMAGE_PIXELS = 100_000_000;
const MAX_OCR_PIXELS = 16_000_000;
const MAX_OCR_DIMENSION = 4096;

type ImageEntry = {
  id: number;
  file: File;
  blob: Blob;
  previewUrl: string;
  width: number;
  height: number;
  result?: string;
};

function isSupportedImage(file: File): boolean {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  return [
    "jpg",
    "jpeg",
    "png",
    "webp",
    "bmp",
    "heic",
    "heif",
  ].includes(extension);
}

function getProgressLabel(
  status: string,
  t: (key: string) => string
): string {
  if (status.includes("loading tesseract core")) {
    return t("imageToText.loadingOcrEngine");
  }
  if (status.includes("initializing tesseract")) {
    return t("imageToText.initializingOcr");
  }
  if (status.includes("loading language")) {
    return t("imageToText.loadingLanguageData");
  }
  if (status.includes("initializing api")) {
    return t("imageToText.preparingRecognition");
  }
  if (status.includes("recognizing text")) {
    return t("imageToText.recognizingText");
  }
  return t("imageToText.preparingOcr");
}

function formatNumber(value: number): string {
  return value.toLocaleString();
}

function getBaseName(filename: string): string {
  const lastDot = filename.lastIndexOf(".");
  return lastDot > 0 ? filename.slice(0, lastDot) : filename;
}

function safeFilename(filename: string): string {
  return filename
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
    .replace(/[. ]+$/g, "")
    .trim() || "image";
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function ImageToTextWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "image-to-text");
  const {
    header,
    setHasFiles,
    setOpenFilePicker,
    setOpenUploadMenu,
    uploadMenuAnchorRef,
  } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);
  const menuInputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);
  const nextIdRef = useRef(0);
  const objectUrlsRef = useRef(new Set<string>());

  const [files, setFiles] = useState<ImageEntry[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [languages, setLanguages] = useState<string[]>(["eng"]);

  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState("");
  const [progressPercent, setProgressPercent] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const relatedTools = getRelatedTools("image-to-text", "image", 12) ?? [];

  const busy = loading || processing;
  const selectedImage =
    files.find((item) => item.id === selectedId) ?? files[0] ?? null;

  useEffect(() => {
    setHasFiles(files.length > 0);
  }, [files.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    setOpenUploadMenu(() => () => openMenuRef.current?.());

    return () => {
      setOpenFilePicker(null);
      setOpenUploadMenu(null);
    };
  }, [setOpenFilePicker, setOpenUploadMenu]);

  useEffect(() => {
    return () => {
      for (const url of objectUrlsRef.current) {
        URL.revokeObjectURL(url);
      }
      objectUrlsRef.current.clear();
    };
  }, []);

  async function addFiles(selected: File[]) {
    if (busy || selected.length === 0) return;

    setError("");
    setMessage("");
    setLoading(true);

    const added: ImageEntry[] = [];
    let rejected = 0;

    try {
      for (const file of selected) {
        if (!isSupportedImage(file) || file.size > MAX_FILE_SIZE || file.size === 0) {
          rejected += 1;
          continue;
        }

        let bitmap: ImageBitmap | null = null;
        try {
          const blob = await getImageSourceBlob(file);
          bitmap = await createImageBitmap(blob);
          const pixels = bitmap.width * bitmap.height;

          if (!bitmap.width || !bitmap.height || pixels > MAX_IMAGE_PIXELS) {
            rejected += 1;
            bitmap.close();
            continue;
          }

          const previewUrl = URL.createObjectURL(blob);
          objectUrlsRef.current.add(previewUrl);

          added.push({
            id: ++nextIdRef.current,
            file,
            blob,
            previewUrl,
            width: bitmap.width,
            height: bitmap.height,
            result: "",
          });
        } catch {
          rejected += 1;
        } finally {
          bitmap?.close();
        }
      }

      if (added.length > 0) {
        setFiles((current) => [...current, ...added]);
        setSelectedId((current) => current ?? added[0].id);
      }

     if (added.length === 0 && rejected > 0) {
  setError(t("imageToText.noValidImages"));
} else if (rejected > 0) {
  setMessage(
    t("imageToText.imagesAddedWithFailures", {
      added: added.length,
      rejected,
    })
  );
} else if (added.length > 0) {
  setMessage(
    t("imageToText.imagesAddedSuccessfully", {
      count: added.length,
    })
  );
}
    } finally {
      setLoading(false);
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";
    void addFiles(selected);
  }

  

  function removeFile(id: number) {
    if (busy) return;

    const removed = files.find((item) => item.id === id);
    if (removed) {
      URL.revokeObjectURL(removed.previewUrl);
      objectUrlsRef.current.delete(removed.previewUrl);
    }

    const remaining = files.filter((item) => item.id !== id);
    setFiles(remaining);

    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? null);
    }

    setError("");
    setMessage("");
  }

  function toggleLanguage(code: string) {
    setLanguages((current) =>
      current.includes(code)
        ? current.filter((language) => language !== code)
        : [...current, code],
    );
    setError("");
    setMessage("");
  }

  async function processSingleOCR(entry: ImageEntry): Promise<string> {
    let bitmap: ImageBitmap | null = null;
    let canvas: HTMLCanvasElement | null = null;

    try {
      bitmap = await createImageBitmap(entry.blob);

      const scale = Math.min(
        1,
        MAX_OCR_DIMENSION / bitmap.width,
        MAX_OCR_DIMENSION / bitmap.height,
        Math.sqrt(MAX_OCR_PIXELS / (bitmap.width * bitmap.height)),
      );

      const width = Math.max(1, Math.round(bitmap.width * scale));
      const height = Math.max(1, Math.round(bitmap.height * scale));

      canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const context = canvas.getContext("2d", { alpha: false });
      if (!context) {
        throw new Error("IMAGE_TO_TEXT_PREPARE_FAILED");
      }

      context.fillStyle = "#FFFFFF";
      context.fillRect(0, 0, width, height);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(bitmap, 0, 0, width, height);

      const text = await recognizeImageText(
        canvas,
        languages,
        (event) => {
          setProgress(getProgressLabel(event.status, t));
          if (event.status.includes("recognizing text") && typeof event.progress === "number") {
            setProgressPercent(Math.max(0, Math.min(100, Math.round(event.progress * 100))));
          }
        },
      );

      return text.trim();
    } finally {
      bitmap?.close();
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
    }
  }

  async function handleExtractText() {
    if (files.length === 0 || busy) return;

    if (!languages.length) {
      setError(t("imageToText.selectAtLeastOneLanguage"));
      return;
    }

    setProcessing(true);
    setError("");
    setMessage("");
    setProgress(t("imageToText.preparingImage"));
    setProgressPercent(null);

    const snapshot = [...files];
    const zip = snapshot.length > 1 ? new JSZip() : null;
    const usedNames = new Set<string>();

    try {
      for (let i = 0; i < snapshot.length; i++) {
        const item = snapshot[i];
        const text = await processSingleOCR(item);

        item.result = text;

        const base = safeFilename(getBaseName(item.file.name));
        let filename = `${base}-text.txt`;
        let suffix = 2;

        while (usedNames.has(filename.toLowerCase())) {
          filename = `${base}-text-${suffix}.txt`;
          suffix += 1;
        }
        usedNames.add(filename.toLowerCase());

        const blob = new Blob([text], { type: "text/plain;charset=utf-8" });

        if (zip) {
          zip.file(filename, blob, { compression: "STORE" });
        } else {
          downloadBlob(blob, filename);
        }
      }

      setFiles([...snapshot]);

      if (zip) {
        const archive = await zip.generateAsync({ type: "blob", compression: "STORE" });
        downloadBlob(archive, "extracted-texts.zip");
      }

      setMessage(
  snapshot.length === 1
    ? t("imageToText.textExtractedAndDownloaded")
    : t("imageToText.imagesProcessedAndExported", {
        count: snapshot.length,
      }),
);

      setProgress("");
      setProgressPercent(null);
    } catch (caught) {
      setError(
  caught instanceof Error &&
    caught.message === "IMAGE_TO_TEXT_PREPARE_FAILED"
    ? t("imageToText.browserCouldNotPrepareImage")
    : t("imageToText.somethingWentWrong"),
);
      setProgress("");
      setProgressPercent(null);
    } finally {
      setProcessing(false);
    }
  }

  async function handleCopy() {
    if (!selectedImage?.result?.trim()) return;

    try {
      await navigator.clipboard.writeText(selectedImage.result);
      setMessage(t("imageToText.textCopied"));
      setError("");
    } catch {
      setError(t("imageToText.copyFailed"));
    }
  }

  function handleDownloadSingle() {
    if (!selectedImage?.result?.trim()) return;

    const blob = new Blob([selectedImage.result], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    const baseName = getBaseName(selectedImage.file.name) || "image";

    anchor.href = url;
    anchor.download = `${baseName}-text.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  





return (
  <main className={styles.page}>
    <section
      className={`${styles.workspace} tool-workspace image-to-text-workspace`}
      aria-label={t("imageToText.workspaceAriaLabel")}
    >
      <UploadSourceMenu
        inputRef={menuInputRef}
        openMenuRef={openMenuRef}
        menuAnchorRef={uploadMenuAnchorRef}
        showTrigger={false}
        showHelper={false}
        onChange={handleInputChange}
        accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp,.heic,.heif"
        multiple
        disabled={busy}
      />
      {/* ׳׳–׳•׳¨ ׳₪׳×׳™׳—׳” ג€“ ׳”׳›׳•׳×׳¨׳× ׳•׳׳–׳•׳¨ ׳”׳”׳¢׳׳׳” ׳‘׳׳•׳×׳• ׳§׳•׳ ׳˜׳™׳™׳ ׳¨ */}
      {files.length === 0 && (
        <div className="circle-crop-empty-state">
          <div className="tool-page-header">
            {header}
          </div>

          <GlobalToolUploadArea
            inputRef={inputRef}
            onChange={handleInputChange}
            onFilesDrop={(selectedFiles) => void addFiles(Array.from(selectedFiles))}
            disabled={busy}
            showTrigger
            accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp,.heic,.heif"
            multiple
            emptyState
            triggerLabel={
              loading
                ? t("imageToText.loadingImages")
                : t("imageToText.uploadImages")
            }
            instructionText={t("imageToText.dragDropImages")}
            helperText={t("imageToText.uploadHelper")}
            icon={
              <svg
                width="48"
                height="48"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="5" y="16" width="25" height="32" rx="4" stroke="#FF713D" strokeWidth="2" />
                <circle cx="12.5" cy="24" r="2.8" fill="#8CC4FF" />
                <path d="M7 43L14 33L19 38L24 30L28 37V45H7V43Z" fill="#1768C4" stroke="#8CC4FF" strokeWidth="1.2" strokeLinejoin="round" />
                <path d="M34 23H57M34 31H53M34 39H57M34 47H49" stroke="#8CC4FF" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M33 17V13H39M52 13H58V19M33 49V53H39M52 53H58V47" stroke="#FF713D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M31 10V54" stroke="#FF5722" strokeWidth="1.5" strokeDasharray="2.5 3" />
              </svg>
            }
            wrapperClassName="clean-upload-area ff-global-upload-frame"
          />
        </div>
      )}

      {/* ׳׳–׳•׳¨ ׳”׳×׳₪׳¢׳•׳ */}
      {files.length > 0 && (
        <div className={styles.editor}>
          <div className={styles.sidebar}>
            <section className={styles.filePanel}>
              <div className={styles.panelHeading}>
                <h2>{t("imageToText.images")}</h2>
                <span className={styles.count}>{files.length}</span>
              </div>

              <div className={styles.fileList}>
                {files.map((entry) => (
                  <div
                    className={`${styles.fileRow}${selectedImage?.id === entry.id ? ` ${styles.selected}` : ""}`}
                    key={entry.id}
                  >
                    <button
                      type="button"
                      className={styles.fileSelect}
                      onClick={() => setSelectedId(entry.id)}
                      disabled={busy}
                      aria-pressed={selectedImage?.id === entry.id}
                    >
                      <span className={styles.thumbnail}>
                        <img src={entry.previewUrl} alt="" />
                      </span>

                      <span className={styles.fileDetails}>
                        <strong title={entry.file.name}>
                          <UploadedFileName
                            value={entry.file.name}
                            focusable={false}
                          />
                        </strong>
                        <small>
                          {formatNumber(entry.width)} ֳ— {formatNumber(entry.height)} px
                        </small>
                      </span>
                    </button>

                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => removeFile(entry.id)}
                      disabled={busy}
                      aria-label={t("imageToText.removeFile", {
                        name: entry.file.name,
                      })}
                      title={t("imageToText.removeImage")}
                    >
                      ֳ—
                    </button>
                  </div>
                ))}
              </div>

              <p className={styles.fileHint}>
                {t("imageToText.selectImageHint")}
              </p>
            </section>

            <section className={styles.settingsPanel}>
              <div className={styles.panelHeading}>
                <h2>{t("imageToText.recognitionLanguages")}</h2>
              </div>

              <p className={styles.languageHint}>
                {t("imageToText.languageHint")}
              </p>

              <div className={styles.languageGrid}>
                {LANGUAGES.map((language) => (
                  <label className={styles.languageOption} key={language.code}>
                    <input
                      type="checkbox"
                      checked={languages.includes(language.code)}
                      onChange={() => toggleLanguage(language.code)}
                      disabled={busy}
                    />
                    <span>{language.label}</span>
                  </label>
                ))}
              </div>
            </section>
          </div>

          <div className={styles.mainPanel}>
            <section className={styles.previewPanel}>
              <div className={styles.panelHeading}>
                <h2>{t("imageToText.previewAndResult")}</h2>
                {selectedImage && (
                  <span className={styles.dimensions}>
                    {formatNumber(selectedImage.width)} ֳ— {formatNumber(selectedImage.height)} px
                  </span>
                )}
              </div>

              <div className={styles.previewStage}>
                {selectedImage && (
                  <img
                    src={selectedImage.previewUrl}
                    alt={t("imageToText.selectedImagePreview")}
                    className={styles.previewImage}
                  />
                )}
              </div>

              {selectedImage && (
                <p className={styles.previewName}>
                  <UploadedFileName
                    value={selectedImage.file.name}
                    focusable={false}
                  />
                </p>
              )}

              {progress && (
                <div
                  className={styles.progress}
                  role="status"
                  aria-live="polite"
                >
                  <div className={styles.progressHeader}>
                    <span>{progress}</span>
                    {progressPercent !== null && (
                      <span className={styles.progressPercent}>
                        {progressPercent}%
                      </span>
                    )}
                  </div>

                  {progressPercent !== null && (
                    <div className={styles.progressTrack}>
                      <div
                        className={styles.progressFill}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  )}
                </div>
              )}

              <div className={styles.resultArea}>
                <div className={styles.resultHeading}>
                  <h3>{t("imageToText.extractedText")}</h3>
                  <span>
                    {selectedImage?.result
                      ? selectedImage.result.length.toLocaleString()
                      : 0}{" "}
                    {t("imageToText.characters")}
                  </span>
                </div>

                <textarea
                  className={styles.textarea}
                  value={selectedImage?.result ?? ""}
                  onChange={(event) => {
                    if (!selectedImage) return;

                    const updated = files.map((file) =>
                      file.id === selectedImage.id
                        ? { ...file, result: event.target.value }
                        : file
                    );

                    setFiles(updated);
                  }}
                  dir="auto"
                  spellCheck={false}
                  placeholder={t("imageToText.resultPlaceholder")}
                  aria-label={t("imageToText.extractedText")}
                />
              </div>
            </section>

            <div className={styles.exportArea}>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={() => void handleExtractText()}
                disabled={busy || languages.length === 0 || files.length === 0}
              >
                {processing
                  ? t("imageToText.extractingText")
                  : files.length > 1
                    ? t("imageToText.extractTextFromImages", {
                        count: files.length,
                      })
                    : t("imageToText.extractText")}
              </button>

              {selectedImage?.result?.trim() && (
                <>
                  <button
                    type="button"
                    className={styles.secondaryButton}
                    onClick={() => void handleCopy()}
                  >
                    {t("imageToText.copyText")}
                  </button>

                  <button
                    type="button"
                    className={styles.secondaryButton}
                    onClick={handleDownloadSingle}
                  >
                    {t("imageToText.downloadTxt")}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {message && (
        <p className={styles.status} role="status">
          {message}
        </p>
      )}
    </section>

    <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/image-to-text-illustration.png"
            alt="Illustration showing text extracted from an image using OCR"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
    <RelatedToolsSection items={relatedTools} />
  </main>
);


}