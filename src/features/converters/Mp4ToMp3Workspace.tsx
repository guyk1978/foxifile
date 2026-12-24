"use client";

import { getChunkedAssetObjectUrl } from "@/lib/chunked-assets";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import UploadedFileName from "@/components/UploadedFileName";
import JSZip from "jszip";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import styles from "./Mp4ToMp3Workspace.module.css";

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

export default function Mp4ToMp3Workspace() {
  const { language } = useLocalization();
  const toolContent = getToolContent(language, "mp4-to-mp3");
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  const [files, setFiles] = useState<VideoEntry[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isGlobalProcessing, setIsGlobalProcessing] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const nextIdRef = useRef(1);
  const objectUrlsRef = useRef(new Set<string>());
  const inputRef = useRef<HTMLInputElement>(null);

  const relatedTools =
    getRelatedTools("mp4-to-mp3", "converters", 12) ?? [];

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
      if (
        !file.name.toLowerCase().endsWith(".mp4") &&
        !file.type.includes("video/mp4")
      ) {
        rejected++;
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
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
      setError("Please select valid MP4 video files under 250 MB.");
    } else if (rejected > 0) {
      setMessage(
        `${added.length} video(s) added successfully. ${rejected} file(s) were skipped.`
      );
    } else if (added.length > 0) {
      setMessage(`${added.length} video(s) added successfully.`);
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
    }

    const remaining = files.filter((item) => item.id !== id);
    setFiles(remaining);

    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? null);
    }

    setError("");
    setMessage("");
  }

  async function convertSingle(entry: VideoEntry): Promise<Blob | null> {
    if (
      typeof Worker === "undefined" ||
      typeof WebAssembly === "undefined"
    ) {
      throw new Error(
        "Your browser does not support the required video conversion features."
      );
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

      const inputData = new Uint8Array(
        await entry.file.arrayBuffer()
      );

      await engine.writeFile("input.mp4", inputData);

      const exitCode = await engine.exec([
        "-y",
        "-i",
        "input.mp4",
        "-vn",
        "-map",
        "0:a:0",
        "-codec:a",
        "libmp3lame",
        "-q:a",
        "2",
        "output.mp3",
      ]);

      if (exitCode !== 0) {
        throw new Error(
          "Conversion failed. The video may not contain a supported audio stream."
        );
      }

      const outputData = await engine.readFile("output.mp3");

      if (
        typeof outputData === "string" ||
        outputData.length === 0
      ) {
        throw new Error("The MP3 file could not be created.");
      }

      const outputBuffer = new Uint8Array(outputData.length);
      outputBuffer.set(outputData);

      return new Blob(
        [outputBuffer.buffer as ArrayBuffer],
        { type: "audio/mpeg" }
      );
    } finally {
      try {
        await engine.deleteFile("input.mp4");
        await engine.deleteFile("output.mp3");
      } catch {
        // Temporary FFmpeg files may not exist after a failed conversion.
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
          ? { ...item, status: "converting", progress: 0 }
          : item
      )
    );

    try {
      const blob = await convertSingle(entry);

      if (!blob) {
        throw new Error("Conversion failed.");
      }

      setFiles((current) =>
        current.map((item) =>
          item.id === entry.id
            ? {
                ...item,
                status: "done",
                progress: 100,
                outputBlob: blob,
              }
            : item
        )
      );

      const baseName = safeFilename(
        entry.file.name.replace(/\.mp4$/i, "")
      );

      downloadBlob(blob, `${baseName}.mp3`);

      setMessage(
        `Successfully converted "${entry.file.name}" to MP3.`
      );
    } catch (caught) {
      const errText =
        caught instanceof Error
          ? caught.message
          : "Conversion error.";

      setFiles((current) =>
        current.map((item) =>
          item.id === entry.id
            ? { ...item, status: "error", errorMsg: errText }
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

    const snapshot = [...files];
    const zip = snapshot.length > 1 ? new JSZip() : null;
    const usedNames = new Set<string>();
    let successCount = 0;

    try {
      for (const entry of snapshot) {
        setFiles((current) =>
          current.map((item) =>
            item.id === entry.id
              ? {
                  ...item,
                  status: "converting",
                  progress: 0,
                }
              : item
          )
        );

        try {
          const blob = await convertSingle(entry);

          if (!blob) continue;

          setFiles((current) =>
            current.map((item) =>
              item.id === entry.id
                ? {
                    ...item,
                    status: "done",
                    progress: 100,
                    outputBlob: blob,
                  }
                : item
            )
          );

          const base = safeFilename(
            entry.file.name.replace(/\.mp4$/i, "")
          );

          let filename = `${base}.mp3`;
          let suffix = 2;

          while (usedNames.has(filename.toLowerCase())) {
            filename = `${base}-${suffix}.mp3`;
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
              : "Conversion error.";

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

        downloadBlob(archive, "converted-mp3-files.zip");
      }

      if (successCount === 0) {
        setError("No videos could be converted. Please check the files and try again.");
      } else {
        setMessage(
          `Successfully converted ${successCount} video(s) to MP3.`
        );
      }
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Batch conversion failed."
      );
    } finally {
      setIsGlobalProcessing(false);
    }
  }

  const busy = isGlobalProcessing;

  return (
    <main className={styles.page}>
      <section
        className={`tool-workspace ${styles.workspace}`}
        aria-label="MP4 to MP3 workspace"
      >
        {files.length === 0 && (
          <div className="tool-page-header">{header}</div>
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
            disabled={busy}
            showTrigger={files.length === 0}
            showHelper={files.length === 0}
            emptyState={files.length === 0}
            accept=".mp4,video/mp4"
            multiple
            triggerLabel="Upload MP4 videos"
            instructionText="Drag and drop your MP4 video files here"
            helperText="Your files are processed locally in your browser and are not uploaded."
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
                  y="10"
                  width="31"
                  height="39"
                  rx="4"
                  stroke="#FF713D"
                  strokeWidth="2.2"
                />
                <path
                  d="M16 21L27 29.5L16 38V21Z"
                  fill="#1768C4"
                  stroke="#8CC4FF"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 43H31"
                  stroke="#8CC4FF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M35 28H44M40 24L44 28L40 32"
                  stroke="#FF9A73"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  x="42"
                  y="14"
                  width="17"
                  height="39"
                  rx="4"
                  fill="#25354D"
                  stroke="#FF713D"
                  strokeWidth="2"
                />
                <path
                  d="M46 34V30M49 39V25M52 35V29M55 38V26"
                  stroke="#FF9A73"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M46 45H55"
                  stroke="#8CC4FF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            }
          />
        </div>

        {files.length > 0 && (
          <div className={styles.editorLayout}>
            <div className={styles.sidebar}>
              <div className={styles.panel}>
                <div className={styles.sectionHeading}>
                  <span>MP4 Videos</span>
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
                        aria-pressed={
                          selectedVideo?.id === entry.id
                        }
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
                              ` ֲ· Converting (${entry.progress}%)`}
                            {entry.status === "done" && " ֲ· Done ג“"}
                            {entry.status === "error" && " ֲ· Failed"}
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
                                  entry.file.name.replace(/\.mp4$/i, "")
                                )}.mp3`
                              )
                            }
                            title="Download MP3"
                          >
                            Save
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
                              : "Convert"}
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
                          aria-label={`Remove ${entry.file.name}`}
                          title="Remove file"
                        >
                          ֳ—
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                className={styles.convertAllButton}
                type="button"
                disabled={isGlobalProcessing || files.length === 0}
                onClick={() => void handleConvertAll()}
              >
                {isGlobalProcessing
                  ? "Converting videos to MP3..."
                  : files.length > 1
                    ? `Convert all videos to MP3 (${files.length})`
                    : "Convert to MP3"}
              </button>
            </div>

            <div className={styles.editorColumn}>
              {selectedVideo && (
                <div className={styles.previewPanel}>
                  <div className={styles.sectionHeading}>
                    <span>Video Preview</span>
                    <span>{selectedVideo.sizeFormatted}</span>
                  </div>

                  <div className={styles.videoFrame}>
                    <video
                      className={styles.video}
                      src={selectedVideo.previewUrl}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label="Selected video preview"
                    />
                  </div>

                  <div className={styles.videoInfo}>
                    <h4>
                      <UploadedFileName
                        value={selectedVideo.file.name}
                      />
                    </h4>

                    <p>
                      Status:{" "}
                      {selectedVideo.status === "done"
                        ? "Ready for download"
                        : selectedVideo.status === "converting"
                          ? `Converting (${selectedVideo.progress}%)`
                          : selectedVideo.status === "error"
                            ? "Conversion failed"
                            : "Waiting for conversion"}
                    </p>

                    {selectedVideo.status === "done" &&
                      selectedVideo.outputBlob && (
                        <button
                          className={styles.downloadButton}
                          type="button"
                          onClick={() =>
                            downloadBlob(
                              selectedVideo.outputBlob!,
                              `${safeFilename(
                                selectedVideo.file.name.replace(
                                  /\.mp4$/i,
                                  ""
                                )
                              )}.mp3`
                            )
                          }
                        >
                          Download MP3 file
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
          <p className={styles.status} role="status">
            {message}
          </p>
        )}
      </section>

      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/mp4-to-mp3-illustration.png"
            alt="MP4 video converted into a separate MP3 audio file"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}