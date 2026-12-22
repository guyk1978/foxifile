import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "EPUB to PDF Converter",
    "intro":  "Convert EPUB e-books into downloadable PDF files directly in your browser. Add multiple books, convert them individually or together, and download the results as separate PDFs or one ZIP archive.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Convert multiple EPUB books in one session.",
                                         "Download each finished PDF separately or download all converted books in a ZIP file.",
                                         "Supports Hebrew and Latin text."
                                     ],
                         "paragraphs":  [
                                            "The converter reads the book\u0027s chapter order and reconstructs its readable content in PDF format. It supports text, headings, paragraphs, quotations, ordered and unordered lists, and many embedded images. Headings are also used to create PDF bookmarks for easier navigation."
                                        ],
                         "heading":  "What this tool does"
                     },
                     {
                         "heading":  "How to convert EPUB to PDF",
                         "bullets":  [
                                         "Select or drop one or more EPUB files into the upload area.",
                                         "Convert a single book or start conversion for all books in the list.",
                                         "Download each completed PDF, or download all results together as a ZIP archive."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Each EPUB file must be 50 MB or smaller. The converter also applies a content limit to keep processing manageable. Complex book layouts and unsupported resources may be simplified or omitted. The PDF layout is reconstructed, so it may not exactly match the original EPUB appearance."
                                        ],
                         "heading":  "File limits and formatting"
                     },
                     {
                         "paragraphs":  [
                                            "Your files are processed locally in your browser and are not uploaded. Choose the EPUB files you want to convert and download the resulting PDFs to your device."
                                        ],
                         "heading":  "Privacy"
                     }
                 ]
};

export default content;
