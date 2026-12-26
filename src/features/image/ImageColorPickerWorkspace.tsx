
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type {
  ChangeEvent,
  KeyboardEvent,
  PointerEvent,
} from "react";

import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";

import styles from "./ImageColorPickerWorkspace.module.css";

const ACCEPT = "image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp";
const MAX_FILE_SIZE = 50 * 1024 * 1024;
const MAX_SIDE = 32767;
const MAX_PIXELS = 40_000_000;
const MAX_HISTORY = 20;

type ImageEntry = {
  file: File;
  url: string;
  width: number;
  height: number;
};

type ColorSample = {
  id: number;
  x: number;
  y: number;
  hex: string;
  rgb: string;
  rgba: string;
  red: number;
  green: number;
  blue: number;
  alpha: number;
};

function toHex(value: number): string {
  return value.toString(16).padStart(2, "0").toUpperCase();
}

function createSample(
  imageData: ImageData,
  x: number,
  y: number,
  id: number,
): ColorSample {
  const [red, green, blue, alphaValue] = imageData.data;
  const alpha = alphaValue / 255;
  const alphaText = Number(alpha.toFixed(2)).toString();

  const hex = `#${toHex(red)}${toHex(green)}${toHex(blue)}${
    alphaValue < 255 ? toHex(alphaValue) : ""
  }`;

  return {
    id,
    x,
    y,
    hex,
    rgb: `rgb(${red}, ${green}, ${blue})`,
    rgba: `rgba(${red}, ${green}, ${blue}, ${alphaText})`,
    red,
    green,
    blue,
    alpha,
  };
}

export default function ImageColorPickerWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "image-color-picker");
  const { setHasFiles, setOpenFilePicker, setOpenUploadMenu, uploadMenuAnchorRef, header } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);
