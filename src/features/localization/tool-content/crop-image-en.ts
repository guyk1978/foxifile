import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Crop Images Online",
  intro: "Crop images to the exact area you need directly in your browser. Adjust the crop, choose an aspect ratio, rotate or flip the image, set output dimensions and download individual results or a ZIP archive.",
  sections: [
    {
      heading: "How to crop images",
      bullets: [
        "Upload one or more images, including HEIC and HEIF files.",
        "Select an image and drag the crop area to choose what to keep.",
        "Choose a preset aspect ratio or use a free or custom ratio.",
        "Rotate, flip or zoom the image, then adjust the output width and height.",
        "Crop one image or the entire batch and download the results individually or in a ZIP file."
      ]
    },
    {
      heading: "Crop and export settings",
      paragraphs: [
        "Choose PNG, JPEG or WebP as the output format. Adjust JPEG and WebP quality, and select a background color for JPEG exports. PNG is exported without a quality setting.",
        "The editor supports square, portrait, landscape, classic and story aspect ratios, as well as custom ratios. You can also rotate the image, flip it horizontally or vertically, and adjust zoom."
      ]
    },
    {
      heading: "Output dimensions and privacy",
      paragraphs: [
        "Set the output width and height within the supported limits of 32,767 pixels per side and 100 million pixels in total. Source images are also limited to 100 million pixels.",
        "Images are processed locally in your browser and are not uploaded."
      ]
    }
  ]
};

export default content;