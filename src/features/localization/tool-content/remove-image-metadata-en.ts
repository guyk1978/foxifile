import type { ToolContent } from "./types";

const content: ToolContent = {
    "title": "Remove Image Metadata Online",
    "intro": "Remove embedded metadata from images by creating clean, re-encoded copies in your browser. Process multiple images and download them individually or as a ZIP file.",
    "sections": [
        {
            "heading": "How metadata removal works",
            "paragraphs": [
                "The tool redraws each image onto a new canvas and exports a fresh image file. This removes embedded metadata that is not carried over during the export, such as common EXIF information."
            ]
        },
        {
            "heading": "Add and process multiple images",
            "bullets": [
                "Add JPEG, PNG, WebP, HEIC, or HEIF images.",
                "Process images individually or handle multiple files in one session.",
                "Download each processed image or package the results into a ZIP archive."
            ]
        },
        {
            "heading": "Output formats and image quality",
            "paragraphs": [
                "JPEG, PNG, and WebP images are exported in their respective formats. HEIC and HEIF inputs are converted to PNG. Re-encoding can change file size or image characteristics, so keep your original files if you need an untouched copy."
            ]
        },
        {
            "heading": "Private processing in your browser",
            "paragraphs": [
                "Your images are processed locally in your browser and are not uploaded. The tool creates new image files without sending your photos to a server."
            ]
        }
    ]
};

export default content;