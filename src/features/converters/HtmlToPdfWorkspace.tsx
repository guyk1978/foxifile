"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import JSZip from "jszip";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import styles from "./HtmlToPdfWorkspace.module.css";

const MAX_HTML_SIZE = 20 * 1024 * 1024;
const MAX_ZIP_SIZE = 50 * 1024 * 1024;
const MAX_ARCHIVE_ENTRIES = 500;
const MAX_ARCHIVE_ENTRY_SIZE = 20 * 1024 * 1024;
const MAX_ARCHIVE_TOTAL_SIZE = 100 * 1024 * 1024;

type PreparedDocument = {
  html: string;
  name: string;
  objectUrls: string[];
};

type HtmlEntry = {
  id: string;
  name: string;
  path?: string;
  sizeFormatted: string;
  sourceHtml?: string;
  isZipItem?: boolean;
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function baseName(name: string) {
  return (
    name
      .replace(/\.(html?|zip)$/i, "")
      .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-") || "document"
  );
}

function mimeType(path: string) {
  const extension = path.split(".").pop()?.toLowerCase();
  const types: Record<string, string> = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    avif: "image/avif",
    svg: "image/svg+xml",
    css: "text/css",
    woff: "font/woff",
    woff2: "font/woff2",
    ttf: "font/ttf",
    otf: "font/otf",
  };

  return types[extension ?? ""] ?? "application/octet-stream";
}

