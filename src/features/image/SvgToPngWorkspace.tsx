"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import JSZip from "jszip";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import styles from "./SvgToPngWorkspace.module.css";


type SvgEntry = {
  id: string;
  file: File;
  svg: string;
  width: number;
  height: number;
};

type RenderedEntry = {
  id: string;
  url: string;
  width: number;
  height: number;
};

const ACCEPT = "image/svg+xml,.svg";
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_SIDE = 32767;
const MAX_PIXELS = 100_000_000;

const ALLOWED_ELEMENTS = new Set([
  "svg", "g", "defs", "symbol", "use",
  "path", "rect", "circle", "ellipse", "line",
  "polyline", "polygon",
  "linearGradient", "radialGradient", "stop",
  "clipPath", "mask", "pattern",
  "text", "tspan", "textPath",
  "marker", "title", "desc",
]);

const ALLOWED_ATTRIBUTES = new Set([
  "xmlns", "viewBox", "width", "height", "x", "y",
  "x1", "x2", "y1", "y2", "cx", "cy", "r", "rx", "ry",
  "d", "points", "transform", "fill", "fill-rule",
  "fill-opacity", "stroke", "stroke-width", "stroke-linecap",
  "stroke-linejoin", "stroke-miterlimit", "stroke-dasharray",
  "stroke-dashoffset", "stroke-opacity", "opacity",
  "preserveAspectRatio", "gradientUnits", "gradientTransform",
  "spreadMethod", "offset", "stop-color", "stop-opacity",
  "clip-rule", "clip-path", "mask", "marker-start",
  "marker-mid", "marker-end", "markerWidth", "markerHeight",
  "markerUnits", "orient", "refX", "refY",
  "patternUnits", "patternContentUnits", "patternTransform",
  "font-family", "font-size", "font-weight", "font-style",
  "text-anchor", "dominant-baseline", "letter-spacing",
  "word-spacing", "dx", "dy", "rotate", "startOffset",
  "textLength", "lengthAdjust", "id", "href",
]);

function readDimension(value: string | null): number | null {
  if (!value) return null;
  const match = value.trim().match(/^([0-9]*\.?[0-9]+)(px)?$/i);
  if (!match) return null;
  const number = Number(match[1]);
  return Number.isFinite(number) && number > 0 ? number : null;
}

function sanitizeSvg(source: string): {
  svg: string;
  width: number;
  height: number;
} {
  const parser = new DOMParser();
  const document = parser.parseFromString(source, "image/svg+xml");

  if (document.querySelector("parsererror")) {
    throw new Error("invalid");
  }

  const root = document.documentElement;
  if (root.localName !== "svg") {
    throw new Error("invalid");
  }

  const viewBox = root.getAttribute("viewBox")
    ?.trim()
    .split(/[\s,]+/)
    .map(Number);

  let width = readDimension(root.getAttribute("width"));
  let height = readDimension(root.getAttribute("height"));

  if (
    viewBox &&
    viewBox.length === 4 &&
    viewBox.every(Number.isFinite) &&
    viewBox[2] > 0 &&
    viewBox[3] > 0
  ) {
    width ??= viewBox[2];
    height ??= viewBox[3];
  }

  width ??= 512;
  height ??= 512;

  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0 ||
    width > MAX_SIDE ||
    height > MAX_SIDE
  ) {
    throw new Error("dimensions");
  }

  const allElements = [root, ...Array.from(root.querySelectorAll("*"))];

  for (const element of allElements) {
    if (!ALLOWED_ELEMENTS.has(element.localName)) {
      element.remove();
      continue;
    }

    for (const attribute of Array.from(element.attributes)) {
      const name = attribute.name;
      const lowerName = name.toLowerCase();
      const value = attribute.value.trim();

      if (
        lowerName.startsWith("on") ||
        lowerName === "style" ||
        lowerName === "class" ||
        lowerName === "src" ||
        !ALLOWED_ATTRIBUTES.has(name)
      ) {
        element.removeAttribute(name);
        continue;
      }

      if (lowerName === "href") {
        if (!value.startsWith("#") || value.length < 2) {
          element.removeAttribute(name);
        }
        continue;
      }

      if (/url\s*\(/i.test(value)) {
        const references = value.match(/url\s*\(([^)]*)\)/gi) ?? [];
        const safe = references.every((reference) =>
          /^url\s*\(\s*["']?#[-\w:.]+["']?\s*\)$/i.test(reference)
        );

        if (!safe) {
          element.removeAttribute(name);
          continue;
        }
      }

      if (
        /javascript:|data:|https?:|file:|expression\s*\(|@import/i.test(value)
      ) {
        element.removeAttribute(name);
      }
    }
  }

  for (const element of Array.from(root.querySelectorAll("style, script"))) {
    element.remove();
  }

  root.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  if (!root.getAttribute("viewBox")) {
    root.setAttribute("viewBox", `0 0 ${width} ${height}`);
  }

  return {
    svg: new XMLSerializer().serializeToString(root),
    width: Math.round(width),
    height: Math.round(height),
  };
}

async function renderSvg(
  svg: string,
  width: number,
  height: number,
  background: string | null
): Promise<Blob> {
  if (
    width < 1 ||
    height < 1 ||
    width > MAX_SIDE ||
    height > MAX_SIDE ||
    width * height > MAX_PIXELS
  ) {
    throw new Error("dimensions");
  }

  const svgBlob = new Blob([svg], { type: "image/svg+xml" });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const image = new Image();

    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error("render"));
      image.src = svgUrl;
    });

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");
    if (!context) throw new Error("render");

    if (background) {
      context.fillStyle = background;
      context.fillRect(0, 0, width, height);
    }

    context.drawImage(image, 0, 0, width, height);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((result) => {
        if (result) resolve(result);
        else reject(new Error("render"));
      }, "image/png");
    });

    return blob;
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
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

