import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Crop Images into a Circle",
    "intro":  "Turn images into circular PNGs with transparent corners. Add one or more images, adjust the position and zoom, then download each result or a ZIP archive.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Add an image to the workspace. The image appears inside a circular preview, where you can move it and adjust the zoom until the subject is framed the way you want."
                                        ],
                         "heading":  "How to crop an image into a circle"
                     },
                     {
                         "heading":  "Adjust the position and zoom",
                         "bullets":  [
                                         "Drag or reposition the image to center the subject.",
                                         "Use the zoom control to make the subject larger or smaller within the circle.",
                                         "Reset the adjustment when you want to start again."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "The area outside the circle is transparent. Download the result as a PNG, or process multiple images and download them together in a ZIP file."
                                        ],
                         "heading":  "Download a transparent PNG"
                     },
                     {
                         "paragraphs":  [
                                            "Your files are processed locally in your browser and are not uploaded. Add multiple images, including supported HEIC and HEIF files."
                                        ],
                         "heading":  "Private browser-based processing"
                     }
                 ]
};

export default content;
