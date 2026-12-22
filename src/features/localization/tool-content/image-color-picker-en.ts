import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Pick Colors from Any Image",
  intro: "Upload an image and select any pixel to identify its color. Copy the exact HEX, RGB or RGBA value, check its position, and revisit recently sampled colors.",
  sections: [
    {
      heading: "How to use the color picker",
      paragraphs: [
        "Upload a PNG, JPG, JPEG or WebP image. Click or tap the image to sample the color at that pixel. You can also use the keyboard to select the image center.",
        "The selected color appears in a preview with its color values and image coordinates. Copy the format you need with the copy controls."
      ]
    },
    {
      heading: "Color formats and sampling history",
      bullets: [
        "HEX: a hexadecimal color value, including an alpha component when the sampled pixel is transparent.",
        "RGB: red, green and blue channel values.",
        "RGBA: RGB values together with the pixel's alpha transparency.",
        "Recent samples: revisit up to 20 sampled colors during your current work session."
      ]
    },
    {
      heading: "Image support and limits",
      bullets: [
        "Supported formats: PNG, JPG, JPEG and WebP.",
        "Maximum file size: 50 MB.",
        "Maximum image dimensions: 32,767 pixels per side and 40 megapixels in total."
      ]
    },
    {
      heading: "Your privacy",
      paragraphs: [
        "The image is processed locally in your browser. It is not uploaded to a server. Your image stays on your device while you sample colors."
      ]
    }
  ],
  articleLink: {
    label: "Learn how to pick colors from an image",
    href: "/articles/pick-colors-from-image-online/"
  }
};

export default content;