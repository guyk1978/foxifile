
"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import JSZip from "jszip";
import { PDFDocument } from "pdf-lib";
import {
  buildDocumentPDFBytes,
  inspectDocumentLayout,
  loadFontData,
  registerFont,
  type DocumentBlock,
  type FontData,
  type DocumentParams,
  type OutlineItem,
} from "pdfnative";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadedFileName from "@/components/UploadedFileName";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import styles from "./EpubToPdfWorkspace.module.css";

type Status = "ready" | "converting" | "completed" | "failed";

type Book = {
  id: string;
  file: File;
  status: Status;
  error?: string;
  pdf?: Uint8Array;
  outputName: string;
};

type Heading = {
  blockIndex: number;
  level: number;
  title: string;
};

const MAX_FILE_SIZE = 50 * 1024 * 1024;
const MAX_BLOCKS = 2500;
const MAX_IMAGE_EDGE = 1800;

registerFont("he", () => import("pdfnative/fonts/noto-hebrew-data.js") as unknown as Promise<FontData>);
registerFont("latin", () => import("pdfnative/fonts/noto-sans-data.js") as unknown as Promise<FontData>);

let fontsPromise:
  | Promise<{
      he: Awaited<ReturnType<typeof loadFontData>>;
      latin: Awaited<ReturnType<typeof loadFontData>>;
    }>
  | undefined;

function getFonts() {
  fontsPromise ??= Promise.all([
    loadFontData("he"),
    loadFontData("latin"),
  ]).then(([he, latin]) => ({ he, latin }));

  return fontsPromise;
}

