"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./QrCodeGeneratorWorkspace.module.css";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  buildQrContent,
  type QrContentInput,
  type QrWifiSecurity,
} from "./buildQrContent";
import {
  copyQrPngToClipboard,
  DEFAULT_QR_EXPORT_OPTIONS,
  downloadQrPng,
  downloadQrSvg,
  generateQrPngDataUrl,
  type QrErrorCorrection,
} from "./exportQrCode";

type QrType = "url" | "text" | "wifi" | "contact";

const ERROR_KEYS: Record<string, string> = {
  URL_REQUIRED: "qr.error.urlRequired",
  URL_INVALID: "qr.error.urlInvalid",
  URL_PROTOCOL_INVALID: "qr.error.urlProtocol",
  TEXT_REQUIRED: "qr.error.textRequired",
  WIFI_SSID_REQUIRED: "qr.error.ssidRequired",
  WIFI_PASSWORD_REQUIRED: "qr.error.passwordRequired",
  CONTACT_NAME_REQUIRED: "qr.error.contactNameRequired",
};

function getRelativeLuminance(hex: string): number {
  const normalized = hex.replace("#", "");
  const channels = [
    parseInt(normalized.slice(0, 2), 16),
    parseInt(normalized.slice(2, 4), 16),
    parseInt(normalized.slice(4, 6), 16),
  ].map((channel) => {
    const value = channel / 255;
    return value <= 0.04045
      ? value / 12.92
      : Math.pow((value + 0.055) / 1.055, 2.4);
  });

  return (
    0.2126 * channels[0] +
    0.7152 * channels[1] +
    0.0722 * channels[2]
  );
}

function getContrastRatio(foreground: string, background: string): number {
  const first = getRelativeLuminance(foreground);
  const second = getRelativeLuminance(background);

  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);

  return (lighter + 0.05) / (darker + 0.05);
}

