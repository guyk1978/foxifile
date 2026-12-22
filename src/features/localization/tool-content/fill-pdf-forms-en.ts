import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "How to Fill PDF Forms",
    "intro":  "Fill interactive PDF forms directly in your browser. The tool detects supported form fields, lets you enter information with a live preview, and creates a completed PDF for download.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "The tool detects interactive fields in a PDF form and displays them in an editable panel next to the document preview.",
                                            "You can complete supported fields without printing the form or using a separate desktop PDF application."
                                        ],
                         "heading":  "What the tool does"
                     },
                     {
                         "paragraphs":  [
                                            "Fill single-line and multiline text fields, checkboxes, dropdown lists, multi-select lists, and radio-button groups.",
                                            "Required fields are marked, while read-only fields remain unavailable for editing."
                                        ],
                         "heading":  "Supported form fields"
                     },
                     {
                         "paragraphs":  [
                                            "The document preview updates as you change field values. Navigate between PDF pages to review the form.",
                                            "Before creating the output, the tool checks that required fields have been completed."
                                        ],
                         "heading":  "Live preview and validation"
                     },
                     {
                         "paragraphs":  [
                                            "Choose Fill and Download PDF to create a completed copy. Form values are flattened into the document so they remain visible in common PDF viewers.",
                                            "The original file is not overwritten. The completed PDF is downloaded as a separate file."
                                        ],
                         "heading":  "Download your completed PDF"
                     },
                     {
                         "paragraphs":  [
                                            "Your PDF is processed locally in your browser and is not uploaded to a server.",
                                            "The tool requires a PDF containing supported interactive form fields. A regular PDF with only printed lines or blank spaces is not an interactive form and cannot be filled using detected fields."
                                        ],
                         "heading":  "Privacy and limitations"
                     }
                 ]
};

export default content;