function resolveArchivePath(basePath: string, reference: string) {
  const cleanReference = reference.trim().replace(/\\/g, "/");

  if (
    !cleanReference ||
    /^(?:data:|blob:|https?:|\/\/|mailto:|javascript:|tel:)/i.test(
      cleanReference
    )
  ) {
    return null;
  }

  try {
    const pathOnly = cleanReference.split(/[?#]/, 1)[0];
    const decoded = decodeURIComponent(pathOnly);

    if (/^[a-z]:/i.test(decoded) || decoded.startsWith("//")) return null;

    const segments = decoded.startsWith("/")
      ? []
      : basePath
          .replace(/\\/g, "/")
          .split("/")
          .slice(0, -1)
          .filter(Boolean);

    for (const segment of decoded.replace(/^\/+/, "").split("/")) {
      if (!segment || segment === ".") continue;

      if (segment === "..") {
        if (segments.length === 0) return null;
        segments.pop();
        continue;
      }

      if (segment.includes("\0")) return null;
      segments.push(segment);
    }

    return segments.length ? segments.join("/") : null;
  } catch {
    return null;
  }
}

function sanitizeDocument(source: string) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(source, "text/html");

  doc
    .querySelectorAll(
      "script, iframe, frame, frameset, object, embed, applet, base, form, portal"
    )
    .forEach((node) => node.remove());

  doc.querySelectorAll("meta[http-equiv]").forEach((node) => node.remove());

  doc.querySelectorAll("*").forEach((element) => {
    for (const attribute of Array.from(element.attributes)) {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.trim();

      if (
        name.startsWith("on") ||
        name === "srcdoc" ||
        name === "formaction" ||
        name === "action" ||
        name === "srcset" ||
        /^(?:javascript|vbscript):/i.test(value)
      ) {
        element.removeAttribute(attribute.name);
      }
    }

    if (element.tagName.toLowerCase() === "a") {
      element.removeAttribute("href");
      element.removeAttribute("target");
    }
  });

  return doc;
}

async function prepareHtml(
  source: string,
  name: string
): Promise<PreparedDocument> {
  const doc = sanitizeDocument(source);
  const objectUrls: string[] = [];

  const policy = doc.createElement("meta");
  policy.httpEquiv = "Content-Security-Policy";
  policy.content = [
    "default-src 'none'",
    "img-src blob: data:",
    "style-src 'unsafe-inline' blob:",
    "font-src blob: data:",
    "media-src blob: data:",
    "object-src 'none'",
    "frame-src 'none'",
    "connect-src 'none'",
    "form-action 'none'",
    "base-uri 'none'",
  ].join("; ");
  doc.head.prepend(policy);

  const credit = doc.createElement("a");
  credit.className = "foxifile-print-credit";
  credit.href = "https://foxifile.com";
  credit.rel = "noopener noreferrer";
  credit.textContent = "Created with FoxiFile ֲ· foxifile.com";

  const creditStyle = doc.createElement("style");
  creditStyle.textContent = `
    .foxifile-print-credit { display: none !important; }
    @media print {
      .foxifile-print-credit {
        display: block !important;
        position: fixed;
        right: 0;
        bottom: 0;
        padding: 5px 8px;
        color: #777;
        background: #fff;
        font: 9px Arial, sans-serif;
        z-index: 2147483647;
      }
    }
  `;

  doc.head.appendChild(creditStyle);
  doc.body.appendChild(credit);

  return {
    html: "<!doctype html>\n" + doc.documentElement.outerHTML,
    name,
    objectUrls,
  };
}

async function prepareZipHtml(
  zip: JSZip,
  htmlPath: string,
  name: string,
  unreadableError: string
): Promise<PreparedDocument> {
  const objectUrls: string[] = [];
  const resourceCache = new Map<string, string>();
  const cssStack = new Set<string>();

  try {
    const makeBlobUrl = (blob: Blob) => {
      const url = URL.createObjectURL(blob);
      objectUrls.push(url);
      return url;
    };

    const readEntry = async (path: string) => {
      const entry = zip.file(path);
      if (!entry || entry.dir) return null;
      return entry;
    };

    const resourceUrl = async (path: string): Promise<string | null> => {
      if (resourceCache.has(path)) return resourceCache.get(path)!;

      const entry = await readEntry(path);
      if (!entry) return null;

      const bytes = await entry.async("uint8array");
      if (bytes.byteLength > MAX_ARCHIVE_ENTRY_SIZE) return null;

      const blobBuffer = new ArrayBuffer(bytes.byteLength);
      new Uint8Array(blobBuffer).set(bytes);

      const url = makeBlobUrl(
        new Blob([blobBuffer], { type: mimeType(path) })
      );

      resourceCache.set(path, url);
      return url;
    };

    const cssUrl = async (path: string): Promise<string | null> => {
      if (resourceCache.has(path)) return resourceCache.get(path)!;
      if (cssStack.has(path)) return null;

      const entry = await readEntry(path);
      if (!entry) return null;

      cssStack.add(path);

      try {
        let css = await entry.async("text");

        const imports = Array.from(
          css.matchAll(
            /@import\s+(?:url\()?["']?([^"')\s;]+)["']?\)?[^;]*;/gi
          )
        );

        for (const match of imports) {
          const reference = match[1];
          const resolved = resolveArchivePath(path, reference);

          const replacement =
            resolved && resolved.toLowerCase().endsWith(".css")
              ? await cssUrl(resolved)
              : null;

          css = css.replace(
            match[0],
            replacement ? `@import url("${replacement}");` : ""
          );
        }

        const urls = Array.from(
          css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)
        );

        for (const match of urls) {
          const reference = match[2].trim();

          if (!reference) {
            css = css.replace(match[0], "none");
            continue;
          }

          if (/^(?:data:|blob:|#)/i.test(reference)) continue;

          if (/^(?:https?:|\/\/)/i.test(reference)) {
            css = css.replace(match[0], "none");
            continue;
          }

          const resolved = resolveArchivePath(path, reference);
          const replacement = resolved
            ? await resourceUrl(resolved)
            : null;

          css = css.replace(
            match[0],
            replacement ? `url("${replacement}")` : "none"
          );
        }

        const url = makeBlobUrl(new Blob([css], { type: "text/css" }));
        resourceCache.set(path, url);
        return url;
      } finally {
        cssStack.delete(path);
      }
    };

    const htmlEntry = await readEntry(htmlPath);
    if (!htmlEntry) throw new Error(unreadableError);

    const source = await htmlEntry.async("text");
    const doc = sanitizeDocument(source);

    for (const link of Array.from(
      doc.querySelectorAll('link[rel~="stylesheet"][href]')
    )) {
      const reference = link.getAttribute("href") ?? "";
      const path = resolveArchivePath(htmlPath, reference);
      const url = path ? await cssUrl(path) : null;

      if (url) link.setAttribute("href", url);
      else link.remove();
    }

    for (const style of Array.from(doc.querySelectorAll("style"))) {
      let css = style.textContent ?? "";
      const matches = Array.from(
        css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)
      );

      for (const match of matches) {
        const reference = match[2].trim();

        if (!reference) {
          css = css.replace(match[0], "none");
          continue;
        }

        if (/^(?:data:|blob:|#)/i.test(reference)) continue;

        if (/^(?:https?:|\/\/)/i.test(reference)) {
          css = css.replace(match[0], "none");
          continue;
        }

        const path = resolveArchivePath(htmlPath, reference);
        const url = path ? await resourceUrl(path) : null;

        css = css.replace(
          match[0],
          url ? `url("${url}")` : "none"
        );
      }

      style.textContent = css;
    }

    for (const element of Array.from(doc.querySelectorAll("[src], [poster]"))) {
      for (const attribute of ["src", "poster"]) {
        const reference = element.getAttribute(attribute);
        if (!reference) continue;

        const path = resolveArchivePath(htmlPath, reference);
        const url = path ? await resourceUrl(path) : null;

        if (url) element.setAttribute(attribute, url);
        else element.removeAttribute(attribute);
      }
    }

    const policy = doc.createElement("meta");
    policy.httpEquiv = "Content-Security-Policy";
    policy.content = [
      "default-src 'none'",
      "img-src blob: data:",
      "style-src 'unsafe-inline' blob:",
      "font-src blob: data:",
      "media-src blob: data:",
      "object-src 'none'",
      "frame-src 'none'",
      "connect-src 'none'",
      "form-action 'none'",
      "base-uri 'none'",
    ].join("; ");
    doc.head.prepend(policy);

    const creditStyle = doc.createElement("style");
    creditStyle.textContent = `
      .foxifile-print-credit { display: none !important; }
      @media print {
        .foxifile-print-credit {
          display: block !important;
          position: fixed;
          right: 0;
          bottom: 0;
          padding: 5px 8px;
          color: #777;
          background: #fff;
          font: 9px Arial, sans-serif;
          z-index: 2147483647;
        }
      }
    `;
    doc.head.appendChild(creditStyle);

    const credit = doc.createElement("a");
    credit.className = "foxifile-print-credit";
    credit.href = "https://foxifile.com";
    credit.rel = "noopener noreferrer";
    credit.textContent = "Created with FoxiFile ֲ· foxifile.com";
    doc.body.appendChild(credit);

    return {
      html: "<!doctype html>\n" + doc.documentElement.outerHTML,
      name,
      objectUrls,
    };
  } catch (error) {
    objectUrls.forEach((url) => URL.revokeObjectURL(url));
    throw error;
  }
}

export default function HtmlToPdfWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "html-to-pdf");
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);

  const [files, setFiles] = useState<HtmlEntry[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [prepared, setPrepared] = useState<PreparedDocument | null>(null);
  const [archive, setArchive] = useState<JSZip | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");

  const relatedTools = getRelatedTools("html-to-pdf", "converters", 12) ?? [];
  const selectedFile =
    files.find((file) => file.id === selectedId) ?? files[0] ?? null;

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
      prepared?.objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [prepared]);

  const loadDocumentEntry = async (
    entry: HtmlEntry,
    activeZip: JSZip | null
  ) => {
    setBusy(true);
    setMessage("");
    setNotice("");

    try {
      let next: PreparedDocument;

      if (entry.isZipItem && activeZip && entry.path) {
        next = await prepareZipHtml(
          activeZip,
          entry.path,
          baseName(entry.path),
          t("htmlToPdf.errorSelectedHtmlUnreadable")
        );
        setNotice(t("htmlToPdf.noticeZipResources"));
      } else if (entry.sourceHtml) {
        next = await prepareHtml(entry.sourceHtml, baseName(entry.name));
        setNotice(t("htmlToPdf.noticeSingleHtml"));
      } else {
        throw new Error(t("htmlToPdf.errorDocumentContentNotFound"));
      }

      setPrepared(next);
      setSelectedId(entry.id);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : t("htmlToPdf.errorHtmlOpen")
      );
    } finally {
      setBusy(false);
    }
  };

  const handleFiles = async (selectedFiles: File[]) => {
    if (selectedFiles.length === 0 || busy) return;

    setMessage("");
    setNotice("");

    for (const file of selectedFiles) {
      const lower = file.name.toLowerCase();

      if (lower.endsWith(".html") || lower.endsWith(".htm")) {
        if (file.size > MAX_HTML_SIZE) {
          setMessage(
            t("htmlToPdf.errorHtmlTooLarge", { name: file.name })
          );
          continue;
        }

        setBusy(true);

        try {
          const source = await file.text();

          const entry: HtmlEntry = {
            id: crypto.randomUUID(),
            name: file.name,
            sizeFormatted: formatFileSize(file.size),
            sourceHtml: source,
            isZipItem: false,
          };

          setFiles((current) => [...current, entry]);

          if (!selectedId) {
            await loadDocumentEntry(entry, null);
          }
        } catch {
          setMessage(t("htmlToPdf.errorHtmlRead", { name: file.name }));
        } finally {
          setBusy(false);
        }
      } else if (lower.endsWith(".zip")) {
        if (file.size > MAX_ZIP_SIZE) {
          setMessage(
            t("htmlToPdf.errorZipTooLarge", { name: file.name })
          );
          continue;
        }

        setBusy(true);

        try {
          const zip = await JSZip.loadAsync(file, { checkCRC32: true });
          const entries = Object.values(zip.files).filter(
            (entry) => !entry.dir
          );

          if (entries.length > MAX_ARCHIVE_ENTRIES) {
            throw new Error(t("htmlToPdf.errorZipTooManyFiles"));
          }

          let totalUncompressedSize = 0;

          for (const entry of entries) {
            const originalName = (
              entry.unsafeOriginalName ?? entry.name
            ).replace(/\\/g, "/");

            if (
              originalName.startsWith("/") ||
              /^[a-z]:/i.test(originalName) ||
              originalName.split("/").some((part) => part === "..")
            ) {
              throw new Error(t("htmlToPdf.errorZipUnsafePath"));
            }

            const metadata = entry as unknown as {
              _data?: { uncompressedSize?: number };
            };

            const uncompressedSize =
              metadata._data?.uncompressedSize ?? 0;

            if (uncompressedSize > MAX_ARCHIVE_ENTRY_SIZE) {
              throw new Error(t("htmlToPdf.errorZipEntryTooLarge"));
            }

            totalUncompressedSize += uncompressedSize;

            if (totalUncompressedSize > MAX_ARCHIVE_TOTAL_SIZE) {
              throw new Error(t("htmlToPdf.errorZipExpandedTooLarge"));
            }
          }

          const htmlPaths = entries
            .map((entry) => entry.name)
            .filter((path) => /\.(?:html?|HTML?)$/i.test(path))
            .sort((a, b) => a.localeCompare(b));

          if (!htmlPaths.length) {
            throw new Error(
              t("htmlToPdf.errorZipNoHtmlFiles", { name: file.name })
            );
          }

          setArchive(zip);

          const newEntries: HtmlEntry[] = htmlPaths.map((path) => {
            const zipEntry = zip.file(path);
            const metadata = zipEntry as unknown as {
              _data?: { uncompressedSize?: number };
            } | null;

            const size = metadata?._data?.uncompressedSize ?? 0;

            return {
              id: crypto.randomUUID(),
              name: path.split("/").pop() ?? path,
              path,
              sizeFormatted: formatFileSize(size),
              isZipItem: true,
            };
          });

          setFiles((current) => [...current, ...newEntries]);

          if (!selectedId && newEntries[0]) {
            await loadDocumentEntry(newEntries[0], zip);
          }
        } catch (error) {
          setMessage(
            error instanceof Error
              ? error.message
              : t("htmlToPdf.errorZipOpen")
          );
        } finally {
          setBusy(false);
        }
      } else {
        setMessage(t("htmlToPdf.errorInvalidFiles"));
      }
    }
  };

  const removeFile = (id: string) => {
    if (busy) return;

    const remaining = files.filter((file) => file.id !== id);
    setFiles(remaining);

    if (selectedId === id) {
      if (remaining[0]) {
        void loadDocumentEntry(remaining[0], archive);
      } else {
        setSelectedId(null);
        setPrepared(null);
        setArchive(null);
      }
    }

    setMessage("");
  };

  const clearAll = () => {
    if (busy) return;

    setFiles([]);
    setSelectedId(null);
    setPrepared(null);
    setArchive(null);
    setMessage("");
    setNotice("");
  };

  
  const printDocument = () => {
    const frame = frameRef.current;

    if (!frame?.contentWindow) {
      setMessage(t("htmlToPdf.errorPreviewNotReady"));
      return;
    }

    frame.contentWindow.focus();
    frame.contentWindow.print();
  };

  
  const downloadPdf = async () => {
    const frame = frameRef.current;

    if (!frame?.contentDocument?.body) {
      setMessage(t("htmlToPdf.errorPreviewNotReady"));
      return;
    }

    const doc = frame.contentDocument;

    setBusy(true);
    setMessage("");

    try {
      await doc.fonts?.ready;

      await Promise.all(
        Array.from(doc.images).map((image) =>
          image.decode().catch(() => undefined)
        )
      );

      const { default: html2pdf } = await import("html2pdf.js");

      await html2pdf()
        .set({
          filename: `${prepared?.name || "document"}.pdf`,
          margin: 8,
          image: {
            type: "jpeg",
            quality: 0.92,
          },
          html2canvas: {
            scale: 1.5,
            useCORS: false,
            allowTaint: false,
            backgroundColor: "#ffffff",
            logging: false,
            scrollX: 0,
            scrollY: 0,
            windowWidth: Math.max(
              doc.documentElement.scrollWidth,
              doc.body.scrollWidth,
              frame.clientWidth
            ),
          },
          jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait",
          },
        })
        .from(doc.body)
        .save();
    } catch (error) {
      console.error("HTML to PDF download failed:", error);
      setMessage(t("htmlToPdf.errorHtmlOpen"));
    } finally {
      setBusy(false);
    }
  };



  return (
  <main className={styles.page}>
    <section
      className={styles.workspace}
      aria-label={t("htmlToPdf.workspaceLabel")}
    >
      <div
        className={
          files.length === 0
            ? styles.uploadEmpty
            : styles.uploadHidden
        }
      >
        {files.length === 0 && (
          <div className="tool-page-header">{header}</div>
        )}

        <GlobalToolUploadArea
          inputRef={inputRef}
          onFilesDrop={(droppedFiles) => {
            void handleFiles(Array.from(droppedFiles));
          }}
          wrapperClassName={["ff-global-upload-frame", (styles.uploadArea)].filter(Boolean).join(" ")}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            void handleFiles(Array.from(event.target.files ?? []));
            event.target.value = "";
          }}
          disabled={busy}
          accept=".html,.htm,.zip,text/html,application/zip,application/x-zip-compressed"
          multiple
          showTrigger
          showHelper={files.length === 0}
          triggerLabel={
            files.length > 0
              ? t("htmlToPdf.uploadMore")
              : t("htmlToPdf.upload")
          }
          instructionText={t("htmlToPdf.uploadInstruction")}
          helperText={t("upload.privacy")}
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
                y="13"
                width="27"
                height="35"
                rx="4"
                stroke="#2563eb"
                strokeWidth="2.2"
              />

              <path
                d="M5 22H32"
                stroke="#60a5fa"
                strokeWidth="1.7"
              />

              <circle cx="11" cy="18" r="1.3" fill="#2563eb" />
              <circle cx="16" cy="18" r="1.3" fill="#60a5fa" />
              <circle cx="21" cy="18" r="1.3" fill="#93c5fd" />

              <path
                d="M13 29L9 33L13 37M24 29L28 33L24 37M20 28L17 38"
                stroke="#2563eb"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M33 31H39M36 27L40 31L36 35"
                stroke="#60a5fa"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M44 13H54L59 18V48H40V17C40 14.8 41.8 13 44 13Z"
                fill="#eaf2ff"
                stroke="#2563eb"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />

              <path
                d="M54 13V19H59"
                stroke="#60a5fa"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />

              <path
                d="M44 28H55M44 33H55M44 38H52"
                stroke="#2563eb"
                strokeWidth="1.7"
                strokeLinecap="round"
              />

              <path
                d="M44 43H53"
                stroke="#60a5fa"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          }
        />
      </div>

      {files.length > 0 && (
        <div className={styles.content}>
          <div className={styles.fileColumn}>
            <section className={styles.filePanel}>
              <div className={styles.sectionHeading}>
                <h2 className={styles.sectionTitle}>
                  {t("htmlToPdf.documents")}
                </h2>
                <span className={styles.fileCount}>{files.length}</span>
              </div>

              <div className={styles.fileList}>
                {files.map((fileEntry) => (
                  <div
                    className={`${styles.fileRow}${
                      selectedFile?.id === fileEntry.id
                        ? ` ${styles.fileRowSelected}`
                        : ""
                    }`}
                    key={fileEntry.id}
                  >
                    <button
                      type="button"
                      className={styles.fileSelect}
                      onClick={() =>
                        void loadDocumentEntry(fileEntry, archive)
                      }
                      disabled={busy}
                      aria-pressed={selectedFile?.id === fileEntry.id}
                    >
                      <span className={styles.fileIcon}>HTML</span>

                      <span className={styles.fileDetails}>
                        <strong
                          className={styles.fileName}
                          title={fileEntry.path || fileEntry.name}
                        >
                          {fileEntry.path || fileEntry.name}
                        </strong>

                        <small className={styles.fileMetadata}>
                          {fileEntry.sizeFormatted} ֲ· {t("htmlToPdf.ready")}
                        </small>
                      </span>
                    </button>

                    <div className={styles.fileActions}>
                      <button
                        type="button"
                        className={styles.previewButton}
                        onClick={() =>
                          void loadDocumentEntry(fileEntry, archive)
                        }
                        disabled={busy}
                      >
                        {t("htmlToPdf.preview")}
                      </button>

                      <button
                        type="button"
                        className={styles.removeButton}
                        onClick={() => removeFile(fileEntry.id)}
                        disabled={busy}
                        aria-label={t("htmlToPdf.removeFileAria", {
                          name: fileEntry.name,
                        })}
                        title={t("htmlToPdf.removeFileTitle")}
                      >
                        ֳ—
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className={styles.fileManagement}>
              <button
                type="button"
                className={styles.clearButton}
                onClick={clearAll}
                disabled={busy}
              >
                {t("htmlToPdf.clearAll")}
              </button>
            </div>
          </div>

          <div className={styles.previewColumn}>
            {prepared ? (
              <section className={styles.previewPanel}>
                <div className={styles.previewHeading}>
  <h2
    className={styles.previewFilename}
    title={prepared.name}
  >
    {prepared.name}
  </h2>

  <div className={styles.previewActions}>
    <button
      type="button"
      className={styles.printButton}
      onClick={printDocument}
      disabled={busy}
    >
      {t("htmlToPdf.printSave")}
    </button>

    <button
      type="button"
      className={styles.printButton}
      onClick={() => void downloadPdf()}
      disabled={busy}
    >
      {t("htmlToPdf.downloadPdf")}
    </button>
  </div>
</div>

                <div className={styles.previewFrame}>
                  <iframe
                    ref={frameRef}
                    title={t("htmlToPdf.previewTitle")}
                    sandbox="allow-same-origin allow-modals"
                    srcDoc={prepared.html}
                    className={styles.iframe}
                  />
                </div>

                <p className={styles.printInstructions}>
                  {t("htmlToPdf.printInstructions")}
                </p>
              </section>
            ) : (
              <div className={styles.emptyPreview}>
                {t("htmlToPdf.emptyPreview")}
              </div>
            )}
          </div>
        </div>
      )}

      {busy && (
        <p className={styles.status} role="status">
          {t("htmlToPdf.statusPreparing")}
        </p>
      )}

      {message && (
        <p className={styles.error} role="alert">
          {message}
        </p>
      )}

      {notice && (
        <p className={styles.notice} role="status">
          {notice}
        </p>
      )}
    </section>

    {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/html-to-pdf-illustration.png"
            alt="Convert an HTML webpage into a PDF document"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
    <RelatedToolsSection items={relatedTools} />
  </main>
);
}
