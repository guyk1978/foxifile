import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Create Photo Collages Online",
  intro: "Combine multiple photos into one collage. Choose a grid or free layout, arrange images, customize shapes and borders, and export your finished collage as an image.",
  sections: [
    {
      heading: "Arrange photos your way",
      paragraphs: [
        "Add up to 32 images and arrange them in a grid or a free layout. Reorder photos, choose a uniform, wide, or tall template, and adjust the spacing and background."
      ]
    },
    {
      heading: "Customize each image",
      paragraphs: [
        "Crop and position images, rotate them, and choose shapes such as circles, stars, hearts, and hexagons. Add borders and adjust their colors and widths."
      ]
    },
    {
      heading: "How to create a collage",
      bullets: [
        "Upload your photos.",
        "Choose a grid template or switch to free layout.",
        "Arrange the images and customize their appearance.",
        "Set the collage dimensions and background.",
        "Preview the result and export it as PNG, JPEG, or WebP."
      ]
    },
    {
      heading: "Export settings and limits",
      paragraphs: [
        "You can work with up to 32 images, with a maximum file size of 40 MB per image. The collage output is limited to 100 megapixels and a maximum canvas dimension of 32,767 pixels. JPEG and WebP exports include an adjustable quality setting."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Your files are processed locally in your browser and are not uploaded. Your photos remain on your device while you create and export the collage."
      ]
    }
  ]
};

export default content;