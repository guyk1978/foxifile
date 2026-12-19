import type { LanguageCode } from "../types/localization";

import type {
  ArticleContent,
  ArticleContentDictionary,
  ArticleMetadata,
  ArticleSlug,
} from "./types";

import articleContentEn from "./en";
import annotatePdfArticle from "./annotate-pdf-en";
import imageUpscalerArticleEn from "./image-upscaler-en";
import articleContentHe from "./he";
import annotatePdfArticleHe from "./annotate-pdf-he";
import imageUpscalerArticleHe from "./image-upscaler-he";
import articleContentEs from "./es";
import annotatePdfArticleEs from "./annotate-pdf-es";
import imageUpscalerArticleEs from "./image-upscaler-es";
import articleContentFr from "./fr";
import annotatePdfArticleFr from "./annotate-pdf-fr";
import imageUpscalerArticleFr from "./image-upscaler-fr";
import articleContentDe from "./de";
import annotatePdfArticleDe from "./annotate-pdf-de";
import imageUpscalerArticleDe from "./image-upscaler-de";
import articleContentIt from "./it";
import annotatePdfArticleIt from "./annotate-pdf-it";
import imageUpscalerArticleIt from "./image-upscaler-it";
import articleContentPt from "./pt";
import annotatePdfArticlePt from "./annotate-pdf-pt";
import imageUpscalerArticlePt from "./image-upscaler-pt";
import articleContentRu from "./ru";
import annotatePdfArticleRu from "./annotate-pdf-ru";
import imageUpscalerArticleRu from "./image-upscaler-ru";
import heicToJpgArticleEn from "./heic-to-jpg-en";
import heicToJpgArticleHe from "./heic-to-jpg-he";
import heicToJpgArticleEs from "./heic-to-jpg-es";
import heicToJpgArticleFr from "./heic-to-jpg-fr";
import heicToJpgArticleDe from "./heic-to-jpg-de";
import heicToJpgArticleIt from "./heic-to-jpg-it";
import heicToJpgArticlePt from "./heic-to-jpg-pt";
import heicToJpgArticleRu from "./heic-to-jpg-ru";
import compressPdfArticleEn from "./compress-pdf-en";
import compressPdfArticleHe from "./compress-pdf-he";
import compressPdfArticleEs from "./compress-pdf-es";
import compressPdfArticleFr from "./compress-pdf-fr";
import compressPdfArticleDe from "./compress-pdf-de";
import compressPdfArticleIt from "./compress-pdf-it";
import compressPdfArticlePt from "./compress-pdf-pt";
import compressPdfArticleRu from "./compress-pdf-ru";
import removeBackgroundArticleEn from "./remove-background-en";
import removeBackgroundArticleHe from "./remove-background-he";
import removeBackgroundArticleEs from "./remove-background-es";
import removeBackgroundArticleFr from "./remove-background-fr";
import removeBackgroundArticleDe from "./remove-background-de";
import removeBackgroundArticleIt from "./remove-background-it";
import removeBackgroundArticlePt from "./remove-background-pt";
import removeBackgroundArticleRu from "./remove-background-ru";
import repairPdfArticleEn from "./repair-pdf-en";
import extractPdfPagesArticleEn from "./extract-pdf-pages-en";
import repairPdfArticleHe from "./repair-pdf-he";
import extractPdfPagesArticleHe from "./extract-pdf-pages-he";
import repairPdfArticleEs from "./repair-pdf-es";
import extractPdfPagesArticleEs from "./extract-pdf-pages-es";
import repairPdfArticleFr from "./repair-pdf-fr";
import extractPdfPagesArticleFr from "./extract-pdf-pages-fr";
import repairPdfArticleDe from "./repair-pdf-de";
import extractPdfPagesArticleDe from "./extract-pdf-pages-de";
import repairPdfArticleIt from "./repair-pdf-it";
import extractPdfPagesArticleIt from "./extract-pdf-pages-it";
import repairPdfArticlePt from "./repair-pdf-pt";
import extractPdfPagesArticlePt from "./extract-pdf-pages-pt";
import repairPdfArticleRu from "./repair-pdf-ru";
import extractPdfPagesArticleRu from "./extract-pdf-pages-ru";
import passwordGeneratorArticleEn from "./password-generator-en";
import passwordGeneratorArticleHe from "./password-generator-he";
import passwordGeneratorArticleEs from "./password-generator-es";
import passwordGeneratorArticleFr from "./password-generator-fr";
import passwordGeneratorArticleDe from "./password-generator-de";
import passwordGeneratorArticleIt from "./password-generator-it";
import passwordGeneratorArticlePt from "./password-generator-pt";
import passwordGeneratorArticleRu from "./password-generator-ru";
import imageColorPickerArticleEn from "./image-color-picker-en";
import imageColorPickerArticleHe from "./image-color-picker-he";
import imageColorPickerArticleEs from "./image-color-picker-es";
import imageColorPickerArticleFr from "./image-color-picker-fr";
import imageColorPickerArticleDe from "./image-color-picker-de";
import imageColorPickerArticleIt from "./image-color-picker-it";
import imageColorPickerArticlePt from "./image-color-picker-pt";
import imageColorPickerArticleRu from "./image-color-picker-ru";

