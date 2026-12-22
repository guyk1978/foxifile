import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convert Word to PDF",
    "intro":  "Convert Word DOCX documents into PDF files directly in your browser. Process multiple documents and download each PDF separately or collect completed conversions in a ZIP file.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "This tool converts DOCX Word documents into PDF files. The generated PDF is prepared for download with FoxiFile branding."
                                        ],
                         "heading":  "What does this tool do?"
                     },
                     {
                         "paragraphs":  [
                                            "It is useful when you need to share, distribute, or archive Word documents in PDF format, including when converting several documents in one batch."
                                        ],
                         "heading":  "Who is it for?"
                     },
                     {
                         "heading":  "How do you use it?",
                         "bullets":  [
                                         "Select or drop one or more DOCX files.",
                                         "If a document is password-protected, enter its password when prompted.",
                                         "Convert individual documents or run the batch conversion.",
                                         "Review any conversion notices, then download each PDF or download the completed files together as a ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Input: DOCX. Output: PDF. Password-protected documents can be processed by providing the password. Some document elements may be omitted, may look different, or may use substituted fonts or elements during conversion. Review the resulting PDF before sharing it. The tool does not accept older DOC files or other Word-related formats."
                                        ],
                         "heading":  "Formats and limitations"
                     },
                     {
                         "paragraphs":  [
                                            "Your files are processed locally in your browser and are not uploaded to FoxiFile servers."
                                        ],
                         "heading":  "Your files and privacy"
                     }
                 ]
};

export default content;
