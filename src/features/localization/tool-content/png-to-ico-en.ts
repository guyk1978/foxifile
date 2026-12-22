import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "PNG to ICO Converter",
    "intro":  "Convert one or more PNG images into ICO icon files directly in your browser. Each ICO includes four icon sizes: 16 × 16, 32 × 32, 48 × 48, and 256 × 256 pixels. Preview your images and download icons individually or together in a ZIP archive.",
    "sections":  [
                     {
                         "bullets":  [
                                         "PNG is the supported input format.",
                                         "Each file can be up to 50 MB.",
                                         "Images must not exceed 32,767 pixels on either side or 100 million pixels in total."
                                     ],
                         "paragraphs":  [
                                            "Upload or drag and drop one or more PNG files. Each image is converted into its own ICO file."
                                        ],
                         "heading":  "Add PNG images"
                     },
                     {
                         "bullets":  [
                                         "All four sizes are generated automatically.",
                                         "The original image proportions are preserved and the image is centered on a transparent square canvas.",
                                         "High-quality image smoothing is used when resizing."
                                     ],
                         "paragraphs":  [
                                            "Each ICO file contains four embedded PNG images at 16 × 16, 32 × 32, 48 × 48, and 256 × 256 pixels. These sizes support common icon use cases, including Windows application and shortcut icons."
                                        ],
                         "heading":  "Create multi-size ICO icons"
                     },
                     {
                         "bullets":  [
                                         "Download each ICO file separately.",
                                         "Download all converted icons together in a png-to-ico.zip archive.",
                                         "The generated ICO files use the original PNG filenames."
                                     ],
                         "paragraphs":  [
                                            "Review each uploaded image and its original dimensions before downloading the generated icon."
                                        ],
                         "heading":  "Preview and download"
                     },
                     {
                         "bullets":  [
                                         "Only PNG images are accepted.",
                                         "The tool generates ICO files; it does not convert ICO files back to PNG."
                                     ],
                         "paragraphs":  [
                                            "Images are decoded and converted using browser image and canvas features. Your files are processed locally in your browser and are not uploaded."
                                        ],
                         "heading":  "Privacy and local processing"
                     }
                 ]
};

export default content;
