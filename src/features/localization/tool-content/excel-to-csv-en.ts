import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convert Excel to CSV",
    "intro":  "Convert Excel spreadsheets into CSV files directly in your browser. Choose a worksheet, preview its contents, and download one or multiple converted files.",
    "sections":  [
                     {
                         "heading":  "How to convert Excel to CSV",
                         "bullets":  [
                                         "Upload one or more XLSX or XLS spreadsheets.",
                                         "Choose a worksheet from the workbook when prompted.",
                                         "Review the worksheet preview, which displays up to 25 rows and 15 columns.",
                                         "Convert the selected worksheet and download the resulting CSV file."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "You can process multiple Excel files in one session. When multiple files are converted, FoxiFile can package the resulting CSV files into a ZIP archive. You can also download all completed files together."
                                        ],
                         "heading":  "Convert multiple spreadsheets"
                     },
                     {
                         "paragraphs":  [
                                            "The converter creates comma-separated CSV output and includes a UTF-8 BOM to help spreadsheet applications recognize the text encoding. Each selected worksheet is exported as its own CSV file."
                                        ],
                         "heading":  "CSV format and compatibility"
                     },
                     {
                         "paragraphs":  [
                                            "This tool is useful when you need to move spreadsheet data into databases, reporting tools, data-processing workflows, or applications that accept CSV files."
                                        ],
                         "heading":  "Who is this tool for?"
                     },
                     {
                         "heading":  "File limits and privacy",
                         "bullets":  [
                                         "Supported formats: XLSX and XLS.",
                                         "Maximum file size: 100 MB per file.",
                                         "Files are processed locally in your browser and are not uploaded."
                                     ]
                     }
                 ]
};

export default content;
