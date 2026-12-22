import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "How to Convert PDF to Word",
  intro: "Convert PDF documents into editable Word files. Process multiple PDFs, download each DOCX file separately, or collect the converted documents in one ZIP archive.",
  sections: [
    {
      heading: "What does the PDF to Word tool do?",
      paragraphs: [
        "PDF to Word converts PDF documents into editable DOCX files. You can add multiple PDF files and convert them individually or process the full list in sequence.",
        "The conversion report can identify content that was dropped, degraded, or substituted during conversion, so you can review possible differences in the resulting document."
      ]
    },
    {
      heading: "Who is it for?",
      paragraphs: [
        "This tool is useful when you need to continue editing text from a PDF in Microsoft Word or another application that supports DOCX files. It can help with reports, documents, forms, and other PDFs that contain selectable text."
      ]
    },
    {
      heading: "How do you use it?",
      bullets: [
        "Upload one or more PDF files.",
        "If a PDF is password-protected, enter its password when prompted.",
        "Convert an individual file or start the conversion of all files in the list.",
        "Review each file's conversion status and any reported content changes.",
        "Download each converted DOCX file, or download all completed documents together as a ZIP archive."
      ]
    },
    {
      heading: "Which formats and options does it support?",
      paragraphs: [
        "The input format is PDF and the output format is DOCX. Multiple PDF files can be processed in sequence. You can download converted documents individually or together in a ZIP file.",
        "The tool extracts selectable text. Scanned PDFs that contain only page images need OCR before conversion. OCR is not provided by this tool. The conversion report may identify content that could not be fully retained."
      ]
    },
    {
      heading: "What happens to your file?",
      paragraphs: [
        "Your PDFs are processed locally in your browser and are not uploaded to our server. The resulting Word documents and ZIP archive are generated in your browser for download to your device."
      ]
    }
  ]
};

export default content;