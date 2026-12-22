import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convert PDF Tables to Excel",
  intro: "Extract selectable text from a PDF and organize detected rows into an Excel workbook. Each page with detected rows becomes its own worksheet.",
  sections: [
    { heading: "What does this tool do?", paragraphs: ["The tool reads text positions on each PDF page, groups nearby text into rows, and exports the extracted rows to an XLSX workbook."] },
    { heading: "Who is it for?", paragraphs: ["It is useful when a PDF contains selectable text arranged in simple rows or tables that you want to continue working with in Excel."] },
    { heading: "How do you use it?", bullets: ["Upload one PDF file.", "Review the pages where rows were detected and open a page preview if needed.", "Export the extracted data as an Excel workbook."] },
    { heading: "Formats and limitations", paragraphs: ["Input: PDF. Output: XLSX. Each page with detected rows becomes a separate worksheet. Row detection is based on text positions, so complex layouts may not be reconstructed accurately. Scanned PDFs without selectable text and password-protected PDFs are not supported."] },
    { heading: "Your files and privacy", paragraphs: ["Your PDF is processed locally in your browser. It is not uploaded to FoxiFile servers."] }
  ]
};

export default content;