export const articleContentByLanguage: Record<
  LanguageCode,
  ArticleContentDictionary
> = {
  en: { ...articleContentEn, "how-to-annotate-pdf": annotatePdfArticle, "how-to-upscale-an-image": imageUpscalerArticleEn, "convert-heic-to-jpg": heicToJpgArticleEn, "compress-pdf-without-uploading": compressPdfArticleEn, "remove-image-background-online": removeBackgroundArticleEn, "extract-pdf-pages-online": extractPdfPagesArticleEn, "repair-pdf-without-uploading": repairPdfArticleEn, "password-generator-without-uploading": passwordGeneratorArticleEn, "pick-colors-from-image-online": imageColorPickerArticleEn },
  he: { ...articleContentHe, "how-to-annotate-pdf": annotatePdfArticleHe, "how-to-upscale-an-image": imageUpscalerArticleHe, "convert-heic-to-jpg": heicToJpgArticleHe, "compress-pdf-without-uploading": compressPdfArticleHe, "remove-image-background-online": removeBackgroundArticleHe, "extract-pdf-pages-online": extractPdfPagesArticleHe, "repair-pdf-without-uploading": repairPdfArticleHe, "password-generator-without-uploading": passwordGeneratorArticleHe, "pick-colors-from-image-online": imageColorPickerArticleHe },
  es: { ...articleContentEs, "how-to-annotate-pdf": annotatePdfArticleEs, "how-to-upscale-an-image": imageUpscalerArticleEs, "convert-heic-to-jpg": heicToJpgArticleEs, "compress-pdf-without-uploading": compressPdfArticleEs, "remove-image-background-online": removeBackgroundArticleEs, "extract-pdf-pages-online": extractPdfPagesArticleEs, "repair-pdf-without-uploading": repairPdfArticleEs, "password-generator-without-uploading": passwordGeneratorArticleEs, "pick-colors-from-image-online": imageColorPickerArticleEs },
  fr: { ...articleContentFr, "how-to-annotate-pdf": annotatePdfArticleFr, "how-to-upscale-an-image": imageUpscalerArticleFr, "convert-heic-to-jpg": heicToJpgArticleFr, "compress-pdf-without-uploading": compressPdfArticleFr, "remove-image-background-online": removeBackgroundArticleFr, "extract-pdf-pages-online": extractPdfPagesArticleFr, "repair-pdf-without-uploading": repairPdfArticleFr, "password-generator-without-uploading": passwordGeneratorArticleFr, "pick-colors-from-image-online": imageColorPickerArticleFr },
  de: { ...articleContentDe, "how-to-annotate-pdf": annotatePdfArticleDe, "how-to-upscale-an-image": imageUpscalerArticleDe, "convert-heic-to-jpg": heicToJpgArticleDe, "compress-pdf-without-uploading": compressPdfArticleDe, "remove-image-background-online": removeBackgroundArticleDe, "extract-pdf-pages-online": extractPdfPagesArticleDe, "repair-pdf-without-uploading": repairPdfArticleDe, "password-generator-without-uploading": passwordGeneratorArticleDe, "pick-colors-from-image-online": imageColorPickerArticleDe },
  it: { ...articleContentIt, "how-to-annotate-pdf": annotatePdfArticleIt, "how-to-upscale-an-image": imageUpscalerArticleIt, "convert-heic-to-jpg": heicToJpgArticleIt, "compress-pdf-without-uploading": compressPdfArticleIt, "remove-image-background-online": removeBackgroundArticleIt, "extract-pdf-pages-online": extractPdfPagesArticleIt, "repair-pdf-without-uploading": repairPdfArticleIt, "password-generator-without-uploading": passwordGeneratorArticleIt, "pick-colors-from-image-online": imageColorPickerArticleIt },
  pt: { ...articleContentPt, "how-to-annotate-pdf": annotatePdfArticlePt, "how-to-upscale-an-image": imageUpscalerArticlePt, "convert-heic-to-jpg": heicToJpgArticlePt, "compress-pdf-without-uploading": compressPdfArticlePt, "remove-image-background-online": removeBackgroundArticlePt, "extract-pdf-pages-online": extractPdfPagesArticlePt, "repair-pdf-without-uploading": repairPdfArticlePt, "password-generator-without-uploading": passwordGeneratorArticlePt, "pick-colors-from-image-online": imageColorPickerArticlePt },
  ru: { ...articleContentRu, "how-to-annotate-pdf": annotatePdfArticleRu, "how-to-upscale-an-image": imageUpscalerArticleRu, "convert-heic-to-jpg": heicToJpgArticleRu, "compress-pdf-without-uploading": compressPdfArticleRu, "remove-image-background-online": removeBackgroundArticleRu, "extract-pdf-pages-online": extractPdfPagesArticleRu, "repair-pdf-without-uploading": repairPdfArticleRu, "password-generator-without-uploading": passwordGeneratorArticleRu, "pick-colors-from-image-online": imageColorPickerArticleRu },
};

