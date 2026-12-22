import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Annotate PDF Files in Your Browser",
  intro: "Add highlights, text notes, and drawings to PDF documents directly in your browser. Review your changes and download an annotated copy without uploading your file.",
  sections: [
    {
      heading: "What Does Annotate PDF Do?",
      paragraphs: [
        "Annotate PDF lets you mark up PDF pages with highlights, text notes, freehand drawings, lines, arrows, and rectangles.",
        "You can move between pages, choose colors and line thickness, undo recent changes, and remove selected annotations."
      ]
    },
    {
      heading: "Who Is This Tool For?",
      paragraphs: [
        "It is useful when you need to review a document, emphasize important information, or add visual comments before sharing it.",
        "You can use it for personal documents, study materials, work files, and other PDFs that need visual feedback."
      ],
      bullets: [
        "Students highlighting important passages in study materials.",
        "Professionals reviewing documents and marking areas for attention.",
        "Anyone who wants to add notes or simple drawings to a PDF."
      ]
    },
    {
      heading: "How to Annotate a PDF",
      paragraphs: [
        "Upload a PDF, choose an annotation tool, and add marks to the page. Navigate between pages as needed, then download your annotated document."
      ],
      bullets: [
        "Select or drop a PDF file into the tool.",
        "Choose highlight, text note, freehand, line, arrow, or rectangle.",
        "Select a color and thickness, then add your annotation.",
        "Undo recent changes or delete a selected annotation.",
        "Download the finished PDF when you are ready."
      ]
    },
    {
      heading: "Annotation Tools and Editing Options",
      paragraphs: [
        "Choose from preset colors or use the custom color picker. Four thickness levels are available for drawing and shape tools.",
        "The exported annotations are rendered into the PDF as an image layer. They remain visible in the document, but are not separate editable PDF annotation objects in other PDF apps."
      ],
      bullets: [
        "Highlight areas and add text notes.",
        "Draw freehand or add lines, arrows, and rectangles.",
        "Choose from six preset colors or select a custom color.",
        "Use four line thickness levels, undo recent actions, and delete selected marks."
      ]
    },
    {
      heading: "Your Privacy Comes First",
      paragraphs: [
        "Your PDF is read and processed locally in your browser. The tool uses your selected file to display pages and create the annotated PDF for download; your document is not uploaded to our server.",
        "Annotations are held in the current browser session while you work. Download the finished PDF to keep a copy of your changes."
      ]
    }
  ],
  articleLink: {
    label: "Learn more about how to annotate PDF files",
    href: "/articles/how-to-annotate-pdf/"
  }
};

export default content;