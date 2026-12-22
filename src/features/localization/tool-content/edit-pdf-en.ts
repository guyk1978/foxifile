import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Edit PDF",
  intro: "Add text, images, and signatures to PDF pages directly in your browser. Position and customize the added content, then download an edited copy of your document.",
  sections: [
    {
      heading: "What does this tool do?",
      paragraphs: [
        "Edit PDF lets you place new text and images over existing PDF pages. It is designed for adding content such as notes, labels, contact details, and image-based signatures. It does not directly rewrite text that is already part of the original PDF."
      ]
    },
    {
      heading: "Who is it for?",
      paragraphs: [
        "Use this tool when you need to add information to a PDF, place a signature image, or customize a document with additional text and graphics without installing desktop software."
      ]
    },
    {
      heading: "How do you use it?",
      bullets: [
        "Upload or drop a PDF file into the workspace.",
        "Use the page navigation controls to move between pages.",
        "Enter text and add it to the current page, or upload a PNG or JPEG image.",
        "Select an added item and drag it to the desired position. Use its handles to resize or rotate it.",
        "Adjust available text or image settings, and remove an added item if needed.",
        "Download the edited PDF when you are finished."
      ]
    },
    {
      heading: "Text and image options",
      paragraphs: [
        "Text settings include font size, color, normal or bold weight, alignment, opacity, and left-to-right or right-to-left direction. Images can be repositioned, resized, rotated, and adjusted for opacity. Uploaded images must be PNG or JPEG and no larger than 15 MB each."
      ]
    },
    {
      heading: "Exporting your PDF",
      paragraphs: [
        "The export includes the original document pages and the text and images you added to their respective pages. Added text is rendered into the PDF as image content. The downloaded file uses the original filename with the suffix -edited.pdf."
      ]
    },
    {
      heading: "Your files and privacy",
      paragraphs: [
        "Your PDF and added images are processed locally in your browser and are not uploaded to FoxiFile servers."
      ]
    }
  ]
};

export default content;