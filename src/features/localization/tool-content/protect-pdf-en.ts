import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Protect PDF with a Password",
  intro: "Protect your PDF files with a password and AES-256 encryption. Set and confirm a password, check its strength, and download a new encrypted PDF.",
  sections: [
    {
      heading: "What Does Protect PDF Do?",
      paragraphs: [
        "Protect PDF adds password-based encryption to PDF documents. The resulting file requires the password you set before it can be opened.",
        "The tool uses AES-256 encryption and verifies the encrypted output before making it available for download."
      ]
    },
    {
      heading: "Who Is This Tool For?",
      paragraphs: [
        "Protect PDF is useful when you need to share or store PDF documents with an additional layer of password protection."
      ],
      bullets: [
        "People sharing documents that should only be opened by someone who knows the password.",
        "Professionals protecting reports, business documents, and other PDF files.",
        "Anyone who wants to add password protection before sending or storing a PDF."
      ]
    },
    {
      heading: "How to Protect a PDF",
      paragraphs: [
        "Upload one or more PDF files, choose a password for each file, and download the protected copies."
      ],
      bullets: [
        "Upload or drag and drop your PDF files. You can add multiple files.",
        "Select a file from the list to open its protection settings.",
        "Enter a password containing at least 6 characters and enter it again to confirm.",
        "Review the password strength indicator and choose a strong, unique password.",
        "Select Protect PDF and wait while the file is encrypted and the result is verified.",
        "Select Download protected PDF to save the new file. Repeat these steps for each file."
      ]
    },
    {
      heading: "Password and Encryption Options",
      paragraphs: [
        "Each PDF has its own password settings. You can show or hide the password fields and see a strength indicator as you type.",
        "Passwords must contain at least 6 characters and both password entries must match. The tool uses AES-256 encryption (AESv3) and checks the encryption before confirming success.",
        "Already encrypted or password-protected source PDFs are not supported. Upload an unprotected PDF instead."
      ]
    },
    {
      heading: "Your Privacy Comes First",
      paragraphs: [
        "Your PDF files are processed locally in your browser and are not uploaded to the FoxiFile server for protection.",
        "The original files remain unchanged. A separate encrypted PDF is created for download. Keep your password somewhere safe: you will need it to open the protected file."
      ]
    }
  ]
};

export default content;