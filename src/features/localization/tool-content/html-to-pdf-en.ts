import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "HTML to PDF Converter",
  intro: "Convert HTML files and ZIP archives containing web pages into PDF documents directly in your browser. Preview the prepared page, then print it or download a PDF.",
  sections: [
    {
      heading: "What this tool does",
      paragraphs: [
        "This tool turns an HTML document or a supported HTML project ZIP into a PDF. ZIP files can include local images, stylesheets, and fonts that are referenced by the page."
      ]
    },
    {
      heading: "How to convert HTML to PDF",
      bullets: [
        "Add an HTML file or a ZIP archive containing your HTML page and its local assets.",
        "Select the document and review the preview.",
        "Choose Print to use your browser's print dialog, or Download PDF to create an A4 portrait PDF.",
        "Save the resulting PDF to your device."
      ]
    },
    {
      heading: "Privacy and security",
      paragraphs: [
        "Your files are processed locally in your browser and are not uploaded. For safety, scripts, embedded frames, forms, and active links are removed from the prepared document. External resources are not fetched."
      ]
    },
    {
      heading: "Important notes",
      paragraphs: [
        "The PDF layout may differ from the original page depending on its styles, fonts, and browser rendering. The direct download uses A4 portrait pages and may not reproduce every web layout exactly."
      ]
    }
  ]
};

export default content;