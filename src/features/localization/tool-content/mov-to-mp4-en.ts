import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convert MOV to MP4 Online",
  intro: "Convert QuickTime MOV videos to MP4 directly in your browser. Process videos individually or in batches, with no re-encoding when the source streams are compatible.",
  sections: [
    {
      heading: "Convert MOV videos to MP4",
      paragraphs: [
        "The converter uses FFmpeg WebAssembly to copy the original video and audio streams into an MP4 container. Because the streams are copied rather than re-encoded, conversion can be faster and does not intentionally reduce their quality.",
        "Not every codec supported by a MOV file is compatible with MP4. Files with incompatible streams may fail to convert."
      ]
    },
    {
      heading: "How to convert MOV to MP4",
      bullets: [
        "Upload one or more MOV video files.",
        "Select a video to preview it if needed.",
        "Convert a single video or choose the batch conversion option.",
        "Download each MP4 file, or download a ZIP archive after batch conversion."
      ]
    },
    {
      heading: "File limits and compatibility",
      paragraphs: [
        "Each input file can be up to 250 MB. Conversion requires a browser that supports Web Workers and WebAssembly. The result depends on whether the original video and audio codecs are supported in an MP4 container."
      ]
    },
    {
      heading: "Batch conversion",
      paragraphs: [
        "Videos are processed sequentially. Successful conversions are collected into a ZIP archive when multiple files are converted together. Any failed files are reported individually."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Your files are processed locally in your browser and are not uploaded. FFmpeg runs in your browser using WebAssembly."
      ]
    }
  ]
};

export default content;
