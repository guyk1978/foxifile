import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convert M4A to MP3",
    "intro":  "Convert M4A audio files to MP3 directly in your browser. Preview your original audio and the converted result before downloading.",
    "sections":  [
                     {
                         "heading":  "How M4A to MP3 conversion works",
                         "paragraphs":  [
                                            "The converter uses FFmpeg WebAssembly and the MP3 encoder to process audio in your browser. Add an M4A file, start the conversion, and download the resulting MP3."
                                        ]
                     },
                     {
                         "heading":  "Convert one file or multiple files",
                         "bullets":  [
                                         "Convert individual M4A files and download each MP3 separately.",
                                         "Multiple files are processed sequentially, and successful results are packaged into a ZIP archive.",
                                         "Preview the original audio and converted MP3 when available."
                                     ]
                     },
                     {
                         "heading":  "File size and browser requirements",
                         "bullets":  [
                                         "Each input file can be up to 250 MB.",
                                         "Your browser must support Web Workers and WebAssembly.",
                                         "Conversion time depends on file size, audio length, and device performance."
                                     ]
                     },
                     {
                         "heading":  "Privacy and local processing",
                         "paragraphs":  [
                                            "Your audio files are processed locally in your browser and are not uploaded to a server. The conversion runs on your device."
                                        ]
                     }
                 ]
};

export default content;
