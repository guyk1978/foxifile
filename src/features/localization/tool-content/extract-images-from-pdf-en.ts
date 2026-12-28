import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Extract Images from PDF",
  intro: "Extract embedded image objects from a PDF, preview the results, select the images you need, and download them as PNG files or a ZIP archive.",
  sections: [
    {
      heading: "Extract embedded images",
      paragraphs: [
        "This tool looks for image objects embedded in a PDF document. It does not convert entire PDF pages into images.",
        "Extracted images are reconstructed and exported as PNG files. The exported PNG may differ from the original image encoding or file format."
      ]
    },
    {
      heading: "Preview and download",
      bullets: [
        "Preview the images found in the PDF.",
        "Select individual images or select all available results.",
        "Download an image as a PNG file or download selected images together in a ZIP archive."
      ]
    },
    {
      heading: "What may not be extracted",
      paragraphs: [
        "Some PDF image representations are not supported. Inline images, image masks, repeated image operators, and certain image formats may not be available for extraction.",
        "The number of images found can differ from the number of visible pictures in a PDF. Some visible content may be drawn using vector graphics or other PDF elements rather than standalone image objects."
      ]
    },
    {
      heading: "Private, browser-based processing",
      paragraphs: [
        "Your PDF is processed locally in your browser. The file is not uploaded to FoxiFile."
      ]
    }
  ]
};

export default content;
