import type { LanguageCode } from "../types/localization";
import type { ToolContent, ToolContentId } from "./types";

import en from "./compress-pdf-en";
import he from "./compress-pdf-he";
import es from "./compress-pdf-es";
import fr from "./compress-pdf-fr";
import de from "./compress-pdf-de";
import it from "./compress-pdf-it";
import pt from "./compress-pdf-pt";
import ru from "./compress-pdf-ru";

import qrEn from "./qr-code-generator-en";
import qrHe from "./qr-code-generator-he";
import qrEs from "./qr-code-generator-es";
import qrFr from "./qr-code-generator-fr";
import qrDe from "./qr-code-generator-de";
import qrIt from "./qr-code-generator-it";
import qrPt from "./qr-code-generator-pt";
import qrRu from "./qr-code-generator-ru";

import annotateEn from "./annotate-pdf-en";
import annotateHe from "./annotate-pdf-he";
import annotateEs from "./annotate-pdf-es";
import annotateFr from "./annotate-pdf-fr";
import annotateDe from "./annotate-pdf-de";
import annotateIt from "./annotate-pdf-it";
import annotatePt from "./annotate-pdf-pt";
import annotateRu from "./annotate-pdf-ru";
import imageUpscalerEn from "./image-upscaler-en";
import imageUpscalerHe from "./image-upscaler-he";
import imageUpscalerEs from "./image-upscaler-es";
import imageUpscalerFr from "./image-upscaler-fr";
import imageUpscalerDe from "./image-upscaler-de";
import imageUpscalerIt from "./image-upscaler-it";
import imageUpscalerPt from "./image-upscaler-pt";
import imageUpscalerRu from "./image-upscaler-ru";
import heicToJpgEn from "./heic-to-jpg-en";
import heicToJpgHe from "./heic-to-jpg-he";
import heicToJpgEs from "./heic-to-jpg-es";
import heicToJpgFr from "./heic-to-jpg-fr";
import heicToJpgDe from "./heic-to-jpg-de";
import heicToJpgIt from "./heic-to-jpg-it";
import heicToJpgPt from "./heic-to-jpg-pt";
import heicToJpgRu from "./heic-to-jpg-ru";
import removeBackgroundEn from "./remove-background-en";
import removeBackgroundHe from "./remove-background-he";
import removeBackgroundEs from "./remove-background-es";
import removeBackgroundFr from "./remove-background-fr";
import removeBackgroundDe from "./remove-background-de";
import removeBackgroundIt from "./remove-background-it";
import removeBackgroundPt from "./remove-background-pt";
import removeBackgroundRu from "./remove-background-ru";
import extractPdfPagesEn from "./extract-pdf-pages-en";
import extractPdfPagesHe from "./extract-pdf-pages-he";
import extractPdfPagesEs from "./extract-pdf-pages-es";
import extractPdfPagesFr from "./extract-pdf-pages-fr";
import extractPdfPagesDe from "./extract-pdf-pages-de";
import extractPdfPagesIt from "./extract-pdf-pages-it";
import extractPdfPagesPt from "./extract-pdf-pages-pt";
import extractPdfPagesRu from "./extract-pdf-pages-ru";
import repairPdfEn from "./repair-pdf-en";
import repairPdfHe from "./repair-pdf-he";
import repairPdfEs from "./repair-pdf-es";
import repairPdfFr from "./repair-pdf-fr";
import repairPdfDe from "./repair-pdf-de";
import repairPdfIt from "./repair-pdf-it";
import repairPdfPt from "./repair-pdf-pt";
import repairPdfRu from "./repair-pdf-ru";
import passwordGeneratorEn from "./password-generator-en";
import passwordGeneratorHe from "./password-generator-he";
import passwordGeneratorEs from "./password-generator-es";
import passwordGeneratorFr from "./password-generator-fr";
import passwordGeneratorDe from "./password-generator-de";
import passwordGeneratorIt from "./password-generator-it";
import passwordGeneratorPt from "./password-generator-pt";
import passwordGeneratorRu from "./password-generator-ru";
import imageColorPickerEn from "./image-color-picker-en";
import imageColorPickerHe from "./image-color-picker-he";
import imageColorPickerEs from "./image-color-picker-es";
import imageColorPickerFr from "./image-color-picker-fr";
import imageColorPickerDe from "./image-color-picker-de";
import imageColorPickerIt from "./image-color-picker-it";
import imageColorPickerPt from "./image-color-picker-pt";
import imageColorPickerRu from "./image-color-picker-ru";
import mergePdfEn from "./merge-pdf-en";
import mergePdfHe from "./merge-pdf-he";
import mergePdfEs from "./merge-pdf-es";
import mergePdfFr from "./merge-pdf-fr";
import mergePdfDe from "./merge-pdf-de";
import mergePdfIt from "./merge-pdf-it";
import mergePdfPt from "./merge-pdf-pt";
import mergePdfRu from "./merge-pdf-ru";

import pdfToWordEn from "./pdf-to-word-en";
import pdfToWordHe from "./pdf-to-word-he";
import pdfToWordEs from "./pdf-to-word-es";
import pdfToWordFr from "./pdf-to-word-fr";
import pdfToWordDe from "./pdf-to-word-de";
import pdfToWordIt from "./pdf-to-word-it";
import pdfToWordPt from "./pdf-to-word-pt";
import pdfToWordRu from "./pdf-to-word-ru";
import pdfToExcelEn from "./pdf-to-excel-en";
import pdfToExcelHe from "./pdf-to-excel-he";
import pdfToExcelEs from "./pdf-to-excel-es";
import pdfToExcelFr from "./pdf-to-excel-fr";
import pdfToExcelDe from "./pdf-to-excel-de";
import pdfToExcelIt from "./pdf-to-excel-it";
import pdfToExcelPt from "./pdf-to-excel-pt";
import pdfToExcelRu from "./pdf-to-excel-ru";
import wordToPdfEn from "./word-to-pdf-en";
import wordToPdfHe from "./word-to-pdf-he";
import wordToPdfEs from "./word-to-pdf-es";
import wordToPdfFr from "./word-to-pdf-fr";
import wordToPdfDe from "./word-to-pdf-de";
import wordToPdfIt from "./word-to-pdf-it";
import wordToPdfPt from "./word-to-pdf-pt";
import wordToPdfRu from "./word-to-pdf-ru";
import imagesToPdfEn from "./images-to-pdf-en";
import imagesToPdfHe from "./images-to-pdf-he";
import imagesToPdfEs from "./images-to-pdf-es";
import imagesToPdfFr from "./images-to-pdf-fr";
import imagesToPdfDe from "./images-to-pdf-de";
import imagesToPdfIt from "./images-to-pdf-it";
import imagesToPdfPt from "./images-to-pdf-pt";
import imagesToPdfRu from "./images-to-pdf-ru";
import pdfToImagesEn from "./pdf-to-images-en";
import pdfToImagesHe from "./pdf-to-images-he";
import pdfToImagesEs from "./pdf-to-images-es";
import pdfToImagesFr from "./pdf-to-images-fr";
import pdfToImagesDe from "./pdf-to-images-de";
import pdfToImagesIt from "./pdf-to-images-it";
import pdfToImagesPt from "./pdf-to-images-pt";
import pdfToImagesRu from "./pdf-to-images-ru";
import extractImagesFromPdfEn from "./extract-images-from-pdf-en";
import extractImagesFromPdfHe from "./extract-images-from-pdf-he";
import extractImagesFromPdfEs from "./extract-images-from-pdf-es";
import extractImagesFromPdfFr from "./extract-images-from-pdf-fr";
import extractImagesFromPdfDe from "./extract-images-from-pdf-de";
import extractImagesFromPdfIt from "./extract-images-from-pdf-it";
import extractImagesFromPdfPt from "./extract-images-from-pdf-pt";
import extractImagesFromPdfRu from "./extract-images-from-pdf-ru";
import editPdfEn from "./edit-pdf-en";
import editPdfHe from "./edit-pdf-he";
import editPdfEs from "./edit-pdf-es";
import editPdfFr from "./edit-pdf-fr";
import editPdfDe from "./edit-pdf-de";
import editPdfIt from "./edit-pdf-it";
import editPdfPt from "./edit-pdf-pt";
import editPdfRu from "./edit-pdf-ru";
import flattenPdfEn from "./flatten-pdf-en";
import flattenPdfHe from "./flatten-pdf-he";
import flattenPdfEs from "./flatten-pdf-es";
import flattenPdfFr from "./flatten-pdf-fr";
import flattenPdfDe from "./flatten-pdf-de";
import flattenPdfIt from "./flatten-pdf-it";
import flattenPdfPt from "./flatten-pdf-pt";
import flattenPdfRu from "./flatten-pdf-ru";
import removeBlankPagesEn from "./remove-blank-pages-en";
import removeBlankPagesHe from "./remove-blank-pages-he";
import removeBlankPagesEs from "./remove-blank-pages-es";
import removeBlankPagesFr from "./remove-blank-pages-fr";
import removeBlankPagesDe from "./remove-blank-pages-de";
import removeBlankPagesIt from "./remove-blank-pages-it";
import removeBlankPagesPt from "./remove-blank-pages-pt";
import removeBlankPagesRu from "./remove-blank-pages-ru";
import cropPdfEn from "./crop-pdf-en";
import cropPdfHe from "./crop-pdf-he";
import cropPdfEs from "./crop-pdf-es";
import cropPdfFr from "./crop-pdf-fr";
import cropPdfDe from "./crop-pdf-de";
import cropPdfIt from "./crop-pdf-it";
import cropPdfPt from "./crop-pdf-pt";
import cropPdfRu from "./crop-pdf-ru";

