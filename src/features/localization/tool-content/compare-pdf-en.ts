import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Compare PDF Documents",
  intro: "Compare two versions of a PDF to identify text that was added, removed, or left unchanged. FoxiFile checks extracted text page by page and presents the differences in a clear report.",
  sections: [
    {
      heading: "What does Compare PDF do?",
      paragraphs: [
        "The tool reads text from an original PDF and an updated PDF, then compares corresponding pages and lines. The results show added lines, removed lines, and the pages where changes were found."
      ]
    },
    {
      heading: "Who is it for?",
      paragraphs: [
        "Use it to review revised contracts, reports, manuals, proposals, and other text-based PDF documents. It helps identify wording changes between an earlier version and a newer one."
      ]
    },
    {
      heading: "How to compare two PDFs",
      bullets: [
        "Upload the original PDF in the first file area.",
        "Upload the updated PDF in the second file area.",
        "Select Compare PDF and wait while the text is extracted and compared.",
        "Review the summary and the page-by-page list of added and removed lines."
      ]
    },
    {
      heading: "Supported files and limitations",
      bullets: [
        "Both files must be PDF documents.",
        "Each file can be up to 100 MB and 250 pages.",
        "Pages are matched by page number, and the comparison is based on extracted text.",
        "Scanned pages without extractable text may be marked unavailable. The tool does not perform OCR.",
        "The tool compares text only, not visual layout, images, fonts, or formatting."
      ]
    },
    {
      heading: "Your files stay on your device",
      paragraphs: [
        "Text extraction and comparison run locally in your browser. Your documents are not uploaded to a server. The tool displays the comparison results and does not create an edited or merged PDF."
      ]
    }
  ]
};

export default content;