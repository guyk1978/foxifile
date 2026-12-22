import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convert MP4 to GIF",
    "intro":  "Create animated GIFs from MP4 videos directly in your browser. Choose the clip, frame rate, and output width.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "The converter uses FFmpeg WebAssembly in your browser. It creates an optimized color palette first, then uses that palette to encode the GIF."
                                        ],
                         "heading":  "How it works"
                     },
                     {
                         "heading":  "Customize your GIF",
                         "bullets":  [
                                         "Choose the start time and duration of the clip.",
                                         "Select 10, 15, or 20 frames per second.",
                                         "Choose an output width of 320, 480, or 640 pixels."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "You can add multiple videos. They are processed sequentially, and successful GIFs are collected into a ZIP file."
                                        ],
                         "heading":  "Multiple files"
                     },
                     {
                         "paragraphs":  [
                                            "Files are processed locally in your browser and are not uploaded. Each input file can be up to 250 MB. Your browser must support Web Workers and WebAssembly."
                                        ],
                         "heading":  "Privacy and requirements"
                     }
                 ]
};

export default content;
