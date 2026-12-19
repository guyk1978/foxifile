export type ArticleSlug = "wifi-qr-code-not-working" | "how-to-annotate-pdf" | "how-to-upscale-an-image" | "convert-heic-to-jpg" | "compress-pdf-without-uploading" | "remove-image-background-online" | "extract-pdf-pages-online" | "repair-pdf-without-uploading" | "password-generator-without-uploading" | "pick-colors-from-image-online";

export type ArticleInlineContent =
  | string
  | {
      type: "link";
      label: string;
      href: string;
    };

export type ArticleBlock =
  | {
      type: "paragraph";
      content: ArticleInlineContent[];
    }
  | {
      type: "list";
      items: ArticleInlineContent[][];
    }
  | {
      type: "section";
      heading: string;
      blocks: ArticleBlock[];
    }
  | {
      type: "callout";
      title: string;
      content: ArticleInlineContent[];
    };

export type ArticleFaqItem = {
  question: string;
  answer: ArticleInlineContent[];
};

export type ArticleContent = {
  title: string;
  description: string;
  intro: string;
  readingTime: string;
  blocks: ArticleBlock[];
  faqTitle: string;
  faq: ArticleFaqItem[];
  relatedTool: {
    label: string;
    href: string;
  };
};

export type ArticleContentDictionary = Partial<
  Record<ArticleSlug, ArticleContent>
>;

export type ArticleMetadata = {
  slug: ArticleSlug;
  publishedAt: string;
  updatedAt: string;
  category: string;
  featured: boolean;
};