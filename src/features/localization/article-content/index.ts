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

export const articleContentByLanguage: Record<
  LanguageCode,
  ArticleContentDictionary
> = {
  en: { ...articleContentEn, "how-to-annotate-pdf": annotatePdfArticle, "how-to-upscale-an-image": imageUpscalerArticleEn, "convert-heic-to-jpg": heicToJpgArticleEn },
  he: { ...articleContentHe, "how-to-annotate-pdf": annotatePdfArticleHe, "how-to-upscale-an-image": imageUpscalerArticleHe, "convert-heic-to-jpg": heicToJpgArticleHe },
  es: { ...articleContentEs, "how-to-annotate-pdf": annotatePdfArticleEs, "how-to-upscale-an-image": imageUpscalerArticleEs, "convert-heic-to-jpg": heicToJpgArticleEs },
  fr: { ...articleContentFr, "how-to-annotate-pdf": annotatePdfArticleFr, "how-to-upscale-an-image": imageUpscalerArticleFr, "convert-heic-to-jpg": heicToJpgArticleFr },
  de: { ...articleContentDe, "how-to-annotate-pdf": annotatePdfArticleDe, "how-to-upscale-an-image": imageUpscalerArticleDe, "convert-heic-to-jpg": heicToJpgArticleDe },
  it: { ...articleContentIt, "how-to-annotate-pdf": annotatePdfArticleIt, "how-to-upscale-an-image": imageUpscalerArticleIt, "convert-heic-to-jpg": heicToJpgArticleIt },
  pt: { ...articleContentPt, "how-to-annotate-pdf": annotatePdfArticlePt, "how-to-upscale-an-image": imageUpscalerArticlePt, "convert-heic-to-jpg": heicToJpgArticlePt },
  ru: { ...articleContentRu, "how-to-annotate-pdf": annotatePdfArticleRu, "how-to-upscale-an-image": imageUpscalerArticleRu, "convert-heic-to-jpg": heicToJpgArticleRu },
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