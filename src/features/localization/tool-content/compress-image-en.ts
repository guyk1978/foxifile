import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Compress Images Online",
  intro: "Reduce image file sizes in your browser. Process multiple images, choose an output format and quality level, resize dimensions, and optionally try to meet a target file size.",
  sections: [
    {
      heading: "What this image compressor does",
      paragraphs: [
        "Compress images individually or in batches. Choose automatic WebP output, preserve a supported original format, or convert images to WebP, JPEG, or PNG.",
        "The automatic option tries WebP first and falls back to PNG if WebP export is unavailable in the browser."
      ],
      bullets: [
        "Choose smaller, balanced, or best-quality presets, or set quality from 10% to 100%.",
        "Set maximum width and height while preserving the image's aspect ratio.",
        "Set a target file size and optionally allow additional resizing to try to reach it.",
        "Adjust quality, format, dimensions, and target size separately for each image.",
        "Download individual results or a ZIP archive of the completed images."
      ]
    },
    {
      heading: "How to compress images",
      paragraphs: [
        "Add one or more images, select the quality and output format, and optionally enable resizing or a target file size. Start compression and download the finished images."
      ],
      bullets: [
        "Use WebP or JPEG when you want adjustable lossy compression.",
        "PNG export does not use the quality setting in the same way as JPEG or WebP.",
        "If a target size is enabled, the compressor tries lower quality levels. Additional resizing can reduce dimensions further, but the requested size is not guaranteed."
      ]
    },
    {
      heading: "Privacy and file handling",
      paragraphs: [
        "Image decoding, resizing, and encoding are performed in your browser. The workspace creates downloadable files locally and does not upload your images to a conversion server."
      ]
    }
  ]
};

export default content;