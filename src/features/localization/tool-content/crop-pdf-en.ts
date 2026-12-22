import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Crop PDF Pages Online",
  intro: "Crop PDF pages by adjusting their margins or selecting a custom area. Apply the same crop to all pages or choose a specific page range, then download a new PDF.",
  sections: [
    {
      heading: "What Does Crop PDF Do?",
      paragraphs: [
        "Crop PDF lets you change the visible page area of a PDF. You can trim unwanted margins or define a custom rectangular area to control which part of each selected page is displayed.",
        "Cropping changes the page's crop boundaries. It does not guarantee that content outside the visible area is permanently deleted from the PDF file."
      ]
    },
    {
      heading: "Who Is This Tool For?",
      paragraphs: [
        "This tool is useful when PDF pages have oversized margins, contain content you want to frame more tightly, or need a more consistent visible layout."
      ],
      bullets: [
        "Students preparing notes, handouts, and study materials.",
        "Professionals refining the page layout of reports and documents.",
        "Anyone who wants to trim visible margins or focus on a specific area of PDF pages."
      ]
    },
    {
      heading: "How to Crop a PDF",
      paragraphs: [
        "Upload a PDF to load the document and display a preview of its first page. Choose a cropping method, select the pages to affect, and download the cropped PDF."
      ],
      bullets: [
        "Choose Crop Margins to enter separate top, bottom, left, and right values in millimeters.",
        "Choose Free Crop to draw a rectangular area on the page. Drag inside the selection to move it, or use its corner handle to resize it. You can reset the selection and draw again.",
        "Apply the crop to all pages or turn off All Pages and enter a page range, such as 1-3, 5, 8-10.",
        "Use the first-page preview as a visual reference while adjusting your crop settings. The preview does not display a separate result for every selected page.",
        "Select Download Cropped PDF to create and save the new file. The downloaded filename ends with -cropped.pdf."
      ]
    },
    {
      heading: "Cropping Options and Supported Files",
      paragraphs: [
        "The tool accepts one PDF file at a time. Margin cropping uses millimeter values for each side. Free cropping lets you draw, move, and resize one rectangular selection on the preview.",
        "When multiple pages are selected, the same margin values or the same relative free-selection area are applied to each selected page. The free-selection area is not configured independently for each page.",
        "The tool updates the PDF page Crop Box rather than converting pages into images. Content outside the crop area may remain in the underlying PDF and could still be accessible in some PDF viewers or editing tools. Do not use visual cropping as a secure way to remove confidential information."
      ]
    },
    {
      heading: "Your Privacy Comes First",
      paragraphs: [
        "Your PDF is read and processed locally in your browser. Your document is not uploaded to the FoxiFile server for cropping.",
        "The original file remains unchanged. The tool creates a separate cropped PDF for you to download and save on your device."
      ]
    }
  ]
};

export default content;