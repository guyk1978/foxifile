
"use client";

import { getChunkedAssetObjectUrl } from "@/lib/chunked-assets";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import UploadedFileName from "@/components/UploadedFileName";
import JSZip from "jszip";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import useLocalization from "@/features/localization/useLocalization";
import styles from "./MovToMp4Workspace.module.css";

const MAX_FILE_SIZE = 250 * 1024 * 1024;

type VideoEntry = {
  id: number;
  file: File;
  previewUrl: string;
  sizeFormatted: string;
  progress: number;
  status: "idle" | "converting" | "done" | "error";
  errorMsg?: string;
  outputBlob?: Blob;
};

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function safeFilename(filename: string): string {
  return (
    filename
      .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
      .replace(/[. ]+$/g, "")
      .trim() || "video"
  );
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

export default function MovToMp4Workspace() {
  const { t, language } = useLocalization();

  const [files, setFiles] = useState<VideoEntry[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isGlobalProcessing, setIsGlobalProcessing] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const nextIdRef = useRef(1);
  const objectUrlsRef = useRef(new Set<string>());
  const inputRef = useRef<HTMLInputElement>(null);

  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  const relatedTools = getRelatedTools("mov-to-mp4", "converters", 12);

  const toolContent = getToolContent(language, "mov-to-mp4");

  const selectedVideo =
    files.find((item) => item.id === selectedId) ?? files[0] ?? null;

  useEffect(() => {
    setHasFiles(files.length > 0);
  }, [files.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());

    return () => {
      setOpenFilePicker(null);
    };
  }, [setOpenFilePicker]);

  useEffect(() => {
    return () => {
      for (const url of objectUrlsRef.current) {
        URL.revokeObjectURL(url);
      }

      objectUrlsRef.current.clear();
    };
  }, []);

  async function addFiles(selectedFiles: File[]) {
    if (isGlobalProcessing || selectedFiles.length === 0) return;

    setError("");
    setMessage("");

    const added: VideoEntry[] = [];
    let rejected = 0;

    for (const file of selectedFiles) {
      const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
      const isMov =
        extension === "mov" ||
        file.type.includes("quicktime") ||
        file.type.includes("video/mov");

      if (!isMov || file.size === 0 || file.size > MAX_FILE_SIZE) {
        rejected++;
        continue;
      }

      const previewUrl = URL.createObjectURL(file);
      objectUrlsRef.current.add(previewUrl);

      added.push({
        id: nextIdRef.current++,
        file,
        previewUrl,
        sizeFormatted: formatBytes(file.size),
        progress: 0,
        status: "idle",
      });
    }

    if (added.length > 0) {
      setFiles((current) => [...current, ...added]);
      setSelectedId((current) => current ?? added[0].id);
    }

    if (added.length === 0 && rejected > 0) {
      setError(t("movToMp4.invalidFiles"));
    } else if (rejected > 0) {
      setMessage(
        t("movToMp4.filesAddedWithSkipped", {
          count: added.length,
          rejected,
        })
      );
    } else if (added.length > 0) {
      setMessage(
        t("movToMp4.filesAdded", {
          count: added.length,
        })
      );
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    void addFiles(Array.from(event.target.files ?? []));

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  function removeFile(id: number) {
    if (isGlobalProcessing) return;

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

  async function convertSingle(entry: VideoEntry): Promise<Blob> {
    if (
      typeof Worker === "undefined" ||
      typeof WebAssembly === "undefined"
    ) {
      throw new Error(t("movToMp4.browserUnsupported"));
    }

    const { FFmpeg } = await import("@ffmpeg/ffmpeg");
    const engine = new FFmpeg();

    const progressHandler = (event: { progress: number }) => {
      const percentage = Math.round(
        Math.max(0, Math.min(1, event.progress)) * 100
      );

      setFiles((current) =>
        current.map((item) =>
          item.id === entry.id
            ? { ...item, progress: percentage }
            : item
        )
      );
    };

    engine.on("progress", progressHandler);

    try {
      await engine.load({
        coreURL: "/ffmpeg/ffmpeg-core.js",
        wasmURL: await getChunkedAssetObjectUrl([
          "/ffmpeg/ffmpeg-core.part-0",
          "/ffmpeg/ffmpeg-core.part-1",
        ], "application/wasm"),
      });

      const inputData = new Uint8Array(await entry.file.arrayBuffer());

      await engine.writeFile("input.mov", inputData);

      const exitCode = await engine.exec([
        "-y",
        "-i",
        "input.mov",
        "-map",
        "0:v:0",
        "-map",
        "0:a?",
        "-c",
        "copy",
        "-movflags",
        "+faststart",
        "output.mp4",
      ]);

      if (exitCode !== 0) {
        throw new Error(
          t("movToMp4.conversionFormatsUnsupported")
        );
      }

      const outputData = await engine.readFile("output.mp4");

      if (typeof outputData === "string" || outputData.length === 0) {
        throw new Error(t("movToMp4.mp4CreationFailed"));
      }

      const outputBuffer = new Uint8Array(outputData.length);
      outputBuffer.set(outputData);

      return new Blob([outputBuffer.buffer as ArrayBuffer], {
        type: "video/mp4",
      });
    } finally {
      try {
        await engine.deleteFile("input.mov");
      } catch {
        // The input file may not have been created.
      }

      try {
        await engine.deleteFile("output.mp4");
      } catch {
        // The output file may not have been created.
      }

      engine.terminate();
    }
  }

  async function handleConvertTarget(entry: VideoEntry) {
    if (isGlobalProcessing) return;

    setError("");
    setMessage("");

    setFiles((current) =>
      current.map((item) =>
        item.id === entry.id
          ? {
              ...item,
              status: "converting",
              progress: 0,
              errorMsg: undefined,
            }
          : item
      )
    );

    try {
      const blob = await convertSingle(entry);

      setFiles((current) =>
        current.map((item) =>
          item.id === entry.id
            ? {
                ...item,
                status: "done",
                progress: 100,
                outputBlob: blob,
                errorMsg: undefined,
              }
            : item
        )
      );

      const baseName = safeFilename(
        entry.file.name.replace(/\.mov$/i, "")
      );

      downloadBlob(blob, `${baseName}.mp4`);

      setMessage(
        t("movToMp4.conversionSuccess", {
          filename: entry.file.name,
        })
      );
    } catch (caught) {
      const errText =
        caught instanceof Error
          ? caught.message
          : t("movToMp4.conversionError");

      setFiles((current) =>
        current.map((item) =>
          item.id === entry.id
            ? {
                ...item,
                status: "error",
                errorMsg: errText,
              }
            : item
        )
      );

      setError(errText);
    }
  }

  async function handleConvertAll() {
    if (files.length === 0 || isGlobalProcessing) return;

    setIsGlobalProcessing(true);
    setError("");
    setMessage("");

    const zip = files.length > 1 ? new JSZip() : null;
    const usedNames = new Set<string>();
    let successCount = 0;

    try {
      for (const entry of files) {
        setFiles((current) =>
          current.map((item) =>
            item.id === entry.id
              ? {
                  ...item,
                  status: "converting",
                  progress: 0,
                  errorMsg: undefined,
                }
              : item
          )
        );

        try {
          const blob = await convertSingle(entry);

          setFiles((current) =>
            current.map((item) =>
              item.id === entry.id
                ? {
                    ...item,
                    status: "done",
                    progress: 100,
                    outputBlob: blob,
                    errorMsg: undefined,
                  }
                : item
            )
          );

          const base = safeFilename(
            entry.file.name.replace(/\.mov$/i, "")
          );

          let filename = `${base}.mp4`;
          let suffix = 2;

          while (usedNames.has(filename.toLowerCase())) {
            filename = `${base}-${suffix}.mp4`;
            suffix++;
          }

          usedNames.add(filename.toLowerCase());

          if (zip) {
            zip.file(filename, blob, { compression: "STORE" });
          } else {
            downloadBlob(blob, filename);
          }

          successCount++;
        } catch (caught) {
          const errText =
            caught instanceof Error
              ? caught.message
              : t("movToMp4.conversionError");

          setFiles((current) =>
            current.map((item) =>
              item.id === entry.id
                ? {
                    ...item,
                    status: "error",
                    errorMsg: errText,
                  }
                : item
            )
          );
        }
      }

      if (zip && successCount > 0) {
        const archive = await zip.generateAsync({
          type: "blob",
          compression: "STORE",
        });

        downloadBlob(archive, "converted-mp4-files.zip");
      }

      setMessage(
        t("movToMp4.batchConversionSuccess", {
          count: successCount,
        })
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("movToMp4.batchConversionFailed")
      );
    } finally {
      setIsGlobalProcessing(false);
    }
  }

  return (
    <main className={styles.page}>
      <section
        className={styles.workspace}
        aria-label={t("movToMp4.workspaceLabel")}
      >
        {files.length === 0 && (
          <div className={styles.workspaceHeader}>
            {header}
          </div>
        )}

        <div
          className={
            files.length === 0
              ? styles.uploadEmpty
              : styles.uploadHidden
          }
        >
          <GlobalToolUploadArea
            inputRef={inputRef}
            onChange={handleInputChange}
            onFilesDrop={(selectedFiles) =>
              void addFiles(Array.from(selectedFiles))
            }
            disabled={isGlobalProcessing}
            showTrigger={files.length === 0}
            showHelper={files.length === 0}
            emptyState={files.length === 0}
            accept=".mov,video/quicktime,video/mov"
            multiple
            triggerLabel={t("movToMp4.uploadTrigger")}
            instructionText={t("movToMp4.uploadInstruction")}
            helperText={t("upload.privacy")}
            wrapperClassName="clean-upload-area ff-global-upload-frame"
            icon={
              <svg
                width="48"
                height="48"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect
                  x="5"
                  y="12"
                  width="23"
                  height="36"
                  rx="4"
                  stroke="#2563EB"
                  strokeWidth="2.2"
                />
                <path
                  d="M11 23L21 30L11 37V23Z"
                  fill="#2563EB"
                  stroke="#93C5FD"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 42H23"
                  stroke="#64748B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M29 25H39M35 21L39 25L35 29"
                  stroke="#64748B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M39 38H29M33 34L29 38L33 42"
                  stroke="#64748B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  x="40"
                  y="12"
                  width="19"
                  height="36"
                  rx="4"
                  fill="#E2E8F0"
                  stroke="#2563EB"
                  strokeWidth="2.2"
                />
                <path
                  d="M44 22L48 19H55V28H44V22Z"
                  fill="#2563EB"
                  stroke="#93C5FD"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M44 36H55M44 40H52"
                  stroke="#64748B"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M10 54H24M43 54H56"
                  stroke="#64748B"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            }
          />
        </div>

        {files.length > 0 && (
          <div className={styles.editorLayout}>
            <div className={styles.fileColumn}>
              <div className={styles.filePanel}>
                <div className={styles.sectionHeading}>
                  <span>{t("movToMp4.sectionTitle")}</span>
                  <span className={styles.fileCount}>
                    {files.length}
                  </span>
                </div>

                <div className={styles.fileList}>
                  {files.map((entry) => {
                    const isSelected = selectedVideo?.id === entry.id;

                    return (
                      <div
                        className={`${styles.fileRow} ${
                          isSelected ? styles.fileRowSelected : ""
                        }`}
                        key={entry.id}
                      >
                        <button
                          type="button"
                          className={styles.fileSelect}
                          onClick={() => setSelectedId(entry.id)}
                          disabled={isGlobalProcessing}
                          aria-pressed={isSelected}
                        >
                          <span className={styles.movIcon}>MOV</span>

                          <span className={styles.fileDetails}>
                            <strong title={entry.file.name}>
                              <UploadedFileName
                                value={entry.file.name}
                                focusable={false}
                              />
                            </strong>

                            <small>
                              {entry.sizeFormatted}
                              {entry.status === "converting" &&
                                ` ֲ· ${t("movToMp4.convertingProgress", {
                                  progress: entry.progress,
                                })}`}
                              {entry.status === "done" &&
                                ` ֲ· ${t("movToMp4.done")} ג“`}
                              {entry.status === "error" &&
                                ` ֲ· ${t("movToMp4.failed")}`}
                            </small>
                          </span>
                        </button>

                        <div className={styles.fileActions}>
                          {entry.status === "done" &&
                          entry.outputBlob ? (
                            <button
                              type="button"
                              className={styles.secondaryButton}
                              onClick={() =>
                                downloadBlob(
                                  entry.outputBlob!,
                                  `${safeFilename(
                                    entry.file.name.replace(/\.mov$/i, "")
                                  )}.mp4`
                                )
                              }
                              title={t("movToMp4.downloadMp4")}
                            >
                              {t("common.save")}
                            </button>
                          ) : (
                            <button
                              type="button"
                              className={styles.secondaryButton}
                              onClick={() =>
                                void handleConvertTarget(entry)
                              }
                              disabled={
                                isGlobalProcessing ||
                                entry.status === "converting"
                              }
                            >
                              {entry.status === "converting"
                                ? `${entry.progress}%`
                                : t("movToMp4.convert")}
                            </button>
                          )}

                          <button
                            type="button"
                            className={styles.removeButton}
                            onClick={() => removeFile(entry.id)}
                            disabled={
                              isGlobalProcessing ||
                              entry.status === "converting"
                            }
                            aria-label={t("movToMp4.removeFileAria", {
                              filename: entry.file.name,
                            })}
                            title={t("movToMp4.removeFile")}
                          >
                            ֳ—
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                className={styles.convertAllButton}
                type="button"
                disabled={isGlobalProcessing || files.length === 0}
                onClick={() => void handleConvertAll()}
              >
                {isGlobalProcessing
                  ? t("movToMp4.convertingAll")
                  : files.length > 1
                    ? t("movToMp4.convertAll", {
                        count: files.length,
                      })
                    : t("movToMp4.convertToMp4")}
              </button>
            </div>

            <div className={styles.previewColumn}>
              {selectedVideo && (
                <div className={styles.previewPanel}>
                  <div className={styles.sectionHeading}>
                    <span>{t("movToMp4.videoPreview")}</span>
                    <span className={styles.previewSize}>
                      {selectedVideo.sizeFormatted}
                    </span>
                  </div>

                  <div className={styles.videoFrame}>
                    <video
                      className={styles.video}
                      src={selectedVideo.previewUrl}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={t("movToMp4.selectedVideoPreviewAria")}
                    />
                  </div>

                  <div className={styles.videoInfo}>
                    <h4>
                      <UploadedFileName
                        value={selectedVideo.file.name}
                      />
                    </h4>

                    <p>
                      {t("movToMp4.statusLabel")}{" "}
                      {selectedVideo.status === "done"
                        ? t("movToMp4.readyForDownload")
                        : selectedVideo.status === "converting"
                          ? t("movToMp4.convertingProgress", {
                              progress: selectedVideo.progress,
                            })
                          : selectedVideo.status === "error"
                            ? t("movToMp4.conversionFailed")
                            : t("movToMp4.waitingForConversion")}
                    </p>

                    {selectedVideo.status === "error" &&
                      selectedVideo.errorMsg && (
                        <p className={styles.fileError}>
                          {selectedVideo.errorMsg}
                        </p>
                      )}

                    {selectedVideo.status === "done" &&
                      selectedVideo.outputBlob && (
                        <button
                          className={styles.downloadButton}
                          type="button"
                          onClick={() =>
                            downloadBlob(
                              selectedVideo.outputBlob!,
                              `${safeFilename(
                                selectedVideo.file.name.replace(/\.mov$/i, "")
                              )}.mp4`
                            )
                          }
                        >
                          {t("movToMp4.downloadMp4File")}
                        </button>
                      )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        {message && (
          <p className={styles.message} role="status">
            {message}
          </p>
        )}
      </section>
      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/mov-to-mp4-illustration.png"
            alt="MOV video file converted to MP4 video format"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}
