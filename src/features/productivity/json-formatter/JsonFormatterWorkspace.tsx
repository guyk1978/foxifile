"use client";

import { useState } from "react";
import styles from "./JsonFormatterWorkspace.module.css";
import { formatJson } from "./formatJson";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

type Indentation = 2 | 4;

export default function JsonFormatterWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "json-formatter");

  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [indentation, setIndentation] = useState<Indentation>(2);
  const [status, setStatus] = useState("");

  function runFormatting(minify: boolean) {
    setStatus("");

    const result = formatJson(input, indentation, minify);

    if (!result.success) {
      if (result.error === "empty") {
        setStatus(t("jsonFormatter.inputRequired"));
      } else {
        setStatus(
          `${t("jsonFormatter.invalidJson")} ${result.error}`
        );
      }

      setOutput("");
      return;
    }

    setOutput(result.value);
    setStatus(
      minify
        ? t("jsonFormatter.minifySuccess")
        : t("jsonFormatter.formatSuccess")
    );
  }

  async function pasteText() {
    setStatus("");

    if (!navigator.clipboard?.readText) {
      setStatus(t("jsonFormatter.clipboardUnavailable"));
      return;
    }

    try {
      setInput(await navigator.clipboard.readText());
      setOutput("");
      setStatus(t("jsonFormatter.pasteSuccess"));
    } catch {
      setStatus(t("jsonFormatter.pasteError"));
    }
  }

  async function copyResult() {
    setStatus("");

    if (!navigator.clipboard?.writeText) {
      setStatus(t("jsonFormatter.clipboardUnavailable"));
      return;
    }

    try {
      await navigator.clipboard.writeText(output);
      setStatus(t("jsonFormatter.copySuccess"));
    } catch {
      setStatus(t("jsonFormatter.copyError"));
    }
  }

  function clearText() {
    setInput("");
    setOutput("");
    setStatus(t("jsonFormatter.clearSuccess"));
  }

  return (
    <section className={styles.workspace} dir={direction}>
      <div className={styles.toolbar}>
        <label className={styles.indentationField}>
          <span className={styles.fieldLabel}>
            {t("jsonFormatter.indentation")}
          </span>
          <select
            className={styles.indentationSelect}
            value={indentation}
            onChange={(event) => {
              setIndentation(Number(event.target.value) as Indentation);
              setStatus("");
            }}
          >
            <option value={2}>{t("jsonFormatter.twoSpaces")}</option>
            <option value={4}>{t("jsonFormatter.fourSpaces")}</option>
          </select>
        </label>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={pasteText}
          >
            {t("jsonFormatter.paste")}
          </button>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={clearText}
          >
            {t("jsonFormatter.clear")}
          </button>
        </div>
      </div>

      <div className={styles.editorGrid}>
        <div className={styles.editorPanel}>
          <label className={styles.fieldLabel} htmlFor="json-formatter-input">
            {t("jsonFormatter.inputLabel")}
          </label>
          <textarea
            id="json-formatter-input"
            className={styles.textarea}
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              setOutput("");
              setStatus("");
            }}
            placeholder={t("jsonFormatter.inputPlaceholder")}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            dir="auto"
          />
        </div>

        <div className={styles.editorPanel}>
          <label className={styles.fieldLabel} htmlFor="json-formatter-output">
            {t("jsonFormatter.outputLabel")}
          </label>
          <textarea
            id="json-formatter-output"
            className={`${styles.textarea} ${styles.outputTextarea}`}
            value={output}
            readOnly
            placeholder={t("jsonFormatter.outputPlaceholder")}
            spellCheck={false}
            dir="auto"
          />
        </div>
      </div>

      <div className={styles.footer}>
        <p className={styles.status} role="status" aria-live="polite">
          {status}
        </p>

        <div className={styles.footerActions}>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={() => runFormatting(true)}
          >
            {t("jsonFormatter.minify")}
          </button>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => runFormatting(false)}
          >
            {t("jsonFormatter.format")}
          </button>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={copyResult}
            disabled={!output}
          >
            {t("jsonFormatter.copy")}
          </button>
        </div>
      </div>
      <div className="tool-explanatory-illustration">
  <img
    src="/images/explanatory-illustration/json-formatter-illustration.png"
    alt="Visual explanation of formatting raw JSON into readable, indented JSON"
    loading="lazy"
    decoding="async"
  />
</div><ToolExplanation content={toolContent} />
    </section>
  );
}