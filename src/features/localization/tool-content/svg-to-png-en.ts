import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "SVG to PNG Converter",
    "intro":  "Convert one or more SVG vector files into PNG images directly in your browser. Keep the original dimensions or choose custom output dimensions, select a transparent or solid background, preview the results, and download individual images or a ZIP archive.",
    "sections":  [
                     {
                         "bullets":  [
                                         "SVG is the supported input format.",
                                         "The original dimensions are detected from the SVG width, height, or viewBox. If dimensions are unavailable, 512 × 512 pixels are used by default."
                                     ],
                         "paragraphs":  [
                                            "Upload or drag and drop one or more SVG files. The converter accepts SVG files up to 10 MB each and prepares a separate PNG image for every file."
                                        ],
                         "heading":  "Add SVG files"
                     },
                     {
                         "bullets":  [
                                         "Set custom width and height independently.",
                                         "Each side can be up to 32,767 pixels.",
                                         "The maximum output area is 100 million pixels."
                                     ],
                         "paragraphs":  [
                                            "By default, each PNG uses the dimensions detected in its source SVG. Enable custom size to set the output width and height."
                                        ],
                         "heading":  "Choose output dimensions"
                     },
                     {
                         "paragraphs":  [
                                            "Choose a transparent background to preserve transparency, or disable transparency and select a solid background color."
                                        ],
                         "heading":  "Set the background"
                     },
                     {
                         "bullets":  [
                                         "Individual downloads use the original filename with a .png extension.",
                                         "Download all results in one svg-to-png.zip archive."
                                     ],
                         "paragraphs":  [
                                            "The converter renders PNG previews for your files and displays their output dimensions. Download each image separately or download all converted images together."
                                        ],
                         "heading":  "Preview and download"
                     },
                     {
                         "bullets":  [
                                         "Your files are processed locally in your browser and are not uploaded.",
                                         "Very large output dimensions may exceed the supported pixel or side limits."
                                     ],
                         "paragraphs":  [
                                            "SVG content is sanitized before rendering. Unsupported elements, event handlers, styles, and unsafe external references are removed. Some advanced SVG features may therefore look different in the PNG output."
                                        ],
                         "heading":  "SVG handling and privacy"
                     }
                 ]
};

export default content;
