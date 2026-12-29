import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Bulk QR Code Generator",
  intro: "Create multiple QR codes from a list of text, links, or spreadsheet data. Import CSV or Excel files, choose the columns to use, customize the appearance, and download your QR codes individually or together as a ZIP archive.",
  sections: [
    {
      heading: "What Is a Bulk QR Code Generator?",
      paragraphs: [
        "A bulk QR code generator creates many separate QR codes from a collection of values in one operation. Instead of entering information into a QR generator one item at a time, you can provide a list or import a spreadsheet.",
        "Each non-empty row can produce its own QR code. Duplicate values are kept as separate entries."
      ]
    },
    {
      heading: "Add Your Data",
      paragraphs: [
        "Paste a list with one value per line, or import a CSV or Excel spreadsheet. When a spreadsheet contains multiple columns, choose the column that contains the information to encode and optionally select another column for labels."
      ],
      bullets: [
        "Paste text or website addresses, one entry per line.",
        "Import CSV files or Excel workbooks.",
        "Choose the worksheet and content column when needed.",
        "Optionally use another column to name or identify each QR code.",
        "Empty rows are skipped, while repeated values remain separate."
      ]
    },
    {
      heading: "Customize and Generate QR Codes",
      paragraphs: [
        "Choose shared appearance settings for the batch, including foreground and background colors, image size, quiet zone, and error correction level. The same settings are applied to the generated QR codes."
      ],
      bullets: [
        "Review the number of entries that can be generated.",
        "Check the preview grid and search for a specific item.",
        "Download an individual QR code as a PNG image.",
        "Generate a ZIP archive containing the batch of QR images.",
        "Print a sheet of QR codes with their labels."
      ]
    },
    {
      heading: "How to Use the Bulk QR Generator",
      bullets: [
        "Paste your list or upload a CSV or Excel file.",
        "If you uploaded a spreadsheet, select the worksheet and the content column.",
        "Optionally choose a label column.",
        "Adjust the shared QR code settings.",
        "Generate the QR codes and review the results.",
        "Download individual images, create a ZIP archive, or print the sheet."
      ]
    },
    {
      heading: "Private, Browser-Based Processing",
      paragraphs: [
        "Your list and spreadsheet are processed locally in your browser. The information used to create QR codes is not uploaded to FoxiFile or sent to an external QR generation service."
      ]
    }
  ]
};

export default content;