import signPdfEn from "./sign-pdf-en";
import signPdfHe from "./sign-pdf-he";
import signPdfEs from "./sign-pdf-es";
import signPdfFr from "./sign-pdf-fr";
import signPdfDe from "./sign-pdf-de";
import signPdfIt from "./sign-pdf-it";
import signPdfPt from "./sign-pdf-pt";
import signPdfRu from "./sign-pdf-ru";
import protectPdfEn from "./protect-pdf-en";
import protectPdfHe from "./protect-pdf-he";
import protectPdfEs from "./protect-pdf-es";
import protectPdfFr from "./protect-pdf-fr";
import protectPdfDe from "./protect-pdf-de";
import protectPdfIt from "./protect-pdf-it";
import protectPdfPt from "./protect-pdf-pt";
import protectPdfRu from "./protect-pdf-ru";
import pdfProtectionLabEn from "./pdf-protection-lab-en";
import pdfProtectionLabHe from "./pdf-protection-lab-he";
import pdfProtectionLabEs from "./pdf-protection-lab-es";
import pdfProtectionLabFr from "./pdf-protection-lab-fr";
import pdfProtectionLabDe from "./pdf-protection-lab-de";
import pdfProtectionLabIt from "./pdf-protection-lab-it";
import pdfProtectionLabPt from "./pdf-protection-lab-pt";
import pdfProtectionLabRu from "./pdf-protection-lab-ru";
import compressImageEn from "./compress-image-en";
import compressImageHe from "./compress-image-he";
import compressImageEs from "./compress-image-es";
import compressImageFr from "./compress-image-fr";
import compressImageDe from "./compress-image-de";
import compressImageIt from "./compress-image-it";
import compressImagePt from "./compress-image-pt";
import compressImageRu from "./compress-image-ru";
import faviconGeneratorEn from "./favicon-generator-en";
import faviconGeneratorHe from "./favicon-generator-he";
import faviconGeneratorEs from "./favicon-generator-es";
import faviconGeneratorFr from "./favicon-generator-fr";
import faviconGeneratorDe from "./favicon-generator-de";
import faviconGeneratorIt from "./favicon-generator-it";
import faviconGeneratorPt from "./favicon-generator-pt";
import faviconGeneratorRu from "./favicon-generator-ru";
import psdToPngEn from "./psd-to-png-en";
import psdToPngHe from "./psd-to-png-he";
import psdToPngEs from "./psd-to-png-es";
import psdToPngFr from "./psd-to-png-fr";
import psdToPngDe from "./psd-to-png-de";
import psdToPngIt from "./psd-to-png-it";
import psdToPngPt from "./psd-to-png-pt";
import psdToPngRu from "./psd-to-png-ru";
import svgToPngEn from "./svg-to-png-en";
import svgToPngHe from "./svg-to-png-he";
import svgToPngEs from "./svg-to-png-es";
import svgToPngFr from "./svg-to-png-fr";
import svgToPngDe from "./svg-to-png-de";
import svgToPngIt from "./svg-to-png-it";
import svgToPngPt from "./svg-to-png-pt";
import svgToPngRu from "./svg-to-png-ru";
import pngToIcoEn from "./png-to-ico-en";
import pngToIcoHe from "./png-to-ico-he";
import pngToIcoEs from "./png-to-ico-es";
import pngToIcoFr from "./png-to-ico-fr";
import pngToIcoDe from "./png-to-ico-de";
import pngToIcoIt from "./png-to-ico-it";
import pngToIcoPt from "./png-to-ico-pt";
import pngToIcoRu from "./png-to-ico-ru";
import resizeImageEn from "./resize-image-en";
import resizeImageHe from "./resize-image-he";
import resizeImageEs from "./resize-image-es";
import resizeImageFr from "./resize-image-fr";
import resizeImageDe from "./resize-image-de";
import resizeImageIt from "./resize-image-it";
import resizeImagePt from "./resize-image-pt";
import resizeImageRu from "./resize-image-ru";
import convertImageEn from "./convert-image-en";
import convertImageHe from "./convert-image-he";
import convertImageEs from "./convert-image-es";
import convertImageFr from "./convert-image-fr";
import convertImageDe from "./convert-image-de";
import convertImageIt from "./convert-image-it";
import convertImagePt from "./convert-image-pt";
import convertImageRu from "./convert-image-ru";

import cropImageEn from "./crop-image-en";
import cropImageHe from "./crop-image-he";
import cropImageEs from "./crop-image-es";
import cropImageFr from "./crop-image-fr";
import cropImageDe from "./crop-image-de";
import cropImageIt from "./crop-image-it";
import cropImagePt from "./crop-image-pt";
import cropImageRu from "./crop-image-ru";

import circleCropEn from "./circle-crop-en";
import circleCropHe from "./circle-crop-he";
import circleCropEs from "./circle-crop-es";
import circleCropFr from "./circle-crop-fr";
import circleCropDe from "./circle-crop-de";
import circleCropIt from "./circle-crop-it";
import circleCropPt from "./circle-crop-pt";
import circleCropRu from "./circle-crop-ru";

import rotateImageEn from "./rotate-image-en";
import rotateImageHe from "./rotate-image-he";
import rotateImageEs from "./rotate-image-es";
import rotateImageFr from "./rotate-image-fr";
import rotateImageDe from "./rotate-image-de";
import rotateImageIt from "./rotate-image-it";
import rotateImagePt from "./rotate-image-pt";
import rotateImageRu from "./rotate-image-ru";
import flipImageEn from "./flip-image-en";
import flipImageHe from "./flip-image-he";
import flipImageEs from "./flip-image-es";
import flipImageFr from "./flip-image-fr";
import flipImageDe from "./flip-image-de";
import flipImageIt from "./flip-image-it";
import flipImagePt from "./flip-image-pt";
import flipImageRu from "./flip-image-ru";
import watermarkImageEn from "./watermark-image-en";
import watermarkImageHe from "./watermark-image-he";
import watermarkImageEs from "./watermark-image-es";
import watermarkImageFr from "./watermark-image-fr";
import watermarkImageDe from "./watermark-image-de";
import watermarkImageIt from "./watermark-image-it";
import watermarkImagePt from "./watermark-image-pt";
import watermarkImageRu from "./watermark-image-ru";
import removeImageMetadataEn from "./remove-image-metadata-en";
import removeImageMetadataHe from "./remove-image-metadata-he";
import removeImageMetadataEs from "./remove-image-metadata-es";
import removeImageMetadataFr from "./remove-image-metadata-fr";
import removeImageMetadataDe from "./remove-image-metadata-de";
import removeImageMetadataIt from "./remove-image-metadata-it";
import removeImageMetadataPt from "./remove-image-metadata-pt";
import removeImageMetadataRu from "./remove-image-metadata-ru";
const compressPdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en,
  he,
  es,
  fr,
  de,
  it,
  pt,
  ru
};

const qrCodeGeneratorByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: qrEn,
  he: qrHe,
  es: qrEs,
  fr: qrFr,
  de: qrDe,
  it: qrIt,
  pt: qrPt,
  ru: qrRu
};

const annotatePdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: annotateEn,
  he: annotateHe,
  es: annotateEs,
  fr: annotateFr,
  de: annotateDe,
  it: annotateIt,
  pt: annotatePt,
  ru: annotateRu
};


const imageUpscalerByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: imageUpscalerEn,
  he: imageUpscalerHe,
  es: imageUpscalerEs,
  fr: imageUpscalerFr,
  de: imageUpscalerDe,
  it: imageUpscalerIt,
  pt: imageUpscalerPt,
  ru: imageUpscalerRu
};
const heicToJpgByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: heicToJpgEn,
  he: heicToJpgHe,
  es: heicToJpgEs,
  fr: heicToJpgFr,
  de: heicToJpgDe,
  it: heicToJpgIt,
  pt: heicToJpgPt,
  ru: heicToJpgRu
};
const removeBackgroundByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: removeBackgroundEn,
  he: removeBackgroundHe,
  es: removeBackgroundEs,
  fr: removeBackgroundFr,
  de: removeBackgroundDe,
  it: removeBackgroundIt,
  pt: removeBackgroundPt,
  ru: removeBackgroundRu
};
const extractPdfPagesByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: extractPdfPagesEn,
  he: extractPdfPagesHe,
  es: extractPdfPagesEs,
  fr: extractPdfPagesFr,
  de: extractPdfPagesDe,
  it: extractPdfPagesIt,
  pt: extractPdfPagesPt,
  ru: extractPdfPagesRu
};
const repairPdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: repairPdfEn,
  he: repairPdfHe,
  es: repairPdfEs,
  fr: repairPdfFr,
  de: repairPdfDe,
  it: repairPdfIt,
  pt: repairPdfPt,
  ru: repairPdfRu
};
const passwordGeneratorByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: passwordGeneratorEn,
  he: passwordGeneratorHe,
  es: passwordGeneratorEs,
  fr: passwordGeneratorFr,
  de: passwordGeneratorDe,
  it: passwordGeneratorIt,
  pt: passwordGeneratorPt,
  ru: passwordGeneratorRu
};

const imageColorPickerByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: imageColorPickerEn,
  he: imageColorPickerHe,
  es: imageColorPickerEs,
  fr: imageColorPickerFr,
  de: imageColorPickerDe,
  it: imageColorPickerIt,
  pt: imageColorPickerPt,
  ru: imageColorPickerRu
};
const mergePdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: mergePdfEn,
  he: mergePdfHe,
  es: mergePdfEs,
  fr: mergePdfFr,
  de: mergePdfDe,
  it: mergePdfIt,
  pt: mergePdfPt,
  ru: mergePdfRu
};
import splitPdfEn from "./split-pdf-en";
import splitPdfHe from "./split-pdf-he";
import splitPdfEs from "./split-pdf-es";
import splitPdfFr from "./split-pdf-fr";
import splitPdfDe from "./split-pdf-de";
import splitPdfIt from "./split-pdf-it";
import splitPdfPt from "./split-pdf-pt";
import splitPdfRu from "./split-pdf-ru";
import addPageNumbersEn from "./add-page-numbers-en";
import addPageNumbersHe from "./add-page-numbers-he";
import addPageNumbersEs from "./add-page-numbers-es";
import addPageNumbersFr from "./add-page-numbers-fr";
import addPageNumbersDe from "./add-page-numbers-de";
import addPageNumbersIt from "./add-page-numbers-it";
import addPageNumbersPt from "./add-page-numbers-pt";
import addPageNumbersRu from "./add-page-numbers-ru";
import comparePdfEn from "./compare-pdf-en";
import comparePdfHe from "./compare-pdf-he";
import comparePdfEs from "./compare-pdf-es";
import comparePdfFr from "./compare-pdf-fr";
import comparePdfDe from "./compare-pdf-de";
import comparePdfIt from "./compare-pdf-it";
import comparePdfPt from "./compare-pdf-pt";
import comparePdfRu from "./compare-pdf-ru";
import organizePdfEn from "./organize-pdf-en";
import organizePdfHe from "./organize-pdf-he";
import organizePdfEs from "./organize-pdf-es";
import organizePdfFr from "./organize-pdf-fr";
import organizePdfDe from "./organize-pdf-de";
import organizePdfIt from "./organize-pdf-it";
import organizePdfPt from "./organize-pdf-pt";
import organizePdfRu from "./organize-pdf-ru";
const splitPdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: splitPdfEn,
  he: splitPdfHe,
  es: splitPdfEs,
  fr: splitPdfFr,
  de: splitPdfDe,
  it: splitPdfIt,
  pt: splitPdfPt,
  ru: splitPdfRu
};

const addPageNumbersByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: addPageNumbersEn,
  he: addPageNumbersHe,
  es: addPageNumbersEs,
  fr: addPageNumbersFr,
  de: addPageNumbersDe,
  it: addPageNumbersIt,
  pt: addPageNumbersPt,
  ru: addPageNumbersRu
};

const comparePdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: comparePdfEn,
  he: comparePdfHe,
  es: comparePdfEs,
  fr: comparePdfFr,
  de: comparePdfDe,
  it: comparePdfIt,
  pt: comparePdfPt,
  ru: comparePdfRu
};

const organizePdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: organizePdfEn,
  he: organizePdfHe,
  es: organizePdfEs,
  fr: organizePdfFr,
  de: organizePdfDe,
  it: organizePdfIt,
  pt: organizePdfPt,
  ru: organizePdfRu
};

const pdfToWordByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: pdfToWordEn,
  he: pdfToWordHe,
  es: pdfToWordEs,
  fr: pdfToWordFr,
  de: pdfToWordDe,
  it: pdfToWordIt,
  pt: pdfToWordPt,
  ru: pdfToWordRu
};
const pdfToExcelByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: pdfToExcelEn,
  he: pdfToExcelHe,
  es: pdfToExcelEs,
  fr: pdfToExcelFr,
  de: pdfToExcelDe,
  it: pdfToExcelIt,
  pt: pdfToExcelPt,
  ru: pdfToExcelRu
};
const wordToPdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: wordToPdfEn,
  he: wordToPdfHe,
  es: wordToPdfEs,
  fr: wordToPdfFr,
  de: wordToPdfDe,
  it: wordToPdfIt,
  pt: wordToPdfPt,
  ru: wordToPdfRu
};
const imagesToPdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: imagesToPdfEn,
  he: imagesToPdfHe,
  es: imagesToPdfEs,
  fr: imagesToPdfFr,
  de: imagesToPdfDe,
  it: imagesToPdfIt,
  pt: imagesToPdfPt,
  ru: imagesToPdfRu
};

const editPdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: editPdfEn,
  he: editPdfHe,
  es: editPdfEs,
  fr: editPdfFr,
  de: editPdfDe,
  it: editPdfIt,
  pt: editPdfPt,
  ru: editPdfRu
};

const flattenPdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: flattenPdfEn,
  he: flattenPdfHe,
  es: flattenPdfEs,
  fr: flattenPdfFr,
  de: flattenPdfDe,
  it: flattenPdfIt,
  pt: flattenPdfPt,
  ru: flattenPdfRu
};
const removeBlankPagesByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: removeBlankPagesEn,
  he: removeBlankPagesHe,
  es: removeBlankPagesEs,
  fr: removeBlankPagesFr,
  de: removeBlankPagesDe,
  it: removeBlankPagesIt,
  pt: removeBlankPagesPt,
  ru: removeBlankPagesRu
};
const cropPdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: cropPdfEn,
  he: cropPdfHe,
  es: cropPdfEs,
  fr: cropPdfFr,
  de: cropPdfDe,
  it: cropPdfIt,
  pt: cropPdfPt,
  ru: cropPdfRu
};
const signPdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: signPdfEn,
  he: signPdfHe,
  es: signPdfEs,
  fr: signPdfFr,
  de: signPdfDe,
  it: signPdfIt,
  pt: signPdfPt,
  ru: signPdfRu
};
import unlockPdfEn from "./unlock-pdf-en";
import unlockPdfHe from "./unlock-pdf-he";
import unlockPdfEs from "./unlock-pdf-es";
import unlockPdfFr from "./unlock-pdf-fr";
import unlockPdfDe from "./unlock-pdf-de";
import unlockPdfIt from "./unlock-pdf-it";
import unlockPdfPt from "./unlock-pdf-pt";
import unlockPdfRu from "./unlock-pdf-ru";
import ocrPdfEn from "./ocr-pdf-en";
import ocrPdfHe from "./ocr-pdf-he";
import ocrPdfEs from "./ocr-pdf-es";
import ocrPdfFr from "./ocr-pdf-fr";
import ocrPdfDe from "./ocr-pdf-de";
import ocrPdfIt from "./ocr-pdf-it";
import ocrPdfPt from "./ocr-pdf-pt";
import ocrPdfRu from "./ocr-pdf-ru";
import watermarkPdfEn from "./watermark-pdf-en";
import watermarkPdfHe from "./watermark-pdf-he";
import watermarkPdfEs from "./watermark-pdf-es";
import watermarkPdfFr from "./watermark-pdf-fr";
import watermarkPdfDe from "./watermark-pdf-de";
import watermarkPdfIt from "./watermark-pdf-it";
import watermarkPdfPt from "./watermark-pdf-pt";
import watermarkPdfRu from "./watermark-pdf-ru";
import epubToPdfEn from "./epub-to-pdf-en";
import epubToPdfHe from "./epub-to-pdf-he";
import epubToPdfEs from "./epub-to-pdf-es";
import epubToPdfFr from "./epub-to-pdf-fr";
import epubToPdfDe from "./epub-to-pdf-de";
import epubToPdfIt from "./epub-to-pdf-it";
import epubToPdfPt from "./epub-to-pdf-pt";
import epubToPdfRu from "./epub-to-pdf-ru";
import fillPdfFormsEn from "./fill-pdf-forms-en";
import fillPdfFormsHe from "./fill-pdf-forms-he";
import fillPdfFormsEs from "./fill-pdf-forms-es";
import fillPdfFormsFr from "./fill-pdf-forms-fr";
import fillPdfFormsDe from "./fill-pdf-forms-de";
import fillPdfFormsIt from "./fill-pdf-forms-it";
import fillPdfFormsPt from "./fill-pdf-forms-pt";
import fillPdfFormsRu from "./fill-pdf-forms-ru";
import htmlToPdfEn from "./html-to-pdf-en";
import htmlToPdfHe from "./html-to-pdf-he";
import htmlToPdfEs from "./html-to-pdf-es";
import htmlToPdfFr from "./html-to-pdf-fr";
import htmlToPdfDe from "./html-to-pdf-de";
import htmlToPdfIt from "./html-to-pdf-it";
import htmlToPdfPt from "./html-to-pdf-pt";
import htmlToPdfRu from "./html-to-pdf-ru";
const unlockPdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: unlockPdfEn,
  he: unlockPdfHe,
  es: unlockPdfEs,
  fr: unlockPdfFr,
  de: unlockPdfDe,
  it: unlockPdfIt,
  pt: unlockPdfPt,
  ru: unlockPdfRu
};
const protectPdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: protectPdfEn,
  he: protectPdfHe,
  es: protectPdfEs,
  fr: protectPdfFr,
  de: protectPdfDe,
  it: protectPdfIt,
  pt: protectPdfPt,
  ru: protectPdfRu
};
const pdfProtectionLabByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: pdfProtectionLabEn,
  he: pdfProtectionLabHe,
  es: pdfProtectionLabEs,
  fr: pdfProtectionLabFr,
  de: pdfProtectionLabDe,
  it: pdfProtectionLabIt,
  pt: pdfProtectionLabPt,
  ru: pdfProtectionLabRu
};
const pdfToImagesByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: pdfToImagesEn,
  he: pdfToImagesHe,
  es: pdfToImagesEs,
  fr: pdfToImagesFr,
  de: pdfToImagesDe,
  it: pdfToImagesIt,
  pt: pdfToImagesPt,
  ru: pdfToImagesRu
};
const extractImagesFromPdfByLanguage: Partial<Record<LanguageCode, ToolContent>> = {
  en: extractImagesFromPdfEn,
  he: extractImagesFromPdfHe,
  es: extractImagesFromPdfEs,
  fr: extractImagesFromPdfFr,
  de: extractImagesFromPdfDe,
  it: extractImagesFromPdfIt,
  pt: extractImagesFromPdfPt,
  ru: extractImagesFromPdfRu
};
import imageToTextEn from "./image-to-text-en";
import imageToTextHe from "./image-to-text-he";
import imageToTextEs from "./image-to-text-es";
import imageToTextFr from "./image-to-text-fr";
import imageToTextDe from "./image-to-text-de";
import imageToTextIt from "./image-to-text-it";
import imageToTextPt from "./image-to-text-pt";
import imageToTextRu from "./image-to-text-ru";
import addTextToImageEn from "./add-text-to-image-en";
import addTextToImageHe from "./add-text-to-image-he";
import addTextToImageEs from "./add-text-to-image-es";
import addTextToImageFr from "./add-text-to-image-fr";
import addTextToImageDe from "./add-text-to-image-de";
import addTextToImageIt from "./add-text-to-image-it";
import addTextToImagePt from "./add-text-to-image-pt";
import addTextToImageRu from "./add-text-to-image-ru";import blurRedactImageEn from "./blur-redact-image-en";
import blurRedactImageHe from "./blur-redact-image-he";
import blurRedactImageEs from "./blur-redact-image-es";
import blurRedactImageFr from "./blur-redact-image-fr";
import blurRedactImageDe from "./blur-redact-image-de";
import blurRedactImageIt from "./blur-redact-image-it";
import blurRedactImagePt from "./blur-redact-image-pt";
import blurRedactImageRu from "./blur-redact-image-ru";
import imageCollageEn from "./image-collage-en";
import imageCollageHe from "./image-collage-he";
import imageCollageEs from "./image-collage-es";
import imageCollageFr from "./image-collage-fr";
import imageCollageDe from "./image-collage-de";
import imageCollageIt from "./image-collage-it";
import imageCollagePt from "./image-collage-pt";
import imageCollageRu from "./image-collage-ru";
import photoPrintEn from "./photo-print-en";
import photoPrintHe from "./photo-print-he";
import photoPrintEs from "./photo-print-es";
import photoPrintFr from "./photo-print-fr";
import photoPrintDe from "./photo-print-de";
import photoPrintIt from "./photo-print-it";
import photoPrintPt from "./photo-print-pt";
import photoPrintRu from "./photo-print-ru";
import mp4ToMp3En from "./mp4-to-mp3-en";
import mp4ToMp3He from "./mp4-to-mp3-he";
import mp4ToMp3Es from "./mp4-to-mp3-es";
import mp4ToMp3Fr from "./mp4-to-mp3-fr";
import mp4ToMp3De from "./mp4-to-mp3-de";
import mp4ToMp3It from "./mp4-to-mp3-it";
import mp4ToMp3Pt from "./mp4-to-mp3-pt";
import mp4ToMp3Ru from "./mp4-to-mp3-ru";
import movToMp4En from "./mov-to-mp4-en";
import movToMp4He from "./mov-to-mp4-he";
import movToMp4Es from "./mov-to-mp4-es";
import movToMp4Fr from "./mov-to-mp4-fr";
import movToMp4De from "./mov-to-mp4-de";
import movToMp4It from "./mov-to-mp4-it";
import movToMp4Pt from "./mov-to-mp4-pt";
import movToMp4Ru from "./mov-to-mp4-ru";
import mp4ToGifEn from "./mp4-to-gif-en";
import mp4ToGifHe from "./mp4-to-gif-he";
import mp4ToGifEs from "./mp4-to-gif-es";
import mp4ToGifFr from "./mp4-to-gif-fr";
import mp4ToGifDe from "./mp4-to-gif-de";
import mp4ToGifIt from "./mp4-to-gif-it";
import mp4ToGifPt from "./mp4-to-gif-pt";
import mp4ToGifRu from "./mp4-to-gif-ru";
import m4aToMp3En from "./m4a-to-mp3-en";
import m4aToMp3He from "./m4a-to-mp3-he";
import m4aToMp3Es from "./m4a-to-mp3-es";
import m4aToMp3Fr from "./m4a-to-mp3-fr";
import m4aToMp3De from "./m4a-to-mp3-de";
import m4aToMp3It from "./m4a-to-mp3-it";
import m4aToMp3Pt from "./m4a-to-mp3-pt";
import m4aToMp3Ru from "./m4a-to-mp3-ru";
import wavToMp3En from "./wav-to-mp3-en";
import wavToMp3He from "./wav-to-mp3-he";
import wavToMp3Es from "./wav-to-mp3-es";
import wavToMp3Fr from "./wav-to-mp3-fr";
import wavToMp3De from "./wav-to-mp3-de";
import wavToMp3It from "./wav-to-mp3-it";
import wavToMp3Pt from "./wav-to-mp3-pt";
import wavToMp3Ru from "./wav-to-mp3-ru";
import flacToMp3En from "./flac-to-mp3-en";
import flacToMp3He from "./flac-to-mp3-he";
import flacToMp3Es from "./flac-to-mp3-es";
import flacToMp3Fr from "./flac-to-mp3-fr";
import flacToMp3De from "./flac-to-mp3-de";
import flacToMp3It from "./flac-to-mp3-it";
import flacToMp3Pt from "./flac-to-mp3-pt";
import flacToMp3Ru from "./flac-to-mp3-ru";
import excelToCsvEn from "./excel-to-csv-en";
import excelToCsvHe from "./excel-to-csv-he";
import excelToCsvEs from "./excel-to-csv-es";
import excelToCsvFr from "./excel-to-csv-fr";
import excelToCsvDe from "./excel-to-csv-de";
import excelToCsvIt from "./excel-to-csv-it";
import excelToCsvPt from "./excel-to-csv-pt";
import excelToCsvRu from "./excel-to-csv-ru";
import excelToPdfEn from "./excel-to-pdf-en";
import excelToPdfHe from "./excel-to-pdf-he";
import excelToPdfEs from "./excel-to-pdf-es";
import excelToPdfFr from "./excel-to-pdf-fr";
import excelToPdfDe from "./excel-to-pdf-de";
import excelToPdfIt from "./excel-to-pdf-it";
import excelToPdfPt from "./excel-to-pdf-pt";
import excelToPdfRu from "./excel-to-pdf-ru";
import weightConverterEn from "./weight-converter-en";
import weightConverterHe from "./weight-converter-he";
import weightConverterEs from "./weight-converter-es";
import weightConverterFr from "./weight-converter-fr";
import weightConverterDe from "./weight-converter-de";
import weightConverterIt from "./weight-converter-it";
import weightConverterPt from "./weight-converter-pt";
import weightConverterRu from "./weight-converter-ru";
import lengthConverterEn from "./length-converter-en";
import lengthConverterHe from "./length-converter-he";
import lengthConverterEs from "./length-converter-es";
import lengthConverterFr from "./length-converter-fr";
import lengthConverterDe from "./length-converter-de";
import lengthConverterIt from "./length-converter-it";
import lengthConverterPt from "./length-converter-pt";
import lengthConverterRu from "./length-converter-ru";
import volumeConverterEn from "./volume-converter-en";
import volumeConverterHe from "./volume-converter-he";
import volumeConverterEs from "./volume-converter-es";
import volumeConverterFr from "./volume-converter-fr";
import volumeConverterDe from "./volume-converter-de";
import volumeConverterIt from "./volume-converter-it";
import volumeConverterPt from "./volume-converter-pt";
import volumeConverterRu from "./volume-converter-ru";
import temperatureConverterEn from "./temperature-converter-en";
import temperatureConverterHe from "./temperature-converter-he";
import temperatureConverterEs from "./temperature-converter-es";
import temperatureConverterFr from "./temperature-converter-fr";
import temperatureConverterDe from "./temperature-converter-de";
import temperatureConverterIt from "./temperature-converter-it";
import temperatureConverterPt from "./temperature-converter-pt";
import temperatureConverterRu from "./temperature-converter-ru";
import speedConverterEn from "./speed-converter-en";
import speedConverterHe from "./speed-converter-he";
import speedConverterEs from "./speed-converter-es";
import speedConverterFr from "./speed-converter-fr";
import speedConverterDe from "./speed-converter-de";
import speedConverterIt from "./speed-converter-it";
import speedConverterPt from "./speed-converter-pt";
import speedConverterRu from "./speed-converter-ru";
import areaConverterEn from "./area-converter-en";
import areaConverterHe from "./area-converter-he";
import areaConverterEs from "./area-converter-es";
import areaConverterFr from "./area-converter-fr";
import areaConverterDe from "./area-converter-de";
import areaConverterIt from "./area-converter-it";
import areaConverterPt from "./area-converter-pt";
import areaConverterRu from "./area-converter-ru";
import timeConverterEn from "./time-converter-en";
import timeConverterHe from "./time-converter-he";
import timeConverterEs from "./time-converter-es";
import timeConverterFr from "./time-converter-fr";
import timeConverterDe from "./time-converter-de";
import timeConverterIt from "./time-converter-it";
import timeConverterPt from "./time-converter-pt";
import timeConverterRu from "./time-converter-ru";
import pressureConverterEn from "./pressure-converter-en";
import pressureConverterHe from "./pressure-converter-he";
import pressureConverterEs from "./pressure-converter-es";
import pressureConverterFr from "./pressure-converter-fr";
import pressureConverterDe from "./pressure-converter-de";
import pressureConverterIt from "./pressure-converter-it";
import pressureConverterPt from "./pressure-converter-pt";
import pressureConverterRu from "./pressure-converter-ru";
import dataStorageConverterEn from "./data-storage-converter-en";
import dataStorageConverterHe from "./data-storage-converter-he";
import dataStorageConverterEs from "./data-storage-converter-es";
import dataStorageConverterFr from "./data-storage-converter-fr";
import dataStorageConverterDe from "./data-storage-converter-de";
import dataStorageConverterIt from "./data-storage-converter-it";
import dataStorageConverterPt from "./data-storage-converter-pt";
import dataStorageConverterRu from "./data-storage-converter-ru";
import powerConverterEn from "./power-converter-en";
import powerConverterHe from "./power-converter-he";
import powerConverterEs from "./power-converter-es";
import powerConverterFr from "./power-converter-fr";
import powerConverterDe from "./power-converter-de";
import powerConverterIt from "./power-converter-it";
import powerConverterPt from "./power-converter-pt";
import powerConverterRu from "./power-converter-ru";
import energyConverterEn from "./energy-converter-en";
import energyConverterHe from "./energy-converter-he";
import energyConverterEs from "./energy-converter-es";
import energyConverterFr from "./energy-converter-fr";
import energyConverterDe from "./energy-converter-de";
import energyConverterIt from "./energy-converter-it";
import energyConverterPt from "./energy-converter-pt";
import energyConverterRu from "./energy-converter-ru";
import frequencyConverterEn from "./frequency-converter-en";
import frequencyConverterHe from "./frequency-converter-he";
import frequencyConverterEs from "./frequency-converter-es";
import frequencyConverterFr from "./frequency-converter-fr";
import frequencyConverterDe from "./frequency-converter-de";
import frequencyConverterIt from "./frequency-converter-it";
import frequencyConverterPt from "./frequency-converter-pt";
import frequencyConverterRu from "./frequency-converter-ru";
import torqueConverterEn from "./torque-converter-en";
import torqueConverterHe from "./torque-converter-he";
import torqueConverterEs from "./torque-converter-es";
import torqueConverterFr from "./torque-converter-fr";
import torqueConverterDe from "./torque-converter-de";
import torqueConverterIt from "./torque-converter-it";
import torqueConverterPt from "./torque-converter-pt";
import torqueConverterRu from "./torque-converter-ru";
import fuelConsumptionConverterEn from "./fuel-consumption-converter-en";
import fuelConsumptionConverterHe from "./fuel-consumption-converter-he";
import fuelConsumptionConverterEs from "./fuel-consumption-converter-es";
import fuelConsumptionConverterFr from "./fuel-consumption-converter-fr";
import fuelConsumptionConverterDe from "./fuel-consumption-converter-de";
import fuelConsumptionConverterIt from "./fuel-consumption-converter-it";
import fuelConsumptionConverterPt from "./fuel-consumption-converter-pt";
import fuelConsumptionConverterRu from "./fuel-consumption-converter-ru";
import angleConverterEn from "./angle-converter-en";
import angleConverterHe from "./angle-converter-he";
import angleConverterEs from "./angle-converter-es";
import angleConverterFr from "./angle-converter-fr";
import angleConverterDe from "./angle-converter-de";
import angleConverterIt from "./angle-converter-it";
import angleConverterPt from "./angle-converter-pt";
import angleConverterRu from "./angle-converter-ru";
import stickyNotesEn from "./sticky-notes-en";
import stickyNotesHe from "./sticky-notes-he";
import stickyNotesEs from "./sticky-notes-es";
import stickyNotesFr from "./sticky-notes-fr";
import stickyNotesDe from "./sticky-notes-de";
import stickyNotesIt from "./sticky-notes-it";
import stickyNotesPt from "./sticky-notes-pt";
import stickyNotesRu from "./sticky-notes-ru";
import wordCounterEn from "./word-counter-en";
import wordCounterHe from "./word-counter-he";
import wordCounterEs from "./word-counter-es";
import wordCounterFr from "./word-counter-fr";
import wordCounterDe from "./word-counter-de";
import wordCounterIt from "./word-counter-it";
import wordCounterPt from "./word-counter-pt";
import wordCounterRu from "./word-counter-ru";
import jsonFormatterEn from "./json-formatter-en";
import jsonFormatterHe from "./json-formatter-he";
import jsonFormatterEs from "./json-formatter-es";
import jsonFormatterFr from "./json-formatter-fr";
import jsonFormatterDe from "./json-formatter-de";
import jsonFormatterIt from "./json-formatter-it";
import jsonFormatterPt from "./json-formatter-pt";
import jsonFormatterRu from "./json-formatter-ru";
import removeDuplicateLinesEn from "./remove-duplicate-lines-en";
import removeDuplicateLinesHe from "./remove-duplicate-lines-he";
import removeDuplicateLinesEs from "./remove-duplicate-lines-es";
import removeDuplicateLinesFr from "./remove-duplicate-lines-fr";
import removeDuplicateLinesDe from "./remove-duplicate-lines-de";
import removeDuplicateLinesIt from "./remove-duplicate-lines-it";
import removeDuplicateLinesPt from "./remove-duplicate-lines-pt";
import removeDuplicateLinesRu from "./remove-duplicate-lines-ru";
import markdownEditorEn from "./markdown-editor-en";
import markdownEditorHe from "./markdown-editor-he";
import markdownEditorEs from "./markdown-editor-es";
import markdownEditorFr from "./markdown-editor-fr";
import markdownEditorDe from "./markdown-editor-de";
import markdownEditorIt from "./markdown-editor-it";
import markdownEditorPt from "./markdown-editor-pt";
import markdownEditorRu from "./markdown-editor-ru";
import textDiffCheckerEn from "./text-diff-checker-en";
import textDiffCheckerHe from "./text-diff-checker-he";
import textDiffCheckerEs from "./text-diff-checker-es";
import textDiffCheckerFr from "./text-diff-checker-fr";
import textDiffCheckerDe from "./text-diff-checker-de";
import textDiffCheckerIt from "./text-diff-checker-it";
import textDiffCheckerPt from "./text-diff-checker-pt";
import textDiffCheckerRu from "./text-diff-checker-ru";
import compareFoldersEn from "./compare-folders-en";
import compareFoldersHe from "./compare-folders-he";
import compareFoldersEs from "./compare-folders-es";
import compareFoldersFr from "./compare-folders-fr";
import compareFoldersDe from "./compare-folders-de";
import compareFoldersIt from "./compare-folders-it";
import compareFoldersPt from "./compare-folders-pt";
import compareFoldersRu from "./compare-folders-ru";
import textCaseConverterEn from "./text-case-converter-en";
import textCaseConverterHe from "./text-case-converter-he";
import textCaseConverterEs from "./text-case-converter-es";
import textCaseConverterFr from "./text-case-converter-fr";
import textCaseConverterDe from "./text-case-converter-de";
import textCaseConverterIt from "./text-case-converter-it";
import textCaseConverterPt from "./text-case-converter-pt";
import textCaseConverterRu from "./text-case-converter-ru";
import findReplaceTextEn from "./find-replace-text-en";
import findReplaceTextHe from "./find-replace-text-he";
import findReplaceTextEs from "./find-replace-text-es";
import findReplaceTextFr from "./find-replace-text-fr";
import findReplaceTextDe from "./find-replace-text-de";
import findReplaceTextIt from "./find-replace-text-it";
import findReplaceTextPt from "./find-replace-text-pt";
import findReplaceTextRu from "./find-replace-text-ru";
import csvSplitterEn from "./csv-splitter-en";
import csvSplitterHe from "./csv-splitter-he";
import csvSplitterEs from "./csv-splitter-es";
import csvSplitterFr from "./csv-splitter-fr";
import csvSplitterDe from "./csv-splitter-de";
import csvSplitterIt from "./csv-splitter-it";
import csvSplitterPt from "./csv-splitter-pt";
import csvSplitterRu from "./csv-splitter-ru";
import bulkQrEn from "./bulk-qr-generator-en";
import bulkQrHe from "./bulk-qr-generator-he";
import bulkQrEs from "./bulk-qr-generator-es";
import bulkQrFr from "./bulk-qr-generator-fr";
import bulkQrDe from "./bulk-qr-generator-de";
import bulkQrIt from "./bulk-qr-generator-it";
import bulkQrPt from "./bulk-qr-generator-pt";
import bulkQrRu from "./bulk-qr-generator-ru";
const contentByTool : Record<
  ToolContentId,
  Partial<Record<LanguageCode, ToolContent>>
