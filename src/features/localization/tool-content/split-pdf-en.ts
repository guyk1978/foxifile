import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Split PDF Files",
  intro: "Separate a PDF into multiple smaller PDF files directly in your browser. Choose individual pages or page ranges, and download all the resulting files together in one ZIP archive.",
  sections: [
    {
      heading: "What does the Split PDF tool do?",
      paragraphs: [
        "Split PDF divides one PDF document into separate files based on the page groups you specify. Each comma-separated group creates its own PDF containing the selected pages."
      ]
    },
    {
      heading: "Who is this tool for?",
      paragraphs: [
        "It is useful when you need to separate chapters, forms, invoices, selected sections, or individual pages from a larger PDF without manually creating each document."
      ]
    },
    {
      heading: "How do you split a PDF?",
      bullets: [
        "Select or drag and drop one PDF file into the upload area.",
        "Enter the page numbers or ranges you want to extract, separating groups with commas.",
        "Use a single page number such as 5, or a range such as 2-6.",
        "Combine multiple groups, for example: 1-3, 5, 8-10.",
        "Start the split process and download the ZIP archive."
      ]
    },
    {
      heading: "Page ranges and output files",
      paragraphs: [
        "Each comma-separated group becomes a separate PDF. For example, entering 1-3, 5, 8-10 creates three files: one containing pages 1 to 3, one containing page 5, and one containing pages 8 to 10.",
        "The tool checks that the ranges are valid and do not exceed the document's page count. The generated PDFs are packaged into one ZIP archive named after the original file with the suffix -split.zip."
      ]
    },
    {
      heading: "Your files and privacy",
      paragraphs: [
        "Your PDF is processed locally in your browser and is not uploaded to a server. The split operation takes place on your device, and the resulting ZIP archive can be saved directly."
      ]
    }
  ]
};

export default content;