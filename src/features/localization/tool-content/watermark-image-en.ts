import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Add a Watermark to Images",
  intro: "Protect your images or reinforce your branding by adding a text or image watermark. Customize its appearance, position, and layout, then preview the result before exporting.",
  sections: [
    {
      heading: "What this tool does",
      bullets: [
        "Add a text watermark or use an image such as a logo.",
        "Customize color, font, size, opacity, and rotation for your watermark.",
        "Place a single watermark or repeat it across the image in a tiled layout.",
        "Choose a preset position or drag the watermark directly in the preview.",
        "Export watermarked images as PNG or JPG."
      ]
    },
    {
      heading: "How to add a watermark",
      paragraphs: [
        "Upload one or more images. Choose whether to use text or an image watermark, then adjust its appearance and placement.",
        "Use the live preview to check the result. In single-watermark mode, you can drag the watermark to position it freely. When you are ready, choose the output format and export your images."
      ]
    },
    {
      heading: "Batch processing",
      paragraphs: [
        "You can add multiple images and apply the same watermark settings to them. Export them together as a ZIP archive or download an individual watermarked image."
      ]
    },
    {
      heading: "Privacy and local processing",
      paragraphs: [
        "Your images are processed locally in your browser and are not uploaded to a server. You can add a watermark and export the results without sending your files to an online storage service."
      ]
    }
  ]
};

export default content;
