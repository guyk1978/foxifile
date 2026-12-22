import type { ToolContent } from "./types";

const content: ToolContent = {
    title: "Add Text to Images",
    intro: "Add customizable text to your images. Create and edit multiple text layers, adjust their appearance and position, and export your finished images.",
    sections: [
        {
            heading: "Add and arrange text layers",
            bullets: [
                "Add multiple text layers to an image, select them, duplicate them, or delete them.",
                "Move, resize, and rotate text directly on the preview canvas.",
                "Change the order of text layers and use undo or redo to review your edits."
            ]
        },
        {
            heading: "Customize the appearance",
            paragraphs: [
                "Edit the text and choose a font, size, color, alignment, and opacity. Apply bold, italic, and underline formatting.",
                "Preview your changes while editing. Work with multiple images in one session and customize the text on each image separately."
            ]
        },
        {
            heading: "Export your images",
            paragraphs: [
                "Download edited images as PNG, JPG, or WebP. Adjust the output quality for JPG and WebP formats.",
                "When you edit multiple images, download the results together in a ZIP archive."
            ]
        },
        {
            heading: "Private processing in your browser",
            paragraphs: [
                "Your images are processed locally in your browser and are not uploaded. Supported formats include JPEG, PNG, WebP, BMP, HEIC, and HEIF."
            ]
        }
    ]
};

export default content;