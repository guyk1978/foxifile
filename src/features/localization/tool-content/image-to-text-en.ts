import type { ToolContent } from "./types";
const content: ToolContent = {
    title: "Convert Images to Text Online",
    intro: "Extract editable text from images using OCR. Recognize text in 11 languages, review and edit the result, then copy it or download TXT files.",
    sections: [
        { heading: "How image-to-text OCR works", paragraphs: ["Optical character recognition (OCR) analyzes an image and identifies characters and words. This tool uses Tesseract OCR in your browser and loads its engine and language data from FoxiFile app files."] },
        { heading: "Add images and choose languages", bullets: ["Upload JPG, JPEG, PNG, WebP, BMP, HEIC, or HEIF images.", "Choose from 11 languages: English, Hebrew, Arabic, Spanish, French, German, Italian, Portuguese, Russian, Simplified Chinese, and Japanese.", "Process multiple images in one session, with separate extracted text for each image."] },
        { heading: "Review, copy, and download text", bullets: ["Review and edit recognized text.", "Copy the result to your clipboard.", "Download a single result as TXT or multiple results in a ZIP archive."] },
        { heading: "Image limits and recognition accuracy", paragraphs: ["Each image can be up to 40 MB and 100 megapixels. Images are resized when needed to meet OCR processing limits.", "Accuracy depends on resolution, sharpness, contrast, orientation, and the selected language. Handwriting, unusual fonts, complex layouts, and low-quality images may produce errors. Always review the result; OCR does not guarantee perfect transcription."] },
        { heading: "Private processing in your browser", paragraphs: ["Image recognition runs in your browser. Images are not uploaded to a FoxiFile processing server. The OCR engine and language data are loaded from app files and may be cached by your browser."] }
    ]
};
export default content;