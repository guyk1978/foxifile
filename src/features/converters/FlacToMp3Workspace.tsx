"use client";

import { getChunkedAssetObjectUrl } from "@/lib/chunked-assets";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadedFileName from "@/components/UploadedFileName";
import JSZip from "jszip";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "../localization/useLocalization";
import styles from "./FlacToMp3Workspace.module.css";

const MAX_FILE_SIZE = 250 * 1024 * 1024;

type AudioEntry = {
  id: number;
  file: File;
  previewUrl: string;
  sizeFormatted: string;
  progress: number;
  status: "idle" | "converting" | "done" | "error";
  errorMsg?: string;
  outputBlob?: Blob;
  outputUrl?: string;
  outputFilename?: string;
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
      .trim() || "audio"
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

export default function FlacToMp3Workspace() {
  const { t, direction, language } = useLocalization();
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  const [files, setFiles] = useState<AudioEntry[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isGlobalProcessing, setIsGlobalProcessing] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const nextIdRef = useRef(1);
  const objectUrlsRef = useRef(new Set<string>());
  const inputRef = useRef<HTMLInputElement>(null);

  const relatedTools =
    getRelatedTools("flac-to-mp3", "converters", 12) ?? [];
  const toolContent = getToolContent(language, "flac-to-mp3");

  const selectedAudio =
    files.find((item) => item.id === selectedId) ?? files[0] ?? null;

  function getLocalizedConversionError(
    caught: unknown,
    fallbackKey: string
  ): string {
    const messageText =
      caught instanceof Error ? caught.message : "";

    const errorKeys: Record<string, string> = {
      "Your browser does not support the required audio conversion features.":
        "flacToMp3.unsupportedFeatures",
      "Conversion failed. The FLAC file may be damaged or unsupported.":
        "flacToMp3.conversionFailedDamaged",
      "The MP3 file could not be created.":
        "flacToMp3.outputCreationFailed",
    };

    return errorKeys[messageText]
      ? t(errorKeys[messageText])
      : t(fallbackKey);
  }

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

    const added: AudioEntry[] = [];
    let rejected = 0;

    for (const file of selectedFiles) {
      const extension =
        file.name.split(".").pop()?.toLowerCase() ?? "";

      const isFlac =
        extension === "flac" ||
        file.type.includes("audio/flac") ||
        file.type.includes("audio/x-flac");

      if (!isFlac || file.size === 0 || file.size > MAX_FILE_SIZE) {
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
      setError(t("flacToMp3.invalidFiles"));
    } else if (rejected > 0) {
      setMessage(
        t("flacToMp3.addedWithSkipped", {
          added: added.length,
          rejected,
        })
      );
    } else if (added.length > 0) {
      setMessage(
        t("flacToMp3.added", { count: added.length })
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

  async function convertSingle(
    entry: AudioEntry
  ): Promise<{ blob: Blob; filename: string }> {
    if (
      typeof Worker === "undefined" ||
      typeof WebAssembly === "undefined"
    ) {
      throw new Error(
        "Your browser does not support the required audio conversion features."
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

      await engine.writeFile("input.flac", inputData);

      const exitCode = await engine.exec([
        "-y",
        "-i",
        "input.flac",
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
          "Conversion failed. The FLAC file may be damaged or unsupported."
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

      const outputBlob = new Blob(
        [outputBuffer.buffer as ArrayBuffer],
        { type: "audio/mpeg" }
      );

      const baseName = safeFilename(
        entry.file.name.replace(/\.flac$/i, "")
      );

      return {
        blob: outputBlob,
        filename: `${baseName}.mp3`,
      };
    } finally {
      try {
        await engine.deleteFile("input.flac");
      } catch {
        // The input file may not have been created.
      }

      try {
        await engine.deleteFile("output.mp3");
      } catch {
        // The output file may not have been created.
      }

      engine.terminate();
    }
  }

  async function handleConvertTarget(entry: AudioEntry) {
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
                outputFilename: result.filename,
              }
            : item
        )
      );

      downloadBlob(result.blob, result.filename);

      setMessage(
        t("flacToMp3.convertedSingle", {
          name: entry.file.name,
        })
      );
    } catch (caught) {
      const errorText = getLocalizedConversionError(
        caught,
        "flacToMp3.conversionError"
      );

      setFiles((current) =>
        current.map((item) =>
          item.id === entry.id
            ? {
                ...item,
                status: "error",
                errorMsg: errorText,
              }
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
                    outputFilename: result.filename,
                  }
                : item
            )
          );

          let filename = result.filename;
          let suffix = 2;
          const baseName = result.filename.replace(/\.mp3$/i, "");

          while (usedNames.has(filename.toLowerCase())) {
            filename = `${baseName}-${suffix}.mp3`;
            suffix++;
          }

          usedNames.add(filename.toLowerCase());

          if (zip) {
            zip.file(filename, result.blob, {
              compression: "STORE",
            });
          } else {
            downloadBlob(result.blob, filename);
          }

          successCount++;
        } catch (caught) {
          const errorText = getLocalizedConversionError(
            caught,
            "flacToMp3.conversionError"
          );

          setFiles((current) =>
            current.map((item) =>
              item.id === entry.id
                ? {
                    ...item,
                    status: "error",
                    errorMsg: errorText,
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

      setMessage(
        t("flacToMp3.convertedCount", {
          count: successCount,
        })
      );
    } catch (caught) {
      setError(
        getLocalizedConversionError(
          caught,
          "flacToMp3.batchFailed"
        )
      );
    } finally {
      setIsGlobalProcessing(false);
    }
  }

  return (
    <main className={styles.page} dir={direction}>
      <section
        className={`tool-workspace remove-background-workspace ${styles.workspace}`}
        aria-label={t("flacToMp3.workspace")}
        dir={direction}
      >
        {files.length === 0 && (
          <div className="tool-page-header">{header}</div>
        )}

        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={handleInputChange}
          onFilesDrop={(droppedFiles) => {
            void addFiles(Array.from(droppedFiles));
          }}
          disabled={isGlobalProcessing}
          showTrigger
          showHelper={files.length === 0}
          multiple
          accept=".flac,audio/flac,audio/x-flac"
          triggerLabel={
            files.length > 0
              ? t("flacToMp3.uploadMore")
              : t("flacToMp3.upload")
          }
          helperText={t("upload.privacy")}
          instructionText={t("flacToMp3.uploadHelper")}
          wrapperClassName={files.length === 0 ? [styles.uploadEmpty, "ff-global-upload-frame"].filter(Boolean).join(" ") : styles.uploadHidden}
          icon={
            <svg
              width="48"
              height="48"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle
                cx="25"
                cy="31"
                r="20"
                stroke="#2563EB"
                strokeWidth="2.2"
              />
              <circle
                cx="25"
                cy="31"
                r="14"
                stroke="#94A3B8"
                strokeWidth="1.5"
              />
              <circle
                cx="25"
                cy="31"
                r="5"
                fill="#64748B"
                stroke="#2563EB"
                strokeWidth="1.8"
              />
              <path
                d="M13 23L16 25M11 31H15M13 39L16 37M25 11V15"
                stroke="#2563EB"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M22 29V33M25 27V35M28 29V33"
                stroke="#64748B"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M39 15C46 17 51 23 51 31"
                stroke="#64748B"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M45 27L51 32L56 26"
                stroke="#2563EB"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M49 43C45 49 39 52 32 52"
                stroke="#2563EB"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M37 47L31 52L38 56"
                stroke="#64748B"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />

        {files.length > 0 && (
          <div className={styles.editor}>
            <div className={styles.fileColumn}>
              <div className="flip-image-file-panel">
                <div className="flip-image-section-heading">
                  <span>{t("flacToMp3.files")}</span>
                  <span>{files.length}</span>
                </div>

                <div className={`flip-image-file-list ${styles.fileList}`}>
                  {files.map((entry) => (
                    <div
                      className={`flip-image-file-row ${styles.fileRow}${
                        selectedAudio?.id === entry.id
                          ? " is-selected"
                          : ""
                      }`}
                      key={entry.id}
                    >
                      <button
                        type="button"
                        className={`flip-image-file-select ${styles.fileSelect}`}
                        onClick={() => setSelectedId(entry.id)}
                        disabled={isGlobalProcessing}
                        aria-pressed={selectedAudio?.id === entry.id}
                      >
                        <span className={styles.flacIcon}>FLAC</span>

                        <span className="flip-image-file-details">
                          <strong
                            className={styles.fileName}
                            title={entry.file.name}
                          >
                            <UploadedFileName
                              value={entry.file.name}
                              focusable={false}
                            />
                          </strong>

                          <small className={styles.fileMeta}>
                            {entry.sizeFormatted}
                            {entry.status === "converting" &&
                              ` ֲ· ${t("flacToMp3.statusConverting", {
                                progress: entry.progress,
                              })}`}
                            {entry.status === "done" &&
                              ` ֲ· ${t("flacToMp3.statusDone")}`}
                            {entry.status === "error" &&
                              ` ֲ· ${t("flacToMp3.statusFailed")}`}
                          </small>
                        </span>
                      </button>

                      <div className={styles.fileActions}>
                        {entry.status === "done" &&
                        entry.outputBlob &&
                        entry.outputFilename ? (
                          <button
                            type="button"
                            className={`add-text-to-image-secondary-button ${styles.smallButton}`}
                            onClick={() =>
                              downloadBlob(
                                entry.outputBlob!,
                                entry.outputFilename!
                              )
                            }
                            title={t("flacToMp3.downloadTitle")}
                          >
                            {t("flacToMp3.save")}
                          </button>
                        ) : (
                          <button
                            type="button"
                            className={`add-text-to-image-secondary-button ${styles.smallButton}`}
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
                              : t("flacToMp3.convert")}
                          </button>
                        )}

                        <button
                          type="button"
                          className="flip-image-remove-button"
                          onClick={() => removeFile(entry.id)}
                          disabled={
                            isGlobalProcessing ||
                            entry.status === "converting"
                          }
                          aria-label={t("flacToMp3.removeFile", {
                            name: entry.file.name,
                          })}
                          title={t("flacToMp3.removeFileTitle")}
                        >
                          ֳ—
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                className={`action-button pdf-action-button ${styles.convertAllButton}`}
                type="button"
                disabled={isGlobalProcessing || files.length === 0}
                onClick={() => void handleConvertAll()}
              >
                {isGlobalProcessing
                  ? t("flacToMp3.convertAllProcessing")
                  : files.length > 1
                    ? t("flacToMp3.convertAll", {
                        count: files.length,
                      })
                    : t("flacToMp3.convertToMp3")}
              </button>
            </div>

            <div className={styles.previewColumn}>
              {selectedAudio && (
                <div className="flip-image-preview-panel">
                  <div className="flip-image-section-heading">
                    <span>{t("flacToMp3.audioPreview")}</span>
                    <span>{selectedAudio.sizeFormatted}</span>
                  </div>

                  <div className={styles.audioPanel}>
                    <div className={styles.audioGroup}>
                      <span className={styles.audioLabel}>
                        {t("flacToMp3.originalAudio")}:
                      </span>

                      <audio
                        className={styles.audioPlayer}
                        src={selectedAudio.previewUrl}
                        controls
                        preload="metadata"
                        aria-label={t("flacToMp3.originalPreview")}
                      />
                    </div>

                    {selectedAudio.outputUrl &&
                      selectedAudio.outputFilename && (
                        <div className={styles.convertedAudio}>
                          <span className={styles.audioLabel}>
                            {t("flacToMp3.convertedAudio")}:
                          </span>

                          <audio
                            className={styles.audioPlayer}
                            src={selectedAudio.outputUrl}
                            controls
                            preload="metadata"
                            aria-label={t("flacToMp3.convertedPreview")}
                          />

                          <button
                            className={`watermark-image-export-button ${styles.downloadButton}`}
                            type="button"
                            onClick={() =>
                              downloadBlob(
                                selectedAudio.outputBlob!,
                                selectedAudio.outputFilename!
                              )
                            }
                          >
                            {t("flacToMp3.downloadMp3File")}
                          </button>
                        </div>
                      )}
                  </div>

                  <div className={styles.selectedFileInfo}>
                    <h4>
                      <UploadedFileName
                        value={selectedAudio.file.name}
                      />
                    </h4>

                    <p>
                      {t("flacToMp3.status")}:{" "}
                      {selectedAudio.status === "done"
                        ? t("flacToMp3.readyForDownload")
                        : selectedAudio.status === "converting"
                          ? t("flacToMp3.statusConverting", {
                              progress: selectedAudio.progress,
                            })
                          : t("flacToMp3.waitingForConversion")}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {error && (
          <p className="pdf-error" role="alert">
            {error}
          </p>
        )}

        {message && (
          <p className="pdf-success" role="status">
            {message}
          </p>
        )}
      </section>

      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/flac-to-mp3-illustration.png"
            alt="FLAC audio file converted into a smaller MP3 audio file"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}