function textOf(value: string | null | undefined) {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

function baseName(filename: string) {
  return filename
    .replace(/\.epub$/i, "")
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
    .trim()
    .slice(0, 100) || "converted-book";
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadPdf(bytes: Uint8Array, filename: string) {
  const copy = new Uint8Array(bytes);

  downloadBlob(
    new Blob([copy.buffer as ArrayBuffer], { type: "application/pdf" }),
    filename,
  );
}

function archivePath(base: string, href: string) {
  const raw = href.split("#", 1)[0].split("?", 1)[0];

  if (
    !raw ||
    /^[a-z][a-z0-9+.-]*:/i.test(raw) ||
    raw.startsWith("/") ||
    raw.includes("\\")
  ) {
    throw new Error("The EPUB contains an unsupported resource path.");
  }

  let decoded: string;

  try {
    decoded = decodeURIComponent(raw);
  } catch {
    throw new Error("The EPUB contains an invalid resource path.");
  }

  if (
    decoded.startsWith("/") ||
    decoded.includes("\\") ||
    /%2f|%5c/i.test(raw)
  ) {
    throw new Error("The EPUB contains an unsafe resource path.");
  }

  const parts = base.split("/").slice(0, -1);

  for (const part of decoded.split("/")) {
    if (!part || part === ".") continue;

    if (part === "..") {
      if (!parts.length) {
        throw new Error("The EPUB contains a path outside its archive.");
      }

      parts.pop();
    } else {
      parts.push(part);
    }
  }

  return parts.join("/");
}

function parseXml(
  source: string,
  mime: DOMParserSupportedType = "application/xml",
) {
  const doc = new DOMParser().parseFromString(source, mime);

  if (doc.querySelector("parsererror")) {
    throw new Error("The EPUB contains invalid XML.");
  }

  return doc;
}

function elements(root: ParentNode, name: string) {
  return Array.from(root.querySelectorAll("*")).filter(
    (node) => node.localName === name,
  );
}

function firstElement(root: ParentNode, name: string) {
  return elements(root, name)[0] ?? null;
}

async function convertImage(zip: JSZip, path: string) {
  const entry = zip.file(path);

  if (!entry) return null;

  const bytes = await entry.async("uint8array");
  const lower = path.toLowerCase();

  let blob: Blob;

  if (lower.endsWith(".svg")) {
    const svg = new TextDecoder().decode(bytes);

    if (
      /<script\b|<foreignObject\b|\bon\w+\s*=|(?:href|src)\s*=\s*["']\s*(?:https?:|\/\/|data:)|url\(\s*["']?\s*(?:https?:|\/\/|data:)/i.test(svg)
    ) {
      return null;
    }

    blob = new Blob([svg], { type: "image/svg+xml" });
  } else {
    const mime = lower.endsWith(".png")
      ? "image/png"
      : lower.endsWith(".gif")
        ? "image/gif"
        : lower.endsWith(".webp")
          ? "image/webp"
          : "image/jpeg";

    blob = new Blob([bytes.buffer as ArrayBuffer], { type: mime });
  }

  const url = URL.createObjectURL(blob);

  try {
    const image = new Image();

    image.src = url;
    await image.decode();

    const scale = Math.min(
      1,
      MAX_IMAGE_EDGE / Math.max(image.naturalWidth, image.naturalHeight),
    );

    const width = Math.max(1, Math.round(image.naturalWidth * scale));
    const height = Math.max(1, Math.round(image.naturalHeight * scale));

    const canvas = document.createElement("canvas");

    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");

    if (!context) return null;

    context.fillStyle = "#fff";
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);

    const jpeg = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, "image/jpeg", 0.9);
    });

    if (!jpeg) return null;

    return {
      data: new Uint8Array(await jpeg.arrayBuffer()),
      width: Math.min(440, width * 0.5),
      height: Math.min(620, height * 0.5),
    };
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function buildOutline(
  headings: Heading[],
  params: DocumentParams,
): OutlineItem[] {
  const roots: Array<OutlineItem & { children: OutlineItem[] }> = [];

  const stack: Array<{
    level: number;
    node: OutlineItem & { children: OutlineItem[] };
  }> = [];

  for (const heading of headings) {
    const prefix: DocumentParams = {
      ...params,
      blocks: params.blocks.slice(0, heading.blockIndex + 1),
    };

    const layout = inspectDocumentLayout(prefix);
    const page = layout.pages[layout.pages.length - 1];
    const lastBlock = page?.blocks[page.blocks.length - 1];

    const node = {
      title: heading.title,
      pageIndex: page?.index ?? 0,
      ...(lastBlock ? { y: lastBlock.top } : {}),
      bold: true,
      children: [],
    };

    while (
      stack.length &&
      stack[stack.length - 1].level >= heading.level
    ) {
      stack.pop();
    }

    if (stack.length) {
      stack[stack.length - 1].node.children.push(node);
    } else {
      roots.push(node);
    }

    stack.push({ level: heading.level, node });
  }

  return roots;
}

async function convertEpub(file: File): Promise<Uint8Array> {
  if (file.size > MAX_FILE_SIZE) {
    throw new Error("EPUB files must be 50 MB or smaller.");
  }

  const zip = await JSZip.loadAsync(file, { checkCRC32: true });
  const container = zip.file("META-INF/container.xml");

  if (!container) {
    throw new Error("This file is missing EPUB container metadata.");
  }

  const containerDoc = parseXml(await container.async("text"));
  const rootfile = firstElement(containerDoc, "rootfile");
  const packagePath = rootfile?.getAttribute("full-path");

  if (
    !packagePath ||
    packagePath.startsWith("/") ||
    packagePath.includes("\\")
  ) {
    throw new Error("The EPUB package location is invalid.");
  }

  const packageEntry = zip.file(packagePath);

  if (!packageEntry) {
    throw new Error("The EPUB package document could not be found.");
  }

  const packageDoc = parseXml(await packageEntry.async("text"));
  const metadata = firstElement(packageDoc, "metadata");

  const title =
    textOf(metadata ? firstElement(metadata, "title")?.textContent : "") ||
    baseName(file.name);

  const manifestElement = firstElement(packageDoc, "manifest");

  if (!manifestElement) {
    throw new Error("The EPUB manifest is missing.");
  }

  const manifest = new Map<
    string,
    { href: string; mediaType: string }
  >();

  for (const item of elements(manifestElement, "item")) {
    const id = item.getAttribute("id");
    const href = item.getAttribute("href");

    if (id && href) {
      manifest.set(id, {
        href,
        mediaType: item.getAttribute("media-type") ?? "",
      });
    }
  }

  const spine = firstElement(packageDoc, "spine");

  if (!spine) {
    throw new Error("The EPUB reading order is missing.");
  }

  const chapters: string[] = [];

  for (const ref of elements(spine, "itemref")) {
    const entry = manifest.get(ref.getAttribute("idref") ?? "");

    if (entry && /(?:xhtml|html)/i.test(entry.mediaType)) {
      chapters.push(archivePath(packagePath, entry.href));
    }
  }

  if (!chapters.length) {
    throw new Error("No readable chapters were found in this EPUB.");
  }

  const blocks: DocumentBlock[] = [];
  const headings: Heading[] = [];
  const warnings = new Set<string>();

  for (
    let chapterIndex = 0;
    chapterIndex < chapters.length;
    chapterIndex++
  ) {
    const path = chapters[chapterIndex];
    const entry = zip.file(path);

    if (!entry) {
      warnings.add("A missing chapter was skipped.");
      continue;
    }

    const chapterDoc = parseXml(
      await entry.async("text"),
      "application/xhtml+xml",
    );

    const body =
      firstElement(chapterDoc, "body") ?? chapterDoc.documentElement;

    let hasHeading = false;

    const addHeading = (value: string, level: number) => {
      const titleText = textOf(value);

      if (!titleText) return;

      const blockIndex = blocks.length;

      blocks.push({
        type: "paragraph",
        text: titleText,
        direction: "auto",
        fontSize: level === 1 ? 20 : level === 2 ? 16 : 13,
        color: "#243247",
      } as DocumentBlock);

      headings.push({
        blockIndex,
        level,
        title: titleText,
      });

      hasHeading = true;
    };

    const walk = async (node: Element): Promise<void> => {
      const tag = node.localName.toLowerCase();

      if (/^h[1-6]$/.test(tag)) {
        addHeading(node.textContent ?? "", Number(tag.slice(1)));
        return;
      }

      if (tag === "p") {
        const value = textOf(node.textContent);

        if (value) {
          blocks.push({
            type: "paragraph",
            text: value,
            direction: "auto",
            fontSize: 10,
          } as DocumentBlock);
        }

        return;
      }

      if (tag === "blockquote") {
        const paragraphs = Array.from(node.querySelectorAll("p"));

        const values = paragraphs.length
          ? paragraphs.map((p) => textOf(p.textContent)).filter(Boolean)
          : [textOf(node.textContent)].filter(Boolean);

        for (const value of values) {
          blocks.push({
            type: "paragraph",
            text: value,
            direction: "auto",
            fontSize: 10,
            color: "#596579",
          } as DocumentBlock);
        }

        return;
      }

      if (tag === "ul" || tag === "ol") {
        const listItems = Array.from(node.children).filter(
          (child) => child.localName.toLowerCase() === "li",
        );

        const items = listItems
          .map((li) => {
            const ownText = Array.from(li.childNodes)
              .filter(
                (child) =>
                  !(child instanceof Element) ||
                  !["ul", "ol"].includes(child.localName.toLowerCase()),
              )
              .map((child) => child.textContent ?? "")
              .join(" ");

            const nested = Array.from(li.children).find((child) =>
              ["ul", "ol"].includes(child.localName.toLowerCase()),
            );

            const nestedItems = nested
              ? Array.from(nested.children)
                  .filter(
                    (child) => child.localName.toLowerCase() === "li",
                  )
                  .map((child) => textOf(child.textContent))
                  .filter(Boolean)
              : [];

            return nestedItems.length
              ? {
                  text: textOf(ownText) || textOf(li.textContent),
                  children: nestedItems,
                }
              : textOf(ownText) || textOf(li.textContent);
          })
          .filter((item) =>
            typeof item === "string" ? Boolean(item) : Boolean(item.text),
          );

        if (items.length) {
          blocks.push({
            type: "list",
            items,
            style: tag === "ol" ? "numbered" : "bullet",
            fontSize: 10,
          } as DocumentBlock);
        }

        return;
      }

      if (tag === "img") {
        const src = node.getAttribute("src");

        if (src) {
          try {
            const imagePath = archivePath(path, src);
            const image = await convertImage(zip, imagePath);

            if (image) {
              blocks.push({
                type: "image",
                data: image.data,
                width: image.width,
                height: image.height,
                align: "center",
                alt: textOf(node.getAttribute("alt")),
              } as DocumentBlock);
            } else {
              warnings.add("One or more unsupported images were skipped.");
            }
          } catch {
            warnings.add("One or more invalid image paths were skipped.");
          }
        }

        return;
      }

      if (["script", "style", "nav", "svg", "noscript"].includes(tag)) {
        return;
      }

      for (const child of Array.from(node.children)) {
        await walk(child);
      }
    };

    for (const child of Array.from(body.children)) {
      await walk(child);
    }

    if (!hasHeading && chapterIndex > 0) {
      const chapterTitle = textOf(
        firstElement(chapterDoc, "title")?.textContent,
      );

      if (chapterTitle) {
        addHeading(chapterTitle, 1);
      }
    }
  }

  if (!blocks.length) {
    throw new Error("No readable text or images were found in this EPUB.");
  }

  if (blocks.length > MAX_BLOCKS) {
    throw new Error("This EPUB contains too much content to convert safely.");
  }

  const fonts = await getFonts();

  if (!fonts.he || !fonts.latin) {
    throw new Error("The required Hebrew or Latin fonts could not be loaded.");
  }

  const baseParams: DocumentParams = {
    title,
    blocks,
    fontEntries: [
      { fontData: fonts.he, fontRef: "/F3", lang: "he" },
      { fontData: fonts.latin, fontRef: "/F4", lang: "latin" },
    ],
  };

  const params: DocumentParams = headings.length
    ? { ...baseParams, outline: buildOutline(headings, baseParams) }
    : baseParams;

  const rawPdf = buildDocumentPDFBytes(params);
  const pdf = await PDFDocument.load(rawPdf);
  const brandedPdf = await saveBrandedPdf(pdf);

  return brandedPdf;
}

function sizeLabel(bytes: number) {
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export default function EpubToPdfWorkspace() {
  const { t, direction, language } = useLocalization();

  const {
    header,
    setHasFiles,
    setOpenFilePicker,
  } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);

  const [books, setBooks] = useState<Book[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const relatedTools =
    getRelatedTools("epub-to-pdf", "converters", 12) ?? [];

  const toolContent = getToolContent(language, "epub-to-pdf");

  useEffect(() => {
    setHasFiles(books.length > 0);
  }, [books.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());

    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  const statusLabels: Record<Status, string> = {
    ready: t("epubToPdf.statusReady"),
    converting: t("epubToPdf.statusConverting"),
    completed: t("epubToPdf.statusCompleted"),
    failed: t("epubToPdf.statusFailed"),
  };

  const errorKeyByMessage = {
    "The EPUB contains an unsupported resource path.": "epubToPdf.errorUnsupportedResourcePath",
    "The EPUB contains an invalid resource path.": "epubToPdf.errorInvalidResourcePath",
    "The EPUB contains an unsafe resource path.": "epubToPdf.errorUnsafeResourcePath",
    "The EPUB contains a path outside its archive.": "epubToPdf.errorPathOutsideArchive",
    "The EPUB contains invalid XML.": "epubToPdf.errorInvalidXml",
    "EPUB files must be 50 MB or smaller.": "epubToPdf.errorFileTooLarge",
    "This file is missing EPUB container metadata.": "epubToPdf.errorMissingContainer",
    "The EPUB package location is invalid.": "epubToPdf.errorInvalidPackageLocation",
    "The EPUB package document could not be found.": "epubToPdf.errorPackageNotFound",
    "The EPUB manifest is missing.": "epubToPdf.errorMissingManifest",
    "The EPUB reading order is missing.": "epubToPdf.errorMissingReadingOrder",
    "No readable chapters were found in this EPUB.": "epubToPdf.errorNoReadableChapters",
    "No readable text or images were found in this EPUB.": "epubToPdf.errorNoReadableContent",
    "This EPUB contains too much content to convert safely.": "epubToPdf.errorTooMuchContent",
    "The required Hebrew or Latin fonts could not be loaded.": "epubToPdf.errorFontsUnavailable",
  } as const;

  const getLocalizedError = (error: unknown) => {
    const errorMessage = error instanceof Error ? error.message : "";
    const key =
      errorKeyByMessage[
        errorMessage as keyof typeof errorKeyByMessage
      ];

    return t(key ?? "epubToPdf.conversionFailed");
  };

  const selectedBook =
    books.find((book) => book.id === selectedId) ?? books[0] ?? null;

  const addFiles = (selectedFiles: File[]) => {
    const accepted = selectedFiles.filter(
      (file) =>
        file.name.toLowerCase().endsWith(".epub") ||
        file.type === "application/epub+zip",
    );

    setMessage(
      accepted.length !== selectedFiles.length
        ? t("epubToPdf.onlyEpubFiles")
        : "",
    );

    if (!accepted.length) return;

    const newBooks = accepted.map((file) => ({
      id: crypto.randomUUID(),
      file,
      status: "ready" as const,
      outputName: `${baseName(file.name)}.pdf`,
    }));

    setBooks((current) => [...current, ...newBooks]);

    setSelectedId(
      (current) => current ?? newBooks[0]?.id ?? null,
    );
  };

  const updateBook = (id: string, patch: Partial<Book>) => {
    setBooks((current) =>
      current.map((book) =>
        book.id === id ? { ...book, ...patch } : book,
      ),
    );
  };

  const convertOne = async (book: Book) => {
    if (busy) return;

    setBusy(true);
    setMessage("");

    updateBook(book.id, {
      status: "converting",
      error: undefined,
    });

    try {
      const pdf = await convertEpub(book.file);

      updateBook(book.id, {
        status: "completed",
        pdf,
      });
    } catch (error) {
      updateBook(book.id, {
        status: "failed",
        error: getLocalizedError(error),
      });
    } finally {
      setBusy(false);
    }
  };

  const convertAll = async () => {
    if (busy || books.length === 0) return;

    setBusy(true);
    setMessage("");

    for (const book of books.filter(
      (item) => item.status !== "completed",
    )) {
      updateBook(book.id, {
        status: "converting",
        error: undefined,
      });

      try {
        const pdf = await convertEpub(book.file);

        updateBook(book.id, {
          status: "completed",
          pdf,
        });
      } catch (error) {
        updateBook(book.id, {
          status: "failed",
          error: getLocalizedError(error),
        });
      }
    }

    setBusy(false);
  };

  const downloadAll = async () => {
    if (busy) return;

    const completedBooks = books.filter((book) => book.pdf);

    if (!completedBooks.length) return;

    setBusy(true);

    try {
      const zip = new JSZip();
      const used = new Set<string>();

      for (const book of completedBooks) {
        const base = book.outputName.replace(/\.pdf$/i, "");

        let name = book.outputName;
        let suffix = 2;

        while (used.has(name.toLowerCase())) {
          name = `${base}-${suffix++}.pdf`;
        }

        used.add(name.toLowerCase());

        zip.file(name, new Uint8Array(book.pdf!));
      }

      downloadBlob(
        await zip.generateAsync({ type: "blob" }),
        "foxifile-converted-books.zip",
      );
    } catch {
      setMessage(t("epubToPdf.zipCreationFailed"));
    } finally {
      setBusy(false);
    }
  };

  const removeBook = (id: string) => {
    if (busy) return;

    const remaining = books.filter((book) => book.id !== id);

    setBooks(remaining);

    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? null);
    }

    setMessage("");
  };

  const completedCount = books.filter((book) => book.pdf).length;

  return (
    <main dir={direction} className={styles.page}>
      <section
        dir={direction}
        className={`tool-workspace remove-background-workspace ${styles.workspace}`}
        aria-label="EPUB to PDF workspace"
      >
        {books.length === 0 && (
          <div className="tool-page-header">
            {header}
          </div>
        )}

        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            addFiles(Array.from(event.target.files ?? []));
            event.target.value = "";
          }}
          onFilesDrop={(files) => {
            addFiles(Array.from(files));
          }}
          disabled={busy}
          accept=".epub,application/epub+zip"
          multiple
          showTrigger
          showHelper={books.length === 0}
          emptyState={books.length === 0}
          triggerLabel={
            books.length > 0
              ? t("epubToPdf.uploadMore")
              : t("epubToPdf.upload")
          }
          helperText={t("upload.privacy")}
          instructionText="Drag and drop your EPUB files here"
          wrapperClassName={books.length === 0 ? [styles.uploadEmpty, "ff-global-upload-frame"].filter(Boolean).join(" ") : styles.uploadHidden}
          icon={
            <svg
              width="48"
              height="48"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M5 18C12 14 20 15 27 20V47C20 42 12 41 5 45V18Z"
                stroke="#2563EB"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M27 20C34 15 42 14 49 18V45C42 41 34 42 27 47V20Z"
                fill="#EFF6FF"
                stroke="#2563EB"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M10 24C15 22 19 23 23 26M10 30C15 28 19 29 23 32M32 26C36 23 40 22 45 24M32 32C36 29 40 28 45 30"
                stroke="#64748B"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M49 31H55M52 27L56 31L52 35"
                stroke="#2563EB"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M55 39H58V50H48V39H51"
                stroke="#2563EB"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M51 43H55M51 46H55"
                stroke="#64748B"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          }
        />

        {books.length > 0 && (
          <div className={styles.content}>
            <div className={styles.fileColumn}>
              <div className="flip-image-file-panel">
                <div className="flip-image-section-heading">
                  <span>{t("epubToPdf.books")}</span>
                  <span>{books.length}</span>
                </div>

                <div className="flip-image-file-list">
                  {books.map((book) => (
                    <div
                      className={`flip-image-file-row${selectedBook?.id === book.id ? " is-selected" : ""}`}
                      key={book.id}
                    >
                      <button
                        type="button"
                        className="flip-image-file-select"
                        onClick={() => setSelectedId(book.id)}
                        disabled={busy}
                        aria-pressed={selectedBook?.id === book.id}
                      >
                        <div className={styles.fileIcon}>
                          EPUB
                        </div>

                        <span className="flip-image-file-details">
                          <strong
                            title={book.file.name}
                            className={styles.fileName}
                          >
                            <UploadedFileName
                              value={book.file.name}
                              focusable={false}
                            />
                          </strong>

                          <small className={styles.fileMetadata}>
                            {sizeLabel(book.file.size)}
                            {book.status !== "ready" &&
                              ` ֲ· ${statusLabels[book.status]}`}
                          </small>
                        </span>
                      </button>

                      <div className={styles.fileActions}>
                        {book.pdf ? (
                          <button
                            type="button"
                            className="add-text-to-image-secondary-button"
                            onClick={() =>
                              downloadPdf(book.pdf!, book.outputName)
                            }
                            title={t("epubToPdf.downloadPdfTitle")}
                          >
                            {t("epubToPdf.save")}
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="add-text-to-image-secondary-button"
                            onClick={() => void convertOne(book)}
                            disabled={
                              busy || book.status === "converting"
                            }
                          >
                            {book.status === "converting"
                              ? "..."
                              : t("epubToPdf.convert")}
                          </button>
                        )}

                        <button
                          type="button"
                          className="flip-image-remove-button"
                          onClick={() => removeBook(book.id)}
                          disabled={busy}
                          aria-label={t("epubToPdf.removeFileAria", {
                            name: book.file.name,
                          })}
                          title={t("epubToPdf.removeFile")}
                        >
                          ֳ—
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.groupActions}>
                <button
                  className="action-button pdf-action-button"
                  type="button"
                  disabled={
                    busy ||
                    books.every((book) => book.status === "completed")
                  }
                  onClick={() => void convertAll()}
                >
                  {busy
                    ? t("epubToPdf.processingBooks")
                    : books.length > 1
                      ? t("epubToPdf.convertAllBooks", {
                          count: books.length,
                        })
                      : t("epubToPdf.convertToPdf")}
                </button>

                <div className={styles.secondaryActions}>
                  {completedCount > 0 && (
                    <button
                      type="button"
                      className="add-text-to-image-secondary-button"
                      onClick={() => void downloadAll()}
                      disabled={busy}
                    >
                      {t("epubToPdf.downloadZip", {
                        count: completedCount,
                      })}
                    </button>
                  )}

                  <button
                    type="button"
                    className="add-text-to-image-secondary-button"
                    onClick={() => {
                      setBooks([]);
                      setSelectedId(null);
                      setMessage("");
                    }}
                    disabled={busy}
                  >
                    {t("epubToPdf.clearAll")}
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.previewColumn}>
              {selectedBook ? (
                <div className="flip-image-preview-panel">
                  <div className="flip-image-section-heading">
                    <span>
                      {t("epubToPdf.bookPreview", {
                        name: selectedBook.file.name,
                      })}
                    </span>
                    <span>{sizeLabel(selectedBook.file.size)}</span>
                  </div>

                  <div className={styles.previewContent}>
                    <div className={styles.previewDetail}>
                      <span className={styles.previewLabel}>
                        {t("epubToPdf.filename")}
                      </span>

                      <strong className={styles.previewFilename}>
                        <UploadedFileName value={selectedBook.file.name} />
                      </strong>
                    </div>

                    <div className={styles.previewDetail}>
                      <span className={styles.previewLabel}>
                        {t("epubToPdf.conversionStatus")}
                      </span>

                      <span
                        className={`${styles.status} ${
                          selectedBook.status === "completed"
                            ? styles.statusCompleted
                            : selectedBook.status === "failed"
                              ? styles.statusFailed
                              : ""
                        }`}
                      >
                        {statusLabels[selectedBook.status]}
                      </span>
                    </div>

                    {selectedBook.error && (
                      <div className={styles.fileError}>
                        {selectedBook.error}
                      </div>
                    )}

                    {selectedBook.pdf && (
                      <div className={styles.exportPanel}>
                        <span className={styles.previewLabel}>
                          {t("epubToPdf.readyForExport")}
                        </span>

                        <button
                          className="watermark-image-export-button"
                          type="button"
                          onClick={() =>
                            downloadPdf(
                              selectedBook.pdf!,
                              selectedBook.outputName,
                            )
                          }
                        >
                          {t("epubToPdf.downloadConvertedPdf")}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {message && (
          <p className="pdf-error" role="alert">
            {message}
          </p>
        )}
      </section>

      {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/epub-to-pdf-illustration.png"
            alt="Convert an EPUB ebook into a PDF document"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />

      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}