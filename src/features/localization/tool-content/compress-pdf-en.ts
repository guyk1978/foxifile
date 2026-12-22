import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Compress PDF Files Without Uploading",
  intro: "Reduce PDF file sizes directly in your browser. Choose a compression level, process one or multiple files, and download the results without uploading your documents to a server.",
  sections: [
    {
      heading: "What Does Compress PDF Do?",
      paragraphs: [
        "This tool helps reduce the file size of PDF documents. Smaller files may be easier to store, share, and attach to emails.",
        "Choose a compression level for each file and process files individually or together."
      ]
    },
    {
      heading: "Who Is This Tool For?",
      paragraphs: [
        "It is useful for anyone who needs to make PDF documents smaller before sharing, storing, or sending them.",
        "It can also help when you need to process several PDF documents in one session."
      ],
      bullets: [
        "People preparing PDF attachments for email.",
        "Students and professionals sharing documents.",
        "Anyone organizing or storing multiple PDF files."
      ]
    },
    {
      heading: "How to Compress PDF Files",
      paragraphs: [
        "Add one or more PDF files, choose a compression level for each file, and start processing."
      ],
      bullets: [
        "Select the PDF files you want to compress.",
        "Choose Light, Recommended, or Strong compression.",
        "Compress a file individually or use Compress All.",
        "Download each result separately or download all results together as a ZIP file."
      ]
    },
    {
      heading: "Supported File Formats",
      paragraphs: [
        "The tool accepts PDF documents and allows you to select multiple PDF files in one session.",
        "Compressed results are PDF files. Multiple results can be downloaded together in a ZIP archive."
      ]
    },
    {
      heading: "Your Privacy Comes First",
      paragraphs: [
        "PDF processing takes place locally in your browser using WebAssembly. Your selected documents are processed on your device rather than uploaded to our server.",
        "You can use the tool without sending your PDF documents to a remote file-processing service."
      ]
    }
  ],
  articleLink: {
    label: "Learn more about compressing PDF files without uploading them",
    href: "/articles/compress-pdf-without-uploading/"
  }
};

export default content;