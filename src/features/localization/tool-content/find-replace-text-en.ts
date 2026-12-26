import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Find & Replace Text",
  intro: "Find specific text in your content and replace every matching occurrence in one step. The original text stays unchanged while the updated version is shown separately.",
  sections: [
    {
      heading: "How to find and replace text",
      bullets: [
        "Paste or type your content into the Original Text field.",
        "Enter the text you want to find and the replacement text.",
        "Choose whether to match letter case or find whole words only.",
        "Review the live match count, then select Replace All.",
        "Copy the result when you are ready."
      ]
    },
    {
      heading: "Search options",
      bullets: [
        "Match case distinguishes uppercase and lowercase letters.",
        "Whole words only avoids matching the search text inside longer words.",
        "Leave the replacement field empty to delete matching text.",
        "The tool performs regular text searches, not regular-expression searches."
      ]
    },
    {
      heading: "Private text processing",
      paragraphs: [
        "Your text is processed locally in your browser. It is not uploaded to a server.",
        "The result is calculated from the original text, so you can change your search or replacement settings without modifying your source."
      ]
    }
  ]
};

export default content;
