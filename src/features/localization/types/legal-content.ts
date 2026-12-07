
export type LegalPageKey =
  | "about"
  | "contact"
  | "privacy"
  | "cookies"
  | "terms"
  | "disclaimer";

export type LegalInlineContent =
  | string
  | {
      type: "link";
      label: string;
      href: string;
    };

export type LegalContentBlock =
  | {
      type: "paragraph";
      content: LegalInlineContent[];
    }
  | {
      type: "list";
      items: LegalInlineContent[][];
    }
  | {
      type: "section";
      heading: string;
      blocks: LegalContentBlock[];
    }
  | {
      type: "subsection";
      heading: string;
      blocks: LegalContentBlock[];
    }
  | {
      type: "updated";
      label: string;
      date: string;
    };

export type LegalPageContent = {
  title: string;
  intro: string;
  blocks: LegalContentBlock[];
};

export type LegalContentDictionary = Partial<
  Record<LegalPageKey, LegalPageContent>
>;
