import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Remove Blank Pages from PDF",
  intro: "Scan a PDF for likely blank pages, review the results, and remove the pages you do not need. Download a new PDF containing the remaining pages.",
  sections: [
    {
      heading: "What Does Remove Blank Pages Do?",
      paragraphs: [
        "This tool scans the pages of a PDF and estimates how much visible content each page contains. It identifies pages that appear blank, highlights pages that may contain only a small amount of content, and lets you remove selected pages from a new PDF.",
        "The original file is not changed. The tool creates a separate PDF containing the pages you choose to keep."
      ]
    },
    {
      heading: "Who Is This Tool For?",
      paragraphs: [
        "It is useful when a PDF contains unwanted empty pages, for example after scanning, combining documents, or exporting files."
      ],
      bullets: [
        "Students cleaning up scanned notes and study materials.",
        "Professionals preparing reports and documents for sharing.",
        "Anyone who wants to remove empty pages before printing or archiving a PDF."
      ]
    },
    {
      heading: "How to Remove Blank Pages",
      paragraphs: [
        "Upload a PDF and wait for the page scan to finish. Choose automatic selection or review the pages yourself before creating the cleaned document."
      ],
      bullets: [
        "In Automatic mode, pages identified as blank are selected for removal.",
        "In Review mode, inspect the page thumbnails and select or deselect pages individually.",
        "Use Select All or Deselect All to update the selection quickly in Review mode.",
        "Open a page preview to inspect it at a larger size, adjust the zoom, and move between pages.",
        "Check the selected pages and make sure at least one page will remain.",
        "Select Remove and Download to create the cleaned PDF. You can download the result again if needed."
      ]
    },
    {
      heading: "Detection and Supported Files",
      paragraphs: [
        "The tool accepts one PDF file at a time. It analyzes rendered page images to estimate how much non-white content each page contains. Pages are classified as blank, suspicious, or containing content.",
        "Automatic selection targets pages classified as blank. Pages classified as suspicious are not automatically selected, so review them carefully. Detection is based on visual content and is not guaranteed to identify every blank page or recognize every faint mark, light-colored element, or unusual page design correctly.",
        "The output is a new PDF made from the pages you keep, in their original order. The tool removes pages; it does not rewrite the visible content of the retained pages."
      ]
    },
    {
      heading: "Your Privacy Comes First",
      paragraphs: [
        "Your PDF is read, scanned, and processed locally in your browser. Your document is not uploaded to the FoxiFile server for blank-page detection or removal.",
        "The original PDF remains unchanged. Download the newly created PDF to save it on your device."
      ]
    }
  ]
};

export default content;