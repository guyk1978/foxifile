import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Blur and Redact Images Online",
  intro: "Blur, pixelate, or cover selected areas of an image with solid black. Edit images in your browser and download the results as PNG files or a ZIP archive.",
  sections: [
    { heading: "Select an area", paragraphs: ["Upload an image and drag over the parts you want to change. Create multiple separate regions and manage them individually."] },
    { heading: "Choose an effect", bullets: ["Blur: soften details in the selected area.", "Pixelate: turn details into a mosaic.", "Redact: cover the area with a solid black rectangle."] },
    { heading: "Adjust and manage regions", paragraphs: ["Change blur strength or pixel size, select existing regions, undo the last addition, or clear all regions. Zoom in or out for more precise editing."] },
    { heading: "Download edited images", paragraphs: ["Export an edited image as PNG. When editing multiple images, download the results together in a ZIP archive."] },
    { heading: "Privacy and sensitive information", paragraphs: ["Blur and pixelation may not fully hide identifying details and are not secure redaction. For sensitive information, use solid black redaction and inspect the exported image before sharing. Images are processed locally in your browser and are not uploaded."] },
    { heading: "Supported formats and limits", paragraphs: ["Supports JPEG, PNG, WebP, BMP, HEIC, and HEIF. Each file can be up to 40 MB, with a maximum image size of 100 megapixels."] }
  ]
};

export default content;