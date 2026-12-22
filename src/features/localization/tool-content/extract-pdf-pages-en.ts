import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Extract PDF Pages Online",
  intro: "Select the pages you need from a PDF and create a new document containing only those pages. Export your selection as one PDF or as separate PDF files in a ZIP archive.",
  sections: [
    {
      heading: "What Does Extract PDF Pages Do?",
      paragraphs: [
        "This tool lets you select specific pages from a PDF and create new PDF files from your selection. You can keep only the pages you need without changing the original document.",
        "All pages are selected by default, and you can change the selection individually or by entering page numbers and ranges."
      ]
    },
    {
      heading: "Who Is This Tool For?",
      paragraphs: [
        "It is useful whenever you need only part of a PDF document rather than the complete file."
      ],
      bullets: [
        "Students collecting selected pages from study materials.",
        "Professionals preparing specific sections of reports or documents.",
        "Anyone who needs to separate, share, or organize selected PDF pages."
      ]
    },
    {
      heading: "How to Extract PDF Pages",
      paragraphs: [
        "Add a PDF, choose the pages you want to keep, and select how you want the results to be saved."
      ],
      bullets: [
        "Select or deselect individual pages in the page-number grid.",
        "Use Select All or Deselect All to change the selection quickly.",
        "Enter page numbers or ranges, such as 1, 3, 5-8, 12.",
        "Choose one combined PDF or separate PDF files packaged in a ZIP archive.",
        "Download the generated file or archive."
      ]
    },
    {
      heading: "Supported Files and Export Options",
      paragraphs: [
        "The tool accepts one PDF document at a time. You can select individual pages or ascending page ranges within that document.",
        "Export your selection as one PDF containing all selected pages, or create one PDF per selected page and download them together in a ZIP archive. Selected pages are arranged in their original ascending order."
      ]
    },
    {
      heading: "Your Privacy Comes First",
      paragraphs: [
        "The PDF is read and processed locally in your browser. Your document is not uploaded to the FoxiFile server for page extraction.",
        "The tool creates new output files and leaves your original PDF unchanged. Download the results to save them on your device."
      ]
    }
  ],
  articleLink: {
    label: "Learn more about extracting pages from a PDF",
    href: "/articles/extract-pdf-pages-online/"
  }
};

export default content;