
"use client";

import Link from "next/link";

import useLocalization from "@/features/localization/useLocalization";
import type {
  LegalContentBlock,
  LegalInlineContent,
  LegalPageKey,
} from "@/features/localization/types/legal-content";

import { legalContent as en } from "@/features/localization/legal-content/en";
import { legalContent as he } from "@/features/localization/legal-content/he";
import { legalContent as es } from "@/features/localization/legal-content/es";
import { legalContent as fr } from "@/features/localization/legal-content/fr";
import { legalContent as de } from "@/features/localization/legal-content/de";
import { legalContent as it } from "@/features/localization/legal-content/it";
import { legalContent as pt } from "@/features/localization/legal-content/pt";
import { legalContent as ru } from "@/features/localization/legal-content/ru";

const contentByLanguage = {
  en,
  he,
  es,
  fr,
  de,
  it,
  pt,
  ru,
};

function renderInlineContent(
  content: LegalInlineContent[],
  keyPrefix: string
) {
  return content.map((item, index) => {
    if (typeof item === "string") {
      return <span key={`${keyPrefix}-${index}`}>{item}</span>;
    }

    return (
      <Link key={`${keyPrefix}-${index}`} href={item.href}>
        {item.label}
      </Link>
    );
  });
}

function renderBlocks(blocks: LegalContentBlock[], keyPrefix: string) {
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
          <section key={key}>
            <h2>{block.heading}</h2>
            {renderBlocks(block.blocks, key)}
          </section>
        );

      case "subsection":
        return (
          <div key={key}>
            <h3>{block.heading}</h3>
            {renderBlocks(block.blocks, key)}
          </div>
        );

      case "updated":
        return (
          <p key={key} className="legal-updated">
            {block.label} {block.date}
          </p>
        );

      default:
        return null;
    }
  });
}

type LocalizedLegalPageProps = {
  page: LegalPageKey;
};

export default function LocalizedLegalPage({
  page,
}: LocalizedLegalPageProps) {
  const { language } = useLocalization();

  const localizedPage =
    contentByLanguage[language][page] ?? en[page];

  if (!localizedPage) {
    return null;
  }

  return (
    <main className="ff-home-page">
      <section className="ff-home-panel">
        <header className="taxonomy-archive-heading">
          <h1 className="ff-home-heading taxonomy-archive-title">
            {localizedPage.title}
          </h1>

          {localizedPage.intro ? (
            <p className="taxonomy-archive-description">
              {localizedPage.intro}
            </p>
          ) : null}
        </header>

        <div className="legal-body">
          {renderBlocks(localizedPage.blocks, page)}
        </div>
      </section>
    </main>
  );
}
