import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Create QR Codes for Links, Text, Wi-Fi and Contacts",
  intro: "Create customized QR codes directly in your browser. Choose what the code should contain, adjust its appearance, preview the result, and download it as a PNG or SVG image.",
  sections: [
    {
      heading: "What Is a QR Code Generator?",
      paragraphs: [
        "A QR code is a scannable image that stores information such as a website address, a text message, Wi-Fi connection details, or contact information.",
        "This tool turns the information you enter into a QR code that people can scan with a compatible phone or QR code reader."
      ]
    },
    {
      heading: "What Can You Create a QR Code For?",
      paragraphs: [
        "Choose one of four content types, depending on what you want to share:"
      ],
      bullets: [
        "Website URL: Create a code that opens an HTTP or HTTPS website.",
        "Text: Share a plain text message or other written information.",
        "Wi-Fi: Encode a network name and, when required, its password and security type.",
        "Contact: Create a vCard with a person's name and optional contact details such as phone, email, organization, website, and address."
      ]
    },
    {
      heading: "How to Create a QR Code",
      paragraphs: [
        "Select the type of information you want to encode, enter the required details, and check the preview."
      ],
      bullets: [
        "Choose URL, Text, Wi-Fi, or Contact.",
        "Enter the relevant information in the fields.",
        "Adjust the colors and QR code settings if needed.",
        "Preview the generated code.",
        "Download it as PNG or SVG, or copy the PNG image when your browser supports clipboard image writing."
      ]
    },
    {
      heading: "Customize and Download Your QR Code",
      paragraphs: [
        "Adjust the foreground and background colors to match your design. The tool also warns you when the color contrast may be too low.",
        "Choose an output size of 256, 512, 1024, or 2048 pixels, select an error correction level (L, M, Q, or H), and adjust the quiet zone from 0 to 8.",
        "Download the result as a PNG image or an SVG file. You can also copy the PNG image when the required browser clipboard features are available."
      ]
    },
    {
      heading: "Your Privacy Comes First",
      paragraphs: [
        "QR code content is generated directly in your browser. The tool creates the QR image locally and does not need to upload the information you enter to an external QR code service.",
        "Keep in mind that a Wi-Fi QR code can contain your network password. Share it only with people you trust."
      ]
    }
  ],
  articleLink: {
    label: "Learn how to troubleshoot Wi-Fi QR code problems",
    href: "/articles/wifi-qr-code-not-working/"
  }
};

export default content;