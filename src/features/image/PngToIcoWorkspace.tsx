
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
import styles from "./PngToIcoWorkspace.module.css";

type PngEntry = {
  id: string;
  file: File;
  previewUrl: string;
  width: number;
  height: number;
};

type IcoEntry = {
  id: string;
  blob: Blob;
};

const ACCEPT = "image/png,.png";
const MAX_FILE_SIZE = 50 * 1024 * 1024;
const MAX_SIDE = 32767;
const MAX_PIXELS = 100_000_000;
const ICO_SIZES = [16, 32, 48, 256] as const;

function getBaseName(filename: string) {
  return filename.replace(/\.png$/i, "") || "icon";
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

function canvasToPng(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("generate"));
    }, "image/png");
  });
}

async function createIco(file: File): Promise<Blob> {
  const image = await createImageBitmap(file);

  try {
    const width = image.width;
    const height = image.height;

    if (
      width < 1 ||
      height < 1 ||
      width > MAX_SIDE ||
      height > MAX_SIDE ||
      width * height > MAX_PIXELS
    ) {
      throw new Error("dimensions");
    }

    const pngBuffers: ArrayBuffer[] = [];

    for (const size of ICO_SIZES) {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;

      const context = canvas.getContext("2d", {
        alpha: true,
      });

      if (!context) {
        throw new Error("generate");
      }

      context.clearRect(0, 0, size, size);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";

      const scale = Math.min(size / width, size / height);
      const drawWidth = width * scale;
      const drawHeight = height * scale;
      const x = (size - drawWidth) / 2;
      const y = (size - drawHeight) / 2;

      context.drawImage(image, x, y, drawWidth, drawHeight);

      const pngBlob = await canvasToPng(canvas);
      pngBuffers.push(await pngBlob.arrayBuffer());

      canvas.width = 0;
      canvas.height = 0;
    }

    const directoryBuffer = new ArrayBuffer(6 + ICO_SIZES.length * 16);
    const view = new DataView(directoryBuffer);

    // ICONDIR
    view.setUint16(0, 0, true);
    view.setUint16(2, 1, true);
    view.setUint16(4, ICO_SIZES.length, true);

    let imageOffset = 6 + ICO_SIZES.length * 16;

    ICO_SIZES.forEach((size, index) => {
      const entryOffset = 6 + index * 16;
      const pngBuffer = pngBuffers[index];

      // ICONDIRENTRY
      view.setUint8(entryOffset, size === 256 ? 0 : size);
      view.setUint8(entryOffset + 1, size === 256 ? 0 : size);
      view.setUint8(entryOffset + 2, 0);
      view.setUint8(entryOffset + 3, 0);
      view.setUint16(entryOffset + 4, 1, true);
      view.setUint16(entryOffset + 6, 32, true);
      view.setUint32(entryOffset + 8, pngBuffer.byteLength, true);
      view.setUint32(entryOffset + 12, imageOffset, true);

      imageOffset += pngBuffer.byteLength;
    });

    return new Blob(
      [directoryBuffer, ...pngBuffers],
      { type: "image/x-icon" }
    );
  } finally {
    image.close();
  }
}

