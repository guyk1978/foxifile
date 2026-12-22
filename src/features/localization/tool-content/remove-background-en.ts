import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "AI Background Remover",
    "intro":  "Remove the background from images with an AI-powered tool that runs in your browser. Preview the original and transparent result, then download the finished PNG.",
    "sections":  [
                     {
                         "heading":  "What does this tool do?",
                         "paragraphs":  [
                                            "The tool uses an AI model to identify the main subject of an image and create a transparent background around it. The result is a PNG image with transparency, while retaining the original image dimensions."
                                        ]
                     },
                     {
                         "heading":  "Who is it for?",
                         "paragraphs":  [
                                            "It is useful for preparing product photos, portraits, graphics, and other images for presentations, websites, online stores, documents, and creative projects where a transparent background is needed."
                                        ]
                     },
                     {
                         "heading":  "How do you use it?",
                         "bullets":  [
                                         "Select or drag one or more images into the upload area.",
                                         "Choose an image from the gallery to work on it.",
                                         "Select Remove Background to start AI processing for that image.",
                                         "Compare the original image with the transparent result.",
                                         "Download the finished PNG, or download all completed images together in a ZIP archive."
                                     ]
                     },
                     {
                         "heading":  "Which formats and options are supported?",
                         "bullets":  [
                                         "Input: image formats that your browser can decode. The upload area accepts image files and HEIC/HEIF extensions, but actual decoding depends on browser support.",
                                         "Output: PNG with a transparent background.",
                                         "The output retains the original image dimensions.",
                                         "Multiple images can be added to the gallery, but background removal is started separately for each image.",
                                         "Completed images can be downloaded individually or together as a ZIP archive.",
                                         "The AI model requires WebGPU support in the browser. There is no automatic WASM fallback."
                                     ]
                     },
                     {
                         "heading":  "What happens to your files?",
                         "paragraphs":  [
                                            "Image processing takes place locally in your browser using an AI model and WebGPU. Your images are not uploaded to our server. The model analyzes a 512 × 512 representation and applies its estimated transparency mask to the original image dimensions. Results may vary depending on the image."
                                        ]
                     }
                 ],
    "articleLink":  {
                        "label":  "Read the guide: Remove an Image Background Online",
                        "href":  "/articles/remove-image-background-online/"
                    }
};

export default content;
