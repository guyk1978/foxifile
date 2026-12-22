import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Flatten PDF",
  intro: "Flatten a PDF to make interactive form fields static, or convert every page into a flat image inside a new PDF. Choose the method that matches your document and how it will be used.",
  sections: [
    {
      heading: "Choose how to flatten your PDF",
      paragraphs: [
        "Flatten Form Fields turns supported interactive PDF form fields into static page content. The rest of the page is not converted into an image.",
        "Flatten Everything renders each page as a PNG image and places those images into a new PDF. This creates page content that is no longer interactive, but text in the resulting document cannot be selected or searched."
      ]
    },
    {
      heading: "How to use the tool",
      bullets: [
        "Upload a PDF file.",
        "Choose Flatten Form Fields or Flatten Everything.",
        "If you choose Flatten Everything, select a rendering quality of 1.5×, 2×, or 3×.",
        "Start the process and download the flattened PDF."
      ]
    },
    {
      heading: "Quality and compatibility",
      paragraphs: [
        "Higher rendering quality can produce clearer page images, but may also increase the output file size and processing resources required. Very large pages may exceed the tool's canvas or pixel limits.",
        "The form-fields mode does not support XFA forms and requires the PDF to contain form fields. If the document has no fields, use the other mode if it suits your needs."
      ]
    },
    {
      heading: "Your files stay private",
      paragraphs: [
        "PDF processing takes place locally in your browser. Your file is not uploaded to a server."
      ]
    }
  ]
};

export default content;