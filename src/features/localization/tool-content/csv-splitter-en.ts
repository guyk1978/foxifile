import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "CSV Splitter",
  intro: "Split a large CSV file into smaller files by setting the maximum number of data rows in each part. Every part keeps the original header row, and CSV fields are handled locally in your browser.",
  sections: [
    {
      heading: "What does CSV Splitter do?",
      paragraphs: [
        "CSV Splitter divides one CSV file into multiple smaller CSV files. Choose how many data rows each output file should contain, and the tool creates numbered parts for you."
      ]
    },
    {
      heading: "Headers and CSV formatting",
      bullets: [
        "The original header row is included at the top of every output part.",
        "The header is not counted toward the selected data-row limit.",
        "Commas, quotation marks, escaped quotes, and line breaks inside quoted fields are preserved."
      ]
    },
    {
      heading: "How to split a CSV file",
      bullets: [
        "Select a CSV file from your device.",
        "Enter the maximum number of data rows per output file.",
        "Select Split CSV to create the parts.",
        "Download individual parts or download all parts together as a ZIP archive."
      ]
    },
    {
      heading: "Private, browser-based processing",
      paragraphs: [
        "Your CSV file is read and processed locally in your browser. It is not uploaded to FoxiFile, and the original file is not modified."
      ]
    }
  ]
};

export default content;