function outputName(filename: string) {
  return filename.replace(/\.svg$/i, "") + ".png";
}

export default function SvgToPngWorkspace() {
  const { t, language } = useLocalization();
  const { setHasFiles, setOpenFilePicker, header, setOpenUploadMenu, uploadMenuAnchorRef } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);
  const menuInputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);
  const [files, setFiles] = useState<SvgEntry[]>([]);
  const [rendered, setRendered] = useState<RenderedEntry[]>([]);
  const [customSize, setCustomSize] = useState(false);
  const [width, setWidth] = useState("512");
  const [height, setHeight] = useState("512");
  const [transparent, setTransparent] = useState(true);
  const [background, setBackground] = useState("#FFFFFF");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const relatedTools = getRelatedTools("svg-to-png", "image", 12);
  const toolContent = getToolContent(language, "svg-to-png");

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    setOpenUploadMenu(() => () => openMenuRef.current?.());

    return () => {
      setOpenFilePicker(null);
      setOpenUploadMenu(null);
    };
  }, [setOpenFilePicker, setOpenUploadMenu]);

  useEffect(() => {
    setHasFiles(files.length > 0);
    return () => setHasFiles(false);
  }, [files.length, setHasFiles]);

  const addFiles = useCallback(async (incoming: File[]) => {
    setError("");
    const accepted: SvgEntry[] = [];

    for (const file of incoming) {
      if (
        file.size === 0 ||
        (file.type !== "image/svg+xml" && !/\.svg$/i.test(file.name))
      ) {
        setError(t("svgToPng.errorFormat"));
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        setError(t("svgToPng.errorSize"));
        continue;
      }

      try {
        const source = await file.text();
        const sanitized = sanitizeSvg(source);

        accepted.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          file,
          svg: sanitized.svg,
          width: sanitized.width,
          height: sanitized.height,
        });
      } catch (reason) {
        setError(
          reason instanceof Error && reason.message === "dimensions"
            ? t("svgToPng.errorDimensions")
            : t("svgToPng.errorFormat")
        );
      }
    }

    if (accepted.length) {
      setFiles((current) => [...current, ...accepted]);

      if (files.length === 0) {
        setWidth(String(accepted[0].width));
        setHeight(String(accepted[0].height));
      }
    }
  }, [files.length, t]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files;
    if (selected) void addFiles(Array.from(selected));
    event.target.value = "";
  };

  const removeFile = (id: string) => {
    setFiles((current) => current.filter((file) => file.id !== id));
    setRendered((current) => current.filter((item) => item.id !== id));
  };

  useEffect(() => {
    if (!files.length) {
      setRendered([]);
      return;
    }

    let cancelled = false;

    async function generate() {
      setBusy(true);
      setError("");

      const results: RenderedEntry[] = [];

      try {
        for (const file of files) {
          const outputWidth = customSize
            ? Number(width)
            : file.width;
          const outputHeight = customSize
            ? Number(height)
            : file.height;

          const blob = await renderSvg(
            file.svg,
            outputWidth,
            outputHeight,
            transparent ? null : background
          );

          if (cancelled) return;

          results.push({
            id: file.id,
            url: URL.createObjectURL(blob),
            width: outputWidth,
            height: outputHeight,
          });
        }

        if (!cancelled) {
          setRendered((previous) => {
            previous.forEach((item) => URL.revokeObjectURL(item.url));
            return results;
          });
        } else {
          results.forEach((item) => URL.revokeObjectURL(item.url));
        }
      } catch (reason) {
        results.forEach((item) => URL.revokeObjectURL(item.url));
        if (!cancelled) {
          setError(
            reason instanceof Error && reason.message === "dimensions"
              ? t("svgToPng.errorDimensions")
              : t("svgToPng.errorRender")
          );
        }
      } finally {
        if (!cancelled) setBusy(false);
      }
    }

    void generate();

    return () => {
      cancelled = true;
    };
  }, [files, customSize, width, height, transparent, background, t]);

  useEffect(() => {
    return () => {
      rendered.forEach((item) => URL.revokeObjectURL(item.url));
    };
  }, [rendered]);

  const downloadAll = async () => {
    if (!rendered.length) return;

    setBusy(true);
    try {
      const zip = new JSZip();

      for (const item of rendered) {
        const response = await fetch(item.url);
        const blob = await response.blob();
        const file = files.find((entry) => entry.id === item.id);
        if (file) zip.file(outputName(file.file.name), blob);
      }

      const archive = await zip.generateAsync({ type: "blob" });
      downloadBlob(archive, "svg-to-png.zip");
    } catch {
      setError(t("svgToPng.errorRender"));
    } finally {
      setBusy(false);
    }
  };

  const downloadOne = async (item: RenderedEntry) => {
    const file = files.find((entry) => entry.id === item.id);
    if (!file) return;

    const response = await fetch(item.url);
    const blob = await response.blob();
    downloadBlob(blob, outputName(file.file.name));
  };

  return (
    <div className={styles.workspace}>
      <UploadSourceMenu
        inputRef={menuInputRef}
        openMenuRef={openMenuRef}
        menuAnchorRef={uploadMenuAnchorRef}
        showTrigger={false}
        showHelper={false}
        onChange={handleInputChange}
        accept={ACCEPT}
        multiple
        disabled={busy}
      />
      {!files.length && <div className="tool-page-header">{header}</div>}

      {!files.length ? (
        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={handleInputChange}
          onFilesDrop={(incoming) => void addFiles(Array.from(incoming))}
          disabled={busy}
          accept={ACCEPT}
          multiple
          emptyState
          instructionText={t("svgToPng.upload")}
          triggerLabel={t("svgToPng.upload")}
          helperText={t("svgToPng.privacy")}
          showTrigger
          wrapperClassName={["ff-global-upload-frame", (styles.uploadArea)].filter(Boolean).join(" ")}
        />
      ) : (
        <>
          <div className={styles.toolbar}>
            <div className={styles.fileCount}>
              {files.length} {t("svgToPng.files")}
            </div>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => openMenuRef.current?.()}
              disabled={busy}
            >
              {t("svgToPng.addMore")}
            </button>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => void downloadAll()}
              disabled={busy || rendered.length !== files.length}
            >
              {t("svgToPng.downloadAll")}
            </button>
          </div>

          <div className={styles.settings}>
            <label className={styles.toggle}>
              <input
                type="checkbox"
                checked={customSize}
                onChange={(event) => setCustomSize(event.target.checked)}
              />
              {t("svgToPng.customSize")}
            </label>

            <div className={styles.dimensionFields}>
              <label>
                {t("svgToPng.width")}
                <input
                  type="number"
                  min="1"
                  max={MAX_SIDE}
                  value={width}
                  disabled={!customSize}
                  onChange={(event) => setWidth(event.target.value)}
                />
              </label>
              <label>
                {t("svgToPng.height")}
                <input
                  type="number"
                  min="1"
                  max={MAX_SIDE}
                  value={height}
                  disabled={!customSize}
                  onChange={(event) => setHeight(event.target.value)}
                />
              </label>
            </div>

            <label className={styles.toggle}>
              <input
                type="checkbox"
                checked={transparent}
                onChange={(event) => setTransparent(event.target.checked)}
              />
              {t("svgToPng.transparent")}
            </label>

            {!transparent && (
              <label className={styles.colorField}>
                {t("svgToPng.background")}
                <input
                  type="color"
                  value={background}
                  onChange={(event) => setBackground(event.target.value)}
                />
              </label>
            )}
          </div>

          {error && <div className={styles.error}>{error}</div>}
          {busy && <div className={styles.status}>{t("svgToPng.processing")}</div>}

          <div className={styles.grid}>
            {files.map((file) => {
              const preview = rendered.find((item) => item.id === file.id);

              return (
                <article className={styles.fileCard} key={file.id}>
                  <div className={styles.preview}>
                    {preview ? (
                      <img src={preview.url} alt={file.file.name} />
                    ) : (
                      <span>{t("svgToPng.processing")}</span>
                    )}
                  </div>

                  <div className={styles.fileInfo}>
                    <strong title={file.file.name}>{file.file.name}</strong>
                    <span>
                      {preview
                        ? `${preview.width} ֳ— ${preview.height} px`
                        : `${file.width} ֳ— ${file.height} px`}
                    </span>
                  </div>

                  <div className={styles.actions}>
                    <button
                      type="button"
                      className={styles.primaryButton}
                      disabled={!preview || busy}
                      onClick={() => void downloadOne(preview!)}
                    >
                      {t("svgToPng.download")}
                    </button>
                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => removeFile(file.id)}
                      disabled={busy}
                    >
                      {t("svgToPng.remove")}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <input
            ref={inputRef}
            className={styles.hiddenInput}
            type="file"
            accept={ACCEPT}
            multiple
            onChange={handleInputChange}
          />
        </>
      )}

      {error && !files.length && <div className={styles.error}>{error}</div>}

      {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/svg-to-png-illustration.png"
            alt="Convert an SVG vector graphic into a PNG image"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
<RelatedToolsSection items={relatedTools} />
    </div>
  );
}
