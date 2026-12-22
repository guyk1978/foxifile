import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convert Images to PDF",
  intro: "Turn JPG, JPEG, and PNG images into PDF files directly in your browser. Combine multiple images into one PDF or download a separate PDF for each image.",
  sections: [
    {
      heading: "What does this tool do?",
      paragraphs: [
        "Images to PDF converts supported image files into PDF documents. Each image is placed on its own A4 portrait page, centered and scaled to fit while keeping its original proportions."
      ]
    },
    {
      heading: "Who is it for?",
      paragraphs: [
        "Use this tool when you want to share photos, scans, screenshots, or other JPG and PNG images as PDF documents, or combine several images into a single file."
      ]
    },
    {
      heading: "How do you use it?",
      bullets: [
        "Select or drop one or more JPG, JPEG, or PNG images.",
        "Review the image previews and change their order with the move-up and move-down controls.",
        "Remove any image you do not want to include.",
        "Download a separate PDF for an individual image, or convert all selected images into one PDF."
      ]
    },
    {
      heading: "Formats and limitations",
      paragraphs: [
        "Input: JPG, JPEG, and PNG. Output: PDF. Each image becomes a separate page in an A4 portrait document. Images are centered and scaled to fit the page while preserving their aspect ratio. The page size, orientation, and margins are fixed; there are no quality, compression, or page-layout settings. Other image formats, including HEIC and WebP, are not supported."
      ]
    },
    {
      heading: "Your files and privacy",
      paragraphs: [
        "Your images are processed locally in your browser and are not uploaded to FoxiFile servers."
      ]
    }
  ]
};

export default content;