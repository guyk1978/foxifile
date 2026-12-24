
"use client";

import { getChunkedAssetObjectUrl } from "@/lib/chunked-assets";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import useLocalization from "@/features/localization/useLocalization";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import UploadedFileName from "@/components/UploadedFileName";
import JSZip from "jszip";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import styles from "./Mp4ToGifWorkspace.module.css";

const MAX_FILE_SIZE = 250 * 1024 * 1024;

type VideoEntry = {
  id: number;
  file: File;
  previewUrl: string;
  sizeFormatted: string;
  videoDuration: number;
  startTime: string;
  clipDuration: string;
  fps: number;
  width: number;
  progress: number;
  status: "idle" | "converting" | "done" | "error";
  errorMsg?: string;
  outputBlob?: Blob;
  outputUrl?: string;
  outputName?: string;
};

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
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

export default function Mp4ToGifWorkspace() {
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
  const relatedTools = getRelatedTools("mp4-to-gif", "converters", 12) ?? [];
  const toolContent = getToolContent(language, "mp4-to-gif");

  const selectedVideo =
    files.find((item) => item.id === selectedId) ?? files[0] ?? null;

  useEffect(() => {
    setHasFiles(files.length > 0);
  }, [files.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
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

      if (extension !== "mp4" && !file.type.includes("video/mp4")) {
        rejected++;
        continue;
      }

      if (file.size === 0 || file.size > MAX_FILE_SIZE) {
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
        videoDuration: 0,
        startTime: "0",
        clipDuration: "5",
        fps: 15,
        width: 480,
        progress: 0,
        status: "idle",
      });
    }

    if (added.length > 0) {
      setFiles((current) => [...current, ...added]);
      setSelectedId((current) => current ?? added[0].id);
    }

    if (added.length === 0 && rejected > 0) {
      setError(t("mp4ToGif.invalidFiles"));
    } else if (rejected > 0) {
      setMessage(
        t("mp4ToGif.filesAddedWithSkipped", {
          count: added.length,
          rejected,
        })
      );
    } else if (added.length > 0) {
      setMessage(
        t("mp4ToGif.filesAdded", { count: added.length })
      );
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    void addFiles(Array.from(event.target.files ?? []));
    event.target.value = "";
  }

  function removeFile(id: number) {
    if (isGlobalProcessing) return;

    const removed = files.find((item) => item.id === id);

    if (removed) {
      URL.revokeObjectURL(removed.previewUrl);
      objectUrlsRef.current.delete(removed.previewUrl);

      if (removed.outputUrl) {
        URL.revokeObjectURL(removed.outputUrl);
        objectUrlsRef.current.delete(removed.outputUrl);
      }
    }

    const remaining = files.filter((item) => item.id !== id);
    setFiles(remaining);

    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? null);
    }

    setError("");
    setMessage("");
  }

  function updateSelectedEntry(update: Partial<VideoEntry>) {
    if (!selectedVideo) return;

    setFiles((current) =>
      current.map((item) =>
        item.id === selectedVideo.id ? { ...item, ...update } : item
      )
    );
  }

  function handleVideoMetadata(duration: number, entryId: number) {
    if (!Number.isFinite(duration) || duration <= 0) return;

    setFiles((current) =>
      current.map((item) => {
        if (item.id !== entryId) return item;

        const defaultDuration = duration < 5 ? duration.toFixed(2) : "5";

        return {
          ...item,
          videoDuration: duration,
          clipDuration:
            Number(item.clipDuration) > duration
              ? duration.toFixed(2)
              : defaultDuration,
        };
      })
    );
  }

  async function convertSingle(
    entry: VideoEntry
  ): Promise<{ blob: Blob; name: string }> {
    if (typeof Worker === "undefined" || typeof WebAssembly === "undefined") {
      throw new Error(t("mp4ToGif.browserUnsupported"));
    }

    const start = Number(entry.startTime);
    const duration = Number(entry.clipDuration);

    if (!Number.isFinite(start) || start < 0) {
      throw new Error(t("mp4ToGif.invalidStartTime"));
    }

    if (!Number.isFinite(duration) || duration <= 0) {
      throw new Error(t("mp4ToGif.invalidClipDuration"));
    }

    if (
      entry.videoDuration &&
      (start >= entry.videoDuration ||
        start + duration > entry.videoDuration + 0.05)
    ) {
      throw new Error(t("mp4ToGif.clipBeyondVideo"));
    }

    const { FFmpeg } = await import("@ffmpeg/ffmpeg");
    const engine = new FFmpeg();

    let currentPass: "palette" | "gif" = "palette";

    const progressHandler = (event: { progress: number }) => {
      const norm = Math.max(0, Math.min(1, event.progress));
      const percentage =
        currentPass === "palette"
          ? Math.round(norm * 40)
          : Math.round(40 + norm * 60);

      setFiles((current) =>
        current.map((item) =>
          item.id === entry.id ? { ...item, progress: percentage } : item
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
      await engine.writeFile("input.mp4", inputData);

      const paletteFilter = `fps=${entry.fps},scale=${entry.width}:-2:flags=lanczos,palettegen=stats_mode=diff`;

      const paletteExitCode = await engine.exec([
        "-y",
        "-ss",
        start.toFixed(2),
        "-i",
        "input.mp4",
        "-t",
        duration.toFixed(2),
        "-vf",
        paletteFilter,
        "-frames:v",
        "1",
        "palette.png",
      ]);

      if (paletteExitCode !== 0) {
        throw new Error(t("mp4ToGif.paletteGenerationFailed"));
      }

      currentPass = "gif";

      setFiles((current) =>
        current.map((item) =>
          item.id === entry.id ? { ...item, progress: 40 } : item
        )
      );

      const gifFilter = [
        `[0:v]fps=${entry.fps},scale=${entry.width}:-2:flags=lanczos[video]`,
        `[video][1:v]paletteuse=dither=sierra2_4a`,
      ].join(";");

      const exitCode = await engine.exec([
        "-y",
        "-ss",
        start.toFixed(2),
        "-i",
        "input.mp4",
        "-i",
        "palette.png",
        "-t",
        duration.toFixed(2),
        "-filter_complex",
        gifFilter,
        "-loop",
        "0",
        "output.gif",
      ]);

      if (exitCode !== 0) {
        throw new Error(t("mp4ToGif.gifConversionFailed"));
      }

      const outputData = await engine.readFile("output.gif");

      if (typeof outputData === "string" || outputData.length === 0) {
        throw new Error(t("mp4ToGif.gifOutputFailed"));
      }

      const outputBlob = new Blob([new Uint8Array(outputData)], {
        type: "image/gif",
      });

      const outputName =
        safeFilename(entry.file.name.replace(/\.mp4$/i, "")) + ".gif";

      return { blob: outputBlob, name: outputName };
    } finally {
      try {
        await engine.deleteFile("palette.png");
        await engine.deleteFile("input.mp4");
        await engine.deleteFile("output.gif");
      } catch {
        // Temporary FFmpeg files may not exist if conversion failed early.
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
          ? { ...item, status: "converting", progress: 0, errorMsg: undefined }
          : item
      )
    );

    try {
      const result = await convertSingle(entry);

      const outputUrl = URL.createObjectURL(result.blob);
      objectUrlsRef.current.add(outputUrl);

      setFiles((current) =>
        current.map((item) =>
          item.id === entry.id
            ? {
                ...item,
                status: "done",
                progress: 100,
                outputBlob: result.blob,
                outputUrl,
                outputName: result.name,
              }
            : item
        )
      );

      downloadBlob(result.blob, result.name);
      setMessage(
        t("mp4ToGif.conversionSuccess", { filename: entry.file.name })
      );
    } catch (caught) {
      const errorText =
        caught instanceof Error
          ? caught.message
          : t("mp4ToGif.conversionError");

      setFiles((current) =>
        current.map((item) =>
          item.id === entry.id
            ? { ...item, status: "error", errorMsg: errorText }
            : item
        )
      );

      setError(errorText);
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
          const result = await convertSingle(entry);

          const outputUrl = URL.createObjectURL(result.blob);
          objectUrlsRef.current.add(outputUrl);

          setFiles((current) =>
            current.map((item) =>
              item.id === entry.id
                ? {
                    ...item,
                    status: "done",
                    progress: 100,
                    outputBlob: result.blob,
                    outputUrl,
                    outputName: result.name,
                  }
                : item
            )
          );

          let filename = result.name;
          let suffix = 2;
          const baseName = result.name.replace(/\.gif$/i, "");

          while (usedNames.has(filename.toLowerCase())) {
            filename = `${baseName}-${suffix}.gif`;
            suffix++;
          }

          usedNames.add(filename.toLowerCase());

          if (zip) {
            zip.file(filename, result.blob, { compression: "STORE" });
          } else {
            downloadBlob(result.blob, filename);
          }

          successCount++;
        } catch (caught) {
          const errorText =
            caught instanceof Error
              ? caught.message
              : t("mp4ToGif.conversionError");

          setFiles((current) =>
            current.map((item) =>
              item.id === entry.id
                ? { ...item, status: "error", errorMsg: errorText }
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

        downloadBlob(archive, "converted-gifs.zip");
      }

      if (successCount === 0) {
        setError(t("mp4ToGif.noneConverted"));
      } else {
        setMessage(
          t("mp4ToGif.batchConversionSuccess", { count: successCount })
        );
      }
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("mp4ToGif.batchConversionFailed")
      );
    } finally {
      setIsGlobalProcessing(false);
    }
  }

  return (
    <main className={styles.page}>
      <section
        className={`tool-workspace ${styles.workspace}`}
        aria-label={t("mp4ToGif.workspaceLabel")}
      >
        {files.length === 0 && (
          <div className="tool-page-header">{header}</div>
        )}

        <div
          className={
            files.length === 0 ? styles.uploadEmpty : styles.uploadHidden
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
            accept=".mp4,video/mp4"
            multiple
            triggerLabel={t("mp4ToGif.uploadTrigger")}
            instructionText={t("mp4ToGif.uploadInstruction")}
            helperText={t("upload.privacy")}
            wrapperClassName="clean-upload-area ff-global-upload-frame"
            icon={
              <svg
                width="48"
                height="48"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="8"
                  y="13"
                  width="39"
                  height="34"
                  rx="4"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path
                  d="M23 22L34 30L23 38V22Z"
                  fill="var(--ff-primary, #2563EB)"
                  stroke="var(--ff-primary, #2563EB)"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M13 41H42"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M43 12C52 13 57 20 57 28"
                  stroke="var(--ff-primary, #2563EB)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M51 24L57 29L60 21"
                  stroke="var(--ff-primary, #2563EB)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M55 39C52 46 45 51 37 51"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M42 46L36 51L43 55"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="15" cy="55" r="2" fill="currentColor" />
                <circle cx="22" cy="55" r="2" fill="var(--ff-primary, #2563EB)" />
                <circle cx="29" cy="55" r="2" fill="currentColor" />
              </svg>
            }
          />
        </div>

        {files.length > 0 && (
          <div className={styles.editorLayout}>
            <div className={styles.sidebar}>
              <div className={styles.panel}>
                <div className={styles.sectionHeading}>
                  <span>{t("mp4ToGif.sectionTitle")}</span>
                  <span>{files.length}</span>
                </div>

                <div className={styles.fileList}>
                  {files.map((entry) => (
                    <div
                      className={`${styles.fileRow} ${
                        selectedVideo?.id === entry.id
                          ? styles.fileRowSelected
                          : ""
                      }`}
                      key={entry.id}
                    >
                      <button
                        type="button"
                        className={styles.fileSelect}
                        onClick={() => setSelectedId(entry.id)}
                        disabled={isGlobalProcessing}
                        aria-pressed={selectedVideo?.id === entry.id}
                      >
                        <span className={styles.mp4Icon}>MP4</span>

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
                              ` ֲ· ${t("mp4ToGif.convertingProgress", {
                                progress: entry.progress,
                              })}`}
                            {entry.status === "done" &&
                              ` ֲ· ${t("mp4ToGif.done")} ג“`}
                            {entry.status === "error" &&
                              ` ֲ· ${t("mp4ToGif.failed")}`}
                          </small>
                        </span>
                      </button>

                      <div className={styles.fileActions}>
                        {entry.status === "done" &&
                        entry.outputBlob &&
                        entry.outputName ? (
                          <button
                            type="button"
                            className={styles.secondaryButton}
                            onClick={() =>
                              downloadBlob(entry.outputBlob!, entry.outputName!)
                            }
                            title={t("mp4ToGif.downloadGif")}
                          >
                            {t("common.save")}
                          </button>
                        ) : (
                          <button
                            type="button"
                            className={styles.secondaryButton}
                            onClick={() => void handleConvertTarget(entry)}
                            disabled={
                              isGlobalProcessing ||
                              entry.status === "converting" ||
                              !entry.videoDuration
                            }
                          >
                            {entry.status === "converting"
                              ? `${entry.progress}%`
                              : t("mp4ToGif.convert")}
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
                          aria-label={t("mp4ToGif.removeFileAria", {
                            filename: entry.file.name,
                          })}
                          title={t("mp4ToGif.removeFile")}
                        >
                          ֳ—
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {selectedVideo && (
                <div className={styles.panel}>
                  <h2 className={styles.settingsTitle}>
                    {t("mp4ToGif.settingsTitle", {
                      filename: selectedVideo.file.name,
                    })}
                  </h2>

                  <div className={styles.settingsGrid}>
                    <label className={styles.field}>
                      <span>{t("mp4ToGif.startTime")}</span>
                      <input
                        type="number"
                        min="0"
                        max={selectedVideo.videoDuration || undefined}
                        step="0.1"
                        value={selectedVideo.startTime}
                        onChange={(event) =>
                          updateSelectedEntry({
                            startTime: event.target.value,
                          })
                        }
                        disabled={
                          isGlobalProcessing ||
                          selectedVideo.status === "converting"
                        }
                      />
                    </label>

                    <label className={styles.field}>
                      <span>{t("mp4ToGif.duration")}</span>
                      <input
                        type="number"
                        min="0.1"
                        max={selectedVideo.videoDuration || undefined}
                        step="0.1"
                        value={selectedVideo.clipDuration}
                        onChange={(event) =>
                          updateSelectedEntry({
                            clipDuration: event.target.value,
                          })
                        }
                        disabled={
                          isGlobalProcessing ||
                          selectedVideo.status === "converting"
                        }
                      />
                    </label>

                    <label className={styles.field}>
                      <span>{t("mp4ToGif.frameRate")}</span>
                      <select
                        value={selectedVideo.fps}
                        onChange={(event) =>
                          updateSelectedEntry({
                            fps: Number(event.target.value),
                          })
                        }
                        disabled={
                          isGlobalProcessing ||
                          selectedVideo.status === "converting"
                        }
                      >
                        <option value={10}>10 FPS</option>
                        <option value={15}>15 FPS</option>
                        <option value={20}>20 FPS</option>
                      </select>
                    </label>

                    <label className={styles.field}>
                      <span>{t("mp4ToGif.gifWidth")}</span>
                      <select
                        value={selectedVideo.width}
                        onChange={(event) =>
                          updateSelectedEntry({
                            width: Number(event.target.value),
                          })
                        }
                        disabled={
                          isGlobalProcessing ||
                          selectedVideo.status === "converting"
                        }
                      >
                        <option value={320}>320 px</option>
                        <option value={480}>480 px</option>
                        <option value={640}>640 px</option>
                      </select>
                    </label>
                  </div>
                </div>
              )}

              <button
                className={styles.convertAllButton}
                type="button"
                disabled={isGlobalProcessing || files.length === 0}
                onClick={() => void handleConvertAll()}
              >
                {isGlobalProcessing
                  ? t("mp4ToGif.convertingAll")
                  : files.length > 1
                    ? t("mp4ToGif.convertAll", { count: files.length })
                    : t("mp4ToGif.convertToGif")}
              </button>
            </div>

            <div className={styles.editorColumn}>
              {selectedVideo && (
                <div className={styles.previewPanel}>
                  <div className={styles.sectionHeading}>
                    <span>{t("mp4ToGif.previewTitle")}</span>
                    <span>{selectedVideo.sizeFormatted}</span>
                  </div>

                  <div className={styles.videoFrame}>
                    <video
                      className={styles.video}
                      src={selectedVideo.previewUrl}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={t("mp4ToGif.selectedVideoPreviewAria")}
                      onLoadedMetadata={(event) =>
                        handleVideoMetadata(
                          event.currentTarget.duration,
                          selectedVideo.id
                        )
                      }
                    />
                  </div>

                  {selectedVideo.outputUrl && selectedVideo.outputName && (
                    <div className={styles.outputPanel}>
                      <span className={styles.outputTitle}>
                        {t("mp4ToGif.generatedGifResult")}
                      </span>

                      <img
                        src={selectedVideo.outputUrl}
                        alt={t("mp4ToGif.generatedGifPreviewAlt")}
                        className={styles.gifPreview}
                      />

                      <button
                        className={styles.downloadButton}
                        type="button"
                        onClick={() =>
                          downloadBlob(
                            selectedVideo.outputBlob!,
                            selectedVideo.outputName!
                          )
                        }
                      >
                        {t("mp4ToGif.downloadGifFile")}
                      </button>
                    </div>
                  )}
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
          <p className={styles.status} role="status">
            {message}
          </p>
        )}
      </section>

      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/mp4-to-gif-illustration.png"
            alt="MP4 video converted into a short looping animated GIF"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}
