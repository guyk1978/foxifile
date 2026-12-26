"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "@cantoo/pdf-lib";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";
import styles from "./RepairPdfWorkspace.module.css";

function getSafeBaseName(filename: string): string {
  return filename
    .replace(/\.pdf$/i, "")
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "-")
    .trim()
    .slice(0, 100) || "document";
}

function downloadPdf(bytes: Uint8Array, filename: string): void {
  const blob = new Blob([Uint8Array.from(bytes).buffer], {
    type: "application/pdf",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function RepairPdfWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "repair-pdf");
  const { header, setHasFiles, setOpenFilePicker, setOpenUploadMenu, uploadMenuAnchorRef } = useToolFileState();
  const inputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [pageCount, setPageCount] = useState<number | null>(null);

  const relatedTools = getRelatedTools("repair-pdf", "pdf", 12);

  useEffect(() => {
    setHasFiles(Boolean(file));
  }, [file, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    setOpenUploadMenu(() => () => openMenuRef.current?.());
    return () => {
      setOpenFilePicker(null);
      setOpenUploadMenu(null);
    };
  }, [setOpenFilePicker, setOpenUploadMenu]);

  function selectFile(selectedFile?: File) {
    if (!selectedFile) return;

    setError("");
    setStatus("");
    setPageCount(null);

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setFile(null);
      setError(t("repairPdf.invalidFile"));
      return;
    }

    setFile(selectedFile);
    setStatus(t("repairPdf.ready"));
  }

  async function repairPdf() {
    if (!file || processing) return;

    setProcessing(true);
    setError("");
    setStatus(t("repairPdf.processing"));

    try {
      const sourceBytes = new Uint8Array(await file.arrayBuffer());

      const document = await PDFDocument.load(sourceBytes, {
        throwOnInvalidObject: false,
        warnOnInvalidObjects: false,
      });

      const originalPageCount = document.getPages().length;

      if (originalPageCount < 1) {
        throw new Error(t("repairPdf.noPages"));
      }

      const repairedBytes = await document.save({ rewrite: true });

      const verifiedDocument = await PDFDocument.load(repairedBytes);

      const verifiedPageCount = verifiedDocument.getPages().length;

      if (verifiedPageCount !== originalPageCount) {
        throw new Error(t("repairPdf.validationFailed"));
      }

      if (verifiedPageCount < 1) {
        throw new Error(t("repairPdf.noPages"));
      }

      downloadPdf(
        repairedBytes,
        `${getSafeBaseName(file.name)}_repaired.pdf`,
      );

      setPageCount(verifiedPageCount);
      setStatus(t("repairPdf.success"));
    } catch (caughtError) {
      console.error("Repair PDF failed:", caughtError);

      const message =
        caughtError instanceof Error ? caughtError.message : "";

      if (
        /encrypt|password|encrypted/i.test(message)
      ) {
        setError(t("repairPdf.encrypted"));
      } else if (message === t("repairPdf.noPages")) {
        setError(message);
      } else if (message === t("repairPdf.validationFailed")) {
        setError(message);
      } else {
        setError(t("repairPdf.failed"));
      }

      setStatus("");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.workspace}>
        {!file && (
          <div className="circle-crop-empty-state">
            <div className="tool-page-header">{header}</div>
            <GlobalToolUploadArea
              wrapperClassName="clean-upload-area ff-global-upload-frame"
              inputRef={inputRef}
              accept=".pdf,application/pdf"
              onChange={(event) => {
                selectFile(event.currentTarget.files?.[0]);
                event.currentTarget.value = "";
              }}
              onFilesDrop={(files) => {
                if (files.length > 0) selectFile(files[0]);
              }}
              disabled={processing}
              emptyState
              instructionText={t("repairPdf.dropInstruction")}
              triggerLabel={t("repairPdf.upload")}
              helperText={t("repairPdf.localProcessing")}
            />
          </div>
        )}

        {file && (
          <>
            <div className={styles.replaceInput}>
              <UploadSourceMenu
                inputRef={inputRef}
                openMenuRef={openMenuRef}
                menuAnchorRef={uploadMenuAnchorRef}
                onChange={(event) => {
                  selectFile(event.currentTarget.files?.[0]);
                  event.currentTarget.value = "";
                }}
                accept=".pdf,application/pdf"
                disabled={processing}
                showTrigger={false}
                showHelper={false}
              />
            </div>

            <div className={styles.fileCard}>
              <div className={styles.fileInfo}>
                <span className={styles.fileLabel}>{t("repairPdf.selectedFile")}</span>
                <UploadedFileName value={file.name} focusable={false} />
                <span className={styles.fileMeta}>
                  {pageCount !== null
                    ? t("repairPdf.pageCount").replace("{count}", String(pageCount))
                    : t("repairPdf.readyToRepair")}
                </span>
              </div>

              <button
                type="button"
                className={styles.repairButton}
                onClick={() => void repairPdf()}
                disabled={processing}
              >
                {processing ? t("repairPdf.repairing") : t("repairPdf.repair")}
              </button>
            </div>
            <p className={styles.note}>{t("repairPdf.note")}</p>
          </>
        )}

        {processing && (
          <p className={styles.status} role="status">
            {t("repairPdf.processing")}
          </p>
        )}

        {status && !processing && !error && (
          <p className={styles.status} role="status">
            {status}
          </p>
        )}

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

      </section>

            <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/repair-pdf-illustration.png"
          alt="Repair a damaged PDF document and restore it to a readable file"
        />
      </div>
<ToolExplanation content={toolContent} />

      {relatedTools.length > 0 && (
        <RelatedToolsSection items={relatedTools} />
      )}
    </main>
  );
}