"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import JSZip from "jszip";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import styles from "./PsdToPngWorkspace.module.css";

const ACCEPT = ".psd,.psb";
const MAX_FILE_SIZE = 50 * 1024 * 1024;
const MAX_PIXELS = 12_000_000;

type WorkerSuccess = {
  ok: true;
  width: number;
  height: number;
  rgba: ArrayBuffer;
};

type WorkerFailure = {
  ok: false;
  error: string;
};

type ConversionResult = {
  url: string;
  name: string;
  width: number;
  height: number;
};

type PsdFileItem = {
  id: string;
  file: File;
  result: ConversionResult | null;
  status: "ready" | "converting" | "done" | "error";
  error: string;
};

export default function PsdToPngWorkspace() {
  const { t, language } = useLocalization();
  const {
    setHasFiles,
    setOpenFilePicker,
    header,
    setOpenUploadMenu,
    uploadMenuAnchorRef
  } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);
  const menuInputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);
  const nextFileIdRef = useRef(0);
  const filesRef = useRef<PsdFileItem[]>([]);

  const [files, setFiles] = useState<PsdFileItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);
  const [error, setError] = useState("");
  const [zipError, setZipError] = useState("");

  filesRef.current = files;

  const toolContent = getToolContent(language, "psd-to-png");
  const relatedTools = getRelatedTools("psd-to-png", "image", 12);
  const completedFiles = files.filter((item) => item.result !== null);
  const pendingFiles = files.filter((item) => item.result === null);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    setOpenUploadMenu(() => () => openMenuRef.current?.());

    return () => {
      setOpenFilePicker(null);
      setOpenUploadMenu(null);
    };
  }, [setOpenFilePicker, setOpenUploadMenu]);

  useEffect(() => {
    setHasFiles(files.length > 0);
    return () => setHasFiles(false);
  }, [files.length, setHasFiles]);

  useEffect(() => {
    return () => {
      filesRef.current.forEach((item) => {
        if (item.result?.url) {
          URL.revokeObjectURL(item.result.url);
        }
      });
    };
  }, []);

  const loadFiles = useCallback((incoming: File[]) => {
    if (incoming.length === 0) return;

    const accepted: PsdFileItem[] = [];
    let firstError = "";

    for (const candidate of incoming) {
      const extension = candidate.name.toLowerCase().split(".").pop();

      if (extension !== "psd" && extension !== "psb") {
        firstError ||= t("psdToPng.unsupported");
        continue;
      }

      if (candidate.size > MAX_FILE_SIZE) {
        firstError ||= t("psdToPng.fileTooLarge");
        continue;
      }

      accepted.push({
        id: `psd-${nextFileIdRef.current++}`,
        file: candidate,
        result: null,
        status: "ready",
        error: ""
      });
    }

    if (accepted.length > 0) {
      setFiles((current) => [...current, ...accepted]);
    }

    setError(firstError);
    setZipError("");
  }, [t]);

  const handleInputChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    loadFiles(Array.from(event.target.files ?? []));
    event.target.value = "";
  }, [loadFiles]);

  const convertOne = useCallback(async (item: PsdFileItem) => {
    setFiles((current) =>
      current.map((entry) =>
        entry.id === item.id
          ? { ...entry, status: "converting", error: "" }
          : entry
      )
    );

    let worker: Worker | null = null;

    try {
      const buffer = await item.file.arrayBuffer();

      worker = new Worker(
        new URL("./psd-to-png.worker.ts", import.meta.url),
        { type: "module" }
      );

      const response = await new Promise<WorkerSuccess>((resolve, reject) => {
        if (!worker) {
          reject(new Error("worker"));
          return;
        }

        worker.onmessage = (event: MessageEvent<WorkerSuccess | WorkerFailure>) => {
          const data = event.data;

          if (!data.ok) {
            reject(new Error(data.error));
            return;
          }

          resolve(data);
        };

        worker.onerror = () => reject(new Error("worker"));
        worker.postMessage({ buffer }, [buffer]);
      });

      const pixelCount = response.width * response.height;

      if (
        !Number.isSafeInteger(pixelCount) ||
        pixelCount <= 0 ||
        pixelCount > MAX_PIXELS ||
        response.rgba.byteLength !== pixelCount * 4
      ) {
        throw new Error("imageTooLarge");
      }

      const canvas = document.createElement("canvas");
      canvas.width = response.width;
      canvas.height = response.height;

      const context = canvas.getContext("2d");
      if (!context) throw new Error("canvas");

      const pixels = new Uint8ClampedArray(response.rgba);

      context.putImageData(
        new ImageData(pixels, response.width, response.height),
        0,
        0
      );

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((value) => {
          if (value) resolve(value);
          else reject(new Error("canvas"));
        }, "image/png");
      });

      const baseName = item.file.name.replace(/\.(psd|psb)$/i, "");
      const result: ConversionResult = {
        url: URL.createObjectURL(blob),
        name: `${baseName || "image"}.png`,
        width: response.width,
        height: response.height
      };

      setFiles((current) =>
        current.map((entry) => {
          if (entry.id !== item.id) return entry;

          if (entry.result?.url) {
            URL.revokeObjectURL(entry.result.url);
          }

          return {
            ...entry,
            result,
            status: "done",
            error: ""
          };
        })
      );
    } catch (caught) {
      const code = caught instanceof Error ? caught.message : "conversion";
      const knownErrors = [
        "unsupported",
        "depthUnsupported",
        "colorUnsupported",
        "noComposite",
        "imageTooLarge"
      ];

      const message = knownErrors.includes(code)
        ? t(`psdToPng.${code}`)
        : t("psdToPng.conversionError");

      setFiles((current) =>
        current.map((entry) =>
          entry.id === item.id
            ? { ...entry, status: "error", error: message }
            : entry
        )
      );
    } finally {
      worker?.terminate();
    }
  }, [t]);

  const convertFile = useCallback(async (id: string) => {
    if (busy) return;

    const item = files.find((entry) => entry.id === id);
    if (!item || item.result) return;

    setBusy(true);

    try {
      await convertOne(item);
    } finally {
      setBusy(false);
    }
  }, [busy, files, convertOne]);

  const convertAll = useCallback(async () => {
    if (busy || pendingFiles.length === 0) return;

    setBusy(true);

    try {
      for (const item of pendingFiles) {
        await convertOne(item);
      }
    } finally {
      setBusy(false);
    }
  }, [busy, pendingFiles, convertOne]);

  const download = useCallback((result: ConversionResult) => {
    const link = document.createElement("a");
    link.href = result.url;
    link.download = result.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, []);

  const downloadAll = useCallback(async () => {
    if (zipBusy || completedFiles.length === 0) return;

    setZipBusy(true);
    setZipError("");

    try {
      const zip = new JSZip();
      const usedNames = new Map<string, number>();

      for (const item of completedFiles) {
        if (!item.result) continue;

        const response = await fetch(item.result.url);
        if (!response.ok) throw new Error("zip");

        const blob = await response.blob();

        const originalName = item.result.name;
        const dotIndex = originalName.lastIndexOf(".");
        const baseName = dotIndex > 0
          ? originalName.slice(0, dotIndex)
          : originalName;
        const extension = dotIndex > 0
          ? originalName.slice(dotIndex)
          : ".png";

        const normalizedName = originalName.toLowerCase();
        const count = usedNames.get(normalizedName) ?? 0;
        usedNames.set(normalizedName, count + 1);

        const uniqueName = count === 0
          ? originalName
          : `${baseName} (${count + 1})${extension}`;

        zip.file(uniqueName, blob);
      }

      const archive = await zip.generateAsync({ type: "blob" });
      const archiveUrl = URL.createObjectURL(archive);
      const link = document.createElement("a");

      link.href = archiveUrl;
      link.download = "psd-to-png.zip";
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => URL.revokeObjectURL(archiveUrl), 1000);
    } catch {
      setZipError(t("psdToPng.zipError"));
    } finally {
      setZipBusy(false);
    }
  }, [zipBusy, completedFiles, t]);

  const removeFile = useCallback((id: string) => {
    const item = filesRef.current.find((entry) => entry.id === id);

    if (item?.result?.url) {
      URL.revokeObjectURL(item.result.url);
    }

    setFiles((current) => current.filter((entry) => entry.id !== id));
  }, []);

  const statusText = (status: PsdFileItem["status"]) => {
    switch (status) {
      case "converting":
        return t("psdToPng.processing");
      case "done":
        return t("psdToPng.completed");
      case "error":
        return t("psdToPng.failed");
      default:
        return t("psdToPng.ready");
    }
  };

  return (
    <div className={styles.workspace}>
      <UploadSourceMenu
        inputRef={menuInputRef}
        openMenuRef={openMenuRef}
        menuAnchorRef={uploadMenuAnchorRef}
        showTrigger={false}
        showHelper={false}
        onChange={handleInputChange}
        accept={ACCEPT}
        multiple
        disabled={busy}
      />

      {files.length === 0 ? (
        <>
          <div className="tool-page-header">{header}</div>

          <GlobalToolUploadArea
            inputRef={inputRef}
            onChange={handleInputChange}
            onFilesDrop={(incoming) => loadFiles(Array.from(incoming))}
            disabled={busy}
            accept={ACCEPT}
            multiple
            emptyState
            instructionText={t("psdToPng.upload")}
            triggerLabel={t("psdToPng.upload")}
            helperText={t("psdToPng.privacy")}
            showTrigger
            wrapperClassName={["ff-global-upload-frame", styles.uploadArea].filter(Boolean).join(" ")}
          />
        </>
      ) : (
        <div className={styles.layout}>
          <section className={styles.controls}>
            <div className={styles.controlsHeader}>
              <div>
                <h2>{t("psdToPng.upload")}</h2>
                <p>{files.length}</p>
              </div>

              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => openMenuRef.current?.()}
                disabled={busy}
              >
                {t("psdToPng.addMore")}
              </button>
            </div>

            {error && <p className={styles.error} role="alert">{error}</p>}

            <div className={styles.fileList}>
              {files.map((item) => (
                <article className={styles.fileCard} key={item.id}>
                  <div className={styles.fileRow}>
                    <div className={styles.fileDetails}>
                      <span className={styles.fileType}>
                        {item.file.name.toLowerCase().endsWith(".psb") ? "PSB" : "PSD"}
                      </span>

                      <div className={styles.fileNameBlock}>
                        <strong>{item.file.name}</strong>
                        <p>{(item.file.size / (1024 * 1024)).toFixed(1)} MB</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => removeFile(item.id)}
                      disabled={busy}
                    >
                      {t("psdToPng.remove")}
                    </button>
                  </div>

                  <div className={styles.fileFooter}>
                    <span
                      className={`${styles.status} ${styles[item.status]}`}
                      aria-live="polite"
                    >
                      {statusText(item.status)}
                    </span>

                    {item.result ? (
                      <button
                        type="button"
                        className={styles.secondaryButton}
                        onClick={() => download(item.result!)}
                      >
                        {t("psdToPng.download")}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className={styles.primaryButton}
                        onClick={() => void convertFile(item.id)}
                        disabled={busy}
                      >
                        {item.status === "converting"
                          ? t("psdToPng.processing")
                          : t("psdToPng.convert")}
                      </button>
                    )}
                  </div>

                  {item.error && (
                    <p className={styles.error} role="alert">{item.error}</p>
                  )}
                </article>
              ))}
            </div>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={() => void convertAll()}
                disabled={busy || pendingFiles.length === 0}
              >
                {busy ? t("psdToPng.processing") : t("psdToPng.convertAll")}
              </button>

              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => void downloadAll()}
                disabled={zipBusy || completedFiles.length === 0}
              >
                {zipBusy
                  ? t("psdToPng.processing")
                  : t("psdToPng.downloadAll")}
              </button>
            </div>

            {zipError && <p className={styles.error} role="alert">{zipError}</p>}

            <p className={styles.privacy}>{t("psdToPng.privacy")}</p>

            <input
              ref={inputRef}
              className={styles.hiddenInput}
              type="file"
              accept={ACCEPT}
              multiple
              onChange={handleInputChange}
            />
          </section>

          <section className={styles.previewColumn}>
            <h2>{t("psdToPng.preview")}</h2>

            {completedFiles.length === 0 ? (
              <div className={styles.emptyPreview}>
                {t("psdToPng.previewEmpty")}
              </div>
            ) : (
              <div className={styles.previewList}>
                {completedFiles.map((item) => (
                  <article className={styles.previewCard} key={item.id}>
                    <div className={styles.previewInfo}>
                      <strong>{item.result!.name}</strong>
                      <span>
                        {item.result!.width} × {item.result!.height} px
                      </span>
                    </div>

                    <img
                      className={styles.preview}
                      src={item.result!.url}
                      alt={item.result!.name}
                    />

                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={() => download(item.result!)}
                    >
                      {t("psdToPng.download")}
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/psd-to-png-illustration.png"
          alt="PSD layered design file converted into a PNG image with transparency"
          loading="lazy"
        />
      </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </div>
  );
}