export const articleMetadata: ArticleMetadata[] = [
  {
    slug: "wifi-qr-code-not-working",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-18",
    category: "Troubleshooting",
    featured: true,
  },
  {
    slug: "how-to-annotate-pdf",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-18",
    category: "PDF Tools",
    featured: false,
  },
  {
    slug: "how-to-upscale-an-image",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-18",
    category: "Image Tools",
    featured: false,
  },
  {
    slug: "convert-heic-to-jpg",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-18",
    category: "Image Tools",
    featured: false,
  },
  {
    slug: "compress-pdf-without-uploading",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-19",
    category: "PDF Tools",
    featured: false,
  },
  {
    slug: "remove-image-background-online",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-19",
    category: "Image Tools",
    featured: false,
  },
  {
    slug: "extract-pdf-pages-online",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-19",
    category: "PDF Tools",
    featured: false,
  },
  {
    slug: "repair-pdf-without-uploading",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-19",
    category: "PDF Tools",
    featured: false,
  },
  {
    slug: "password-generator-without-uploading",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-19",
    category: "Productivity",
    featured: false,
  },  {
    slug: "pick-colors-from-image-online",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-19",
    category: "Image Tools",
    featured: false,
  },
];

export function getArticleContent(
  language: LanguageCode,
  slug: ArticleSlug
): ArticleContent | undefined {
  return (
    articleContentByLanguage[language][slug] ??
    articleContentByLanguage.en[slug]
  );
}

export function getArticleMetadata(
  slug: ArticleSlug
): ArticleMetadata | undefined {
  return articleMetadata.find((article) => article.slug === slug);
}