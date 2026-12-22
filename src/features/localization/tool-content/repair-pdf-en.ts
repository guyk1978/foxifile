import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "How to Repair a Damaged PDF",
  intro: "FoxiFile Repair PDF attempts to rebuild the internal structure of a damaged PDF directly in your browser. It then checks whether the rewritten file can be reopened and retains the original page count.",
  sections: [
    {
      heading: "What Does the Repair PDF Tool Do?",
      paragraphs: [
        "The tool attempts to repair structural problems in a PDF by loading the document and rewriting its internal structure.",
        "After rewriting the file, it tries to open the new PDF again and checks that its page count matches the original. If these checks succeed, you can download a separate repaired copy.",
        "This process cannot guarantee that every damaged document can be repaired or that missing content will be recovered."
      ]
    },
    {
      heading: "Who Is This Tool For?",
      paragraphs: [
        "Repair PDF is useful when a PDF has trouble opening or appears to contain structural problems that prevent a PDF reader from processing it correctly.",
        "It is worth trying when you have a damaged PDF and want to see whether its structure can be rewritten successfully.",
        "It is not a guaranteed recovery solution for severely corrupted files, missing pages, or lost text and images."
      ]
    },
    {
      heading: "How to Repair a PDF",
      bullets: [
        "Select a PDF file from your device or drag it into the upload area.",
        "Check the selected file and start the repair.",
        "Wait while the tool attempts to load and rewrite the document.",
        "The tool tries to reopen the repaired PDF and compare its page count with the original.",
        "If validation succeeds, download the new file ending in _repaired.pdf."
      ]
    },
    {
      heading: "Supported Formats and Limitations",
      paragraphs: [
        "The tool accepts one PDF file at a time and produces a repaired PDF file. It does not offer page selection or other repair settings.",
        "Encrypted or password-protected PDFs are not supported. The tool does not bypass passwords or remove encryption.",
        "A successful validation confirms that the rewritten file can be reopened and has the same page count. It does not verify that every text element, image, font, or layout detail is intact.",
        "Severely damaged files and missing content may not be recoverable. Rewriting a PDF may also invalidate existing digital signatures."
      ]
    },
    {
      heading: "Your Files and Privacy",
      paragraphs: [
        "The PDF is processed locally in your browser. It is not uploaded to the FoxiFile server for repair.",
        "The repaired document is created in your browser and downloaded as a separate file. Your original PDF is not modified.",
        "Keep a backup of important documents and review the repaired copy before relying on it, especially if it contains signed or important information."
      ]
    }
  ],
  articleLink: {
    label: "Read the complete guide to repairing a PDF",
    href: "/articles/repair-pdf-without-uploading/"
  }
};

export default content;