export default function PngToIcoWorkspace() {
  const { t, language } = useLocalization();
  const { setHasFiles, setOpenFilePicker, header, setOpenUploadMenu, uploadMenuAnchorRef } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);
  const menuInputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);
  const previewUrlsRef = useRef<Set<string>>(new Set());

  const [files, setFiles] = useState<PngEntry[]>([]);
  const [rendered, setRendered] = useState<IcoEntry[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const relatedTools = getRelatedTools("png-to-ico", "image", 12);
  const toolContent = getToolContent(language, "png-to-ico");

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
      previewUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      previewUrlsRef.current.clear();
    };
  }, []);

  const addFiles = useCallback(async (incoming: File[]) => {
    setError("");

    const accepted: PngEntry[] = [];

    for (const file of incoming) {
      if (file.size === 0) {
        setError(t("pngToIco.errorEmpty"));
        continue;
      }

      if (
        file.type !== "image/png" &&
        !/\.png$/i.test(file.name)
      ) {
        setError(t("pngToIco.errorFormat"));
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        setError(t("pngToIco.errorLoad"));
        continue;
      }

      try {
        const image = await createImageBitmap(file);

        const width = image.width;
        const height = image.height;
        image.close();

        if (
          width < 1 ||
          height < 1 ||
          width > MAX_SIDE ||
          height > MAX_SIDE ||
          width * height > MAX_PIXELS
        ) {
          setError(t("pngToIco.errorDimensions"));
          continue;
        }

        const previewUrl = URL.createObjectURL(file);
        previewUrlsRef.current.add(previewUrl);

        accepted.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          file,
          previewUrl,
          width,
          height,
        });
      } catch {
        setError(t("pngToIco.errorLoad"));
      }
    }

    if (accepted.length) {
      setFiles((current) => [...current, ...accepted]);
    }
  }, [t]);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files;

    if (selected) {
      void addFiles(Array.from(selected));
    }

    event.target.value = "";
  };

  const removeFile = (id: string) => {
    const entry = files.find((file) => file.id === id);

    if (entry) {
      URL.revokeObjectURL(entry.previewUrl);
      previewUrlsRef.current.delete(entry.previewUrl);
    }

    setFiles((current) => current.filter((file) => file.id !== id));
    setRendered((current) => current.filter((item) => item.id !== id));
  };

  useEffect(() => {
    if (!files.length) {
      setRendered([]);
      setBusy(false);
      return;
    }

    let cancelled = false;

    async function generate() {
      setBusy(true);
      setError("");
      setRendered([]);

      const results: IcoEntry[] = [];

      try {
        for (const file of files) {
          const blob = await createIco(file.file);

          if (cancelled) return;

          results.push({
            id: file.id,
            blob,
          });
        }

        if (!cancelled) {
          setRendered(results);
        }
      } catch {
        if (!cancelled) {
          setError(t("pngToIco.errorGenerate"));
        }
      } finally {
        if (!cancelled) {
          setBusy(false);
        }
      }
    }

    void generate();

    return () => {
      cancelled = true;
    };
  }, [files, t]);

  const downloadOne = (item: IcoEntry) => {
    const file = files.find((entry) => entry.id === item.id);
    if (!file) return;

    downloadBlob(item.blob, `${getBaseName(file.file.name)}.ico`);
  };

  const downloadAll = async () => {
    if (!rendered.length || rendered.length !== files.length) return;

    setBusy(true);

    try {
      const zip = new JSZip();

      for (const item of rendered) {
        const file = files.find((entry) => entry.id === item.id);

        if (file) {
          zip.file(`${getBaseName(file.file.name)}.ico`, item.blob);
        }
      }

      const archive = await zip.generateAsync({ type: "blob" });
      downloadBlob(archive, "png-to-ico.zip");
    } catch {
      setError(t("pngToIco.errorZip"));
    } finally {
      setBusy(false);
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
      {!files.length ? (
        <div className={styles.emptyState}>
          <div className="tool-page-header">{header}</div>

          <GlobalToolUploadArea
            inputRef={inputRef}
            onChange={handleInputChange}
            onFilesDrop={(incoming) => void addFiles(Array.from(incoming))}
            disabled={busy}
            accept={ACCEPT}
            multiple
            emptyState
            instructionText={t("pngToIco.upload")}
            triggerLabel={t("pngToIco.upload")}
            helperText={t("upload.privacy")}
            showTrigger
            wrapperClassName={["ff-global-upload-frame", (styles.uploadArea)].filter(Boolean).join(" ")}
          />
        </div>
      ) : (
        <>
          <div className={styles.toolbar}>
            <div className={styles.fileCount}>
              {files.length} {t("pngToIco.files")}
            </div>

            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => openMenuRef.current?.()}
              disabled={busy}
            >
              {t("pngToIco.addMore")}
            </button>

            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => void downloadAll()}
              disabled={busy || rendered.length !== files.length}
            >
              {t("pngToIco.downloadAll")}
            </button>
          </div>

          <div className={styles.sizes}>
            <span>{t("pngToIco.sizes")}</span>
            <div className={styles.sizeList}>
              {ICO_SIZES.map((size) => (
                <span className={styles.sizeChip} key={size}>
                  {size} ֳ— {size}
                </span>
              ))}
            </div>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          {busy && (
            <div className={styles.status}>
              {t("pngToIco.processing")}
            </div>
          )}

          <div className={styles.grid}>
            {files.map((file) => {
              const output = rendered.find((item) => item.id === file.id);

              return (
                <article className={styles.fileCard} key={file.id}>
                  <div className={styles.preview}>
                    <img
                      src={file.previewUrl}
                      alt={file.file.name}
                    />
                  </div>

                  <div className={styles.fileInfo}>
                    <strong className={styles.fileName} title={file.file.name}>
                      {file.file.name}
                    </strong>

                    <span>
                      {file.width} ֳ— {file.height} px
                    </span>
                  </div>

                  <div className={styles.actions}>
                    <button
                      type="button"
                      className={styles.primaryButton}
                      disabled={!output || busy}
                      onClick={() => output && downloadOne(output)}
                    >
                      {t("pngToIco.download")}
                    </button>

                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => removeFile(file.id)}
                      disabled={busy}
                    >
                      {t("pngToIco.remove")}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <input
            ref={inputRef}
            className={styles.hiddenInput}
            type="file"
            accept={ACCEPT}
            multiple
            onChange={handleInputChange}
          />
        </>
      )}

      {error && !files.length && (
        <div className={styles.error}>{error}</div>
      )}

      {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/png-to-ico-illustration.png"
            alt="Convert a PNG image into an ICO file with multiple icon sizes"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} titleStyle={{ marginTop: 0 }} />
    </div>
  );
}
