import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Flip Images Horizontally or Vertically",
    "intro":  "Mirror images horizontally, vertically, or in both directions. Preview the result, choose PNG or JPEG, and download individual images or a ZIP archive.",
    "sections":  [
                     {
                         "heading":  "Choose a flip direction",
                         "bullets":  [
                                         "Flip horizontally to create a left-to-right mirror image.",
                                         "Flip vertically to turn the image upside down.",
                                         "Flip in both directions to mirror horizontally and vertically at the same time."
                                     ]
                     },
                     {
                         "heading":  "Preview and export your images",
                         "paragraphs":  [
                                            "Add one or more images and select the image you want to edit. Choose a flip direction and see the result in the live preview. You can change the direction before exporting.",
                                            "Export the result as PNG or JPEG. When using JPEG, adjust the output quality. Each image can be downloaded individually, or multiple results can be packaged into one ZIP file."
                                        ]
                     },
                     {
                         "heading":  "Private processing in your browser",
                         "paragraphs":  [
                                            "Your images are processed locally in your browser and are not uploaded. Add multiple images, including supported HEIC and HEIF files."
                                        ]
                     }
                 ]
};

export default content;
