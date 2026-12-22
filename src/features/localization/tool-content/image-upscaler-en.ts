import type { ToolContent } from "./types";

export default {
    "title":  "About the Image Upscaler",
    "intro":  "Enlarge images by 4× with an AI-powered model running directly in your browser. Process images locally and choose the output format that suits your needs.",
    "articleLink":  {
                        "href":  "/articles/how-to-upscale-an-image/",
                        "label":  "Read the complete guide to upscaling images"
                    },
    "sections":  [
                     {
                         "paragraphs":  [
                                            "The Image Upscaler increases an image\u0027s width and height by four times using an AI model. It processes the image in smaller sections to handle larger dimensions."
                                        ],
                         "heading":  "What Does the Image Upscaler Do?"
                     },
                     {
                         "paragraphs":  [
                                            "Use it when you need a larger version of a photo, graphic, or other image for a project, presentation, website, or personal use. Results depend on the source image and the model; upscaling cannot guarantee recovery of details that were never present."
                                        ],
                         "heading":  "Who Is This Tool For?"
                     },
                     {
                         "heading":  "How to Upscale an Image",
                         "bullets":  [
                                         "Select or drag one or more image files into the upload area.",
                                         "Choose PNG, WebP, or JPEG for each output.",
                                         "Start the upscaling process and follow its progress.",
                                         "Preview the result and download individual images or the complete batch as a ZIP file."
                                     ]
                     },
                     {
                         "heading":  "Supported Formats and Options",
                         "bullets":  [
                                         "Input: browser-supported image formats, plus HEIC and HEIF, which are converted to PNG before processing.",
                                         "Output: PNG, WebP, or JPEG. PNG and WebP retain transparency; JPEG uses a white background for transparent areas.",
                                         "The enlargement factor is fixed at 4×.",
                                         "The generated image is limited to 24 million output pixels and 32,767 pixels per dimension."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Images are processed locally in your browser and are not uploaded to our servers. The AI model and runtime assets are loaded by the browser from FoxiFile. Your original files remain on your device."
                                        ],
                         "heading":  "Your Privacy Comes First"
                     }
                 ]
} satisfies ToolContent;