
"use client";

import { getChunkedAssetObjectUrl } from "@/lib/chunked-assets";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "@/features/localization/useLocalization";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadedFileName from "@/components/UploadedFileName";
import JSZip from "jszip";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import styles from "./WavToMp3Workspace.module.css";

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

export default function WavToMp3Workspace() {
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();
  const { t, language } = useLocalization();

  const [files, setFiles] = useState<AudioEntry[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isGlobalProcessing, setIsGlobalProcessing] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const nextIdRef = useRef(1);
  const objectUrlsRef = useRef(new Set<string>());
  const inputRef = useRef<HTMLInputElement>(null);

  const relatedTools = getRelatedTools("wav-to-mp3", "converters", 12) ?? [];
  const toolContent = getToolContent(language, "wav-to-mp3");

  const selectedAudio =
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

  const addFiles = useCallback(
    (selectedFiles: File[]) => {
      if (isGlobalProcessing || selectedFiles.length === 0) return;

      setError("");
      setMessage("");

      const added: AudioEntry[] = [];
      let rejected = 0;

      for (const file of selectedFiles) {
        const extension = file.name.split(".").pop()?.toLowerCase() ?? "";

        const isWav =
          extension === "wav" ||
          file.type.includes("audio/wav") ||
          file.type.includes("audio/x-wav");

        if (!isWav || file.size === 0 || file.size > MAX_FILE_SIZE) {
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
        setError(t("wavToMp3.invalidFiles"));
      } else if (rejected > 0) {
        setMessage(
          t("wavToMp3.filesAddedWithSkipped", {
            count: added.length,
            rejected,
          })
        );
      } else if (added.length > 0) {
        setMessage(
          t("wavToMp3.filesAdded", {
            count: added.length,
          })
        );
      }
    },
    [isGlobalProcessing, t]
  );

  const handleInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      addFiles(Array.from(event.target.files ?? []));

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
    [addFiles]
  );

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
      throw new Error(t("wavToMp3.browserUnsupported"));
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
        wasmURL: await getChunkedAssetObjectUrl(
          [
            "/ffmpeg/ffmpeg-core.part-0",
            "/ffmpeg/ffmpeg-core.part-1",
          ],
          "application/wasm"
        ),
      });

      const inputData = new Uint8Array(await entry.file.arrayBuffer());

      await engine.writeFile("input.wav", inputData);

      const exitCode = await engine.exec([
        "-y",
        "-i",
        "input.wav",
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
        throw new Error(t("wavToMp3.conversionFailed"));
      }

      const outputData = await engine.readFile("output.mp3");

      if (typeof outputData === "string" || outputData.length === 0) {
        throw new Error(t("wavToMp3.mp3CouldNotBeCreated"));
      }

      const outputBuffer = new Uint8Array(outputData.length);
      outputBuffer.set(outputData);

      const outputBlob = new Blob(
        [outputBuffer.buffer as ArrayBuffer],
        { type: "audio/mpeg" }
      );

      const baseName = safeFilename(
        entry.file.name.replace(/\.wav$/i, "")
      );

      return {
        blob: outputBlob,
        filename: `${baseName}.mp3`,
      };
    } finally {
      try {
        await engine.deleteFile("input.wav");
      } catch {
        // File may not exist.
      }

      try {
        await engine.deleteFile("output.mp3");
      } catch {
        // File may not exist.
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
                outputFilename: result.filename,
              }
            : item
        )
      );

      downloadBlob(result.blob, result.filename);

      setMessage(
        t("wavToMp3.conversionSuccess", {
          filename: entry.file.name,
        })
      );
    } catch (caught) {
      const errText =
        caught instanceof Error
          ? caught.message
          : t("wavToMp3.conversionError");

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
          const errText =
            caught instanceof Error
              ? caught.message
              : t("wavToMp3.conversionError");

          setFiles((current) =>
            current.map((item) =>
              item.id === entry.id
                ? { ...item, status: "error", errorMsg: errText }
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
        t("wavToMp3.batchConversionSuccess", {
          count: successCount,
        })
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("wavToMp3.batchConversionFailed")
      );
    } finally {
      setIsGlobalProcessing(false);
    }
  }

  return (
    <main className={styles.page}>
      <section
        className={`tool-workspace remove-background-workspace ${styles.workspace}`}
        aria-label={t("wavToMp3.workspaceLabel")}
      >
        {files.length === 0 && (
          <div className={`tool-page-header ${styles.workspaceHeader}`}>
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
            onFilesDrop={(droppedFiles) => {
              addFiles(Array.from(droppedFiles));
            }}
            disabled={isGlobalProcessing}
            showTrigger={files.length === 0}
            showHelper={files.length === 0}
            emptyState={files.length === 0}
            multiple
            accept=".wav,audio/wav,audio/x-wav"
            triggerLabel={t("wavToMp3.uploadTrigger")}
            helperText={t("upload.privacy")}
            instructionText={t("wavToMp3.uploadInstruction")}
            icon={
              <svg
                width="48"
                height="48"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="6"
                  y="12"
                  width="22"
                  height="36"
                  rx="4"
                  stroke="#64748b"
                  strokeWidth="2.2"
                />
                <path
                  d="M11 29H13L15 23L18 37L21 27L23 32H25"
                  stroke="#2563eb"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M29 29H38M34 25L38 29L34 33"
                  stroke="#64748b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  x="40"
                  y="12"
                  width="18"
                  height="36"
                  rx="4"
                  fill="#eaf0f8"
                  stroke="#64748b"
                  strokeWidth="2.2"
                />
                <path
                  d="M44 30V26M47 36V20M50 32V24M53 35V21"
                  stroke="#2563eb"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M10 55H24M43 55H55"
                  stroke="#64748b"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            } wrapperClassName="ff-global-upload-frame"
          />
        </div>

        {files.length > 0 && (
          <div className={styles.editorLayout}>
            <div className={styles.fileColumn}>
              <div className={styles.filePanel}>
                <div className={styles.sectionHeading}>
                  <span>{t("wavToMp3.sectionTitle")}</span>
                  <span className={styles.fileCount}>{files.length}</span>
                </div>

                <div className={styles.fileList}>
                  {files.map((entry) => (
                    <div
                      className={`${styles.fileRow} ${
                        selectedAudio?.id === entry.id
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
                        aria-pressed={selectedAudio?.id === entry.id}
                      >
                        <span className={styles.wavIcon}>WAV</span>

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
                              ` ֲ· ${t("wavToMp3.convertingProgress", {
                                progress: entry.progress,
                              })}`}
                            {entry.status === "done" &&
                              ` ֲ· ${t("wavToMp3.done")} ג“`}
                            {entry.status === "error" &&
                              ` ֲ· ${t("wavToMp3.failed")}`}
                          </small>
                        </span>
                      </button>

                      <div className={styles.fileActions}>
                        {entry.status === "done" &&
                        entry.outputBlob &&
                        entry.outputFilename ? (
                          <button
                            type="button"
                            className={styles.secondaryButton}
                            onClick={() =>
                              downloadBlob(
                                entry.outputBlob!,
                                entry.outputFilename!
                              )
                            }
                            title={t("wavToMp3.downloadMp3")}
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
                              entry.status === "converting"
                            }
                          >
                            {entry.status === "converting"
                              ? `${entry.progress}%`
                              : t("wavToMp3.convert")}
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
                          aria-label={t("wavToMp3.removeFileAria", {
                            filename: entry.file.name,
                          })}
                          title={t("wavToMp3.removeFile")}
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
                  ? t("wavToMp3.convertingAll")
                  : files.length > 1
                    ? t("wavToMp3.convertAll", {
                        count: files.length,
                      })
                    : t("wavToMp3.convertToMp3")}
              </button>
            </div>

            <div className={styles.previewColumn}>
              {selectedAudio && (
                <div className={styles.previewPanel}>
                  <div className={styles.sectionHeading}>
                    <span>{t("wavToMp3.previewTitle")}</span>
                    <span className={styles.previewSize}>
                      {selectedAudio.sizeFormatted}
                    </span>
                  </div>

                  <div className={styles.audioPreview}>
                    <div className={styles.audioSection}>
                      <span className={styles.audioLabel}>
                        {t("wavToMp3.originalAudio")}
                      </span>

                      <audio
                        className={styles.audioPlayer}
                        src={selectedAudio.previewUrl}
                        controls
                        preload="metadata"
                        aria-label={t("wavToMp3.originalPreviewAria")}
                      />
                    </div>

                    {selectedAudio.outputUrl &&
                      selectedAudio.outputFilename && (
                        <div className={styles.audioSectionConverted}>
                          <span className={styles.audioLabel}>
                            {t("wavToMp3.convertedAudio")}
                          </span>

                          <audio
                            className={styles.audioPlayer}
                            src={selectedAudio.outputUrl}
                            controls
                            preload="metadata"
                            aria-label={t("wavToMp3.convertedPreviewAria")}
                          />

                          <button
                            className={styles.downloadButton}
                            type="button"
                            onClick={() =>
                              downloadBlob(
                                selectedAudio.outputBlob!,
                                selectedAudio.outputFilename!
                              )
                            }
                          >
                            {t("wavToMp3.downloadMp3File")}
                          </button>
                        </div>
                      )}
                  </div>

                  <div className={styles.audioInfo}>
                    <h4>
                      <UploadedFileName value={selectedAudio.file.name} />
                    </h4>

                    <p>
                      {t("wavToMp3.statusLabel")}:{" "}
                      {selectedAudio.status === "done"
                        ? t("wavToMp3.readyForDownload")
                        : selectedAudio.status === "converting"
                          ? t("wavToMp3.convertingProgress", {
                              progress: selectedAudio.progress,
                            })
                          : selectedAudio.status === "error"
                            ? selectedAudio.errorMsg ||
                              t("wavToMp3.conversionFailedStatus")
                            : t("wavToMp3.waitingForConversion")}
                    </p>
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
            src="/images/explanatory-illustration/wav-to-mp3-illustration.png"
            alt="WAV audio file converted into a smaller MP3 audio file"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}
