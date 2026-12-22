import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convert Images Online",
    "intro":  "Convert images between WebP, JPEG and PNG directly in your browser. Add multiple images, choose an output format and download converted files individually or together in a ZIP archive.",
    "sections":  [
                     {
                         "heading":  "How to convert images",
                         "bullets":  [
                                         "Upload JPG, JPEG, JFIF, PNG, WebP, HEIC or HEIF images.",
                                         "Choose WebP, JPEG or PNG as the output format.",
                                         "Adjust quality for WebP and JPEG, then convert one image or the entire batch.",
                                         "Download each result or save all converted images in a ZIP file."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "WebP and JPEG support an adjustable quality setting. PNG is exported without a quality slider. JPEG fills transparent areas with a white background."
                                        ],
                         "heading":  "Format and quality options"
                     },
                     {
                         "paragraphs":  [
                                            "Converted images keep their original dimensions. Each image can be up to 32,767 pixels on either side and 100 million pixels in total. Files are processed locally in your browser and are not uploaded."
                                        ],
                         "heading":  "Dimensions and privacy"
                     }
                 ]
};

export default content;
