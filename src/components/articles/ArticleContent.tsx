"use client";

import Link from "next/link";
import Image from "next/image";
import { articleImageBySlug } from "./article-images";

import useLocalization from "@/features/localization/useLocalization";
import { getArticleContent } from "@/features/localization/article-content";
import type {
  ArticleBlock,
  ArticleInlineContent,
  ArticleSlug,
} from "@/features/localization/article-content/types";

type ArticleContentProps = {
  slug: ArticleSlug;
};

function renderInlineContent(
  content: ArticleInlineContent[],
  keyPrefix: string
) {
  return content.map((item, index) => {
    const key = `${keyPrefix}-${index}`;

    if (typeof item === "string") {
      return <span key={key}>{item}</span>;
    }

    return (
      <Link key={key} href={item.href}>
        {item.label}
      </Link>
    );
  });
}

function renderBlocks(blocks: ArticleBlock[], keyPrefix: string) {
  return blocks.map((block, index) => {
    const key = `${keyPrefix}-${index}`;

    switch (block.type) {
      case "paragraph":
        return (
          <p key={key}>
            {renderInlineContent(block.content, key)}
          </p>
        );

      case "list":
        return (
          <ul key={key}>
            {block.items.map((item, itemIndex) => (
              <li key={`${key}-${itemIndex}`}>
                {renderInlineContent(item, `${key}-${itemIndex}`)}
              </li>
            ))}
          </ul>
        );

      case "section":
        return (
          <section key={key} className="ff-article-section">
            <h2>{block.heading}</h2>
            {renderBlocks(block.blocks, key)}
          </section>
        );

      case "callout":
        return (
          <aside key={key} className="ff-article-callout">
            <h3>{block.title}</h3>
            <p>{renderInlineContent(block.content, key)}</p>
          </aside>
        );

      default:
        return null;
    }
  });
}

export default function ArticleContent({ slug }: ArticleContentProps) {
  const { language, direction } = useLocalization();
  const article = getArticleContent(language, slug);

  if (!article) {
    return null;
  }

  return (
    <main className="ff-home-page" dir={direction}>
      <article className="ff-home-panel ff-article">
        <header className="ff-article-header">
          <h1 className="ff-home-heading">
            {article.title}
          </h1>

          <p className="ff-article-description">
            {article.description}
          </p>

          <div className="ff-article-hero-image">
            <Image
              src={articleImageBySlug[slug]}
              alt={article.title}
              width={1344}
              height={756}
              sizes="(max-width: 960px) 100vw, 900px"
              unoptimized
              preload
            />
          </div>

          <p className="ff-article-reading-time">
            {article.readingTime}
          </p>

          <p className="ff-article-intro">
            {article.intro}
          </p>
        </header>

        <div className="ff-article-body">
          {renderBlocks(article.blocks, slug)}
        </div>

        <section className="ff-article-faq">
          <h2>{article.faqTitle}</h2>

          {article.faq.map((item, index) => (
            <details
              key={`${slug}-faq-${index}`}
              className="ff-article-faq-item"
            >
              <summary>{item.question}</summary>
              <div className="ff-article-faq-answer">
                {renderInlineContent(
                  item.answer,
                  `${slug}-faq-answer-${index}`
                )}
              </div>
            </details>
          ))}
        </section>

        <aside className="ff-article-related-tool">
          <Link href={article.relatedTool.href}>
            {article.relatedTool.label}
          </Link>
        </aside>
      </article>
    </main>
  );
}