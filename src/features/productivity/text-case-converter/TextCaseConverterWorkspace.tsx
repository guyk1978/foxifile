"use client";

import { useMemo, useState } from "react";
import styles from "./TextCaseConverterWorkspace.module.css";
import {
  convertTextCase,
  type TextCaseMode,
} from "./convertTextCase";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

const MODES: { value: TextCaseMode; labelKey: string }[] = [
  { value: "uppercase", labelKey: "textCase.mode.uppercase" },
  { value: "lowercase", labelKey: "textCase.mode.lowercase" },
  { value: "title", labelKey: "textCase.mode.title" },
  { value: "sentence", labelKey: "textCase.mode.sentence" },
  { value: "camel", labelKey: "textCase.mode.camel" },
  { value: "pascal", labelKey: "textCase.mode.pascal" },
  { value: "snake", labelKey: "textCase.mode.snake" },
  { value: "kebab", labelKey: "textCase.mode.kebab" },
  { value: "constant", labelKey: "textCase.mode.constant" },
];

export default function TextCaseConverterWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "text-case-converter");
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<TextCaseMode>("uppercase");
  const [status, setStatus] = useState("");

  const output = useMemo(() => convertTextCase(input, mode), [input, mode]);

  async function pasteText() {
    if (!navigator.clipboard?.readText) {
      setStatus(t("textCase.clipboardUnavailable"));
      return;
    }
    try {
      setInput(await navigator.clipboard.readText());
      setStatus(t("textCase.pasteSuccess"));
    } catch {
      setStatus(t("textCase.pasteError"));
    }
  }

  async function copyResult() {
    if (!navigator.clipboard?.writeText) {
      setStatus(t("textCase.clipboardUnavailable"));
      return;
    }
    try {
      await navigator.clipboard.writeText(output);
      setStatus(t("textCase.copySuccess"));
    } catch {
      setStatus(t("textCase.copyError"));
    }
  }

  function clearText() {
    setInput("");
    setStatus(t("textCase.clearSuccess"));
  }

  return (
    <section className={styles.workspace} dir={direction}>
      <div className={styles.toolbar}>
        <label className={styles.modeField}>
          <span className={styles.fieldLabel}>{t("textCase.modeLabel")}</span>
          <select
            className={styles.modeSelect}
            value={mode}
            onChange={(event) => {
              setMode(event.target.value as TextCaseMode);
              setStatus("");
            }}
          >
            {MODES.map((item) => (
              <option key={item.value} value={item.value}>
                {t(item.labelKey)}
              </option>
            ))}
          </select>
        </label>
        <div className={styles.actions}>
          <button type="button" className={styles.secondaryButton} onClick={pasteText}>
            {t("textCase.paste")}
          </button>
          <button type="button" className={styles.secondaryButton} onClick={clearText}>
            {t("textCase.clear")}
          </button>
        </div>
      </div>

      <div className={styles.editorGrid}>
        <div className={styles.editorPanel}>
          <label className={styles.fieldLabel} htmlFor="text-case-input">
            {t("textCase.inputLabel")}
          </label>
          <textarea
            id="text-case-input"
            className={styles.textarea}
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              setStatus("");
            }}
            placeholder={t("textCase.inputPlaceholder")}
            spellCheck={false}
          />
        </div>
        <div className={styles.editorPanel}>
          <label className={styles.fieldLabel} htmlFor="text-case-output">
            {t("textCase.outputLabel")}
          </label>
          <textarea
            id="text-case-output"
            className={styles.textarea}
            value={output}
            readOnly
            placeholder={t("textCase.outputPlaceholder")}
            spellCheck={false}
          />
        </div>
      </div>

      <div className={styles.footer}>
        <p className={styles.status} role="status" aria-live="polite">{status}</p>
        <button
          type="button"
          className={styles.primaryButton}
          onClick={copyResult}
          disabled={!output}
        >
          {t("textCase.copy")}
        </button>
      </div>
      <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/text-case-converter-illustration.png"
          alt="Examples of different text case formats"
        />
      </div>
      <ToolExplanation content={toolContent} />
    </section>
  );
}