> = {
  "compress-pdf": compressPdfByLanguage,
  "qr-code-generator": qrCodeGeneratorByLanguage,
  "annotate-pdf": annotatePdfByLanguage,
  "image-upscaler": imageUpscalerByLanguage,
  "heic-to-jpg": heicToJpgByLanguage,
  "remove-background": removeBackgroundByLanguage,
  "extract-pdf-pages": extractPdfPagesByLanguage,
  "repair-pdf": repairPdfByLanguage,
  "password-generator": passwordGeneratorByLanguage,
  "image-color-picker": imageColorPickerByLanguage,
  "merge-pdf": mergePdfByLanguage,
  "split-pdf": splitPdfByLanguage,
  "add-page-numbers": addPageNumbersByLanguage,
  "compare-pdf": comparePdfByLanguage,
  "organize-pdf": organizePdfByLanguage,
  "pdf-to-word": pdfToWordByLanguage,
  "pdf-to-excel": pdfToExcelByLanguage,
  "word-to-pdf": wordToPdfByLanguage,
  "images-to-pdf": imagesToPdfByLanguage,
  "pdf-to-images": pdfToImagesByLanguage,
  "extract-images-from-pdf": extractImagesFromPdfByLanguage,
  "edit-pdf": editPdfByLanguage,
  "flatten-pdf": flattenPdfByLanguage,
  "remove-blank-pages": removeBlankPagesByLanguage,
  "crop-pdf": cropPdfByLanguage,
  "sign-pdf": signPdfByLanguage,
  "protect-pdf": protectPdfByLanguage,
  "unlock-pdf": unlockPdfByLanguage,
  "ocr-pdf": {
    en: ocrPdfEn,
    he: ocrPdfHe,
    es: ocrPdfEs,
    fr: ocrPdfFr,
    de: ocrPdfDe,
    it: ocrPdfIt,
    pt: ocrPdfPt,
    ru: ocrPdfRu
  },
  "watermark-pdf": {
    en: watermarkPdfEn,
    he: watermarkPdfHe,
    es: watermarkPdfEs,
    fr: watermarkPdfFr,
    de: watermarkPdfDe,
    it: watermarkPdfIt,
    pt: watermarkPdfPt,
    ru: watermarkPdfRu
  },
  "fill-pdf-forms": {
    en: fillPdfFormsEn,
    he: fillPdfFormsHe,
    es: fillPdfFormsEs,
    fr: fillPdfFormsFr,
    de: fillPdfFormsDe,
    it: fillPdfFormsIt,
    pt: fillPdfFormsPt,
    ru: fillPdfFormsRu
  },
  "pdf-protection-lab": pdfProtectionLabByLanguage,
  "epub-to-pdf": {
    en: epubToPdfEn,
    he: epubToPdfHe,
    es: epubToPdfEs,
    fr: epubToPdfFr,
    de: epubToPdfDe,
    it: epubToPdfIt,
    pt: epubToPdfPt,
    ru: epubToPdfRu
  },
  "html-to-pdf": {
    en: htmlToPdfEn,
    he: htmlToPdfHe,
    es: htmlToPdfEs,
    fr: htmlToPdfFr,
    de: htmlToPdfDe,
    it: htmlToPdfIt,
    pt: htmlToPdfPt,
    ru: htmlToPdfRu
  },
  "compress-image": {
    en: compressImageEn,
    he: compressImageHe,
    es: compressImageEs,
    fr: compressImageFr,
    de: compressImageDe,
    it: compressImageIt,
    pt: compressImagePt,
    ru: compressImageRu
  },
  "favicon-generator": {
    en: faviconGeneratorEn,
    he: faviconGeneratorHe,
    es: faviconGeneratorEs,
    fr: faviconGeneratorFr,
    de: faviconGeneratorDe,
    it: faviconGeneratorIt,
    pt: faviconGeneratorPt,
    ru: faviconGeneratorRu
  },
  "psd-to-png": {
    en: psdToPngEn,
    he: psdToPngHe,
    es: psdToPngEs,
    fr: psdToPngFr,
    de: psdToPngDe,
    it: psdToPngIt,
    pt: psdToPngPt,
    ru: psdToPngRu
  },
  "svg-to-png": {
    en: svgToPngEn,
    he: svgToPngHe,
    es: svgToPngEs,
    fr: svgToPngFr,
    de: svgToPngDe,
    it: svgToPngIt,
    pt: svgToPngPt,
    ru: svgToPngRu
  },
  "png-to-ico": {
    en: pngToIcoEn,
    he: pngToIcoHe,
    es: pngToIcoEs,
    fr: pngToIcoFr,
    de: pngToIcoDe,
    it: pngToIcoIt,
    pt: pngToIcoPt,
    ru: pngToIcoRu
  },
  "resize-image": {
    en: resizeImageEn,
    he: resizeImageHe,
    es: resizeImageEs,
    fr: resizeImageFr,
    de: resizeImageDe,
    it: resizeImageIt,
    pt: resizeImagePt,
    ru: resizeImageRu
  },
  "convert-image": {
    en: convertImageEn,
    he: convertImageHe,
    es: convertImageEs,
    fr: convertImageFr,
    de: convertImageDe,
    it: convertImageIt,
    pt: convertImagePt,
    ru: convertImageRu
  },
  "crop-image": {
    en: cropImageEn,
    he: cropImageHe,
    es: cropImageEs,
    fr: cropImageFr,
    de: cropImageDe,
    it: cropImageIt,
    pt: cropImagePt,
    ru: cropImageRu
  },
  "rotate-image": {
    en: rotateImageEn,
    he: rotateImageHe,
    es: rotateImageEs,
    fr: rotateImageFr,
    de: rotateImageDe,
    it: rotateImageIt,
    pt: rotateImagePt,
    ru: rotateImageRu
  },
  "circle-crop": {
    en: circleCropEn,
    he: circleCropHe,
    es: circleCropEs,
    fr: circleCropFr,
    de: circleCropDe,
    it: circleCropIt,
    pt: circleCropPt,
    ru: circleCropRu
  },  "flip-image": {
    en: flipImageEn,
    he: flipImageHe,
    es: flipImageEs,
    fr: flipImageFr,
    de: flipImageDe,
    it: flipImageIt,
    pt: flipImagePt,
    ru: flipImageRu
  },
  "watermark-image": {
    en: watermarkImageEn,
    he: watermarkImageHe,
    es: watermarkImageEs,
    fr: watermarkImageFr,
    de: watermarkImageDe,
    it: watermarkImageIt,
    pt: watermarkImagePt,
    ru: watermarkImageRu
  },
  "remove-image-metadata": {
    en: removeImageMetadataEn,
    he: removeImageMetadataHe,
    es: removeImageMetadataEs,
    fr: removeImageMetadataFr,
    de: removeImageMetadataDe,
    it: removeImageMetadataIt,
    pt: removeImageMetadataPt,
    ru: removeImageMetadataRu
  },
  "image-to-text": {
    en: imageToTextEn,
    he: imageToTextHe,
    es: imageToTextEs,
    fr: imageToTextFr,
    de: imageToTextDe,
    it: imageToTextIt,
    pt: imageToTextPt,
    ru: imageToTextRu
  },
  "add-text-to-image": {
    en: addTextToImageEn,
    he: addTextToImageHe,
    es: addTextToImageEs,
    fr: addTextToImageFr,
    de: addTextToImageDe,
    it: addTextToImageIt,
    pt: addTextToImagePt,
    ru: addTextToImageRu
  },  "blur-redact-image": {
    en: blurRedactImageEn,
    he: blurRedactImageHe,
    es: blurRedactImageEs,
    fr: blurRedactImageFr,
    de: blurRedactImageDe,
    it: blurRedactImageIt,
    pt: blurRedactImagePt,
    ru: blurRedactImageRu
  },
  "image-collage": {
    en: imageCollageEn,
    he: imageCollageHe,
    es: imageCollageEs,
    fr: imageCollageFr,
    de: imageCollageDe,
    it: imageCollageIt,
    pt: imageCollagePt,
    ru: imageCollageRu
  },
  "photo-print": {
    en: photoPrintEn,
    he: photoPrintHe,
    es: photoPrintEs,
    fr: photoPrintFr,
    de: photoPrintDe,
    it: photoPrintIt,
    pt: photoPrintPt,
    ru: photoPrintRu
  },
  "mp4-to-mp3": {
    en: mp4ToMp3En,
    he: mp4ToMp3He,
    es: mp4ToMp3Es,
    fr: mp4ToMp3Fr,
    de: mp4ToMp3De,
    it: mp4ToMp3It,
    pt: mp4ToMp3Pt,
    ru: mp4ToMp3Ru
  },
  "mp4-to-gif": {
      en: mp4ToGifEn,
      he: mp4ToGifHe,
      es: mp4ToGifEs,
      fr: mp4ToGifFr,
      de: mp4ToGifDe,
      it: mp4ToGifIt,
      pt: mp4ToGifPt,
      ru: mp4ToGifRu,
  },
  "mov-to-mp4": {
    en: movToMp4En,
    he: movToMp4He,
    es: movToMp4Es,
    fr: movToMp4Fr,
    de: movToMp4De,
    it: movToMp4It,
    pt: movToMp4Pt,
    ru: movToMp4Ru
  },
  "m4a-to-mp3": {
    en: m4aToMp3En,
    he: m4aToMp3He,
    es: m4aToMp3Es,
    fr: m4aToMp3Fr,
    de: m4aToMp3De,
    it: m4aToMp3It,
    pt: m4aToMp3Pt,
    ru: m4aToMp3Ru
  },
  "wav-to-mp3": {
    en: wavToMp3En,
    he: wavToMp3He,
    es: wavToMp3Es,
    fr: wavToMp3Fr,
    de: wavToMp3De,
    it: wavToMp3It,
    pt: wavToMp3Pt,
    ru: wavToMp3Ru
  },
  "flac-to-mp3": {
    en: flacToMp3En,
    he: flacToMp3He,
    es: flacToMp3Es,
    fr: flacToMp3Fr,
    de: flacToMp3De,
    it: flacToMp3It,
    pt: flacToMp3Pt,
    ru: flacToMp3Ru
  },
  "excel-to-csv": {
    en: excelToCsvEn,
    he: excelToCsvHe,
    es: excelToCsvEs,
    fr: excelToCsvFr,
    de: excelToCsvDe,
    it: excelToCsvIt,
    pt: excelToCsvPt,
    ru: excelToCsvRu
  },
  "excel-to-pdf": {
    en: excelToPdfEn,
    he: excelToPdfHe,
    es: excelToPdfEs,
    fr: excelToPdfFr,
    de: excelToPdfDe,
    it: excelToPdfIt,
    pt: excelToPdfPt,
    ru: excelToPdfRu
  },
  "weight-converter": {
    en: weightConverterEn,
    he: weightConverterHe,
    es: weightConverterEs,
    fr: weightConverterFr,
    de: weightConverterDe,
    it: weightConverterIt,
    pt: weightConverterPt,
    ru: weightConverterRu
  },
  "length-converter": {
    en: lengthConverterEn,
    he: lengthConverterHe,
    es: lengthConverterEs,
    fr: lengthConverterFr,
    de: lengthConverterDe,
    it: lengthConverterIt,
    pt: lengthConverterPt,
    ru: lengthConverterRu
  },
  "volume-converter": {
    en: volumeConverterEn,
    he: volumeConverterHe,
    es: volumeConverterEs,
    fr: volumeConverterFr,
    de: volumeConverterDe,
    it: volumeConverterIt,
    pt: volumeConverterPt,
    ru: volumeConverterRu
  },
  "temperature-converter": {
    en: temperatureConverterEn,
    he: temperatureConverterHe,
    es: temperatureConverterEs,
    fr: temperatureConverterFr,
    de: temperatureConverterDe,
    it: temperatureConverterIt,
    pt: temperatureConverterPt,
    ru: temperatureConverterRu
  },
  "speed-converter": {
    en: speedConverterEn,
    he: speedConverterHe,
    es: speedConverterEs,
    fr: speedConverterFr,
    de: speedConverterDe,
    it: speedConverterIt,
    pt: speedConverterPt,
    ru: speedConverterRu
  },
  "area-converter": {
    en: areaConverterEn,
    he: areaConverterHe,
    es: areaConverterEs,
    fr: areaConverterFr,
    de: areaConverterDe,
    it: areaConverterIt,
    pt: areaConverterPt,
    ru: areaConverterRu
  },  "time-converter": {
    en: timeConverterEn,
    he: timeConverterHe,
    es: timeConverterEs,
    fr: timeConverterFr,
    de: timeConverterDe,
    it: timeConverterIt,
    pt: timeConverterPt,
    ru: timeConverterRu
  },
  "pressure-converter": {
    en: pressureConverterEn,
    he: pressureConverterHe,
    es: pressureConverterEs,
    fr: pressureConverterFr,
    de: pressureConverterDe,
    it: pressureConverterIt,
    pt: pressureConverterPt,
    ru: pressureConverterRu
  },  "data-storage-converter": {
    en: dataStorageConverterEn,
    he: dataStorageConverterHe,
    es: dataStorageConverterEs,
    fr: dataStorageConverterFr,
    de: dataStorageConverterDe,
    it: dataStorageConverterIt,
    pt: dataStorageConverterPt,
    ru: dataStorageConverterRu
  },
  "power-converter": {
    en: powerConverterEn,
    he: powerConverterHe,
    es: powerConverterEs,
    fr: powerConverterFr,
    de: powerConverterDe,
    it: powerConverterIt,
    pt: powerConverterPt,
    ru: powerConverterRu
  },
  "frequency-converter": {
    en: frequencyConverterEn,
    he: frequencyConverterHe,
    es: frequencyConverterEs,
    fr: frequencyConverterFr,
    de: frequencyConverterDe,
    it: frequencyConverterIt,
    pt: frequencyConverterPt,
    ru: frequencyConverterRu
  },  "energy-converter": {
    en: energyConverterEn,
    he: energyConverterHe,
    es: energyConverterEs,
    fr: energyConverterFr,
    de: energyConverterDe,
    it: energyConverterIt,
    pt: energyConverterPt,
    ru: energyConverterRu
  },  "torque-converter": {
    en: torqueConverterEn,
    he: torqueConverterHe,
    es: torqueConverterEs,
    fr: torqueConverterFr,
    de: torqueConverterDe,
    it: torqueConverterIt,
    pt: torqueConverterPt,
    ru: torqueConverterRu
  },
  "fuel-consumption-converter": {
    en: fuelConsumptionConverterEn,
    he: fuelConsumptionConverterHe,
    es: fuelConsumptionConverterEs,
    fr: fuelConsumptionConverterFr,
    de: fuelConsumptionConverterDe,
    it: fuelConsumptionConverterIt,
    pt: fuelConsumptionConverterPt,
    ru: fuelConsumptionConverterRu
  },  "angle-converter": {
    en: angleConverterEn,
    he: angleConverterHe,
    es: angleConverterEs,
    fr: angleConverterFr,
    de: angleConverterDe,
    it: angleConverterIt,
    pt: angleConverterPt,
    ru: angleConverterRu
  },
  "sticky-notes": {
    en: stickyNotesEn,
    he: stickyNotesHe,
    es: stickyNotesEs,
    fr: stickyNotesFr,
    de: stickyNotesDe,
    it: stickyNotesIt,
    pt: stickyNotesPt,
    ru: stickyNotesRu
  },
  "word-counter": {
    en: wordCounterEn,
    he: wordCounterHe,
    es: wordCounterEs,
    fr: wordCounterFr,
    de: wordCounterDe,
    it: wordCounterIt,
    pt: wordCounterPt,
    ru: wordCounterRu
  },
  "text-case-converter": {
    en: textCaseConverterEn,
    he: textCaseConverterHe,
    es: textCaseConverterEs,
    fr: textCaseConverterFr,
    de: textCaseConverterDe,
    it: textCaseConverterIt,
    pt: textCaseConverterPt,
    ru: textCaseConverterRu
  },
  "find-replace-text": {
    en: findReplaceTextEn,
    he: findReplaceTextHe,
    es: findReplaceTextEs,
    fr: findReplaceTextFr,
    de: findReplaceTextDe,
    it: findReplaceTextIt,
    pt: findReplaceTextPt,
    ru: findReplaceTextRu
  },
  "json-formatter": {
    en: jsonFormatterEn,
    he: jsonFormatterHe,
    es: jsonFormatterEs,
    fr: jsonFormatterFr,
    de: jsonFormatterDe,
    it: jsonFormatterIt,
    pt: jsonFormatterPt,
    ru: jsonFormatterRu
  },
  "remove-duplicate-lines": {
    en: removeDuplicateLinesEn,
    he: removeDuplicateLinesHe,
    es: removeDuplicateLinesEs,
    fr: removeDuplicateLinesFr,
    de: removeDuplicateLinesDe,
    it: removeDuplicateLinesIt,
    pt: removeDuplicateLinesPt,
    ru: removeDuplicateLinesRu
  },
  "markdown-editor": {
    en: markdownEditorEn,
    he: markdownEditorHe,
    es: markdownEditorEs,
    fr: markdownEditorFr,
    de: markdownEditorDe,
    it: markdownEditorIt,
    pt: markdownEditorPt,
    ru: markdownEditorRu
  },
  "text-diff-checker": {
    en: textDiffCheckerEn,
    he: textDiffCheckerHe,
    es: textDiffCheckerEs,
    fr: textDiffCheckerFr,
    de: textDiffCheckerDe,
    it: textDiffCheckerIt,
    pt: textDiffCheckerPt,
    ru: textDiffCheckerRu
  },
  "csv-splitter": {
    en: csvSplitterEn,
    he: csvSplitterHe,
    es: csvSplitterEs,
    fr: csvSplitterFr,
    de: csvSplitterDe,
    it: csvSplitterIt,
    pt: csvSplitterPt,
    ru: csvSplitterRu
  },  "compare-folders": {
    en: compareFoldersEn,
    he: compareFoldersHe,
    es: compareFoldersEs,
    fr: compareFoldersFr,
    de: compareFoldersDe,
    it: compareFoldersIt,
    pt: compareFoldersPt,
    ru: compareFoldersRu
  },
  "bulk-qr-generator": {
    en: bulkQrEn,
    he: bulkQrHe,
    es: bulkQrEs,
    fr: bulkQrFr,
    de: bulkQrDe,
    it: bulkQrIt,
    pt: bulkQrPt,
    ru: bulkQrRu
  },};

export function getToolContent(
  language: LanguageCode,
  toolId: ToolContentId
): ToolContent {
  const localized = contentByTool[toolId];

  return localized[language] ?? localized.en!;
}

export type { ToolContent, ToolContentSection, ToolContentId } from "./types";