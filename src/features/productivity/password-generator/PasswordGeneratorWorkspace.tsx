"use client";

import { useState } from "react";
import styles from "./PasswordGeneratorWorkspace.module.css";
import {
  generatePassword,
  type PasswordOptions,
} from "./generatePassword";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

const INITIAL_OPTIONS: PasswordOptions = {
  length: 16,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  excludeConfusing: false,
};

export default function PasswordGeneratorWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "password-generator");
  const [options, setOptions] = useState<PasswordOptions>(INITIAL_OPTIONS);
  const [password, setPassword] = useState("");
  const [strengthBits, setStrengthBits] = useState(0);
  const [status, setStatus] = useState("");

  const selectedGroups = [
    options.uppercase,
    options.lowercase,
    options.numbers,
    options.symbols,
  ].filter(Boolean).length;

  const updateOption = <K extends keyof PasswordOptions>(
    key: K,
    value: PasswordOptions[K],
  ) => {
    setOptions((current) => ({ ...current, [key]: value }));
    setStatus("");
  };

  const handleGenerate = () => {
    try {
      const result = generatePassword(options);
      setPassword(result.password);
      setStrengthBits(result.entropyBits);
      setStatus("");
    } catch {
      setPassword("");
      setStrengthBits(0);
      setStatus(t("passwordGenerator.generateError"));
    }
  };

  const handleCopy = async () => {
    if (!password) return;

    try {
      if (!navigator.clipboard?.writeText) {
        setStatus(t("passwordGenerator.copyError"));
        return;
      }

      await navigator.clipboard.writeText(password);
      setStatus(t("passwordGenerator.copied"));
    } catch {
      setStatus(t("passwordGenerator.copyError"));
    }
  };

  const currentStrengthBits = password ? strengthBits : 0;

  const strengthLevel =
    currentStrengthBits < 40
      ? "weak"
      : currentStrengthBits < 60
        ? "fair"
        : currentStrengthBits < 80
          ? "strong"
          : "veryStrong";

  const strengthPercent = Math.min(100, Math.max(8, (currentStrengthBits / 100) * 100));

  return (
    <>
      <div className={styles.workspace} dir={direction}>

      <div className={styles.layout}>
        <section className={styles.mainPanel}>
          <div className={styles.outputHeader}>
            <label className={styles.sectionTitle} htmlFor="password-generator-output">
              {t("passwordGenerator.passwordLabel")}
            </label>
            <span className={styles.lengthLabel}>
              {password ? `${password.length} ${t("passwordGenerator.characters")}` : ""}
            </span>
          </div>

          <div className={styles.passwordRow}>
            <input
              id="password-generator-output"
              className={styles.passwordInput}
              type="text"
              value={password}
              readOnly
              placeholder={t("passwordGenerator.placeholder")}
              dir="ltr"
              autoComplete="off"
              spellCheck={false}
              aria-label={t("passwordGenerator.passwordLabel")}
            />
            <button
              type="button"
              className={styles.copyButton}
              onClick={handleCopy}
              disabled={!password}
            >
              {t("passwordGenerator.copy")}
            </button>
          </div>

          {password && (
            <div className={styles.strengthSection}>
              <div className={styles.strengthHeader}>
                <span className={styles.optionLabel}>
                  {t("passwordGenerator.strength")}
                </span>
                <strong className={styles.strengthValue}>
                  {t(`passwordGenerator.${strengthLevel}`)}
                </strong>
              </div>
              <div
                className={styles.strengthTrack}
                role="meter"
                aria-label={t("passwordGenerator.strength")}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(strengthPercent)}
              >
                <div
                  className={styles.strengthFill}
                  data-level={strengthLevel}
                  style={{ width: `${strengthPercent}%` }}
                />
              </div>
            </div>
          )}

          <div className={styles.optionsPanel}>
            <h3 className={styles.sectionTitle}>
              {t("passwordGenerator.options")}
            </h3>

            <div className={styles.lengthControl}>
              <div className={styles.lengthHeader}>
                <label className={styles.optionLabel} htmlFor="password-length">
                  {t("passwordGenerator.length")}
                </label>
                <output className={styles.lengthValue} htmlFor="password-length">
                  {options.length}
                </output>
              </div>
              <input
                id="password-length"
                className={styles.rangeInput}
                type="range"
                min={8}
                max={64}
                step={1}
                value={options.length}
                onChange={(event) =>
                  updateOption("length", Number(event.target.value))
                }
              />
              <div className={styles.rangeLabels}>
                <span>8</span>
                <span>64</span>
              </div>
            </div>

            <div className={styles.checkGrid}>
              <label className={styles.checkOption}>
                <input
                  type="checkbox"
                  checked={options.uppercase}
                  onChange={(event) => updateOption("uppercase", event.target.checked)}
                />
                <span>{t("passwordGenerator.uppercase")}</span>
              </label>

              <label className={styles.checkOption}>
                <input
                  type="checkbox"
                  checked={options.lowercase}
                  onChange={(event) => updateOption("lowercase", event.target.checked)}
                />
                <span>{t("passwordGenerator.lowercase")}</span>
              </label>

              <label className={styles.checkOption}>
                <input
                  type="checkbox"
                  checked={options.numbers}
                  onChange={(event) => updateOption("numbers", event.target.checked)}
                />
                <span>{t("passwordGenerator.numbers")}</span>
              </label>

              <label className={styles.checkOption}>
                <input
                  type="checkbox"
                  checked={options.symbols}
                  onChange={(event) => updateOption("symbols", event.target.checked)}
                />
                <span>{t("passwordGenerator.symbols")}</span>
              </label>
            </div>

            <label className={styles.checkOption}>
              <input
                type="checkbox"
                checked={options.excludeConfusing}
                onChange={(event) =>
                  updateOption("excludeConfusing", event.target.checked)
                }
              />
              <span>{t("passwordGenerator.excludeConfusing")}</span>
            </label>

            {selectedGroups === 0 && (
              <p className={styles.validationMessage} role="alert">
                {t("passwordGenerator.selectAtLeastOne")}
              </p>
            )}
          </div>

          <button
            type="button"
            className={styles.generateButton}
            onClick={handleGenerate}
            disabled={selectedGroups === 0}
          >
            {t("passwordGenerator.generate")}
          </button>

          <p className={styles.status} role="status" aria-live="polite">
            {status}
          </p>
        </section>

        <aside className={styles.infoPanel}>
          <h3 className={styles.sectionTitle}>
            {t("passwordGenerator.securityTitle")}
          </h3>
          <p className={styles.securityNote}>
            {t("passwordGenerator.securityNote")}
          </p>
          <div className={styles.infoDivider} />
          <p className={styles.securityNote}>
            {t("passwordGenerator.localNote")}
          </p>
        </aside>
      </div>
    </div>
      <div className="tool-explanatory-illustration">
  <img
    src="/images/explanatory-illustration/password-generator-illustration.png"
    alt="Visual explanation of generating a secure password"
    loading="lazy"
    decoding="async"
  />
</div>
<ToolExplanation content={toolContent} />
    </>
  );
}