"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
} from "react";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import { saveToolFileHandoff, cleanupToolFileHandoffs } from "@/lib/tool-file-handoff";

type ToolUploadConfig = {
  accept: string;
  multiple: boolean;
};

type GlobalToolUploadContextValue = {
  openToolUpload: (slug: string) => boolean;
};

const GlobalToolUploadContext = createContext<GlobalToolUploadContextValue | null>(null);

const TOOL_UPLOAD_CONFIG: Record<string, ToolUploadConfig> = {
  "csv-splitter": { accept: ".csv,text/csv,application/csv", multiple: false },
  "csv-to-json": { accept: ".csv,text/csv,application/csv", multiple: true },
  "epub-to-pdf": { accept: ".epub,application/epub+zip", multiple: true },
  "excel-to-csv": { accept: ".xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", multiple: true },
  "excel-to-pdf": { accept: ".xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", multiple: true },
  "flac-to-mp3": { accept: ".flac,audio/flac,audio/x-flac", multiple: true },
  "html-to-pdf": { accept: ".html,.htm,.zip,text/html,application/zip,application/x-zip-compressed", multiple: true },
  "m4a-to-mp3": { accept: ".m4a,audio/mp4,audio/x-m4a", multiple: true },
  "mov-to-mp4": { accept: ".mov,video/quicktime,video/mov", multiple: true },
  "mp4-to-gif": { accept: ".mp4,video/mp4", multiple: true },
  "mp4-to-mp3": { accept: ".mp4,video/mp4", multiple: true },
  "wav-to-mp3": { accept: ".wav,audio/wav,audio/x-wav", multiple: true },
  "add-text-to-image": { accept: ".jpg,.jpeg,.png,.webp,.bmp,.heic,.heif,image/jpeg,image/png,image/webp,image/bmp", multiple: true },
  "blur-redact-image": { accept: ".jpg,.jpeg,.png,.webp,.bmp,.heic,.heif,image/jpeg,image/png,image/webp,image/bmp", multiple: true },
  "circle-crop": { accept: "image/*,.heic,.heif", multiple: true },
  "compress-image": { accept: "image/*,.heic,.heif", multiple: true },
  "convert-image": { accept: ".jpg,.jpeg,.jfif,.png,.webp,.heic,.heif,image/jpeg,image/png,image/webp", multiple: true },
  "crop-image": { accept: "image/*,.heic,.heif", multiple: true },
  "favicon-generator": { accept: "image/*,.svg,.ico", multiple: true },
  "flip-image": { accept: "image/*,.heic,.heif", multiple: true },
  "image-color-picker": { accept: "image/*,.heic,.heif", multiple: false },
  "image-to-text": { accept: ".jpg,.jpeg,.png,.webp,.bmp,.heic,.heif,image/jpeg,image/png,image/webp,image/bmp", multiple: true },
  "image-upscaler": { accept: "image/*,.heic,.heif", multiple: true },
  "photo-print": { accept: "image/*,.heic,.heif", multiple: true },
  "png-to-ico": { accept: ".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp", multiple: true },
  "psd-to-png": { accept: ".psd,image/vnd.adobe.photoshop", multiple: true },
  "remove-image-metadata": { accept: ".jpg,.jpeg,.png,.webp,.heic,.heif,image/jpeg,image/png,image/webp", multiple: true },
  "resize-image": { accept: "image/*,.heic,.heif", multiple: true },
  "svg-to-png": { accept: ".svg,image/svg+xml", multiple: true },
  "watermark-image": { accept: "image/*,.heic,.heif", multiple: true },
  "add-page-numbers": { accept: ".pdf,application/pdf", multiple: false },
  "compress-pdf": { accept: ".pdf,application/pdf", multiple: true },
  "crop-pdf": { accept: ".pdf,application/pdf", multiple: false },
  "extract-images-from-pdf": { accept: ".pdf,application/pdf", multiple: true },
  "fill-pdf-forms": { accept: ".pdf,application/pdf", multiple: false },
  "flatten-pdf": { accept: ".pdf,application/pdf", multiple: false },
  "organize-pdf": { accept: ".pdf,application/pdf", multiple: false },
  "pdf-to-excel": { accept: ".pdf,application/pdf", multiple: false },
  "remove-blank-pages": { accept: ".pdf,application/pdf", multiple: false },
  "sign-pdf": { accept: ".pdf,application/pdf", multiple: false },
  "annotate-pdf": { accept: ".pdf,application/pdf", multiple: false },
  "bulk-qr-generator": { accept: ".csv,.xlsx,.xls,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel", multiple: false },
  "compare-pdf": { accept: ".pdf,application/pdf", multiple: false },
  "edit-pdf": { accept: ".pdf,application/pdf", multiple: false },
  "extract-pdf-pages": { accept: ".pdf,application/pdf", multiple: false },
  "heic-to-jpg": { accept: ".heic,.heif,image/heic,image/heif", multiple: true },
  "image-collage": { accept: "image/*,.heic,.heif", multiple: true },
  "images-to-pdf": { accept: "image/jpeg,image/png,.jpg,.jpeg,.png", multiple: true },
  "merge-pdf": { accept: ".pdf,application/pdf", multiple: true },
  "ocr-pdf": { accept: ".pdf,application/pdf", multiple: true },
  "pdf-protection-lab": { accept: ".pdf,application/pdf", multiple: false },
  "pdf-to-images": { accept: ".pdf,application/pdf", multiple: false },
  "pdf-to-word": { accept: ".pdf,application/pdf", multiple: true },
  "protect-pdf": { accept: ".pdf,application/pdf", multiple: true },
  "remove-background": { accept: "image/*,.heic,.heif", multiple: true },
  "repair-pdf": { accept: ".pdf,application/pdf", multiple: false },
  "rotate-image": { accept: "image/*,.heic,.heif", multiple: true },
  "split-pdf": { accept: ".pdf,application/pdf", multiple: true },
  "unlock-pdf": { accept: ".pdf,application/pdf", multiple: true },
  "watermark-pdf": { accept: ".pdf,application/pdf", multiple: true },
  "word-to-pdf": { accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", multiple: true },
};

type GlobalToolUploadProviderProps = {
  children: ReactNode;
};

export function useGlobalToolUpload() {
  const context = useContext(GlobalToolUploadContext);
  if (!context) {
    throw new Error("useGlobalToolUpload must be used inside GlobalToolUploadProvider.");
  }
  return context;
}

export default function GlobalToolUploadProvider({
  children,
}: GlobalToolUploadProviderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);
  const menuAnchorRef = useRef<HTMLSpanElement>(null);

  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [activeConfig, setActiveConfig] = useState<ToolUploadConfig | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    void cleanupToolFileHandoffs().catch(() => undefined);
  }, []);

  const openToolUpload = useCallback((slug: string) => {
    const config = TOOL_UPLOAD_CONFIG[slug];
    if (!config) return false;

    setActiveSlug(slug);
    setActiveConfig(config);
    setSelectedFiles([]);
    setError("");
    openMenuRef.current?.();
    return true;
  }, []);

  const handleSourceChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? []);
    if (files.length === 0) return;

    setSelectedFiles(files);
    setError("");
  }, []);

  const closeDialog = useCallback(() => {
    if (isSaving) return;
    setActiveSlug(null);
    setActiveConfig(null);
    setSelectedFiles([]);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  }, [isSaving]);

  const continueToTool = useCallback(async () => {
    if (!activeSlug || selectedFiles.length === 0 || isSaving) return;

    if (activeConfig && !activeConfig.multiple && selectedFiles.length > 1) {
      setError("This tool accepts one file at a time.");
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      const token = await saveToolFileHandoff(selectedFiles);
      window.sessionStorage.setItem(`foxifile-tool-handoff:${activeSlug}`, token);
      window.location.assign(`/tools/${activeSlug}`);
    } catch {
      setError("The files could not be prepared. Please try again.");
      setIsSaving(false);
    }
  }, [activeSlug, activeConfig, selectedFiles, isSaving]);

  const value = { openToolUpload };

  return (
    <GlobalToolUploadContext.Provider value={value}>
      {children}

      <span
        ref={menuAnchorRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          left: "50%",
          top: "50%",
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: "none",
        }}
      />

      <div style={{ display: "none" }}>
        <UploadSourceMenu
          inputRef={inputRef}
          openMenuRef={openMenuRef}
          menuAnchorRef={menuAnchorRef}
          onChange={handleSourceChange}
          accept={activeConfig?.accept ?? ""}
          multiple={activeConfig?.multiple ?? false}
          showTrigger={false}
          showHelper={false}
        />
      </div>

      {selectedFiles.length > 0 && activeSlug && (
        <div
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            display: "grid",
            placeItems: "center",
            padding: 20,
            background: "rgba(15, 23, 42, 0.48)",
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="ff-global-upload-confirm-title"
            style={{
              width: "min(100%, 440px)",
              padding: 24,
              borderRadius: 16,
              background: "var(--ff-surface, #fff)",
              color: "var(--ff-text-primary, #172033)",
              boxShadow: "0 20px 60px rgba(0,0,0,.22)",
            }}
          >
            <h2 id="ff-global-upload-confirm-title" style={{ margin: "0 0 8px", fontSize: 20 }}>
              Files ready
            </h2>
            <p style={{ margin: "0 0 16px", color: "var(--ff-text-secondary, #64748b)" }}>
              {selectedFiles.length} {selectedFiles.length === 1 ? "file" : "files"} selected. Continue to open the tool with these files.
            </p>

            <ul style={{ margin: "0 0 20px", paddingInlineStart: 20, maxHeight: 140, overflowY: "auto" }}>
              {selectedFiles.map((file, index) => (
                <li key={`${file.name}-${index}`} style={{ overflowWrap: "anywhere", marginBottom: 4 }}>
                  {file.name}
                </li>
              ))}
            </ul>

            {error && (
              <p role="alert" style={{ color: "#dc2626", margin: "0 0 12px" }}>
                {error}
              </p>
            )}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, flexWrap: "wrap" }}>
              <button type="button" onClick={closeDialog} disabled={isSaving}>
                Cancel
              </button>
              <button type="button" onClick={() => void continueToTool()} disabled={isSaving}>
                {isSaving ? "Preparing..." : "Continue"}
              </button>
            </div>
          </section>
        </div>
      )}
    </GlobalToolUploadContext.Provider>
  );
}