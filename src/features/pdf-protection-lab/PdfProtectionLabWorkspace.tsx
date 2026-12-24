"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";

type PdfDocument = {
  numPages: number;
  getPage: (pageNumber: number) => Promise<{
    getViewport: (options: { scale: number }) => {
      width: number;
      height: number;
    };
    render: (options: {
      canvas: HTMLCanvasElement;
      canvasContext: CanvasRenderingContext2D;
      viewport: { width: number; height: number };
    }) => { promise: Promise<void>; cancel: () => void };
  }>;

};

function FoxiPdfReaderPreview({ blob }: { blob: Blob }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [renderError, setRenderError] = useState("");

  useEffect(() => {
    let cancelled = false;
    let destroyLoadingTask: (() => Promise<void>) | null = null;
    let renderTask: { cancel: () => void } | null = null;

    async function renderPage() {
      try {
        setRenderError("");

        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const bytes = new Uint8Array(await blob.arrayBuffer());
        const loadingTask = pdfjs.getDocument({
          data: bytes,
          disableWorkerRendering: true,
        });

        destroyLoadingTask = () => loadingTask.destroy();

        const loadedDocument = await loadingTask.promise;

        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        const document = loadedDocument as unknown as PdfDocument;
        const page = await document.getPage(1);

        if (cancelled) return;

        const viewport = page.getViewport({ scale: 1 });
        const displayCanvas = canvasRef.current;

        if (!displayCanvas) return;

        const renderCanvas = window.document.createElement("canvas");
        renderCanvas.width = Math.ceil(viewport.width);
        renderCanvas.height = Math.ceil(viewport.height);

        const context = renderCanvas.getContext("2d");

        if (!context) {
          throw new Error("Could not initialize the PDF preview canvas.");
        }

        const task = page.render({
          canvas: renderCanvas,
          canvasContext: context,
          viewport,
        });

        renderTask = task;
        await task.promise;

        if (cancelled) return;

        const displayContext = displayCanvas.getContext("2d");

        if (!displayContext) {
          throw new Error("Could not initialize the PDF display canvas.");
        }

        displayCanvas.width = renderCanvas.width;
        displayCanvas.height = renderCanvas.height;
        displayContext.drawImage(renderCanvas, 0, 0);

        renderCanvas.width = 0;
        renderCanvas.height = 0;
      } catch (cause) {
        if (!cancelled) {
          setRenderError(
            cause instanceof Error
              ? cause.message
              : "Could not render this PDF page.",
          );
        }
      }
    }

    void renderPage();

    return () => {
      cancelled = true;
      renderTask?.cancel();

      if (destroyLoadingTask) {
        void destroyLoadingTask();
      }
    };
  }, [blob]);

  if (renderError) {
    return (
      <p role="alert" style={{ color: "#e58b78", lineHeight: 1.6 }}>
        Could not display this page: {renderError}
      </p>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        overflow: "auto",
        textAlign: "center",
        padding: 12,
        boxSizing: "border-box",
      }}
    >
      <canvas
        ref={canvasRef}
        aria-label="PDF page preview"
        style={{
          display: "inline-block",
          maxWidth: "100%",
          height: "auto",
          background: "#fff",
          boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
        }}
      />
    </div>
  );
}
type ExtractedPage = {
  fileName: string;
  originalPageNumber: number;
  status: "Protected" | "Ordinary";
  blob: Blob;
};

type ProtectedPageMetadata = {
  format: "foxipdf-page";
  version: 1;
  documentId: string;
  pageId: string;
  originalPageNumber: number;
  encryption: {
    algorithm: "AES-256-GCM";
    tagLength: 128;
  };
  kdf: {
    algorithm: "PBKDF2";
    hash: "SHA-256";
    iterations: number;
    salt: string;
  };
  iv: string;
};

function PageNumberTile({
  pageNumber,
  selected,
  active,
  disabled,
  onClick,
}: {
  pageNumber: number;
  selected: boolean;
  active: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="pdf-protection-lab-page-tile"
      data-selected={selected ? "true" : "false"}
      data-active={active ? "true" : "false"}
      aria-pressed={selected}
      aria-label={`Page ${pageNumber}${selected ? ", selected for protection" : ""}`}
      disabled={disabled}
      onClick={onClick}
    >
      {pageNumber}
    </button>
  );
}

function PdfPagePreview({
  document,
  pageNumber,
  onOpen,
}: {
  document: PdfDocument;
  pageNumber: number;
  onOpen: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    let renderTask: { cancel: () => void } | undefined;

    async function renderPage() {
      const canvas = canvasRef.current;
      if (!canvas) return;

      try {
        const page = await document.getPage(pageNumber);
        if (cancelled) return;

        const viewport = page.getViewport({ scale: 1.15 });
        const context = canvas.getContext("2d");
        if (!context) return;

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        const task = page.render({ canvas, canvasContext: context, viewport });
        renderTask = task;
        await task.promise;
      } catch (error) {
        if (!cancelled) {
          console.error(`Could not render preview page ${pageNumber}:`, error);
        }
      }
    }

    void renderPage();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [document, pageNumber]);

  return (
    <button
      type="button"
      className="pdf-protection-lab-active-page-button"
      onClick={onOpen}
      aria-label={`Enlarge preview of page ${pageNumber}`}
    >
      <canvas ref={canvasRef} />
      <span>Click to enlarge</span>
    </button>
  );
}

function PagePreviewModal({
  document,
  pageNumber,
  selected,
  disabled,
  onClose,
  onNavigate,
  onToggle,
}: {
  document: PdfDocument;
  pageNumber: number;
  selected: boolean;
  disabled: boolean;
  onClose: () => void;
  onNavigate: (pageNumber: number) => void;
  onToggle: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [zoom, setZoom] = useState(1.5);

  useEffect(() => {
    let cancelled = false;
    let renderTask: { cancel: () => void } | undefined;

    async function renderPage() {
      const canvas = canvasRef.current;
      if (!canvas) return;

      try {
        const page = await document.getPage(pageNumber);
        if (cancelled) return;

        const viewport = page.getViewport({ scale: zoom });
        const context = canvas.getContext("2d");
        if (!context) return;

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        const task = page.render({ canvas, canvasContext: context, viewport });
        renderTask = task;
        await task.promise;
      } catch (error) {
        if (!cancelled) {
          console.error(`Could not render enlarged page ${pageNumber}:`, error);
        }
      }
    }

    void renderPage();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [document, pageNumber, zoom]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" && pageNumber > 1) {
        onNavigate(pageNumber - 1);
      }
      if (event.key === "ArrowRight" && pageNumber < document.numPages) {
        onNavigate(pageNumber + 1);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [document.numPages, pageNumber, onClose, onNavigate]);

  return (
    <div
      className="pdf-protection-lab-preview-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="pdf-protection-lab-preview-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`Page ${pageNumber} enlarged preview`}
      >
        <header className="pdf-protection-lab-preview-header">
          <strong>Page {pageNumber} of {document.numPages}</strong>
          <button type="button" onClick={onClose}>Close</button>
        </header>

        <div className="pdf-protection-lab-preview-navigation">
          <button
            type="button"
            onClick={() => onNavigate(pageNumber - 1)}
            disabled={pageNumber <= 1}
          >
            Previous page
          </button>
          <button
            type="button"
            onClick={() => onNavigate(pageNumber + 1)}
            disabled={pageNumber >= document.numPages}
          >
            Next page
          </button>
          <button type="button" onClick={onToggle} disabled={disabled}>
            {selected ? "Deselect page" : "Select page"}
          </button>
        </div>

        <label className="pdf-protection-lab-zoom-control">
          <span>Zoom: {Math.round(zoom * 100)}%</span>
          <input
            type="range"
            min="0.75"
            max="2.5"
            step="0.05"
            value={zoom}
            onChange={(event) => setZoom(Number(event.target.value))}
          />
        </label>

        <div className="pdf-protection-lab-preview-canvas-wrap">
          <canvas ref={canvasRef} className="pdf-protection-lab-preview-canvas" />
        </div>
      </section>
    </div>
  );
}
type CryptoBytes = Uint8Array<ArrayBuffer>;

const PDF_PROTECTION_KDF_ITERATIONS = 600000;

function randomBytes(length: number): CryptoBytes {
  const bytes = new Uint8Array(new ArrayBuffer(length));
  return crypto.getRandomValues(bytes);
}

function randomHex(length: number): string {
  return Array.from(randomBytes(length))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function derivePageEncryptionKey(
  password: string,
  salt: CryptoBytes,
): Promise<CryptoKey> {
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );

  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: PDF_PROTECTION_KDF_ITERATIONS,
      hash: "SHA-256",
    },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

function createPageAdditionalData(
  documentId: string,
  pageId: string,
  pageNumber: number,
): CryptoBytes {
  // All variable fields have constrained formats: hexadecimal IDs and an integer.
  const canonicalContext = [
    "foxipdf",
    "1",
    documentId,
    pageId,
    String(pageNumber),
  ].join("|");

  return new TextEncoder().encode(canonicalContext);
}

function equalBytes(left: Uint8Array, right: Uint8Array): boolean {
  if (left.length !== right.length) return false;

  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left[index] ^ right[index];
  }
  return difference === 0;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;

  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(
      ...bytes.subarray(offset, offset + chunkSize),
    );
  }

  return btoa(binary);
}

function base64ToBytes(value: string): CryptoBytes {
  const binary = atob(value);
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

function createEncryptedPageEnvelope(
  metadata: ProtectedPageMetadata,
  ciphertext: CryptoBytes,
): Blob {
  const magic = new TextEncoder().encode("FOXIPDF");
  const headerBytes = new TextEncoder().encode(JSON.stringify(metadata));

  // Fixed prefix: 7-byte magic, 2-byte version, 4-byte header length.
  const prefix = new Uint8Array(new ArrayBuffer(13));
  prefix.set(magic, 0);

  const view = new DataView(prefix.buffer);
  view.setUint16(7, 1, false);
  view.setUint32(9, headerBytes.length, false);

  const envelope = new Uint8Array(
    new ArrayBuffer(prefix.length + headerBytes.length + ciphertext.length),
  );

  envelope.set(prefix, 0);
  envelope.set(headerBytes, prefix.length);
  envelope.set(ciphertext, prefix.length + headerBytes.length);

  return new Blob([envelope.buffer], {
    type: "application/octet-stream",
  });
}
type EncryptedPageArtifact = {
  fileName: string;
  originalPageNumber: number;
  status: "Protected";
  blob: Blob;
  metadata: ProtectedPageMetadata;
};

type ParsedEncryptedPageEnvelope = {
  metadata: ProtectedPageMetadata;
  ciphertext: CryptoBytes;
};

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function decodeCanonicalBase64(
  value: unknown,
  expectedLength: number,
  fieldName: string,
): CryptoBytes {
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`Invalid encrypted file: ${fieldName} is missing.`);
  }

  let decoded: CryptoBytes;

  try {
    decoded = base64ToBytes(value);
  } catch {
    throw new Error(`Invalid encrypted file: ${fieldName} is not valid Base64.`);
  }

  if (
    decoded.length !== expectedLength ||
    bytesToBase64(decoded) !== value
  ) {
    throw new Error(`Invalid encrypted file: ${fieldName} has an invalid length or encoding.`);
  }

  return decoded;
}

