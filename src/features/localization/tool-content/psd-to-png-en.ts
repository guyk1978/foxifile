import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "PSD to PNG Converter",
    "intro":  "Convert supported PSD and PSB files into PNG images in your browser. Processing takes place locally on your device. This tool exports the flattened image, not editable Photoshop layers.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Upload one PSD or PSB file.",
                                         "Convert the supported flattened image data.",
                                         "Download the PNG file."
                                     ],
                         "paragraphs":  [
                                            "Select a PSD or PSB file, start the conversion, and download the resulting PNG image."
                                        ],
                         "heading":  "How to convert PSD to PNG"
                     },
                     {
                         "bullets":  [
                                         "Supported formats: PSD and PSB.",
                                         "Color mode: RGB only.",
                                         "Bit depth: 8 bits per channel.",
                                         "Maximum file size: 50 MB.",
                                         "Maximum image size: 12 million pixels."
                                     ],
                         "paragraphs":  [
                                            "The converter supports RGB files with 8 bits per channel, files up to 50 MB, and images up to 12 million pixels. Some PSD or PSB files may contain features or data that cannot be converted."
                                        ],
                         "heading":  "Supported files and limits"
                     },
                     {
                         "paragraphs":  [
                                            "The PNG is created from the available flattened composite image. Layers are not preserved as editable layers, and this tool does not provide full Photoshop compatibility. Transparency is retained when it is present in the supported composite image."
                                        ],
                         "heading":  "What the conversion includes"
                     }
                 ]
};

export default content;
