import type { LanguageCode } from "../types/localization";

export type ToolContentSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ToolContent = {
  title: string;
  intro: string;
  sections: ToolContentSection[];
  articleLink?: {
    label: string;
    href: string;
  };
};

export type ToolContentId = "image-to-text" | "compress-pdf" | "qr-code-generator" | "annotate-pdf" | "image-upscaler" | "heic-to-jpg" | "remove-background" | "extract-pdf-pages" | "repair-pdf" | "password-generator" | "image-color-picker" | "merge-pdf" | "split-pdf" | "add-page-numbers" | "compare-pdf" | "organize-pdf" | "pdf-to-word" | "pdf-to-excel" | "word-to-pdf" | "images-to-pdf" | "pdf-to-images" | "extract-images-from-pdf" | "edit-pdf" | "flatten-pdf" | "remove-blank-pages" | "crop-pdf" | "sign-pdf" | "protect-pdf" | "unlock-pdf" | "pdf-protection-lab" | "ocr-pdf" | "watermark-pdf" | "fill-pdf-forms" | "epub-to-pdf" | "html-to-pdf" | "compress-image" | "favicon-generator" | "psd-to-png" | "svg-to-png" | "png-to-ico" | "resize-image" | "convert-image" | "crop-image" | "rotate-image" | "circle-crop" | "flip-image" | "watermark-image" | "remove-image-metadata" | "blur-redact-image" | "add-text-to-image" | "image-collage" | "photo-print" | "mp4-to-mp3" | "mp4-to-gif" | "mov-to-mp4" | "m4a-to-mp3" | "wav-to-mp3" | "flac-to-mp3" | "excel-to-csv" | "excel-to-pdf" | "weight-converter" | "length-converter" | "volume-converter" | "temperature-converter" | "speed-converter" | "area-converter" | "time-converter" | "pressure-converter" | "data-storage-converter" | "power-converter" | "energy-converter" | "frequency-converter" | "torque-converter" | "fuel-consumption-converter" | "angle-converter" | "sticky-notes" | "word-counter" | "text-case-converter" | "json-formatter" | "remove-duplicate-lines" | "text-diff-checker" | "compare-folders" | "markdown-editor" | "find-replace-text" | "csv-splitter" | "bulk-qr-generator";