function parseEncryptedPageEnvelope(
  bytes: CryptoBytes,
): ParsedEncryptedPageEnvelope {
  const fixedHeaderLength = 13;
  const minimumCiphertextLength = 16;

  if (bytes.length < fixedHeaderLength + minimumCiphertextLength) {
    throw new Error("Invalid encrypted file: the file is too short.");
  }

  const expectedMagic = new TextEncoder().encode("FOXIPDF");

  for (let index = 0; index < expectedMagic.length; index += 1) {
    if (bytes[index] !== expectedMagic[index]) {
      throw new Error("Invalid encrypted file: unrecognized file signature.");
    }
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const envelopeVersion = view.getUint16(7, false);
  const headerLength = view.getUint32(9, false);

  if (envelopeVersion !== 1) {
    throw new Error("Unsupported encrypted file version.");
  }

  if (
    headerLength === 0 ||
    headerLength > 16384 ||
    fixedHeaderLength + headerLength + minimumCiphertextLength > bytes.length
  ) {
    throw new Error("Invalid encrypted file: header length is invalid.");
  }

  const headerStart = fixedHeaderLength;
  const headerEnd = headerStart + headerLength;
  const headerBytes = bytes.slice(headerStart, headerEnd);

  let metadataValue: unknown;

  try {
    const headerText = new TextDecoder("utf-8", { fatal: true }).decode(headerBytes);
    metadataValue = JSON.parse(headerText);
  } catch {
    throw new Error("Invalid encrypted file: metadata is malformed.");
  }

  if (!isPlainRecord(metadataValue)) {
    throw new Error("Invalid encrypted file: metadata structure is invalid.");
  }

  const encryption = metadataValue.encryption;
  const kdf = metadataValue.kdf;

  if (
    metadataValue.format !== "foxipdf-page" ||
    metadataValue.version !== 1 ||
    typeof metadataValue.documentId !== "string" ||
    !/^[0-9a-f]{32}$/.test(metadataValue.documentId) ||
    typeof metadataValue.pageId !== "string" ||
    !/^[0-9a-f]{32}$/.test(metadataValue.pageId) ||
    !Number.isSafeInteger(metadataValue.originalPageNumber) ||
    (metadataValue.originalPageNumber as number) < 1 ||
    !isPlainRecord(encryption) ||
    encryption.algorithm !== "AES-256-GCM" ||
    encryption.tagLength !== 128 ||
    !isPlainRecord(kdf) ||
    kdf.algorithm !== "PBKDF2" ||
    kdf.hash !== "SHA-256" ||
    kdf.iterations !== PDF_PROTECTION_KDF_ITERATIONS
  ) {
    throw new Error("Unsupported or invalid encrypted file metadata.");
  }

  const salt = decodeCanonicalBase64(kdf.salt, 16, "salt");
  const iv = decodeCanonicalBase64(metadataValue.iv, 12, "IV");

  const ciphertext = new Uint8Array(
    new ArrayBuffer(bytes.length - headerEnd),
  );
  ciphertext.set(bytes.subarray(headerEnd));

  if (ciphertext.length < minimumCiphertextLength) {
    throw new Error("Invalid encrypted file: encrypted data is incomplete.");
  }

  const metadata: ProtectedPageMetadata = {
    format: "foxipdf-page",
    version: 1,
    documentId: metadataValue.documentId,
    pageId: metadataValue.pageId,
    originalPageNumber: metadataValue.originalPageNumber as number,
    encryption: {
      algorithm: "AES-256-GCM",
      tagLength: 128,
    },
    kdf: {
      algorithm: "PBKDF2",
      hash: "SHA-256",
      iterations: PDF_PROTECTION_KDF_ITERATIONS,
      salt: bytesToBase64(salt),
    },
    iv: bytesToBase64(iv),
  };

  return { metadata, ciphertext };
}

async function decryptEncryptedPageFile(
  file: File,
  password: string,
): Promise<{ blob: Blob; originalPageNumber: number }> {
  if (!file || file.size === 0) {
    throw new Error("Choose a valid encrypted page file.");
  }

  if (!password || password.length === 0) {
    throw new Error("Enter the password for this protected page.");
  }

  const fileBuffer = await file.arrayBuffer();
  const fileBytes = new Uint8Array(new ArrayBuffer(fileBuffer.byteLength));
  fileBytes.set(new Uint8Array(fileBuffer));

  const { metadata, ciphertext } = parseEncryptedPageEnvelope(fileBytes);
  const salt = decodeCanonicalBase64(metadata.kdf.salt, 16, "salt");
  const iv = decodeCanonicalBase64(metadata.iv, 12, "IV");
  const key = await derivePageEncryptionKey(password, salt);
  const additionalData = createPageAdditionalData(
    metadata.documentId,
    metadata.pageId,
    metadata.originalPageNumber,
  );

  let plaintext: CryptoBytes;

  try {
    const decryptedBuffer = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv,
        additionalData,
        tagLength: metadata.encryption.tagLength,
      },
      key,
      ciphertext,
    );

    plaintext = new Uint8Array(new ArrayBuffer(decryptedBuffer.byteLength));
    plaintext.set(new Uint8Array(decryptedBuffer));
  } catch {
    throw new Error(
      "Could not decrypt this file. The password may be incorrect or the file may be damaged.",
    );
  }

  let restoredDocument: PDFDocument;

  try {
    restoredDocument = await PDFDocument.load(plaintext);
  } catch {
    throw new Error("Decryption completed, but the restored data is not a valid PDF.");
  }

  if (restoredDocument.getPageCount() !== 1) {
    throw new Error("The decrypted PDF does not contain exactly one page.");
  }

  return {
    blob: new Blob([plaintext.buffer], { type: "application/pdf" }),
    originalPageNumber: metadata.originalPageNumber,
  };
}
async function encryptExtractedPage(
  page: ExtractedPage,
  password: string,
  documentId: string,
): Promise<EncryptedPageArtifact> {
  if (page.status !== "Protected") {
    throw new Error("Only pages marked Protected can be encrypted.");
  }

  if (password.length < 8) {
    throw new Error("The page password must contain at least 8 characters.");
  }

  if (!/^[0-9a-f]{32}$/.test(documentId)) {
    throw new Error("Invalid document identifier.");
  }

  if (!Number.isSafeInteger(page.originalPageNumber) || page.originalPageNumber < 1) {
    throw new Error("Invalid original page number.");
  }

  const pageId = randomHex(16);
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const additionalData = createPageAdditionalData(
    documentId,
    pageId,
    page.originalPageNumber,
  );

  const sourceBuffer = await page.blob.arrayBuffer();
  const plaintext = new Uint8Array(new ArrayBuffer(sourceBuffer.byteLength));
  plaintext.set(new Uint8Array(sourceBuffer));

  const key = await derivePageEncryptionKey(password, salt);

  const encryptedBuffer = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
      additionalData,
      tagLength: 128,
    },
    key,
    plaintext,
  );

  const ciphertext = new Uint8Array(new ArrayBuffer(encryptedBuffer.byteLength));
  ciphertext.set(new Uint8Array(encryptedBuffer));

  const metadata: ProtectedPageMetadata = {
    format: "foxipdf-page",
    version: 1,
    documentId,
    pageId,
    originalPageNumber: page.originalPageNumber,
    encryption: {
      algorithm: "AES-256-GCM",
      tagLength: 128,
    },
    kdf: {
      algorithm: "PBKDF2",
      hash: "SHA-256",
      iterations: PDF_PROTECTION_KDF_ITERATIONS,
      salt: bytesToBase64(salt),
    },
    iv: bytesToBase64(iv),
  };

  const encryptedBlob = createEncryptedPageEnvelope(metadata, ciphertext);

  // Immediately decrypt the generated ciphertext and compare the exact bytes.
  const decryptedBuffer = await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv,
      additionalData,
      tagLength: 128,
    },
    key,
    ciphertext,
  );

  const decrypted = new Uint8Array(new ArrayBuffer(decryptedBuffer.byteLength));
  decrypted.set(new Uint8Array(decryptedBuffer));

  if (!equalBytes(plaintext, decrypted)) {
    throw new Error(
      "Encryption verification failed: decrypted bytes do not match the extracted page.",
    );
  }

  // Confirm that the restored bytes are still a valid one-page PDF.
  const validationDocument = await PDFDocument.load(decrypted);

  if (validationDocument.getPageCount() !== 1) {
    throw new Error(
      "Encryption verification failed: the restored PDF does not contain exactly one page.",
    );
  }

  return {
    fileName: page.fileName.replace(/\.pdf$/i, ".enc"),
    originalPageNumber: page.originalPageNumber,
    status: "Protected",
    blob: encryptedBlob,
    metadata,
  };
}
type OrdinaryPageArtifact = {
  fileName: string;
  originalPageNumber: number;
  status: "Ordinary";
  blob: Blob;
};

type ProcessedPageArtifact = OrdinaryPageArtifact | EncryptedPageArtifact;
type FoxiPdfManifestPage = {
  pageId: string;
  index: number;
  originalPageNumber: number;
  protection: "password" | "none";
  path: string;
  sha256: string;
};

type FoxiPdfManifest = {
  format: "foxipdf";
  version: 1;
  documentId: string;
  pageCount: number;
  pages: FoxiPdfManifestPage[];
};

type FoxiPdfReaderSummary = {
  fileName: string;
  documentId: string;
  pageCount: number;
  protectedCount: number;
  ordinaryCount: number;
};

const FOXIPDF_MAX_ARCHIVE_BYTES = 250 * 1024 * 1024;
const FOXIPDF_MAX_MANIFEST_BYTES = 1024 * 1024;
const FOXIPDF_MAX_PAGE_COUNT = 1000;
const FOXIPDF_MAX_PAGE_BYTES = 100 * 1024 * 1024;
const FOXIPDF_MAX_TOTAL_PAGE_BYTES = 1024 * 1024 * 1024;