const menuInputRef = useRef<HTMLInputElement>(null);
const openMenuRef = useRef<(() => void) | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const previewUrlRef = useRef<string | null>(null);
  const sampleIdRef = useRef(0);

  const [image, setImage] = useState<ImageEntry | null>(null);
  const [history, setHistory] = useState<ColorSample[]>([]);
  const [selectedSample, setSelectedSample] =
    useState<ColorSample | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  const relatedTools = (() => {
  const matchedTools = getRelatedTools("image-color-picker", "image", 12);

  if (matchedTools.length > 0) {
    return matchedTools;
  }

  return getRelatedTools("image-color-picker", 12).length > 0
    ? getRelatedTools("image-color-picker", 12)
    : [];
})();

  const revokePreviewUrl = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  }, []);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    setOpenUploadMenu(() => () => openMenuRef.current?.());

    return () => {
      setOpenFilePicker(null);
      setOpenUploadMenu(null);
    };
  }, [setOpenFilePicker, setOpenUploadMenu]);

  useEffect(() => {
    setHasFiles(Boolean(image));

    return () => {
      setHasFiles(false);
    };
  }, [image, setHasFiles]);

  useEffect(() => {
    return () => {
      revokePreviewUrl();
      canvasRef.current = null;
    };
  }, [revokePreviewUrl]);

  const addFile = useCallback(
    async (file: File) => {
      setError("");
      setCopyMessage("");

      const validMimeTypes = [
        "image/png",
        "image/jpeg",
        "image/webp",
      ];

      const extensionIsValid = /\.(png|jpe?g|webp)$/i.test(file.name);
      const mimeIsValid =
        !file.type || validMimeTypes.includes(file.type);

      if (!extensionIsValid || !mimeIsValid) {
        setError(t("imageColorPicker.errorFormat"));
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        setError(t("imageColorPicker.errorSize"));
        return;
      }

      if (typeof createImageBitmap !== "function") {
        setError(t("imageColorPicker.errorLoad"));
        return;
      }

      setBusy(true);

      let bitmap: ImageBitmap | null = null;
      let newUrl: string | null = null;

      try {
        bitmap = await createImageBitmap(file);

        const width = bitmap.width;
        const height = bitmap.height;

        if (
          !width ||
          !height ||
          width > MAX_SIDE ||
          height > MAX_SIDE ||
          width * height > MAX_PIXELS
        ) {
          setError(t("imageColorPicker.errorDimensions"));
          return;
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d", {
          willReadFrequently: true,
        });

        if (!context) {
          setError(t("imageColorPicker.errorCanvas"));
          return;
        }

        context.drawImage(bitmap, 0, 0, width, height);

                const previewUrl = URL.createObjectURL(file);
        newUrl = previewUrl;

        revokePreviewUrl();
        previewUrlRef.current = previewUrl;
        newUrl = null;

        canvasRef.current = canvas;

        setImage({
          file,
          url: previewUrl,
          width,
          height,
        });

        setHistory([]);
        setSelectedSample(null);
      } catch {
        setError(t("imageColorPicker.errorLoad"));
      } finally {
        bitmap?.close();

        if (newUrl) {
          URL.revokeObjectURL(newUrl);
        }

        setBusy(false);
      }
    },
    [revokePreviewUrl, t],
  );

  const handleInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];

      if (file) {
        void addFile(file);
      }

      event.target.value = "";
    },
    [addFile],
  );

  const removeImage = useCallback(() => {
    revokePreviewUrl();
    canvasRef.current = null;
    setImage(null);
    setHistory([]);
    setSelectedSample(null);
    setError("");
    setCopyMessage("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }, [revokePreviewUrl]);

  const sampleAt = useCallback(
    (x: number, y: number) => {
      const canvas = canvasRef.current;

      if (!canvas) {
        setError(t("imageColorPicker.errorCanvas"));
        return;
      }

      try {
        const context = canvas.getContext("2d", {
          willReadFrequently: true,
        });

        if (!context) {
          setError(t("imageColorPicker.errorCanvas"));
          return;
        }

        const pixel = context.getImageData(x, y, 1, 1);
        const sample = createSample(
          pixel,
          x,
          y,
          ++sampleIdRef.current,
        );

        setSelectedSample(sample);
        setHistory((previous) =>
          [sample, ...previous].slice(0, MAX_HISTORY),
        );
        setError("");
        setCopyMessage("");
      } catch {
        setError(t("imageColorPicker.errorCanvas"));
      }
    },
    [t],
  );

  const handleImagePointerDown = useCallback(
    (event: PointerEvent<HTMLImageElement>) => {
      if (!image || busy) return;

      const bounds = event.currentTarget.getBoundingClientRect();

      if (!bounds.width || !bounds.height) return;

      const relativeX = (event.clientX - bounds.left) / bounds.width;
      const relativeY = (event.clientY - bounds.top) / bounds.height;

      if (
        relativeX < 0 ||
        relativeX > 1 ||
        relativeY < 0 ||
        relativeY > 1
      ) {
        return;
      }

      const x = Math.min(
        image.width - 1,
        Math.max(0, Math.floor(relativeX * image.width)),
      );

      const y = Math.min(
        image.height - 1,
        Math.max(0, Math.floor(relativeY * image.height)),
      );

      sampleAt(x, y);
    },
    [busy, image, sampleAt],
  );

  const handleImageKeyDown = useCallback(
    (event: KeyboardEvent<HTMLImageElement>) => {
      if (!image || busy) return;

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        sampleAt(
          Math.floor(image.width / 2),
          Math.floor(image.height / 2),
        );
      }
    },
    [busy, image, sampleAt],
  );

  const copyValue = useCallback(
    async (value: string) => {
      setCopyMessage("");

      try {
        if (!navigator.clipboard?.writeText) {
          throw new Error("Clipboard unavailable");
        }

        await navigator.clipboard.writeText(value);
        setCopyMessage(t("imageColorPicker.copySuccess"));
      } catch {
        setError(t("imageColorPicker.errorCopy"));
      }
    },
    [t],
  );

  const selectHistorySample = useCallback((sample: ColorSample) => {
    setSelectedSample(sample);
    setCopyMessage("");
  }, []);

  const resetHistory = useCallback(() => {
    setHistory([]);
    setSelectedSample(null);
    setCopyMessage("");
    setError("");
  }, []);

  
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
        disabled={busy}
      />
      {!image ? (
        <div className={styles.emptyState}>
          <div className="tool-page-header">{header}</div>

          <GlobalToolUploadArea
            inputRef={inputRef}
            onChange={handleInputChange}
            onFilesDrop={(incoming) => {
              const file = Array.from(incoming)[0];
              if (file) void addFile(file);
            }}
            disabled={busy}
            accept={ACCEPT}
            emptyState
            instructionText={t("imageColorPicker.upload")}
            triggerLabel={t("imageColorPicker.upload")}
            helperText={t("upload.privacy")}
            showTrigger
            wrapperClassName={["ff-global-upload-frame", (styles.uploadArea)].filter(Boolean).join(" ")}
          />
        </div>
      ) : (
        <>
          <div className={styles.fileHeader}>
            <div className={styles.fileDetails}>
              <span className={styles.fileName} title={image.file.name}>
                {image.file.name}
              </span>
              <span className={styles.imageInfo}>
                {image.width} ֳ— {image.height}
              </span>
            </div>

            <button
              type="button"
              className={styles.removeButton}
              onClick={removeImage}
              disabled={busy}
            >
              {t("imageColorPicker.removeImage")}
            </button>
          </div>

          <div className={styles.previewLayout}>
            <div className={styles.previewSection}>
              <p className={styles.sampleHint}>
                {t("imageColorPicker.sampleHint")}
              </p>

              <div className={styles.previewContainer}>
                <img
                  src={image.url}
                  alt={t("imageColorPicker.previewAlt")}
                  className={styles.previewImage}
                  onPointerDown={handleImagePointerDown}
                  onKeyDown={handleImageKeyDown}
                  role="button"
                  tabIndex={0}
                  aria-label={t("imageColorPicker.sampleHint")}
                  draggable={false}
                />
              </div>
            </div>

            <section className={styles.selectedColor}>
              <h3 className={styles.sectionTitle}>
                {t("imageColorPicker.selectedColor")}
              </h3>

              {selectedSample ? (
                <>
                  <div
                    className={styles.colorSwatch}
                    style={{
                      backgroundColor: selectedSample.rgba,
                    }}
                    aria-label={selectedSample.hex}
                    role="img"
                  />

                  <div className={styles.colorValues}>
                    <div className={styles.colorValueRow}>
                      <span className={styles.formatLabel}>
                        {t("imageColorPicker.hex")}
                      </span>
                      <code className={styles.colorCode}>
                        {selectedSample.hex}
                      </code>
                      <button
                        type="button"
                        className={styles.copyButton}
                        onClick={() => void copyValue(selectedSample.hex)}
                      >
                        {t("imageColorPicker.copy")}
                      </button>
                    </div>

                    <div className={styles.colorValueRow}>
                      <span className={styles.formatLabel}>
                        {t("imageColorPicker.rgb")}
                      </span>
                      <code className={styles.colorCode}>
                        {selectedSample.rgb}
                      </code>
                      <button
                        type="button"
                        className={styles.copyButton}
                        onClick={() => void copyValue(selectedSample.rgb)}
                      >
                        {t("imageColorPicker.copy")}
                      </button>
                    </div>

                    <div className={styles.colorValueRow}>
                      <span className={styles.formatLabel}>
                        {t("imageColorPicker.rgba")}
                      </span>
                      <code className={styles.colorCode}>
                        {selectedSample.rgba}
                      </code>
                      <button
                        type="button"
                        className={styles.copyButton}
                        onClick={() => void copyValue(selectedSample.rgba)}
                      >
                        {t("imageColorPicker.copy")}
                      </button>
                    </div>
                  </div>

                  <p className={styles.coordinates}>
                    {selectedSample.x + 1}, {selectedSample.y + 1}
                  </p>
                </>
              ) : (
                <p className={styles.emptyHistory}>
                  {t("imageColorPicker.sampleHint")}
                </p>
              )}
            </section>
          </div>

          <section className={styles.historySection}>
            <div className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>
                {t("imageColorPicker.history")}
              </h3>

              {history.length > 0 && (
                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={resetHistory}
                >
                  {t("imageColorPicker.reset")}
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <p className={styles.emptyHistory}>
                {t("imageColorPicker.emptyHistory")}
              </p>
            ) : (
              <div className={styles.historyList}>
                {history.map((sample) => (
                  <button
                    type="button"
                    key={sample.id}
                    className={`${styles.historyItem} ${
                      selectedSample?.id === sample.id
                        ? styles.historyItemSelected
                        : ""
                    }`}
                    onClick={() => selectHistorySample(sample)}
                    aria-label={`${sample.hex}, ${sample.x + 1}, ${sample.y + 1}`}
                    aria-pressed={selectedSample?.id === sample.id}
                  >
                    <span
                      className={styles.historySwatch}
                      style={{ backgroundColor: sample.rgba }}
                    />
                    <span className={styles.historyHex}>
                      {sample.hex}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {error && (
        <p className={styles.errorMessage} role="alert">
          {error}
        </p>
      )}

      {copyMessage && (
        <p className={styles.successMessage} role="status">
          {copyMessage}
        </p>
      )}

      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/image-color-picker-illustration.png"
            alt="Pick an exact color from an image using an eyedropper and color palette"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection
        items={relatedTools}
        titleStyle={{ marginTop: 0 }}
      />
    </div>
  );
}

