import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Resize Images Online",
    "intro":  "Resize one image or a batch of images directly in your browser. Set exact pixel dimensions or resize by percentage, choose an output format, and download the resized files.",
    "sections":  [
                     {
                         "heading":  "How to resize images",
                         "bullets":  [
                                         "Add one or more images to the workspace.",
                                         "Choose exact width and height in pixels, or set a resize percentage.",
                                         "Keep the original aspect ratio when you want to avoid stretching.",
                                         "Choose WebP, JPEG, or PNG and adjust quality when using WebP or JPEG.",
                                         "Resize images and download the results individually or together as a ZIP archive."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "WebP and JPEG support a quality setting. PNG is exported without a quality adjustment. When converting an image with transparency to JPEG, transparent areas are filled with white."
                                        ],
                         "heading":  "Output formats and quality"
                     },
                     {
                         "paragraphs":  [
                                            "Each output dimension must be between 1 and 32,767 pixels, and the output image cannot exceed 100 million pixels. HEIC and HEIF files depend on browser decoding support. Your images are processed locally in your browser and are not uploaded."
                                        ],
                         "heading":  "Limits and privacy"
                     }
                 ]
};

export default content;