async function validateFoxiPdfArchive(file: File): Promise<{ summary: FoxiPdfReaderSummary; zip: JSZip; pages: FoxiPdfManifestPage[] }> {
  if (file.size === 0 || file.size > FOXIPDF_MAX_ARCHIVE_BYTES) {
    throw new Error("The archive is empty or exceeds the 250 MB size limit.");
  }

  const zip = await JSZip.loadAsync(file, {
    checkCRC32: true,
    createFolders: false,
  });

  const entries = Object.entries(zip.files);

  if (entries.length === 0) {
    throw new Error("The archive contains no files.");
  }

  for (const [entryName, entry] of entries) {
    if (
      entry.unsafeOriginalName &&
      entry.unsafeOriginalName !== entry.name
    ) {
      throw new Error("The archive contains an unsafe or altered file path.");
    }

    if (
      entryName !== entry.name ||
      entryName.startsWith("/") ||
      entryName.includes("\\") ||
      entryName.split("/").some(
        (part) => part === "." || part === "..",
      )
    ) {
      throw new Error("The archive contains an invalid file path.");
    }

    if (entry.dir && entryName !== "pages/") {
      throw new Error("The archive contains an unexpected directory.");
    }
  }

  const manifestEntry = zip.file("manifest.json");

  if (!manifestEntry || manifestEntry.dir) {
    throw new Error("The archive is missing its manifest.json file.");
  }

  const manifestBytes = await manifestEntry.async("uint8array");

  if (
    manifestBytes.length === 0 ||
    manifestBytes.length > FOXIPDF_MAX_MANIFEST_BYTES
  ) {
    throw new Error("The archive manifest is empty or exceeds 1 MB.");
  }

  let parsedManifest: unknown;

  try {
    const manifestText = new TextDecoder("utf-8", {
      fatal: true,
    }).decode(manifestBytes);

    parsedManifest = JSON.parse(manifestText);
  } catch {
    throw new Error("The archive manifest is malformed or not valid UTF-8.");
  }

  if (!isPlainRecord(parsedManifest)) {
    throw new Error("The archive manifest must be a JSON object.");
  }

  const manifest = parsedManifest as unknown as FoxiPdfManifest;

  if (
    manifest.format !== "foxipdf" ||
    manifest.version !== 1 ||
    typeof manifest.documentId !== "string" ||
    !/^[a-f0-9]{32}$/.test(manifest.documentId) ||
    !Number.isSafeInteger(manifest.pageCount) ||
    manifest.pageCount < 1 ||
    manifest.pageCount > FOXIPDF_MAX_PAGE_COUNT ||
    !Array.isArray(manifest.pages) ||
    manifest.pages.length !== manifest.pageCount
  ) {
    throw new Error("The archive manifest has unsupported or invalid metadata.");
  }

  const pageIds = new Set<string>();
  const expectedPaths = new Set<string>(["manifest.json", "pages/"]);
  let totalPageBytes = 0;
  let protectedCount = 0;
  let ordinaryCount = 0;

  for (let index = 0; index < manifest.pages.length; index += 1) {
    const pageValue: unknown = manifest.pages[index];

    if (!isPlainRecord(pageValue)) {
      throw new Error("A page record in the manifest is malformed.");
    }

    const page = pageValue as unknown as FoxiPdfManifestPage;
    const pageNumber = index + 1;

    if (
      typeof page.pageId !== "string" ||
      !/^[a-f0-9]{32}$/.test(page.pageId) ||
      pageIds.has(page.pageId) ||
      page.index !== index ||
      page.originalPageNumber !== pageNumber ||
      (page.protection !== "password" && page.protection !== "none") ||
      typeof page.sha256 !== "string" ||
      !/^[a-f0-9]{64}$/.test(page.sha256)
    ) {
      throw new Error("The manifest contains an invalid or duplicated page record.");
    }

    pageIds.add(page.pageId);

    const extension = page.protection === "password" ? ".enc" : ".pdf";
    const expectedFileName =
      "page-" + String(pageNumber).padStart(4, "0") + extension;
    const expectedPath = "pages/" + expectedFileName;

    if (page.path !== expectedPath) {
      throw new Error("A manifest page path does not match its expected position.");
    }

    expectedPaths.add(expectedPath);

    const pageEntry = zip.file(expectedPath);

    if (!pageEntry || pageEntry.dir) {
      throw new Error("The archive is missing " + expectedPath + ".");
    }

    const pageBytes = await pageEntry.async("uint8array");

    if (
      pageBytes.length === 0 ||
      pageBytes.length > FOXIPDF_MAX_PAGE_BYTES
    ) {
      throw new Error(expectedFileName + " is empty or exceeds 100 MB.");
    }

    totalPageBytes += pageBytes.length;

    if (totalPageBytes > FOXIPDF_MAX_TOTAL_PAGE_BYTES) {
      throw new Error("The total extracted page data exceeds 1 GB.");
    }

    const digest = await crypto.subtle.digest(
      "SHA-256",
      pageBytes.slice().buffer,
    );

    const actualHash = Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

    if (actualHash !== page.sha256) {
      throw new Error("SHA-256 validation failed for " + expectedFileName + ".");
    }

    if (page.protection === "password") {
      const envelopeBytes = new Uint8Array(new ArrayBuffer(pageBytes.byteLength));
      envelopeBytes.set(pageBytes);
      const parsedEnvelope = parseEncryptedPageEnvelope(envelopeBytes);

      if (
        parsedEnvelope.metadata.documentId !== manifest.documentId ||
        parsedEnvelope.metadata.pageId !== page.pageId ||
        parsedEnvelope.metadata.originalPageNumber !== pageNumber
      ) {
        throw new Error(
          "Protected page metadata does not match the manifest for " +
            expectedFileName +
            ".",
        );
      }

      protectedCount += 1;
    } else {
      const pdf = await PDFDocument.load(pageBytes);

      if (pdf.getPageCount() !== 1) {
        throw new Error(
          expectedFileName + " does not contain exactly one PDF page.",
        );
      }

      ordinaryCount += 1;
    }
  }

  if (protectedCount === 0) {
    throw new Error("The archive contains no password-protected pages.");
  }

  if (entries.length !== expectedPaths.size) {
    throw new Error("The archive contains missing or unexpected entries.");
  }

  for (const [entryName] of entries) {
    if (!expectedPaths.has(entryName)) {
      throw new Error("The archive contains an undeclared file: " + entryName);
    }
  }

  const summary: FoxiPdfReaderSummary = {
    fileName: file.name,
    documentId: manifest.documentId,
    pageCount: manifest.pageCount,
    protectedCount,
    ordinaryCount,
  };

  return {
    summary,
    zip,
    pages: manifest.pages,
  };
}

async function createFoxiPdfArchive(
  pages: ProcessedPageArtifact[],
): Promise<Blob> {
  if (pages.length === 0) {
    throw new Error("There are no processed pages to package.");
  }

  const protectedPages = pages.filter(
    (page): page is EncryptedPageArtifact => page.status === "Protected",
  );

  if (protectedPages.length === 0) {
    throw new Error("At least one protected page is required.");
  }

  const documentId = protectedPages[0].metadata.documentId;

  if (!/^[a-f0-9]{32}$/.test(documentId)) {
    throw new Error("The document ID is invalid.");
  }

  const zip = new JSZip();
  const manifestPages: FoxiPdfManifestPage[] = [];
  const pageIds = new Set<string>();

  for (let index = 0; index < pages.length; index += 1) {
    const page = pages[index];
    const pageNumber = index + 1;
    const extension = page.status === "Protected" ? ".enc" : ".pdf";
    const expectedFileName =
      "page-" + String(pageNumber).padStart(4, "0") + extension;

    if (
      page.originalPageNumber !== pageNumber ||
      page.fileName !== expectedFileName
    ) {
      throw new Error(
        "Page order or filename validation failed. Process the pages again.",
      );
    }

    const pageId =
      page.status === "Protected"
        ? page.metadata.pageId
        : randomHex(16);

    if (!/^[a-f0-9]{32}$/.test(pageId) || pageIds.has(pageId)) {
      throw new Error("A page ID is invalid or duplicated.");
    }

    pageIds.add(pageId);

    const pageBytes = new Uint8Array(await page.blob.arrayBuffer());

    if (page.status === "Protected") {
      const parsed = parseEncryptedPageEnvelope(pageBytes);

      if (
        parsed.metadata.documentId !== documentId ||
        parsed.metadata.pageId !== page.metadata.pageId ||
        parsed.metadata.originalPageNumber !== pageNumber
      ) {
        throw new Error(
          "Protected page metadata does not match the document.",
        );
      }
    } else {
      const validationDocument = await PDFDocument.load(pageBytes);

      if (validationDocument.getPageCount() !== 1) {
        throw new Error(
          "An ordinary page does not contain exactly one PDF page.",
        );
      }
    }

    const digest = await crypto.subtle.digest(
      "SHA-256",
      pageBytes.buffer,
    );

    const sha256 = Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

    const archivePath = "pages/" + expectedFileName;

    zip.file(archivePath, pageBytes);

    manifestPages.push({
      pageId,
      index,
      originalPageNumber: pageNumber,
      protection: page.status === "Protected" ? "password" : "none",
      path: archivePath,
      sha256,
    });
  }

  if (manifestPages.length !== pages.length) {
    throw new Error("The manifest does not contain every document page.");
  }

  const manifest: FoxiPdfManifest = {
    format: "foxipdf",
    version: 1,
    documentId,
    pageCount: pages.length,
    pages: manifestPages,
  };

  zip.file("manifest.json", JSON.stringify(manifest, null, 2));

  return zip.generateAsync({
    type: "blob",
    mimeType: "application/zip",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });
}

