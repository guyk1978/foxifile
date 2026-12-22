import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Excel to PDF",
    "intro":  "Convert Excel spreadsheets into clear, shareable PDF documents. Choose a worksheet or export every worksheet, then download individual PDFs or a ZIP archive.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Convert .xlsx and .xls workbooks into PDF files while preserving the worksheet data in a readable table layout.",
                                            "You can convert one worksheet or export all worksheets from a workbook. When converting multiple files, the tool can package the completed PDFs into a ZIP archive."
                                        ],
                         "heading":  "What this tool does"
                     },
                     {
                         "heading":  "How to convert Excel to PDF",
                         "bullets":  [
                                         "Upload one or more .xlsx or .xls files. Each file can be up to 100 MB.",
                                         "Choose a worksheet, or select all worksheets when that option is available.",
                                         "Review the spreadsheet preview and start the conversion.",
                                         "Download an individual PDF or download all completed PDFs as a ZIP file."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "The spreadsheet preview displays up to 25 rows and 15 columns. The generated PDF uses A4 landscape pages to provide more room for spreadsheet columns."
                                        ],
                         "heading":  "Preview and page layout"
                     },
                     {
                         "paragraphs":  [
                                            "Useful for sharing reports, invoices, schedules, tables, and other spreadsheet information in a format that is easy to view and print."
                                        ],
                         "heading":  "Who is this tool for?"
                     },
                     {
                         "paragraphs":  [
                                            "Files are processed locally in your browser. Your spreadsheets are not uploaded to a server as part of the conversion."
                                        ],
                         "heading":  "Privacy and file processing"
                     }
                 ]
};

export default content;
