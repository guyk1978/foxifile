import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "How to Organize PDF Pages",
  intro: "Rearrange the pages of a PDF, rotate pages into the correct orientation, and remove pages you do not need. Preview your changes and save a newly organized PDF.",
  sections: [
    {
      heading: "What does the Organize PDF tool do?",
      paragraphs: [
        "Organize PDF lets you change the order of pages in a document, rotate individual pages, and remove unwanted pages. You can review the page thumbnails and open a larger preview before saving.",
        "The tool creates a new PDF using the page order and rotations you selected. Your original file is not overwritten."
      ]
    },
    {
      heading: "Who is it for?",
      paragraphs: [
        "Use this tool when scanned pages are out of order, some pages are sideways, or a document contains pages you no longer need. It is useful for preparing reports, forms, study materials, and scanned documents."
      ]
    },
    {
      heading: "How do you use it?",
      bullets: [
        "Upload a PDF file.",
        "Drag page thumbnails to rearrange them, or use the arrow controls to move pages.",
        "Rotate individual pages when their orientation needs correcting.",
        "Remove any pages you do not want in the final document.",
        "Open the larger preview to inspect a page and adjust the zoom if needed.",
        "Save the organized PDF to create and download a new file."
      ]
    },
    {
      heading: "Which formats and options does it support?",
      paragraphs: [
        "The tool works with one PDF document at a time. You can reorder, rotate, remove, and preview its pages. The saved document follows the page order and rotations shown in the workspace."
      ]
    },
    {
      heading: "What happens to your file?",
      paragraphs: [
        "Your PDF is processed locally in your browser. Your file is not uploaded to our server. The organized result is generated in your browser and downloaded to your device."
      ]
    }
  ]
};

export default content;