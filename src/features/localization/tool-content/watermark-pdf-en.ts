import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Add a Watermark to PDF Files",
    "intro":  "Apply a text watermark to one or more PDF files. Customize its wording, appearance, placement, and the pages where it appears, then download the processed documents.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Adds a text watermark to selected pages in your PDF files.",
                                            "Choose a ready-made CONFIDENTIAL, DRAFT, or APPROVED template, or enter your own text. The watermark is rendered and embedded into the PDF pages."
                                        ],
                         "heading":  "What this tool does"
                     },
                     {
                         "paragraphs":  [
                                            "Add one or more PDF files. Password-protected files can be unlocked by entering their password.",
                                            "Choose shared settings for all files or configure each file individually. Set the watermark text, position, horizontal and vertical placement, font size, opacity, color, and rotation.",
                                            "Choose which pages to mark: all pages, a page range, selected page numbers, odd pages, or even pages. Preview the document, then apply the watermark to all files or only the active file.",
                                            "Download individual processed PDFs or collect the results in a ZIP file."
                                        ],
                         "heading":  "How to add a watermark"
                     },
                     {
                         "paragraphs":  [
                                            "Useful for labeling documents as confidential, draft, approved, or identifying them with a custom notice.",
                                            "The preview helps you check the placement before processing. Review the resulting PDF to make sure the watermark does not obscure important content."
                                        ],
                         "heading":  "Who can use it"
                     },
                     {
                         "paragraphs":  [
                                            "Input: PDF files (.pdf), including password-protected PDFs when you provide the correct password.",
                                            "Output: watermarked PDF files. Multiple processed files can also be downloaded together as a ZIP archive."
                                        ],
                         "heading":  "Supported format"
                     },
                     {
                         "paragraphs":  [
                                            "Your files are processed locally in your browser and are not uploaded.",
                                            "The original files are not replaced. The tool creates separate watermarked downloads."
                                        ],
                         "heading":  "Privacy"
                     }
                 ]
};

export default content;
