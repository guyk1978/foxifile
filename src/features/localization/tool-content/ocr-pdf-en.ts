import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Make a Scanned PDF Searchable with OCR",
  intro: "Recognize text in scanned PDF pages and create a searchable copy. The original page images remain visible, with an invisible text layer added for searching and text selection.",
  sections: [
    {
      heading: "What this tool does",
      paragraphs: [
        "Uses optical character recognition (OCR) to identify text in scanned PDF pages.",
        "Keeps each rendered page image as the visual background and adds an invisible text layer that makes recognized text searchable and selectable.",
        "Creates a separate searchable PDF download with FoxiFile branding."
      ]
    },
    {
      heading: "How to make a PDF searchable",
      paragraphs: [
        "Add one or more PDF files. Each file is processed separately, one at a time.",
        "Choose English, Hebrew, or English and Hebrew as the recognition languages.",
        "Start OCR for a file. When processing is complete, download its searchable PDF copy."
      ]
    },
    {
      heading: "Who can use it",
      paragraphs: [
        "Useful for scanned documents and image-based PDFs that do not contain a searchable text layer.",
        "Recognition quality depends on scan clarity, page orientation, and the selected languages. OCR results may contain errors and should be checked when accuracy is important."
      ]
    },
    {
      heading: "Supported format",
      paragraphs: [
        "Input: PDF files (.pdf).",
        "Output: a searchable PDF that retains the page images and adds an invisible text layer. FoxiFile branding is added to the downloaded document."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Your files are processed locally in your browser and are not uploaded.",
        "The original files are not replaced. The tool creates a separate searchable PDF download."
      ]
    }
  ]
};

export default content;