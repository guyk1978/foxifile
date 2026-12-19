"use client";

import Link from "next/link";
import Image from "next/image";
import { articleImageBySlug } from "./article-images";

import useLocalization from "@/features/localization/useLocalization";
import type { LanguageCode } from "@/features/localization/types/localization";
import { getArticleContent } from "@/features/localization/article-content";

const archiveLabels: Record<
  LanguageCode,
  { title: string; description: string }
> = {
  en: {
    title: "Articles",
    description: "Practical guides, helpful explanations, and troubleshooting tips.",
  },
  he: {
    title: "מאמרים",
    description: "מדריכים שימושיים, הסברים ברורים וטיפים לפתרון בעיות.",
  },
  es: {
    title: "Artículos",
    description: "Guías prácticas, explicaciones útiles y consejos para resolver problemas.",
  },
  fr: {
    title: "Articles",
    description: "Des guides pratiques, des explications utiles et des conseils de dépannage.",
  },
  de: {
    title: "Artikel",
    description: "Praktische Anleitungen, hilfreiche Erklärungen und Tipps zur Fehlerbehebung.",
  },
  it: {
    title: "Articoli",
    description: "Guide pratiche, spiegazioni utili e consigli per risolvere i problemi.",
  },
  pt: {
    title: "Artigos",
    description: "Guias práticos, explicações úteis e dicas para solucionar problemas.",
  },
  ru: {
    title: "Статьи",
    description: "Практические руководства, полезные объяснения и советы по устранению неполадок.",
  },
};

const articleSlugs = ["wifi-qr-code-not-working", "how-to-annotate-pdf", "how-to-upscale-an-image", "convert-heic-to-jpg", "compress-pdf-without-uploading", "remove-image-background-online", "extract-pdf-pages-online", "repair-pdf-without-uploading", "password-generator-without-uploading", "pick-colors-from-image-online"] as const;

export default function ArticlesArchive() {
  const { language, direction } = useLocalization();
  const labels = archiveLabels[language];
  const articles = articleSlugs.flatMap((slug) => {
    const content = getArticleContent(language, slug);
    return content ? [{ slug, content }] : [];
  });

  if (articles.length === 0) {
    return null;
  }

  return (
    <main className="ff-home-page" dir={direction}>
      <section className="ff-home-panel ff-articles-archive">
        <header className="taxonomy-archive-heading">
          <h1 className="ff-home-heading taxonomy-archive-title">
            {labels.title}
          </h1>

          <p className="taxonomy-archive-description">
            {labels.description}
          </p>
        </header>

        <div className="ff-article-list">
          {articles.map(({ slug, content }) => (
            <article className="ff-article-card" key={slug}>
              <div className="ff-article-card-image">
              <Image
                src={articleImageBySlug[slug]}
                alt={content.title}
                width={1344}
                height={756}
                sizes="(max-width: 720px) 100vw, 50vw"
                unoptimized
              />
            </div>
              <h2>
                <Link href={`/articles/${slug}/`}>
                  {content.title}
                </Link>
              </h2>

              <p>{content.description}</p>

              <div className="ff-article-card-meta">
                <p className="ff-article-reading-time">
                  {content.readingTime}
                </p>
              </div>

              <div className="ff-article-card-footer">
                <Link
                className="ff-article-card-link"
                href={`/articles/${slug}/`}
              >
                {content.title}
              </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}