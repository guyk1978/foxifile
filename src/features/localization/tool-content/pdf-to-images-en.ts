import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convert PDF to Images",
  intro: "Turn PDF pages into individual PNG or JPG images directly in your browser. Choose which pages to convert, adjust the resolution, and download images separately or together in a ZIP file.",
  sections: [
    {
      heading: "What does this tool do?",
      paragraphs: [
        "PDF to Images renders PDF pages as separate image files. You can export pages as PNG or JPG and choose the resolution used to render them."
      ]
    },
    {
      heading: "Who is it for?",
      paragraphs: [
        "Use this tool when you need image versions of PDF pages for sharing, presentations, documents, websites, or other workflows that require individual image files."
      ]
    },
    {
      heading: "How do you use it?",
      bullets: [
        "Select or drop a PDF file into the tool.",
        "Choose whether to convert all pages, a page range, or specific pages. You can also select pages from the thumbnail gallery.",
        "Choose PNG or JPG and set the resolution to 96, 150, 200, or 300 DPI.",
        "For JPG output, adjust image quality from 60% to 100%.",
        "Start the conversion, then download each image individually or download all converted images in one ZIP file."
      ]
    },
    {
      heading: "Formats and settings",
      paragraphs: [
        "Input: PDF. Output: PNG or JPG. You can convert all pages or choose a range or a specific list of pages. Page lists support comma-separated numbers and ranges, such as 1, 3, 5-7. Available resolutions are 96, 150, 200, and 300 DPI. JPG quality can be adjusted from 60% to 100%; this setting is available only for JPG output."
      ]
    },
    {
      heading: "Preview and downloads",
      paragraphs: [
        "The tool displays page thumbnails so you can review and select pages before conversion. You can open a larger page preview, adjust its zoom, and move between pages. Converted images can be downloaded individually or together as a ZIP archive."
      ]
    },
    {
      heading: "Your files and privacy",
      paragraphs: [
        "Your PDF is processed locally in your browser and is not uploaded to FoxiFile servers."
      ]
    }
  ]
};

export default content;