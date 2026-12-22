import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convert MP4 to MP3 Online",
    "intro":  "Extract audio from MP4 videos and save it as an MP3 file. Convert videos individually or process multiple files in one batch, directly in your browser.",
    "sections":  [
                     {
                         "heading":  "Extract audio from MP4 videos",
                         "paragraphs":  [
                                            "The converter uses FFmpeg WebAssembly to extract the first audio stream from an MP4 video and encode it as MP3. Videos without a supported audio stream cannot be converted."
                                        ]
                     },
                     {
                         "heading":  "How to convert MP4 to MP3",
                         "bullets":  [
                                         "Upload one or more MP4 video files.",
                                         "Preview a selected video if needed.",
                                         "Convert an individual video or choose the option to convert all videos.",
                                         "Download each MP3 file, or download a ZIP archive when converting multiple videos together."
                                     ]
                     },
                     {
                         "heading":  "Audio quality and file limits",
                         "paragraphs":  [
                                            "MP3 encoding uses the converter\u0027s quality setting. Each input MP4 file can be up to 250 MB. Conversion requires a browser that supports Web Workers and WebAssembly."
                                        ]
                     },
                     {
                         "heading":  "Batch conversion",
                         "paragraphs":  [
                                            "Convert multiple videos sequentially. When more than one video is processed together, successful MP3 files are collected into a ZIP archive. Files with conversion errors are reported individually."
                                        ]
                     },
                     {
                         "heading":  "Privacy",
                         "paragraphs":  [
                                            "Your files are processed locally in your browser and are not uploaded. The conversion engine runs in your browser using WebAssembly."
                                        ]
                     }
                 ]
};

export default content;