export default function QrCodeGeneratorWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "qr-code-generator");

  const [type, setType] = useState<QrType>("url");
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");
  const [security, setSecurity] = useState<QrWifiSecurity>("WPA");
  const [hidden, setHidden] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [website, setWebsite] = useState("");
  const [address, setAddress] = useState("");

  const [foreground, setForeground] = useState("#000000");
  const [background, setBackground] = useState("#FFFFFF");
  const [foregroundHex, setForegroundHex] = useState("#000000");
  const [backgroundHex, setBackgroundHex] = useState("#FFFFFF");
  const [size, setSize] = useState(512);
  const [correction, setCorrection] = useState<QrErrorCorrection>("M");
  const [quietZone, setQuietZone] = useState(4);

  const [preview, setPreview] = useState("");
  const [previewError, setPreviewError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const input = useMemo<QrContentInput>(() => {
    switch (type) {
      case "url":
        return { type: "url", url };
      case "text":
        return { type: "text", text };
      case "wifi":
        return { type: "wifi", ssid, password, security, hidden };
      case "contact":
        return {
          type: "contact",
          firstName,
          lastName,
          phone,
          email,
          organization,
          jobTitle,
          website,
          address,
        };
    }
  }, [
    type, url, text, ssid, password, security, hidden,
    firstName, lastName, phone, email, organization, jobTitle,
    website, address,
  ]);

  const result = useMemo(() => {
    try {
      return { content: buildQrContent(input), error: "" };
    } catch (error) {
      const code = error instanceof Error ? error.message : "";
      return {
        content: "",
        error: ERROR_KEYS[code] ?? "qr.error.generic",
      };
    }
  }, [input]);

  const exportOptions = useMemo(() => ({
    width: size,
    margin: quietZone,
    errorCorrectionLevel: correction,
    foreground,
    background,
  }), [size, quietZone, correction, foreground, background]);

  useEffect(() => {
    let active = true;

    setPreview("");
    setPreviewError("");

    if (!result.content) {
      return () => {
        active = false;
      };
    }

    generateQrPngDataUrl(result.content, {
      ...exportOptions,
      width: 512,
    })
      .then((dataUrl) => {
        if (active) setPreview(dataUrl);
      })
      .catch(() => {
        if (active) setPreviewError("qr.error.preview");
      });

    return () => {
      active = false;
    };
  }, [result.content, exportOptions]);

  const hasLowContrast = getContrastRatio(foreground, background) < 4.5;

  async function handlePngDownload() {
    if (!result.content) return;
    setBusy(true);
    try {
      await downloadQrPng(result.content, exportOptions);
    } catch {
      setCopyMessage(t("qr.error.download"));
    } finally {
      setBusy(false);
    }
  }

  async function handleSvgDownload() {
    if (!result.content) return;
    setBusy(true);
    try {
      await downloadQrSvg(result.content, exportOptions);
    } catch {
      setCopyMessage(t("qr.error.download"));
    } finally {
      setBusy(false);
    }
  }

  async function handleCopy() {
    if (!result.content) return;
    setCopyMessage("");
    try {
      const copied = await copyQrPngToClipboard(result.content, exportOptions);
      setCopyMessage(
        copied ? t("qr.copied") : t("qr.copyUnavailable"),
      );
    } catch {
      setCopyMessage(t("qr.error.copy"));
    }
  }

  function resetSettings() {
    setForeground(DEFAULT_QR_EXPORT_OPTIONS.foreground);
    setBackground(DEFAULT_QR_EXPORT_OPTIONS.background);
    setForegroundHex(DEFAULT_QR_EXPORT_OPTIONS.foreground);
    setBackgroundHex(DEFAULT_QR_EXPORT_OPTIONS.background);
    setSize(DEFAULT_QR_EXPORT_OPTIONS.width);
    setCorrection(DEFAULT_QR_EXPORT_OPTIONS.errorCorrectionLevel);
    setQuietZone(DEFAULT_QR_EXPORT_OPTIONS.margin);
    setCopyMessage("");
  }

  return (
    <div className={styles.workspace} dir={direction}>
      <div className={styles.intro}>
        <h2>{t("qr.title")}</h2>
        <p>{t("qr.subtitle")}</p>
      </div>

      <div className={styles.layout}>
        <section className={styles.editor} aria-label={t("qr.inputSection")}>
          <div className={styles.panel}>
            <h3>{t("qr.contentType")}</h3>
            <div className={styles.typeGrid}>
              {(["url", "text", "wifi", "contact"] as QrType[]).map((item) => (
                <button
                  className={`${styles.typeButton} ${type === item ? styles.activeType : ""}`}
                  type="button"
                  key={item}
                  aria-pressed={type === item}
                  onClick={() => {
                    setType(item);
                    setCopyMessage("");
                  }}
                >
                  {t(`qr.type.${item}`)}
                </button>
              ))}
            </div>

            {type === "url" && (
              <div className={styles.field}>
                <label htmlFor="qr-url">{t("qr.url")}</label>
                <input
                  id="qr-url"
                  type="url"
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  placeholder="https://example.com"
                  dir="ltr"
                />
              </div>
            )}

            {type === "text" && (
              <div className={styles.field}>
                <label htmlFor="qr-text">{t("qr.text")}</label>
                <textarea
                  id="qr-text"
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  rows={5}
                />
              </div>
            )}

            {type === "wifi" && (
              <>
                <div className={styles.field}>
                  <label htmlFor="qr-ssid">{t("qr.ssid")}</label>
                  <input
                    id="qr-ssid"
                    value={ssid}
                    onChange={(event) => setSsid(event.target.value)}
                    autoComplete="off"
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="qr-security">{t("qr.security")}</label>
                  <select
                    id="qr-security"
                    value={security}
                    onChange={(event) => setSecurity(event.target.value as QrWifiSecurity)}
                  >
                    <option value="WPA">{t("qr.security.wpa")}</option>
                    <option value="WPA2">{t("qr.security.wpa2")}</option>
                    <option value="WEP">{t("qr.security.wep")}</option>
                    <option value="none">{t("qr.security.none")}</option>
                  </select>
                </div>
                {security !== "none" && (
                  <div className={styles.field}>
                    <label htmlFor="qr-password">{t("qr.password")}</label>
                    <input
                      id="qr-password"
                      type="password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      autoComplete="new-password"
                    />
                  </div>
                )}
                <label className={styles.checkbox}>
                  <input
                    type="checkbox"
                    checked={hidden}
                    onChange={(event) => setHidden(event.target.checked)}
                  />
                  <span>{t("qr.hiddenNetwork")}</span>
                </label>
              </>
            )}

            {type === "contact" && (
              <div className={styles.contactGrid}>
                {([
                  ["firstName", firstName, setFirstName],
                  ["lastName", lastName, setLastName],
                  ["phone", phone, setPhone],
                  ["email", email, setEmail],
                  ["organization", organization, setOrganization],
                  ["jobTitle", jobTitle, setJobTitle],
                  ["website", website, setWebsite],
                  ["address", address, setAddress],
                ] as const).map(([key, value, setter]) => (
                  <div className={styles.field} key={key}>
                    <label htmlFor={`qr-${key}`}>{t(`qr.${key}`)}</label>
                    <input
                      id={`qr-${key}`}
                      value={value}
                      onChange={(event) => setter(event.target.value)}
                      dir={key === "website" || key === "email" || key === "phone" ? "ltr" : undefined}
                      type={key === "email" ? "email" : "text"}
                    />
                  </div>
                ))}
              </div>
            )}

            {result.error && (
              <p className={styles.validation} role="status">
                {t(result.error)}
              </p>
            )}
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeading}>
              <h3>{t("qr.customization")}</h3>
              <button type="button" className={styles.resetButton} onClick={resetSettings}>
                {t("qr.reset")}
              </button>
            </div>

            <div className={styles.colorGrid}>
              <div className={styles.field}>
                <label htmlFor="qr-foreground">{t("qr.foreground")}</label>
                <div className={styles.colorControl}>
                  <input
                    id="qr-foreground"
                    type="color"
                    value={foreground}
                    onChange={(event) => {
                      setForeground(event.target.value);
                      setForegroundHex(event.target.value.toUpperCase());
                    }}
                  />
                  <input
                    className={styles.hexInput}
                    type="text"
                    value={foregroundHex}
                    maxLength={7}
                    inputMode="text"
                    autoComplete="off"
                    spellCheck={false}
                    aria-label={t("qr.foreground")}
                    onChange={(event) => {
                      const value = event.target.value.toUpperCase();
                      if (!/^#?[0-9A-F]{0,6}$/.test(value)) return;

                      setForegroundHex(value);
                      const normalized = value.startsWith("#") ? value : `#${value}`;
                      if (/^#[0-9A-F]{6}$/.test(normalized)) {
                        setForeground(normalized);
                      }
                    }}
                    onBlur={() => {
                      const normalized = foregroundHex.startsWith("#")
                        ? foregroundHex
                        : `#${foregroundHex}`;

                      if (/^#[0-9A-F]{6}$/.test(normalized)) {
                        setForeground(normalized);
                        setForegroundHex(normalized);
                      } else {
                        setForegroundHex(foreground);
                      }
                    }}
                  />
                </div>
              </div>
              <div className={styles.field}>
                <label htmlFor="qr-background">{t("qr.background")}</label>
                <div className={styles.colorControl}>
                  <input
                    id="qr-background"
                    type="color"
                    value={background}
                    onChange={(event) => {
                      setBackground(event.target.value);
                      setBackgroundHex(event.target.value.toUpperCase());
                    }}
                  />
                  <input
                    className={styles.hexInput}
                    type="text"
                    value={backgroundHex}
                    maxLength={7}
                    inputMode="text"
                    autoComplete="off"
                    spellCheck={false}
                    aria-label={t("qr.background")}
                    onChange={(event) => {
                      const value = event.target.value.toUpperCase();
                      if (!/^#?[0-9A-F]{0,6}$/.test(value)) return;

                      setBackgroundHex(value);
                      const normalized = value.startsWith("#") ? value : `#${value}`;
                      if (/^#[0-9A-F]{6}$/.test(normalized)) {
                        setBackground(normalized);
                      }
                    }}
                    onBlur={() => {
                      const normalized = backgroundHex.startsWith("#")
                        ? backgroundHex
                        : `#${backgroundHex}`;

                      if (/^#[0-9A-F]{6}$/.test(normalized)) {
                        setBackground(normalized);
                        setBackgroundHex(normalized);
                      } else {
                        setBackgroundHex(background);
                      }
                    }}
                  />
                </div>
              </div>
            </div>

            {hasLowContrast && (
              <p className={styles.validation}>{t("qr.lowContrast")}</p>
            )}

            <div className={styles.field}>
              <label htmlFor="qr-size">{t("qr.size")}: {size}px</label>
              <select
                id="qr-size"
                value={size}
                onChange={(event) => setSize(Number(event.target.value))}
              >
                {[256, 512, 1024, 2048].map((value) => (
                  <option key={value} value={value}>{value}px</option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="qr-correction">{t("qr.errorCorrection")}</label>
              <select
                id="qr-correction"
                value={correction}
                onChange={(event) => setCorrection(event.target.value as QrErrorCorrection)}
              >
                {(["L", "M", "Q", "H"] as QrErrorCorrection[]).map((value) => (
                  <option key={value} value={value}>
                    {t(`qr.correction.${value}`)}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="qr-margin">{t("qr.quietZone")}: {quietZone}</label>
              <input
                id="qr-margin"
                type="range"
                min={0}
                max={8}
                value={quietZone}
                onChange={(event) => setQuietZone(Number(event.target.value))}
              />
            </div>
          </div>
        </section>

        <section className={styles.previewColumn}>
          <div className={styles.panel}>
            <h3>{t("qr.preview")}</h3>
            <div className={styles.previewArea}>
              {preview ? (
                <img src={preview} alt={t("qr.previewAlt")} className={styles.qrImage} />
              ) : (
                <p>{previewError ? t(previewError) : t("qr.previewEmpty")}</p>
              )}
            </div>

            <p className={styles.privacy}>{t("qr.privacy")}</p>

            <div className={styles.downloadActions}>
              <button
                type="button"
                className={styles.primaryButton}
                disabled={!result.content || busy}
                onClick={handlePngDownload}
              >
                {t("qr.downloadPng")}
              </button>
              <button
                type="button"
                className={styles.secondaryButton}
                disabled={!result.content || busy}
                onClick={handleSvgDownload}
              >
                {t("qr.downloadSvg")}
              </button>
              <button
                type="button"
                className={styles.secondaryButton}
                disabled={!result.content || busy}
                onClick={handleCopy}
              >
                {t("qr.copy")}
              </button>
            </div>

            {copyMessage && (
              <p className={styles.feedback} role="status">{copyMessage}</p>
            )}
          </div>
        </section>
      </div>
            <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/qr-code-generator-illustration.png"
          alt="Create QR codes for websites, text, Wi-Fi networks and contact cards"
        />
      </div>
<ToolExplanation content={toolContent} />
    </div>
  );
}