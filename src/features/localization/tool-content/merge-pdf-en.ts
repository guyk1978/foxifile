import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Merge PDF Files",
  intro: "Combine multiple PDF documents into one file directly in your browser. Add your files, arrange them in the order you want, and create a single PDF without uploading your documents.",
  sections: [
    {
      heading: "What does the Merge PDF tool do?",
      paragraphs: [
        "Merge PDF combines two or more PDF files into one document. Every page from each selected file is included in the resulting PDF, preserving the order of the pages within each source document."
      ]
    },
    {
      heading: "Who is this tool for?",
      paragraphs: [
        "It is useful when you need to bring related documents together, such as reports, forms, invoices, contracts, or scanned documents, into one convenient PDF."
      ]
    },
    {
      heading: "How do you merge PDF files?",
      bullets: [
        "Select or drag and drop at least two PDF files into the upload area.",
        "Review the list of selected files.",
        "Use the up and down controls to change the order of the files.",
        "Remove any file you do not want to include.",
        "Start the merge and save the resulting PDF."
      ]
    },
    {
      heading: "File order and output",
      paragraphs: [
        "The files are merged in the order shown in the list. All pages from the first file are followed by all pages from the second file, and so on. You can change the order before starting the merge.",
        "The resulting document is downloaded as foxifile-merged.pdf."
      ]
    },
    {
      heading: "Your files and privacy",
      paragraphs: [
        "Your PDF files are processed locally in your browser and are not uploaded to a server. The merge takes place on your device, and you can save the resulting PDF directly."
      ]
    }
  ]
};

export default content;