export default function PdfProtectionLabWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "pdf-protection-lab");
  const inputRef = useRef<HTMLInputElement>(null);
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();
  const [file, setFile] = useState<File | null>(null);
  const [pdfDocument, setPdfDocument] = useState<PdfDocument | null>(null);
  const [selectedPages, setSelectedPages] = useState<Set<number>>(new Set());
  const [previewPageNumber, setPreviewPageNumber] = useState<number | null>(null);
  const [activePageNumber, setActivePageNumber] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [passwordMode, setPasswordMode] = useState<"shared" | "individual">("shared");
  const [sharedPassword, setSharedPassword] = useState("");
  const [sharedPasswordConfirmation, setSharedPasswordConfirmation] = useState("");
  const [pagePasswords, setPagePasswords] = useState<Record<number, string>>({});
  const [cryptoTestRunning, setCryptoTestRunning] = useState(false);
  const [cryptoTestPassed, setCryptoTestPassed] = useState(false);
  const [cryptoTestStatus, setCryptoTestStatus] = useState("");
  const [cryptoTestResults, setCryptoTestResults] = useState<string[]>([]);
  const [extractingPages, setExtractingPages] = useState(false);
  const [extractionStatus, setExtractionStatus] = useState("");
  const [extractedPages, setExtractedPages] = useState<ExtractedPage[]>([]);
  const [encryptingPages, setEncryptingPages] = useState(false);
  const [processingStatus, setProcessingStatus] = useState("");
  const [processedPages, setProcessedPages] = useState<ProcessedPageArtifact[]>([]);
  const [packagingArchive, setPackagingArchive] = useState(false);
  const [archiveStatus, setArchiveStatus] = useState("");
  const relatedTools = getRelatedTools("pdf-protection-lab", "pdf", 12);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [foxiPdfArchive, setFoxiPdfArchive] = useState<{
    blob: Blob;
    fileName: string;
  } | null>(null);
  const [decryptionFile, setDecryptionFile] = useState<File | null>(null);
  const [decryptionPassword, setDecryptionPassword] = useState("");
  const [decryptingFile, setDecryptingFile] = useState(false);
  const [decryptionStatus, setDecryptionStatus] = useState("");
  const [decryptedPage, setDecryptedPage] = useState<{
    blob: Blob;
    fileName: string;
    originalPageNumber: number;
  } | null>(null);
  const [removeProtectionFile, setRemoveProtectionFile] = useState<File | null>(null);
  const [removeProtectionArchive, setRemoveProtectionArchive] = useState<{
    summary: FoxiPdfReaderSummary;
    zip: JSZip;
    pages: FoxiPdfManifestPage[];
  } | null>(null);
  const [removeProtectionSharedPassword, setRemoveProtectionSharedPassword] = useState("");
  const [removeProtectionPasswords, setRemoveProtectionPasswords] = useState<Record<number, string>>({});
  const [removeProtectionUseSharedPassword, setRemoveProtectionUseSharedPassword] = useState(true);
  const [removeProtectionProcessing, setRemoveProtectionProcessing] = useState(false);
  const [removeProtectionStatus, setRemoveProtectionStatus] = useState("");
  const [removeProtectionResult, setRemoveProtectionResult] = useState<{
    blob: Blob;
    fileName: string;
    pageCount: number;
  } | null>(null);
  const [readerFile, setReaderFile] = useState<File | null>(null);
  const [loadingFoxiPdf, setLoadingFoxiPdf] = useState(false);
  const [readerStatus, setReaderStatus] = useState("");
  const [readerSummary, setReaderSummary] = useState<FoxiPdfReaderSummary | null>(null);
  const [readerArchive, setReaderArchive] = useState<{
    summary: FoxiPdfReaderSummary;
    zip: JSZip;
    pages: FoxiPdfManifestPage[];
  } | null>(null);
  const [readerPageIndex, setReaderPageIndex] = useState(0);
  const readerContainerRef = useRef<HTMLDivElement>(null);
  const [readerPageBlob, setReaderPageBlob] = useState<{ blob: Blob; pageIndex: number } | null>(null);
  const [loadingReaderPage, setLoadingReaderPage] = useState(false);
  const [readerPageError, setReaderPageError] = useState("");
  const [readerPagePassword, setReaderPagePassword] = useState("");
  const [unlockingReaderPage, setUnlockingReaderPage] = useState(false);
  const [unlockedReaderPage, setUnlockedReaderPage] = useState<{
    blob: Blob;
    originalPageNumber: number;
    pageIndex: number;
  } | null>(null);
  const [readerUnlockError, setReaderUnlockError] = useState("");
  useEffect(() => {
    setHasFiles(Boolean(file));
  }, [file, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);
  useEffect(() => {
    if (!readerArchive) return;

    readerContainerRef.current?.focus({ preventScroll: true });
  }, [readerArchive]);

  useEffect(() => {
    if (!readerArchive) {
      setReaderPageBlob(null);
      setReaderPageError("");
      setLoadingReaderPage(false);
      return;
    }

    const archive = readerArchive;
    const page = readerArchive.pages[readerPageIndex];

    if (!page) {
      setReaderPageBlob(null);
      setReaderPageError("The selected page record is unavailable.");
      setLoadingReaderPage(false);
      return;
    }

    setReaderPageError("");


    if (page.protection === "password") {
      setLoadingReaderPage(false);
      return;
    }

    let cancelled = false;

    async function loadSelectedPage() {
      setLoadingReaderPage(true);

      try {
        const entry = archive.zip.file(page.path);

        if (!entry || entry.dir) {
          throw new Error("The selected PDF page is missing from the archive.");
        }

        const blob = await entry.async("blob");

        if (!cancelled) {
          setReaderPageBlob({ blob, pageIndex: readerPageIndex });
        }
      } catch (cause) {
        if (!cancelled) {
          setReaderPageError(
            cause instanceof Error
              ? cause.message
              : "Could not load this PDF page.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingReaderPage(false);
        }
      }
    }

    void loadSelectedPage();

    return () => {
      cancelled = true;
    };
  }, [readerArchive, readerPageIndex]);
  useEffect(() => {
    setReaderPagePassword("");
    setUnlockedReaderPage(null);
    setReaderUnlockError("");
  }, [readerArchive, readerPageIndex]);
  useEffect(() => {
    if (!file) {
      setPdfDocument(null);
      setSelectedPages(new Set());
      setActivePageNumber(1);
      setPreviewPageNumber(null);
      return;
    }

    let cancelled = false;
    let destroyLoadingTask: (() => Promise<void>) | null = null;

    async function loadPdf() {
      setLoading(true);
      setError("");
      setStatus("");

      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const bytes = new Uint8Array(await file!.arrayBuffer());
        const loadingTask = pdfjs.getDocument({
          data: bytes,
          disableWorkerRendering: true,
        });

        destroyLoadingTask = () => loadingTask.destroy();
        const document = await loadingTask.promise;

        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        const loadedDocument = document as unknown as PdfDocument;
        setPdfDocument(loadedDocument);
        setSelectedPages(new Set());
        setActivePageNumber(1);
        setPreviewPageNumber(null);
        setStatus(`PDF loaded successfully ג€” ${document.numPages} pages.`);
      } catch (cause) {
        if (!cancelled) {
          setPdfDocument(null);
          setError(
            cause instanceof Error
              ? cause.message
              : "Could not open this PDF file.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadPdf();

    return () => {
      cancelled = true;
      if (destroyLoadingTask) void destroyLoadingTask();
    };
  }, [file]);

  useEffect(() => {
    setCryptoTestPassed(false);
    setCryptoTestStatus("");
    setCryptoTestResults([]);
    setProcessedPages([]);
    setProcessingStatus("");
    setFoxiPdfArchive(null);
    setArchiveStatus("");
    setPackagingArchive(false);
  }, [
    file,
    selectedPages,
    passwordMode,
    sharedPassword,
    sharedPasswordConfirmation,
    pagePasswords,
  ]);

  function togglePage(pageNumber: number) {
    if (extractingPages || cryptoTestRunning || encryptingPages || packagingArchive) return;
    setExtractedPages([]);
    setExtractionStatus("");
    const isSelected = selectedPages.has(pageNumber);

    if (isSelected) {
      setPagePasswords((current) => {
        const next = { ...current };
        delete next[pageNumber];
        return next;
      });

      if (selectedPages.size === 1) {
        setSharedPassword("");
        setSharedPasswordConfirmation("");
      }
    }

    setSelectedPages((current) => {
      const next = new Set(current);
      if (next.has(pageNumber)) next.delete(pageNumber);
      else next.add(pageNumber);
      return next;
    });
  }

  function selectAll() {
    if (extractingPages || cryptoTestRunning || encryptingPages || packagingArchive) return;
    setExtractedPages([]);
    setExtractionStatus("");
    if (!pdfDocument) return;
    setSelectedPages(
      new Set(
        Array.from({ length: pdfDocument.numPages }, (_, index) => index + 1),
      ),
    );
  }

  function clearSelection() {
    if (extractingPages || cryptoTestRunning || encryptingPages || packagingArchive) return;
    setExtractedPages([]);
    setExtractionStatus("");
    setSelectedPages(new Set());
    setSharedPassword("");
    setSharedPasswordConfirmation("");
    setPagePasswords({});
  }

  async function runEncryptionSelfTest() {
    if (!passwordSetupReady || cryptoTestRunning || encryptingPages) return;
    setCryptoTestPassed(false);

    if (!globalThis.crypto?.subtle) {
      setCryptoTestPassed(false);
      setCryptoTestStatus("Web Crypto is unavailable in this browser context.");
      setCryptoTestResults([]);
      return;
    }

    setCryptoTestRunning(true);
    setCryptoTestStatus("Running encryption tests...");
    setCryptoTestResults([]);

    const results: string[] = [];

    try {
      const documentId = randomHex(16);
      const pages = Array.from(selectedPages).sort((a, b) => a - b);

      for (const pageNumber of pages) {
        const password =
          passwordMode === "shared"
            ? sharedPassword
            : pagePasswords[pageNumber] ?? "";

        if (password.length < 8) {
          throw new Error("A selected page does not have a valid password.");
        }

        const pageId = randomHex(16);
        const salt = randomBytes(16);
        const iv = randomBytes(12);
        const additionalData = createPageAdditionalData(
          documentId,
          pageId,
          pageNumber,
        );
        const samplePlaintext = randomBytes(64);

        const key = await derivePageEncryptionKey(password, salt);

        const encryptedBuffer = await crypto.subtle.encrypt(
          {
            name: "AES-GCM",
            iv,
            additionalData,
            tagLength: 128,
          },
          key,
          samplePlaintext,
        );

        const ciphertext = new Uint8Array(encryptedBuffer);

        // Correct password: the original bytes must be restored exactly.
        const decryptedBuffer = await crypto.subtle.decrypt(
          {
            name: "AES-GCM",
            iv,
            additionalData,
            tagLength: 128,
          },
          key,
          ciphertext,
        );

        const decrypted = new Uint8Array(decryptedBuffer);

        if (!equalBytes(samplePlaintext, decrypted)) {
          throw new Error("Decrypted data did not match the original test data.");
        }

        // Wrong password: a separately derived key must not decrypt this page.
        const wrongPassword = password + (password.endsWith("x") ? "y" : "x");
        const wrongKey = await derivePageEncryptionKey(wrongPassword, salt);
        let wrongPasswordRejected = false;

        try {
          await crypto.subtle.decrypt(
            {
              name: "AES-GCM",
              iv,
              additionalData,
              tagLength: 128,
            },
            wrongKey,
            ciphertext,
          );
        } catch {
          wrongPasswordRejected = true;
        }

        if (!wrongPasswordRejected) {
          throw new Error("The wrong password was unexpectedly accepted.");
        }

        // Tampering: changing one ciphertext bit must invalidate authentication.
        const tamperedCiphertext = ciphertext.slice();
        tamperedCiphertext[0] ^= 1;

        let tamperingRejected = false;

        try {
          await crypto.subtle.decrypt(
            {
              name: "AES-GCM",
              iv,
              additionalData,
              tagLength: 128,
            },
            key,
            tamperedCiphertext,
          );
        } catch {
          tamperingRejected = true;
        }

        if (!tamperingRejected) {
          throw new Error("Tampered ciphertext was unexpectedly accepted.");
        }

        results.push(
          "Page " + pageNumber +
          ": encryption, correct-password decryption, wrong-password rejection, and tamper detection passed.",
        );
      }

      setCryptoTestResults(results);
      setCryptoTestStatus(
        "All " + pages.length + " selected page(s) passed the encryption self-test.",
      );
      setCryptoTestPassed(true);
    } catch (cause) {
      const message =
        cause instanceof Error ? cause.message : "Unknown encryption test error.";

      setCryptoTestResults([
        ...results,
        "Test stopped: " + message,
      ]);
      setCryptoTestPassed(false);
      setCryptoTestStatus("Encryption self-test failed.");
    } finally {
      setCryptoTestRunning(false);
    }
  }
  async function extractPdfPages() {
    if (!file || !pdfDocument || extractingPages || encryptingPages) return;

    setExtractingPages(true);
    setError("");
    setExtractionStatus("Extracting and validating PDF pages...");
    setProcessedPages([]);
    setProcessingStatus("");
    setFoxiPdfArchive(null);
    setArchiveStatus("");
    setPackagingArchive(false);
    setExtractedPages([]);

    const results: ExtractedPage[] = [];

    try {
      const sourceBytes = await file.arrayBuffer();
      const sourceDocument = await PDFDocument.load(sourceBytes);

      if (sourceDocument.getPageCount() !== pdfDocument.numPages) {
        throw new Error("The loaded PDF page count changed. Please reload the file.");
      }

      for (let index = 0; index < sourceDocument.getPageCount(); index++) {
        const pageNumber = index + 1;
        const outputDocument = await PDFDocument.create();
        const copiedPages = await outputDocument.copyPages(sourceDocument, [index]);

        if (copiedPages.length !== 1) {
          throw new Error("Could not isolate source page " + pageNumber + ".");
        }

        outputDocument.addPage(copiedPages[0]);

        const savedBytes = await outputDocument.save();
        const validationDocument = await PDFDocument.load(savedBytes);

        if (validationDocument.getPageCount() !== 1) {
          throw new Error("Validation failed for extracted page " + pageNumber + ".");
        }

        const downloadBuffer = new ArrayBuffer(savedBytes.byteLength);
        new Uint8Array(downloadBuffer).set(savedBytes);

        results.push({
          fileName: "page-" + String(pageNumber).padStart(4, "0") + ".pdf",
          originalPageNumber: pageNumber,
          status: selectedPages.has(pageNumber) ? "Protected" : "Ordinary",
          blob: new Blob([downloadBuffer], { type: "application/pdf" }),
        });

        setExtractedPages([...results]);
        setExtractionStatus(
          "Validated " + results.length + " of " +
          sourceDocument.getPageCount() + " pages..."
        );
      }

      setExtractionStatus(
        "Successfully extracted and validated all " +
        results.length + " pages. No encryption was performed."
      );
    } catch (cause) {
      const message =
        cause instanceof Error ? cause.message : "Unknown PDF extraction error.";

      setExtractedPages([]);
      setExtractionStatus("PDF extraction failed.");
      setError(message);
    } finally {
      setExtractingPages(false);
    }
  }

  function downloadExtractedPage(page: ExtractedPage) {
    const url = URL.createObjectURL(page.blob);
    const anchor = window.document.createElement("a");

    anchor.href = url;
    anchor.download = page.fileName;
    anchor.click();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadProcessedPage(page: ProcessedPageArtifact) {
    const url = URL.createObjectURL(page.blob);
    const anchor = window.document.createElement("a");

    anchor.href = url;
    anchor.download = page.fileName;
    anchor.click();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function loadRemoveProtectionArchive() {
    if (!removeProtectionFile || removeProtectionProcessing) return;

    const selectedFile = removeProtectionFile;

    setRemoveProtectionProcessing(true);
    setRemoveProtectionArchive(null);
    setRemoveProtectionSharedPassword("");
    setRemoveProtectionPasswords({});
    setRemoveProtectionResult(null);
    setRemoveProtectionStatus("Validating the FOXIPDF archive...");

    try {
      const archive = await validateFoxiPdfArchive(selectedFile);

      setRemoveProtectionArchive({
        summary: archive.summary,
        zip: archive.zip,
        pages: archive.pages,
      });

      setRemoveProtectionStatus(
        "Archive validated. Enter the password or passwords for the protected pages.",
      );
    } catch (cause) {
      setRemoveProtectionArchive(null);
      setRemoveProtectionStatus(
        cause instanceof Error
          ? cause.message
          : "An unexpected error occurred while validating the FOXIPDF archive.",
      );
    } finally {
      setRemoveProtectionProcessing(false);
    }
  }

  async function removeProtectionFromFoxiPdf() {
    if (
      !removeProtectionFile ||
      !removeProtectionArchive ||
      removeProtectionProcessing
    ) {
      return;
    }

    const selectedFile = removeProtectionFile;
    const archive = removeProtectionArchive;

    for (const page of archive.pages) {
      if (page.protection !== "password") continue;

      const password = removeProtectionUseSharedPassword
        ? removeProtectionSharedPassword
        : removeProtectionPasswords[page.originalPageNumber] ?? "";

      if (!password) {
        setRemoveProtectionStatus(
          "Enter the password for protected page " + page.originalPageNumber + ".",
        );
        return;
      }
    }

    setRemoveProtectionProcessing(true);
    setRemoveProtectionResult(null);
    setRemoveProtectionStatus("Restoring and validating all PDF pages...");

    try {
      const outputDocument = await PDFDocument.create();

      for (const page of archive.pages) {
        const entry = archive.zip.file(page.path);

        if (!entry || entry.dir) {
          throw new Error("The archive is missing page " + page.originalPageNumber + ".");
        }

        let pageBytes: Uint8Array;

        if (page.protection === "password") {
          const password = removeProtectionUseSharedPassword
            ? removeProtectionSharedPassword
            : removeProtectionPasswords[page.originalPageNumber] ?? "";

          const encryptedBlob = await entry.async("blob");
          const encryptedFile = new File(
            [encryptedBlob],
            page.pageId + ".enc",
            { type: "application/octet-stream" },
          );

          const decrypted = await decryptEncryptedPageFile(encryptedFile, password);

          if (decrypted.originalPageNumber !== page.originalPageNumber) {
            throw new Error("The decrypted page number does not match the archive manifest.");
          }

          pageBytes = new Uint8Array(await decrypted.blob.arrayBuffer());
        } else {
          pageBytes = await entry.async("uint8array");
        }

        const pageDocument = await PDFDocument.load(pageBytes);

        if (pageDocument.getPageCount() !== 1) {
          throw new Error("Page " + page.originalPageNumber + " is not a valid single-page PDF.");
        }

        const copiedPages = await outputDocument.copyPages(pageDocument, [0]);

        if (copiedPages.length !== 1) {
          throw new Error("Could not restore page " + page.originalPageNumber + ".");
        }

        outputDocument.addPage(copiedPages[0]);
      }

      if (outputDocument.getPageCount() !== archive.pages.length) {
        throw new Error("The restored document page count does not match the archive.");
      }

      const finalBytes = await saveBrandedPdf(outputDocument);
      const validationDocument = await PDFDocument.load(finalBytes);

      if (validationDocument.getPageCount() !== archive.pages.length) {
        throw new Error("The final PDF failed page-count validation.");
      }

      const outputBuffer = new ArrayBuffer(finalBytes.byteLength);
      new Uint8Array(outputBuffer).set(finalBytes);

      const baseName = selectedFile.name
        .replace(/\.foxipdf$/i, "")
        .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "-")
        .trim() || "document";

      setRemoveProtectionResult({
        blob: new Blob([outputBuffer], { type: "application/pdf" }),
        fileName: baseName + ".pdf",
        pageCount: validationDocument.getPageCount(),
      });
      setRemoveProtectionStatus("All pages were restored and the PDF was validated successfully.");
    } catch (cause) {
      setRemoveProtectionResult(null);
      setRemoveProtectionStatus(
        cause instanceof Error
          ? cause.message
          : "An unexpected error occurred while removing PDF protection.",
      );
    } finally {
      setRemoveProtectionProcessing(false);
    }
  }

  async function decryptSelectedPageFile() {
    if (!decryptionFile || !decryptionPassword || decryptingFile) {
      return;
    }

    const selectedFile = decryptionFile;
    const password = decryptionPassword;

    setDecryptingFile(true);
    setDecryptedPage(null);
    setDecryptionStatus("Validating and decrypting the protected page...");

    try {
      const result = await decryptEncryptedPageFile(selectedFile, password);
      const fileName =
        "page-" +
        String(result.originalPageNumber).padStart(4, "0") +
        "-decrypted.pdf";

      setDecryptedPage({
        blob: result.blob,
        fileName,
        originalPageNumber: result.originalPageNumber,
      });
      setDecryptionStatus(
        "Page " + result.originalPageNumber + " was decrypted and validated successfully.",
      );
    } catch (cause) {
      const message =
        cause instanceof Error
          ? cause.message
          : "An unexpected decryption error occurred.";

      setDecryptedPage(null);
      setDecryptionStatus(message);
    } finally {
      setDecryptingFile(false);
    }
  }

  function downloadDecryptedPage() {
    if (!decryptedPage) return;

    const url = URL.createObjectURL(decryptedPage.blob);
    const anchor = window.document.createElement("a");

    anchor.href = url;
    anchor.download = decryptedPage.fileName;
    anchor.click();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function processExtractedPages() {
    if (
      !file ||
      !pdfDocument ||
      !cryptoTestPassed ||
      !passwordSetupReady ||
      extractingPages ||
      cryptoTestRunning ||
      encryptingPages
    ) {
      return;
    }

    if (extractedPages.length !== pdfDocument.numPages) {
      setError("Extract and validate every page before starting encryption.");
      return;
    }

    for (let index = 0; index < extractedPages.length; index++) {
      const page = extractedPages[index];
      const expectedPageNumber = index + 1;
      const expectedStatus = selectedPages.has(expectedPageNumber)
        ? "Protected"
        : "Ordinary";

      if (
        page.originalPageNumber !== expectedPageNumber ||
        page.status !== expectedStatus
      ) {
        setError("The extracted pages do not match the current page selection. Extract the pages again.");
        return;
      }
    }

    const documentId = randomHex(16);
    const results: ProcessedPageArtifact[] = [];

    setEncryptingPages(true);
    setProcessedPages([]);
    setFoxiPdfArchive(null);
    setArchiveStatus("");
    setPackagingArchive(false);
    setError("");
    setProcessingStatus("Preparing page processing...");

    try {
      for (let index = 0; index < extractedPages.length; index++) {
        const page = extractedPages[index];
        const pageNumber = page.originalPageNumber;

        setProcessingStatus(
          "Processing page " + (index + 1) + " of " + extractedPages.length + "...",
        );

        if (page.status === "Protected") {
          const password =
            passwordMode === "shared"
              ? sharedPassword
              : pagePasswords[pageNumber] ?? "";

          if (password.length < 8) {
            throw new Error("A protected page does not have a valid password.");
          }

          results.push(
            await encryptExtractedPage(page, password, documentId),
          );
        } else {
          results.push({
            fileName: page.fileName,
            originalPageNumber: pageNumber,
            status: "Ordinary",
            blob: page.blob,
          });
        }
      }

      if (results.length !== pdfDocument.numPages) {
        throw new Error("The processing result does not contain every source page.");
      }

      setProcessedPages(results);
      setProcessingStatus(
        "Successfully processed and validated all " +
          results.length +
          " pages. Protected pages are encrypted; ordinary pages remain PDF files.",
      );
    } catch (cause) {
      const message =
        cause instanceof Error ? cause.message : "Unknown page processing error.";

      setProcessedPages([]);
      setFoxiPdfArchive(null);
      setArchiveStatus("");
      setPackagingArchive(false);
      setProcessingStatus("Page processing failed. No complete result is available.");
      setError(message);
    } finally {
      setEncryptingPages(false);
    }
  }

  async function protectSelectedPages() {
    if (
      !file ||
      !pdfDocument ||
      !passwordSetupReady ||
      extractingPages ||
      cryptoTestRunning ||
      encryptingPages ||
      packagingArchive
    ) {
      return;
    }

    if (!globalThis.crypto?.subtle) {
      setError("Web Crypto is unavailable in this browser context.");
      return;
    }

    const selectedPageNumbers = Array.from(selectedPages).sort(
      (a, b) => a - b,
    );
    const selectedPageSet = new Set(selectedPageNumbers);

    if (
      selectedPageNumbers.length === 0 ||
      selectedPageNumbers.some(
        (pageNumber) =>
          !Number.isSafeInteger(pageNumber) ||
          pageNumber < 1 ||
          pageNumber > pdfDocument.numPages,
      )
    ) {
      setError("Select at least one valid PDF page to protect.");
      return;
    }

    const passwordForPage = (_pageNumber: number) => sharedPassword;

    if (
      selectedPageNumbers.some(
        (pageNumber) => passwordForPage(pageNumber).length < 8,
      )
    ) {
      setError("Every selected page must have a password of at least 8 characters.");
      return;
    }

    setError("");
    setStatus("");
    setCryptoTestPassed(false);
    setCryptoTestResults([]);
    setCryptoTestStatus("Running encryption security checks...");
    setExtractionStatus("");
    setProcessingStatus("");
    setArchiveStatus("");
    setExtractedPages([]);
    setProcessedPages([]);
    setFoxiPdfArchive(null);

    setCryptoTestRunning(true);

    try {
      // Stage 1: verify encryption, password rejection, and tamper detection.
      const testResults: string[] = [];
      const testDocumentId = randomHex(16);

      for (const pageNumber of selectedPageNumbers) {
        const password = passwordForPage(pageNumber);
        const pageId = randomHex(16);
        const salt = randomBytes(16);
        const iv = randomBytes(12);
        const additionalData = createPageAdditionalData(
          testDocumentId,
          pageId,
          pageNumber,
        );
        const samplePlaintext = randomBytes(64);
        const key = await derivePageEncryptionKey(password, salt);

        const encryptedBuffer = await crypto.subtle.encrypt(
          {
            name: "AES-GCM",
            iv,
            additionalData,
            tagLength: 128,
          },
          key,
          samplePlaintext,
        );

        const ciphertext = new Uint8Array(encryptedBuffer);

        const decryptedBuffer = await crypto.subtle.decrypt(
          {
            name: "AES-GCM",
            iv,
            additionalData,
            tagLength: 128,
          },
          key,
          ciphertext,
        );

        if (!equalBytes(samplePlaintext, new Uint8Array(decryptedBuffer))) {
          throw new Error(
            "Encryption self-test failed: decrypted data did not match the original.",
          );
        }

        const wrongPassword =
          password + (password.endsWith("x") ? "y" : "x");
        const wrongKey = await derivePageEncryptionKey(wrongPassword, salt);
        let wrongPasswordRejected = false;

        try {
          await crypto.subtle.decrypt(
            {
              name: "AES-GCM",
              iv,
              additionalData,
              tagLength: 128,
            },
            wrongKey,
            ciphertext,
          );
        } catch {
          wrongPasswordRejected = true;
        }

        if (!wrongPasswordRejected) {
          throw new Error(
            "Encryption self-test failed: the wrong password was accepted.",
          );
        }

        const tamperedCiphertext = ciphertext.slice();
        tamperedCiphertext[0] ^= 1;
        let tamperingRejected = false;

        try {
          await crypto.subtle.decrypt(
            {
              name: "AES-GCM",
              iv,
              additionalData,
              tagLength: 128,
            },
            key,
            tamperedCiphertext,
          );
        } catch {
          tamperingRejected = true;
        }

        if (!tamperingRejected) {
          throw new Error(
            "Encryption self-test failed: tampered ciphertext was accepted.",
          );
        }

        testResults.push(
          "Page " +
            pageNumber +
            ": encryption, password verification, wrong-password rejection, and tamper detection passed.",
        );
      }

      setCryptoTestResults(testResults);
      setCryptoTestStatus(
        "All " +
          selectedPageNumbers.length +
          " selected page(s) passed the encryption security checks.",
      );
      setCryptoTestPassed(true);
      setCryptoTestRunning(false);

      // Stage 2: extract and validate every source page locally.
      setExtractingPages(true);
      setExtractionStatus("Extracting and validating PDF pages...");

      const sourceBytes = await file.arrayBuffer();
      const sourceDocument = await PDFDocument.load(sourceBytes);

      if (sourceDocument.getPageCount() !== pdfDocument.numPages) {
        throw new Error(
          "The loaded PDF page count changed. Please reload the file.",
        );
      }

      const extractedResults: ExtractedPage[] = [];

      for (
        let index = 0;
        index < sourceDocument.getPageCount();
        index += 1
      ) {
        const pageNumber = index + 1;
        const outputDocument = await PDFDocument.create();
        const copiedPages = await outputDocument.copyPages(sourceDocument, [
          index,
        ]);

        if (copiedPages.length !== 1) {
          throw new Error(
            "Could not isolate source page " + pageNumber + ".",
          );
        }

        outputDocument.addPage(copiedPages[0]);

        const savedBytes = await outputDocument.save();
        const validationDocument = await PDFDocument.load(savedBytes);

        if (validationDocument.getPageCount() !== 1) {
          throw new Error(
            "Validation failed for extracted page " + pageNumber + ".",
          );
        }

        const downloadBuffer = new ArrayBuffer(savedBytes.byteLength);
        new Uint8Array(downloadBuffer).set(savedBytes);

        extractedResults.push({
          fileName:
            "page-" + String(pageNumber).padStart(4, "0") + ".pdf",
          originalPageNumber: pageNumber,
          status: selectedPageSet.has(pageNumber) ? "Protected" : "Ordinary",
          blob: new Blob([downloadBuffer], {
            type: "application/pdf",
          }),
        });

        setExtractionStatus(
          "Validated " +
            extractedResults.length +
            " of " +
            sourceDocument.getPageCount() +
            " pages...",
        );
      }

      if (extractedResults.length !== pdfDocument.numPages) {
        throw new Error(
          "Not every source page was extracted and validated.",
        );
      }

      setExtractionStatus(
        "All " +
          extractedResults.length +
          " PDF pages were extracted and validated.",
      );
      setExtractingPages(false);

      // Stage 3: encrypt selected pages and preserve the remaining PDF pages.
      setEncryptingPages(true);
      setProcessingStatus("Preparing page protection...");
      const documentId = randomHex(16);
      const processedResults: ProcessedPageArtifact[] = [];

      for (let index = 0; index < extractedResults.length; index += 1) {
        const page = extractedResults[index];
        const pageNumber = page.originalPageNumber;

        setProcessingStatus(
          "Protecting page " +
            (index + 1) +
            " of " +
            extractedResults.length +
            "...",
        );

        if (page.status === "Protected") {
          const password = passwordForPage(pageNumber);

          processedResults.push(
            await encryptExtractedPage(page, password, documentId),
          );
        } else {
          processedResults.push({
            fileName: page.fileName,
            originalPageNumber: pageNumber,
            status: "Ordinary",
            blob: page.blob,
          });
        }
      }

      if (processedResults.length !== pdfDocument.numPages) {
        throw new Error(
          "The processing result does not contain every source page.",
        );
      }

      setProcessingStatus(
        "All " +
          processedResults.length +
          " pages were processed and validated.",
      );
      setEncryptingPages(false);

      // Stage 4: create and validate the final FOXIPDF archive.
      setPackagingArchive(true);
      setArchiveStatus(
        "Validating pages and preparing the FOXIPDF archive...",
      );

      const archiveBlob = await createFoxiPdfArchive(processedResults);
      const sourceBaseName = file.name.replace(/\.pdf$/i, "");
      const safeBaseName =
        sourceBaseName.replace(/[<>:"/\\|?*\u0000-\u001F]/g, "_").trim() ||
        "document";

      const archiveResult = {
        blob: archiveBlob,
        fileName: safeBaseName + ".foxipdf",
      };

      // Commit React state only after the complete archive is ready.
      setExtractedPages(extractedResults);
      setProcessedPages(processedResults);
      setFoxiPdfArchive(archiveResult);
      setArchiveStatus(
        "FOXIPDF archive created successfully with " +
          processedResults.length +
          " pages.",
      );
      setStatus("PDF page protection completed successfully.");
    } catch (cause) {
      const message =
        cause instanceof Error
          ? cause.message
          : "An unknown error occurred while protecting the PDF pages.";

      setExtractedPages([]);
      setProcessedPages([]);
      setFoxiPdfArchive(null);
      setArchiveStatus("Protection failed. No complete archive is available.");
      setError(message);
    } finally {
      setCryptoTestRunning(false);
      setExtractingPages(false);
      setEncryptingPages(false);
      setPackagingArchive(false);
    }
  }

  async function packageFoxiPdf() {
    if (
      packagingArchive ||
      encryptingPages ||
      processedPages.length === 0
    ) {
      return;
    }

    setPackagingArchive(true);
    setFoxiPdfArchive(null);
    setArchiveStatus("Validating pages and preparing the FOXIPDF archive...");
    setError("");

    try {
      const pagesToPackage = processedPages;
      const sourceBaseName = (file?.name ?? "document.pdf").replace(/\.pdf$/i, "");
      const safeBaseName =
        sourceBaseName.replace(/[<>:"/\\|?*\u0000-\u001F]/g, "_").trim() ||
        "document";

      const blob = await createFoxiPdfArchive(pagesToPackage);

      setFoxiPdfArchive({
        blob,
        fileName: safeBaseName + ".foxipdf",
      });

      setArchiveStatus(
        "FOXIPDF archive created successfully with " +
          pagesToPackage.length +
          " pages.",
      );
    } catch (cause) {
      const message =
        cause instanceof Error ? cause.message : "Unknown archive creation error.";

      setFoxiPdfArchive(null);
      setArchiveStatus("Archive creation failed. No complete archive is available.");
      setError(message);
    } finally {
      setPackagingArchive(false);
    }
  }

  function downloadFoxiPdfArchive() {
    if (!foxiPdfArchive || packagingArchive) return;

    const url = URL.createObjectURL(foxiPdfArchive.blob);
    const anchor = window.document.createElement("a");

    anchor.href = url;
    anchor.download = foxiPdfArchive.fileName;
    anchor.click();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function unlockSelectedReaderPage() {
    const archive = readerArchive;
    const page = archive?.pages[readerPageIndex];

    if (
      !archive ||
      !page ||
      page.protection !== "password" ||
      !readerPagePassword ||
      unlockingReaderPage
    ) {
      return;
    }

    setUnlockingReaderPage(true);
    setUnlockedReaderPage(null);
    setReaderUnlockError("");

    try {
      const entry = archive.zip.file(page.path);
      if (!entry || entry.dir) {
        throw new Error("The protected page file is missing from the archive.");
      }

      const encryptedBlob = await entry.async("blob");
      const encryptedFile = new File(
        [encryptedBlob],
        page.pageId + ".enc",
        { type: "application/octet-stream" },
      );

      const result = await decryptEncryptedPageFile(
        encryptedFile,
        readerPagePassword,
      );

      if (result.originalPageNumber !== page.originalPageNumber) {
        throw new Error("The decrypted page number does not match the archive manifest.");
      }

      setUnlockedReaderPage({
        blob: result.blob,
        originalPageNumber: result.originalPageNumber,
        pageIndex: readerPageIndex,
      });
      setReaderPagePassword("");
    } catch (cause) {
      setUnlockedReaderPage(null);
      setReaderUnlockError(
        cause instanceof Error
          ? cause.message
          : "Could not unlock this protected page.",
      );
    } finally {
      setUnlockingReaderPage(false);
    }
  }
  async function loadFoxiPdfArchive() {
    if (!readerFile || loadingFoxiPdf) return;

    const selectedFile = readerFile;

    setLoadingFoxiPdf(true);
    setReaderSummary(null);
    setReaderArchive(null);
    setReaderPageIndex(0);
    setReaderPageBlob(null);
    setReaderPageError("");
    setReaderPagePassword("");
    setUnlockedReaderPage(null);
    setReaderUnlockError("");
    setReaderStatus("Validating the archive and all page files...");

    try {
      const archive = await validateFoxiPdfArchive(selectedFile);

      setReaderArchive(archive);
      setReaderSummary(archive.summary);
      setReaderPageIndex(0);
      setReaderStatus("FOXIPDF archive validated successfully.");
    } catch (cause) {
      setReaderSummary(null);
      setReaderArchive(null);
      setReaderPageBlob(null);
      setReaderPageError("");
      setReaderStatus(
        `Archive validation failed: ${
          cause instanceof Error ? cause.message : "Unknown validation error."
        }`
      );
    } finally {
      setLoadingFoxiPdf(false);
    }
  }
  const passwordSetupReady =
    selectedPages.size > 0 &&
    sharedPassword.length >= 8 &&
    sharedPassword === sharedPasswordConfirmation;

  const isProtectionBusy =
    cryptoTestRunning || extractingPages || encryptingPages || packagingArchive;

  
return (
  <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
    <section
      className="tool-workspace remove-background-workspace"
      aria-label={t("pdfProtectionLab.workspaceLabel")}
      style={{
        width: "100%",
        maxWidth: "100%",
        padding: "1.5rem 1rem",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: file ? "none" : "block",
          width: "100%",
          maxWidth: "100%",
          boxSizing: "border-box",
        }}
      >
        <div className="tool-page-header">{header}</div>

        <GlobalToolUploadArea
          inputRef={inputRef}
          accept=".pdf,application/pdf"
          emptyState
          instructionText={t("pdfProtectionLab.dropInstruction")}
          triggerLabel={t("pdfProtectionLab.upload")}
          helperText={t("pdfProtectionLab.privacy")}
          wrapperClassName="pdf-protection-lab-upload-area clean-upload-area ff-global-upload-frame"
          onChange={(event) => {
            const nextFile = event.target.files?.[0] ?? null;
            event.target.value = "";

            setFile(nextFile);
            setExtractedPages([]);
            setExtractionStatus("");
            setPasswordMode("shared");
            setSharedPassword("");
            setSharedPasswordConfirmation("");
            setPagePasswords({});
            setStatus("");
            setError("");
          }}
          onFilesDrop={(files) => {
            const nextFile = files[0] ?? null;
            if (!nextFile) return;

            if (inputRef.current) {
              inputRef.current.value = "";
            }

            setFile(nextFile);
            setExtractedPages([]);
            setExtractionStatus("");
            setPasswordMode("shared");
            setSharedPassword("");
            setSharedPasswordConfirmation("");
            setPagePasswords({});
            setStatus("");
            setError("");
          }}
          disabled={extractingPages || cryptoTestRunning || encryptingPages}
          showTrigger
        />
      </div>

      {file && (
        <p style={{ color: "var(--pdfpl-muted, #d7deea)", margin: "16px 0 0", textAlign: "center" }}>
          <UploadedFileName value={file.name} maxWidth="min(100%, 420px)" />
        </p>
      )}

      {loading && (
        <p style={{ color: "#f5a34f" }}>
          {t("pdfProtectionLab.loading")}
        </p>
      )}

      {error && (
        <p role="alert" style={{ color: "#ff8d8d" }}>
          {error}
        </p>
      )}

      {status && (
        <p role="status" style={{ color: "#a9d9b4" }}>
          {status}
        </p>
      )}

      {pdfDocument && (
        <>
          <div className="pdf-protection-lab-workbench">
            <section className="pdf-protection-lab-active-preview-panel">
              <div className="pdf-protection-lab-panel-heading">
                <h2>{t("pdfProtectionLab.pagePreview")}</h2>
                <span>
                  {t("pdfProtectionLab.pageOf", {
                    current: activePageNumber,
                    total: pdfDocument.numPages,
                  })}
                </span>
              </div>

              <PdfPagePreview
                document={pdfDocument}
                pageNumber={activePageNumber}
                onOpen={() => setPreviewPageNumber(activePageNumber)}
              />
            </section>

            <div className="pdf-protection-lab-selection-column">
              <section className="pdf-protection-lab-page-selection-panel">
                <div className="pdf-protection-lab-selection-heading">
                  <div>
                    <h2>{t("pdfProtectionLab.selectPages")}</h2>
                    <p>
                      {t("pdfProtectionLab.selectedCount", {
                        selected: selectedPages.size,
                        total: pdfDocument.numPages,
                      })}
                    </p>
                  </div>

                  <div className="pdf-protection-lab-selection-actions">
                    <button
                      type="button"
                      onClick={selectAll}
                      disabled={isProtectionBusy}
                      style={secondaryButtonStyle}
                    >
                      {t("pdfProtectionLab.selectAll")}
                    </button>

                    <button
                      type="button"
                      onClick={clearSelection}
                      disabled={isProtectionBusy}
                      style={secondaryButtonStyle}
                    >
                      {t("pdfProtectionLab.clear")}
                    </button>
                  </div>
                </div>

                <div className="pdf-protection-lab-page-grid">
                  {Array.from(
                    { length: pdfDocument.numPages },
                    (_, index) => index + 1,
                  ).map((pageNumber) => (
                    <PageNumberTile
                      key={pageNumber}
                      pageNumber={pageNumber}
                      selected={selectedPages.has(pageNumber)}
                      active={activePageNumber === pageNumber}
                      disabled={isProtectionBusy}
                      onClick={() => {
                        setActivePageNumber(pageNumber);
                        togglePage(pageNumber);
                      }}
                    />
                  ))}
                </div>
              </section>

              <section
                style={{
                  marginTop: 0,
                  padding: 20,
                  borderRadius: 12,
                  background: "var(--surface, #ffffff)",
                  border: "1px solid var(--border, #dbe2ea)",
                  color: "var(--foreground, #111827)",
                }}
              >
                <h2 style={{ fontSize: 20, margin: "0 0 8px" }}>
                  {t("pdfProtectionLab.protectSelected")}
                </h2>

                <p style={{ color: "var(--muted-foreground, #64748b)", fontSize: 14, margin: "0 0 18px" }}>
                  {t("pdfProtectionLab.passwordInstructions")}
                </p>

                <div style={{ display: "grid", gap: 14, maxWidth: 460 }}>
                  <div>
                    <label htmlFor="foxipdf-shared-password" style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 7 }}>
                      {t("pdfProtectionLab.password")}
                    </label>

                    <input
                      id="foxipdf-shared-password"
                      type="password"
                      autoComplete="new-password"
                      value={sharedPassword}
                      disabled={isProtectionBusy}
                      onChange={(event) => {
                        setSharedPassword(event.target.value);
                        setFoxiPdfArchive(null);
                        setArchiveStatus("");
                        setError("");
                      }}
                      placeholder={t("pdfProtectionLab.passwordPlaceholder")}
                      style={passwordInputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="foxipdf-shared-password-confirmation" style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 7 }}>
                      {t("pdfProtectionLab.confirmPassword")}
                    </label>

                    <input
                      id="foxipdf-shared-password-confirmation"
                      type="password"
                      autoComplete="new-password"
                      value={sharedPasswordConfirmation}
                      disabled={isProtectionBusy}
                      onChange={(event) => {
                        setSharedPasswordConfirmation(event.target.value);
                        setFoxiPdfArchive(null);
                        setArchiveStatus("");
                        setError("");
                      }}
                      placeholder={t("pdfProtectionLab.confirmPlaceholder")}
                      style={passwordInputStyle}
                    />
                  </div>

                  {sharedPassword.length > 0 && sharedPassword.length < 8 && (
                    <p style={{ color: "#b45309", fontSize: 12, margin: 0 }}>
                      {t("pdfProtectionLab.passwordMinLength")}
                    </p>
                  )}

                  {sharedPasswordConfirmation.length > 0 && sharedPassword !== sharedPasswordConfirmation && (
                    <p style={{ color: "#b91c1c", fontSize: 12, margin: 0 }}>
                      {t("pdfProtectionLab.passwordMismatch")}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={protectSelectedPages}
                    disabled={!file || !pdfDocument || !passwordSetupReady || isProtectionBusy || loading}
                    style={{
                      border: "1px solid var(--ff-primary, #2563eb)",
                      borderRadius: 6,
                      background: !file || !pdfDocument || !passwordSetupReady || isProtectionBusy || loading
                        ? "var(--surface-hover, #e5e7eb)"
                        : "var(--ff-primary, #2563eb)",
                      color: !file || !pdfDocument || !passwordSetupReady || isProtectionBusy || loading
                        ? "var(--muted, #64748b)"
                        : "#ffffff",
                      padding: "12px 18px",
                      cursor: !file || !pdfDocument || !passwordSetupReady || isProtectionBusy || loading
                        ? "not-allowed"
                        : "pointer",
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    {isProtectionBusy
                      ? t("pdfProtectionLab.protecting")
                      : t("pdfProtectionLab.protectButton")}
                  </button>
                </div>

                {(cryptoTestStatus || extractionStatus || processingStatus || archiveStatus) && (
                  <div aria-live="polite" style={{ display: "grid", gap: 6, marginTop: 16, fontSize: 13, color: "var(--text, #111111)" }}>
                    {cryptoTestStatus && <p style={{ margin: 0 }}>{cryptoTestStatus}</p>}
                    {extractionStatus && <p style={{ margin: 0 }}>{extractionStatus}</p>}
                    {processingStatus && <p style={{ margin: 0 }}>{processingStatus}</p>}
                    {archiveStatus && <p style={{ margin: 0 }}>{archiveStatus}</p>}
                  </div>
                )}

                {foxiPdfArchive && (
                  <div style={{ marginTop: 18, padding: 16, border: "1px solid var(--border, #dbe2ea)", background: "var(--surface, #ffffff)", color: "var(--text, #111111)" }}>
                    <strong>{t("pdfProtectionLab.archiveReady")}</strong>

                    <p style={{ fontSize: 13, lineHeight: 1.6 }}>
                      {t("pdfProtectionLab.archiveDescription")}
                    </p>

                    <button
                      type="button"
                      onClick={downloadFoxiPdfArchive}
                      disabled={isProtectionBusy}
                      style={{ ...secondaryButtonStyle, color: "var(--text, #111111)", background: "var(--surface-hover, #f6f9fe)" }}
                    >
                      {t("pdfProtectionLab.downloadArchive")}
                    </button>
                  </div>
                )}

                <p style={{ color: "var(--muted-foreground, #64748b)", fontSize: 12, margin: "16px 0 0" }}>
                  {t("pdfProtectionLab.selectionSummary")}
                </p>
              </section>
            </div>
          </div>
        </>
      )}

      <details
        style={{
          marginTop: 28,
          border: "1px solid var(--border, #dbe2ea)",
          background: "var(--surface, #ffffff)",
          padding: 16,
        }}
      >
        <summary style={{ cursor: "pointer", fontWeight: 600 }}>
          {t("pdfProtectionLab.removeProtectionTitle")}
        </summary>

        <section
          style={{
            marginTop: 24,
            padding: 24,
            border: "1px solid var(--border, #dbe2ea)",
            background: "var(--surface, #ffffff)",
            boxSizing: "border-box",
          }}
        >
          <h2 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 700 }}>
            {t("pdfProtectionLab.restoreButton")}
          </h2>

          <p style={{ margin: "0 0 20px", lineHeight: 1.6, opacity: 0.75 }}>
            {t("pdfProtectionLab.restoreDescription")}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
            <label htmlFor="remove-protection-file" style={{ fontWeight: 600 }}>
              {t("pdfProtectionLab.chooseArchive")}
            </label>

            <input
              id="remove-protection-file"
              type="file"
              accept=".foxipdf,application/zip"
              disabled={removeProtectionProcessing}
              onChange={(event) => {
                const selectedFile = event.target.files?.[0] ?? null;
                setRemoveProtectionFile(selectedFile);
                setRemoveProtectionArchive(null);
                setRemoveProtectionSharedPassword("");
                setRemoveProtectionPasswords({});
                setRemoveProtectionResult(null);
                setRemoveProtectionStatus("");
              }}
            />

            <button
              type="button"
              onClick={loadRemoveProtectionArchive}
              disabled={!removeProtectionFile || removeProtectionProcessing}
              style={{
                padding: "10px 18px",
                border: "1px solid var(--border, #cbd5e1)",
                background: "var(--surface, #ffffff)",
                color: "inherit",
                cursor: !removeProtectionFile || removeProtectionProcessing ? "not-allowed" : "pointer",
                opacity: !removeProtectionFile || removeProtectionProcessing ? 0.55 : 1,
              }}
            >
              {removeProtectionProcessing
                ? t("pdfProtectionLab.pleaseWait")
                : t("pdfProtectionLab.validateArchive")}
            </button>
          </div>

          {removeProtectionArchive && (
            <div style={{ marginTop: 24 }}>
              <h3 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 700 }}>
                {t("pdfProtectionLab.archiveContents")}
              </h3>

              <p style={{ margin: "0 0 16px", lineHeight: 1.6 }}>
                {t("pdfProtectionLab.archiveSummary", {
                  pageCount: removeProtectionArchive.summary.pageCount,
                  protectedCount: removeProtectionArchive.summary.protectedCount,
                  ordinaryCount: removeProtectionArchive.summary.ordinaryCount,
                })}
              </p>

              <div style={{ borderTop: "1px solid var(--border, #dbe2ea)" }}>
                {removeProtectionArchive.pages.map((page) => (
                  <div
                    key={page.pageId}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 16,
                      padding: "10px 4px",
                      borderBottom: "1px solid var(--border, #dbe2ea)",
                    }}
                  >
                    <span>
                      {t("pdfProtectionLab.pageLabel", {
                        page: page.originalPageNumber,
                      })}
                    </span>

                    <span style={{ opacity: 0.7, fontSize: 13 }}>
                      {page.protection === "password"
                        ? t("pdfProtectionLab.protected")
                        : t("pdfProtectionLab.noPassword")}
                    </span>
                  </div>
                ))}
              </div>

              {removeProtectionArchive.summary.protectedCount > 0 && (
                <div style={{ marginTop: 24 }}>
                  <h3 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 700 }}>
                    {t("pdfProtectionLab.pagePasswords")}
                  </h3>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginBottom: 16 }}>
                    <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                      <input
                        type="radio"
                        name="remove-protection-password-mode"
                        checked={removeProtectionUseSharedPassword}
                        onChange={() => setRemoveProtectionUseSharedPassword(true)}
                      />
                      {t("pdfProtectionLab.useSamePassword")}
                    </label>

                    <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                      <input
                        type="radio"
                        name="remove-protection-password-mode"
                        checked={!removeProtectionUseSharedPassword}
                        onChange={() => setRemoveProtectionUseSharedPassword(false)}
                      />
                      {t("pdfProtectionLab.individualPasswords")}
                    </label>
                  </div>

                  {removeProtectionUseSharedPassword ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <label htmlFor="remove-protection-shared-password">
                        {t("pdfProtectionLab.passwordForAll")}
                      </label>

                      <input
                        id="remove-protection-shared-password"
                        type="password"
                        autoComplete="new-password"
                        value={removeProtectionSharedPassword}
                        onChange={(event) => {
                          setRemoveProtectionSharedPassword(event.target.value);
                          setRemoveProtectionResult(null);
                        }}
                        style={{
                          width: "100%",
                          maxWidth: 420,
                          boxSizing: "border-box",
                          padding: 10,
                          border: "1px solid var(--border, #cbd5e1)",
                          background: "var(--surface, #ffffff)",
                          color: "inherit",
                        }}
                      />
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      {removeProtectionArchive.pages
                        .filter((page) => page.protection === "password")
                        .map((page) => (
                          <div
                            key={page.pageId}
                            style={{ display: "flex", flexDirection: "column", gap: 8 }}
                          >
                            <label htmlFor={`remove-protection-password-${page.originalPageNumber}`}>
                              {t("pdfProtectionLab.passwordForPage", {
                                page: page.originalPageNumber,
                              })}
                            </label>

                            <input
                              id={`remove-protection-password-${page.originalPageNumber}`}
                              type="password"
                              autoComplete="new-password"
                              value={removeProtectionPasswords[page.originalPageNumber] ?? ""}
                              onChange={(event) => {
                                setRemoveProtectionPasswords((current) => ({
                                  ...current,
                                  [page.originalPageNumber]: event.target.value,
                                }));
                                setRemoveProtectionResult(null);
                              }}
                              style={{
                                width: "100%",
                                maxWidth: 420,
                                boxSizing: "border-box",
                                padding: 10,
                                border: "1px solid var(--border, #cbd5e1)",
                                background: "var(--surface, #ffffff)",
                                color: "inherit",
                              }}
                            />
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={removeProtectionFromFoxiPdf}
                disabled={
                  removeProtectionProcessing ||
                  (removeProtectionUseSharedPassword
                    ? !removeProtectionSharedPassword
                    : removeProtectionArchive.pages.some(
                        (page) =>
                          page.protection === "password" &&
                          !removeProtectionPasswords[page.originalPageNumber],
                      ))
                }
                style={{
                  marginTop: 24,
                  padding: "12px 20px",
                  border: "1px solid var(--primary, #2563eb)",
                  background: "var(--primary, #2563eb)",
                  color: "#ffffff",
                  cursor: removeProtectionProcessing ? "not-allowed" : "pointer",
                  opacity: removeProtectionProcessing ? 0.6 : 1,
                }}
              >
                {removeProtectionProcessing
                  ? t("pdfProtectionLab.restoring")
                  : t("pdfProtectionLab.restoreButton")}
              </button>
            </div>
          )}

          {removeProtectionStatus && (
            <p role="status" aria-live="polite" style={{ margin: "16px 0 0", lineHeight: 1.6 }}>
              {removeProtectionStatus}
            </p>
          )}

          {removeProtectionResult && (
            <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid var(--border, #dbe2ea)" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 700 }}>
                {t("pdfProtectionLab.pdfReady")}
              </h3>

              <p style={{ margin: "0 0 12px", lineHeight: 1.6 }}>
                {t("pdfProtectionLab.pagesRestored", {
                  count: removeProtectionResult.pageCount,
                })}
              </p>

              <button
                type="button"
                onClick={() => {
                  const url = URL.createObjectURL(removeProtectionResult.blob);
                  const anchor = document.createElement("a");
                  anchor.href = url;
                  anchor.download = removeProtectionResult.fileName;
                  document.body.appendChild(anchor);
                  anchor.click();
                  anchor.remove();
                  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
                }}
                style={{
                  padding: "12px 20px",
                  border: "1px solid var(--primary, #2563eb)",
                  background: "var(--primary, #2563eb)",
                  color: "#ffffff",
                  cursor: "pointer",
                }}
              >
                {t("pdfProtectionLab.downloadPdf")}
              </button>
            </div>
          )}

          <p style={{ opacity: 0.6, fontSize: 12, margin: "18px 0 0" }}>
            {t("pdfProtectionLab.privacy")}
          </p>
        </section>

        <section
          style={{
            marginTop: 32,
            padding: 24,
            borderRadius: 16,
            background: "var(--pdfpl-surface, rgba(255,255,255,0.04))",
            border: "1px solid var(--border, rgba(255,255,255,0.12))",
          }}
        >
          <h2 style={{ margin: "0 0 8px", fontSize: 20 }}>
            {t("pdfProtectionLab.openArchive")}
          </h2>

          <p style={{ margin: "0 0 18px", opacity: 0.75, lineHeight: 1.6 }}>
            {t("pdfProtectionLab.openArchiveDescription")}
          </p>

          <input
            type="file"
            accept=".foxipdf,application/zip"
            disabled={loadingFoxiPdf || unlockingReaderPage}
            onChange={(event) => {
              const selectedFile = event.target.files?.[0] ?? null;
              setReaderFile(selectedFile);
              setReaderSummary(null);
              setReaderArchive(null);
              setReaderPageIndex(0);
              setReaderPageBlob(null);
              setReaderPageError("");
              setReaderPagePassword("");
              setUnlockedReaderPage(null);
              setReaderUnlockError("");
              setLoadingReaderPage(false);
              setReaderStatus("");
            }}
          />

          {readerFile && (
            <p style={{ margin: "12px 0", opacity: 0.8, overflowWrap: "anywhere" }}>
              {t("pdfProtectionLab.selectedFile")}{" "}
              <UploadedFileName value={readerFile.name} />
            </p>
          )}

          <button
            type="button"
            onClick={loadFoxiPdfArchive}
            disabled={!readerFile || loadingFoxiPdf || unlockingReaderPage}
            style={{
              marginTop: 16,
              padding: "11px 20px",
              borderRadius: 10,
              border: "none",
              background: !readerFile || loadingFoxiPdf ? "#777" : "#f28c28",
              color: "#fff",
              fontWeight: 600,
              cursor: !readerFile || loadingFoxiPdf ? "not-allowed" : "pointer",
              opacity: !readerFile || loadingFoxiPdf ? 0.6 : 1,
            }}
          >
            {loadingFoxiPdf
              ? t("pdfProtectionLab.archiveValidating")
              : t("pdfProtectionLab.validateAndLoad")}
          </button>

          {readerStatus && (
            <p
              role="status"
              style={{
                marginTop: 16,
                lineHeight: 1.6,
                overflowWrap: "anywhere",
                color: readerSummary ? "#36b37e" : undefined,
              }}
            >
              {readerStatus}
            </p>
          )}

          {readerSummary && (
            <div
              style={{
                marginTop: 16,
                padding: 16,
                borderRadius: 12,
                background: "rgba(54,179,126,0.08)",
                lineHeight: 1.8,
              }}
            >
              <strong>{t("pdfProtectionLab.validatedArchive")}</strong>

              <div style={{ overflowWrap: "anywhere" }}>
                {readerSummary.fileName}
              </div>

              <div>
                {t("pdfProtectionLab.pagesCount", {
                  count: readerSummary.pageCount,
                })}
              </div>

              <div>
                {t("pdfProtectionLab.protectedCount", {
                  count: readerSummary.protectedCount,
                })}
              </div>

              <div>
                {t("pdfProtectionLab.ordinaryCount", {
                  count: readerSummary.ordinaryCount,
                })}
              </div>
            </div>
          )}

          {readerArchive && readerArchive.pages[readerPageIndex] && (
            <div
              tabIndex={0}
              ref={readerContainerRef}
              aria-label={t("pdfProtectionLab.readerAria")}
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

                const target = event.target;
                if (
                  target instanceof HTMLElement &&
                  (
                    target.isContentEditable ||
                    target.closest('input, textarea, select, button, [contenteditable="true"], [role="textbox"]')
                  )
                ) {
                  return;
                }

                if (unlockingReaderPage) return;

                event.preventDefault();
                setReaderPageIndex((index) =>
                  event.key === "ArrowRight"
                    ? Math.min((readerArchive?.pages.length ?? 1) - 1, index + 1)
                    : Math.max(0, index - 1)
                );
              }}
              style={{
                marginTop: 20,
                padding: 16,
                borderRadius: 12,
                border: "1px solid var(--border, rgba(255,255,255,0.12))",
                background: "var(--pdfpl-surface, rgba(255,255,255,0.025))",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  flexWrap: "wrap",
                  marginBottom: 16,
                }}
              >
                <div>
                  <strong>
                    {t("pdfProtectionLab.pageOf", {
                      current: readerPageIndex + 1,
                      total: readerArchive.pages.length,
                    })}
                  </strong>

                  <div style={{ marginTop: 4, fontSize: 12, opacity: 0.7 }}>
                    {t("pdfProtectionLab.originalPage", {
                      page: readerArchive.pages[readerPageIndex].originalPageNumber,
                    })}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setReaderPageIndex((index) => Math.max(0, index - 1))}
                    disabled={readerPageIndex === 0 || unlockingReaderPage}
                    style={{
                      padding: "9px 14px",
                      borderRadius: 8,
                      border: "1px solid var(--border, rgba(255,255,255,0.16))",
                      background: "transparent",
                      color: "inherit",
                      cursor: readerPageIndex === 0 ? "not-allowed" : "pointer",
                      opacity: readerPageIndex === 0 ? 0.45 : 1,
                    }}
                  >
                    {t("pdfProtectionLab.previous")}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setReaderPageIndex((index) =>
                        Math.min(readerArchive.pages.length - 1, index + 1)
                      )
                    }
                    disabled={readerPageIndex >= readerArchive.pages.length - 1 || unlockingReaderPage}
                    style={{
                      padding: "9px 14px",
                      borderRadius: 8,
                      border: "none",
                      background: "#f28c28",
                      color: "#fff",
                      cursor:
                        readerPageIndex >= readerArchive.pages.length - 1
                          ? "not-allowed"
                          : "pointer",
                      opacity:
                        readerPageIndex >= readerArchive.pages.length - 1 ? 0.45 : 1,
                    }}
                  >
                    {t("pdfProtectionLab.next")}
                  </button>
                </div>
              </div>

              {readerArchive.pages[readerPageIndex].protection === "password" ? (
                <div
                  style={{
                    minHeight: 220,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    padding: 24,
                    textAlign: "center",
                    borderRadius: 10,
                    background: "rgba(242,140,40,0.07)",
                  }}
                >
                  <div aria-hidden="true" style={{ fontSize: 38 }}>
                    נ”’
                  </div>

                  <strong>{t("pdfProtectionLab.protectedPage")}</strong>

                  <span style={{ fontSize: 13, opacity: 0.75 }}>
                    {t("pdfProtectionLab.enterPagePassword")}
                  </span>

                  <input
                    type="password"
                    value={readerPagePassword}
                    onChange={(event) => setReaderPagePassword(event.target.value)}
                    placeholder={t("pdfProtectionLab.pagePasswordPlaceholder")}
                    aria-label={t("pdfProtectionLab.pagePasswordAria")}
                    autoComplete="current-password"
                    disabled={unlockingReaderPage}
                    style={{ ...passwordInputStyle, maxWidth: 360, marginTop: 8 }}
                  />

                  <button
                    type="button"
                    onClick={unlockSelectedReaderPage}
                    disabled={!readerPagePassword || unlockingReaderPage}
                    style={{
                      marginTop: 4,
                      padding: "10px 20px",
                      border: "none",
                      borderRadius: 8,
                      background: "#f28c28",
                      color: "#fff",
                      fontWeight: 600,
                      cursor: !readerPagePassword || unlockingReaderPage ? "not-allowed" : "pointer",
                      opacity: !readerPagePassword || unlockingReaderPage ? 0.6 : 1,
                    }}
                  >
                    {unlockingReaderPage
                      ? t("pdfProtectionLab.unlocking")
                      : t("pdfProtectionLab.unlockPage")}
                  </button>

                  {readerUnlockError && (
                    <p role="alert" style={{ color: "#e58b78", lineHeight: 1.6 }}>
                      {readerUnlockError}
                    </p>
                  )}

                  {unlockedReaderPage?.pageIndex === readerPageIndex && (
                    <div style={{ width: "100%", marginTop: 12 }}>
                      <p role="status" style={{ color: "#36b37e" }}>
                        {t("pdfProtectionLab.unlockedSuccess", {
                          page: unlockedReaderPage.originalPageNumber,
                        })}
                      </p>

                      <FoxiPdfReaderPreview blob={unlockedReaderPage.blob} />
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  {loadingReaderPage && !readerPageBlob && (
                    <p role="status" style={{ textAlign: "center", opacity: 0.7 }}>
                      {t("pdfProtectionLab.loadingPreview")}
                    </p>
                  )}

                  {readerPageError && (
                    <p role="alert" style={{ color: "#e58b78", lineHeight: 1.6 }}>
                      {readerPageError}
                    </p>
                  )}

                  {readerPageBlob && (
                    <FoxiPdfReaderPreview blob={readerPageBlob.blob} />
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      </details>

      {pdfDocument && previewPageNumber !== null && (
        <PagePreviewModal
          document={pdfDocument}
          pageNumber={previewPageNumber}
          selected={selectedPages.has(previewPageNumber)}
          disabled={isProtectionBusy}
          onClose={() => setPreviewPageNumber(null)}
          onNavigate={(pageNumber) => {
            setPreviewPageNumber(pageNumber);
            setActivePageNumber(pageNumber);
          }}
          onToggle={() => togglePage(previewPageNumber)}
        />
      )}
    </section>

    {/* ׳׳–׳•׳¨ ׳›׳׳™׳ ׳ ׳•׳¡׳₪׳™׳ ׳׳•׳˜׳•׳׳˜׳™ ׳‘׳×׳—׳×׳™׳× ׳”׳¢׳׳•׳“ */}
    {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/pdf-page-protection-illustration.png"
            alt="Protect selected pages in a PDF document with page-level protection"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
  </main>
);
}

const passwordInputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  border: "1px solid var(--border, #dbe2ea)",
  borderRadius: 7,
  background: "var(--surface, #ffffff)",
  color: "var(--text, #111111)",
  padding: "11px 12px",
  fontSize: 14,
};

const secondaryButtonStyle: React.CSSProperties = {
  border: "1px solid var(--border, #53627a)",
  borderRadius: 7,
  background: "transparent",
  color: "var(--pdfpl-text, #f7f2e9)",
  padding: "9px 14px",
  cursor: "pointer",
  fontSize: 13,
};

