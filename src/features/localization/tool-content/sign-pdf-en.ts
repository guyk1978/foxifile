import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Sign PDF Online",
  intro: "Add your handwritten signature to PDF pages. Draw a signature, choose its color, place it where you need it, adjust its size and rotation, and download a new signed PDF.",
  sections: [
    {
      heading: "What Does Sign PDF Do?",
      paragraphs: [
        "Sign PDF lets you draw a handwritten signature directly in your browser and place it on PDF pages. You can position, resize, and rotate each placed signature before creating a new PDF.",
        "The signature is embedded as an image in the document. This tool does not create a certificate-based digital signature, verify your identity, or provide cryptographic document authentication."
      ]
    },
    {
      heading: "Who Is This Tool For?",
      paragraphs: [
        "This tool is useful when you need to add a visual handwritten signature to a PDF without printing the document and signing it by hand."
      ],
      bullets: [
        "People signing forms and documents that accept an inserted handwritten signature.",
        "Professionals adding a visual signature to reports, letters, or business documents.",
        "Anyone who wants to position signatures on specific pages of a PDF."
      ]
    },
    {
      heading: "How to Sign a PDF",
      paragraphs: [
        "Upload a PDF, draw your signature, and place it on the page. Review its position and appearance, then download a new signed copy."
      ],
      bullets: [
        "Upload one PDF file to open the document and display its page preview.",
        "Draw your signature on the signature canvas. You can enlarge the drawing area, choose a signature color, or clear the drawing and start again.",
        "Select Add Signature to Page to place the drawn signature on the currently displayed page.",
        "Drag a placed signature to reposition it. Use the size control to adjust its width and the rotation control to rotate it.",
        "Move between pages to add signatures to other pages. You can place more than one signature on a page.",
        "Select Download Signed PDF to create and download a new file ending in -signed.pdf."
      ]
    },
    {
      heading: "Signing Options and Supported Files",
      paragraphs: [
        "The tool accepts one PDF file at a time. Signatures are drawn by hand on a canvas; you can choose their color, enlarge the drawing area, and clear the drawing.",
        "Each placed signature can be moved, resized from 15% to 65% of the page preview width, and rotated from -180 to 180 degrees. You can remove a selected signature and add multiple signatures across different pages.",
        "The tool embeds the signature as a PNG image in the PDF. It does not support certificate-based digital signatures, identity verification, or cryptographic signing."
      ]
    },
    {
      heading: "Your Privacy Comes First",
      paragraphs: [
        "Your PDF is read and processed locally in your browser. Your document is not uploaded to the FoxiFile server for signing.",
        "The original file remains unchanged. A separate signed PDF is created for you to download and save on your device."
      ]
    }
  ]
};

export default content;