export type ToolCategory = "pdf" | "image" | "converter" | "productivity";

export type ToolDefinition = {
  slug: string;
  name: string;
  category: ToolCategory;
  categories: string[];
  tags: string[];
  description: string;
};

export const tools: ToolDefinition[] = [
  {
    slug: "compress-pdf",
    name: "Compress PDF",
    category: "pdf",
    categories: ["PDF Tools", "Document Optimization", "Compression"],
    tags: ["pdf", "compress", "reduce-size", "optimize", "document"],
    description: "Reduce PDF file size while preserving quality."
  },
  {
    slug: "repair-pdf",
    name: "Repair PDF",
    category: "pdf",
    categories: ["PDF Tools", "Document Repair", "Recovery"],
    tags: ["pdf", "repair", "recover", "fix", "document"],
    description: "Attempt to repair and rebuild damaged PDF files."
  },
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    category: "pdf",
    categories: ["PDF Tools", "Document Management", "Batch Processing"],
    tags: ["pdf", "merge", "combine", "join", "batch", "document"],
    description: "Combine multiple PDF files into one document."
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    category: "pdf",
    categories: ["PDF Tools", "Document Management"],
    tags: ["pdf", "split", "extract", "pages", "document"],
    description: "Separate a PDF into individual files or page ranges."
  },
  {
    slug: "add-page-numbers",
    name: "Add Page Numbers",
    category: "pdf",
    categories: ["PDF Tools", "Document Management"],
    tags: ["pdf", "page-numbers", "numbering", "pagination", "document"],
    description: "Add customizable page numbers to PDF files."
  },
  {
    slug: "extract-pdf-pages",
    name: "Extract PDF Pages",
    category: "pdf",
    categories: ["PDF Tools", "Document Management"],
    tags: ["pdf", "extract", "pages", "page-selection", "page-ranges"],
    description: "Extract selected pages from a PDF into one or more new files."
  },
  {
    slug: "compare-pdf",
    name: "Compare PDF",
    category: "pdf",
    categories: ["PDF Tools", "Document Management"],
    tags: ["pdf", "compare", "differences", "documents"],
    description: "Compare two PDF files and identify added or removed text page by page."
  },
  {
    slug: "organize-pdf",
    name: "Organize PDF",
    category: "pdf",
    categories: ["PDF Tools", "Document Management"],
    tags: ["pdf", "organize", "reorder", "rotate", "pages", "document"],
    description: "Reorder, rotate, and remove PDF pages."
  },
  {
    slug: "pdf-to-word",
    name: "PDF to Word",
    category: "pdf",
    categories: ["PDF Tools", "Converters", "Office Documents"],
    tags: ["pdf", "word", "docx", "converter", "editable", "document"],
    description: "Convert PDF documents into editable Word files."
  },
  {
    slug: "pdf-to-excel",
    name: "PDF to Excel",
    category: "pdf",
    categories: ["PDF Tools", "Converters", "Office Documents"],
    tags: ["pdf", "excel", "xlsx", "spreadsheet", "table", "converter"],
    description: "Extract tables from PDF pages into an Excel workbook."
  },
  {
    slug: "word-to-pdf",
    name: "Word to PDF",
    category: "pdf",
    categories: ["PDF Tools", "Converters", "Office Documents"],
    tags: ["word", "pdf", "docx", "converter", "document"],
    description: "Convert Word documents into PDF files."
  },
  {
    slug: "images-to-pdf",
    name: "Images to PDF",
    category: "pdf",
    categories: ["PDF Tools", "Converters", "Image Processing"],
    tags: ["images", "pdf", "jpg", "png", "converter", "batch"],
    description: "Turn images into a single PDF document."
  },
  {
    slug: "extract-images-from-pdf",
    name: "Extract Images from PDF",
    category: "pdf",
    categories: ["PDF Tools", "Image Processing"],
    tags: ["pdf", "images", "extract", "embedded-images", "png"],
    description: "Extract embedded image objects from PDF files."
  },
  {
    slug: "pdf-to-images",
    name: "PDF to Images",
    category: "pdf",
    categories: ["PDF Tools", "Converters", "Image Processing"],
    tags: ["pdf", "images", "jpg", "png", "extractor", "converter"],
    description: "Convert PDF pages into image files."
  },
  {
    slug: "edit-pdf",
    name: "Edit PDF",
    category: "pdf",
    categories: ["PDF Tools", "Document Modification"],
    tags: ["pdf", "edit", "modify", "text", "document"],
    description: "Make changes to PDF documents."
  },
  {
    slug: "annotate-pdf",
    name: "Annotate PDF",
    category: "pdf",
    categories: ["PDF Tools", "Document Modification"],
    tags: ["pdf", "annotate", "annotation", "highlight", "notes", "draw"],
    description: "Add highlights, notes, and drawings to PDF documents."
  },
  {
    slug: "flatten-pdf",
    name: "Flatten PDF",
    category: "pdf",
    categories: ["PDF Tools", "Document Modification"],
    tags: ["pdf", "flatten", "form fields", "rasterize", "annotations"],
    description: "Flatten PDF form fields or rasterize all visible page content."
  },
  {
    slug: "remove-blank-pages",
    name: "Remove Blank Pages",
    category: "pdf",
    categories: ["PDF Tools", "Document Modification"],
    tags: ["pdf", "remove blank pages", "blank pages", "clean", "pages"],
    description: "Detect and remove blank pages from PDF documents."
  },
  {
    slug: "crop-pdf",
    name: "Crop PDF",
    category: "pdf",
    categories: ["PDF Tools", "Document Modification"],
    tags: ["pdf", "crop", "trim", "margins", "pages"],
    description: "Crop PDF page margins or select custom crop areas."
  },
  {
    slug: "sign-pdf",
    name: "Sign PDF",
    category: "pdf",
    categories: ["PDF Tools", "Security & Signing"],
    tags: ["pdf", "sign", "signature", "security", "document"],
    description: "Add your signature to a PDF document."
  },
  {
    slug: "protect-pdf",
    name: "Protect PDF",
    category: "pdf",
    categories: ["PDF Tools", "Security & Signing"],
    tags: ["pdf", "protect", "password", "encrypt", "security"],
    description: "Protect PDF files with a password."
  },
  {
    slug: "pdf-protection-lab",
    name: "PDF Page Protection",
    category: "pdf",
    categories: ["PDF Tools", "Security & Signing", "Advanced Tools"],
    tags: ["pdf", "protect", "password", "permissions", "security", "advanced"],
    description: "Protect individual PDF pages with separate passwords and controlled page access."
  },
  {
    slug: "unlock-pdf",
    name: "Unlock PDF",
    category: "pdf",
    categories: ["PDF Tools", "Security & Signing"],
    tags: ["pdf", "unlock", "decrypt", "password", "security"],
    description: "Remove password protection from supported PDFs."
  },
  {
    slug: "ocr-pdf",
    name: "OCR PDF",
    category: "pdf",
    categories: ["PDF Tools", "OCR & Text Extraction"],
    tags: ["pdf", "ocr", "text-recognition", "scanned", "document"],
    description: "Recognize text in scanned PDF documents."
  },
  {
    slug: "watermark-pdf",
    name: "Watermark PDF",
    category: "pdf",
    categories: ["PDF Tools", "Document Styling"],
    tags: ["pdf", "watermark", "branding", "security", "document"],
    description: "Add a watermark to PDF pages."
  },
  {
    slug: "fill-pdf-forms",
    name: "Fill PDF Forms",
    category: "pdf",
    categories: ["PDF Tools", "Document Management"],
    tags: ["pdf", "forms", "fill", "interactive", "document"],
    description: "Fill in interactive PDF form fields."
  },

  {
    slug: "compress-image",
    name: "Compress Image",
    category: "image",
    categories: ["Image Tools", "Compression", "Optimization"],
    tags: ["image", "compress", "reduce-size", "jpg", "png", "optimize"],
    description: "Reduce image file size."
  },
  {
    slug: "favicon-generator",
    name: "Favicon Generator",
    category: "image",
    categories: ["Image Tools", "Web & Branding"],
    tags: ["favicon", "icon", "website", "branding", "png", "ico", "svg"],
    description: "Create favicon and app icons in multiple sizes."
  },
  {
    slug: "psd-to-png",
    name: "PSD to PNG Converter",
    category: "image",
    categories: ["Image Tools", "Converters"],
    tags: ["psd", "psb", "png", "photoshop", "convert", "image"],
    description: "Convert PSD and PSB files to transparent PNG images."
  },  {
    slug: "svg-to-png",
    name: "SVG to PNG",
    category: "image",
    categories: ["Image Tools", "Converters"],
    tags: ["svg", "png", "convert", "vector", "image"],
    description: "Convert SVG files to PNG images."
  },
  {
    slug: "png-to-ico",
    name: "PNG to ICO",
    category: "image",
    categories: ["Image Tools", "Converters", "Web & Branding"],
    tags: ["png", "ico", "favicon", "icon", "convert", "image"],
    description: "Convert PNG images into ICO files with multiple icon sizes."
  },
  {
    slug: "image-color-picker",
    name: "Image Color Picker",
    category: "image",
    categories: ["Image Tools", "Color & Design"],
    tags: ["image", "color", "picker", "eyedropper", "hex", "rgb", "design"],
    description: "Pick colors from any point in an image and copy HEX, RGB, and RGBA values."
  },
  {
    slug: "resize-image",
    name: "Resize Image",
    category: "image",
    categories: ["Image Tools", "Editing & Adjustment"],
    tags: ["image", "resize", "dimensions", "scale", "editing"],
    description: "Change image dimensions."
  },
  {
    slug: "convert-image",
    name: "Convert Image",
    category: "image",
    categories: ["Image Tools", "Converters"],
    tags: ["image", "converter", "jpg", "png", "webp", "format"],
    description: "Convert images between popular formats."
  },
  {
    slug: "remove-background",
    name: "Remove Background",
    category: "image",
    categories: ["Image Tools", "AI & Advanced Editing"],
    tags: ["image", "remove-background", "transparent", "cutout", "ai"],
    description: "Remove the background from an image."
  },
  {
    slug: "crop-image",
    name: "Crop Image",
    category: "image",
    categories: ["Image Tools", "Editing & Adjustment"],
    tags: ["image", "crop", "cut", "dimensions", "editing"],
    description: "Crop an image to the area you need."
  },
  {
    slug: "heic-to-jpg",
    name: "HEIC to JPG",
    category: "image",
    categories: ["Image Tools", "Converters"],
    tags: ["image", "heic", "jpg", "apple", "converter"],
    description: "Convert HEIC photos into JPG images."
  },
  {
    slug: "image-upscaler",
    name: "Image Upscaler",
    category: "image",
    categories: ["Image Tools", "AI & Advanced Editing", "Enhancement"],
    tags: ["image", "upscale", "resolution", "enhance", "ai"],
    description: "Increase image resolution."
  },
  {
    slug: "circle-crop",
    name: "Circle Crop",
    category: "image",
    categories: ["Image Tools", "Editing & Adjustment"],
    tags: ["image", "crop", "circle", "avatar", "editing"],
    description: "Crop an image into a circle."
  },
  {
    slug: "rotate-image",
    name: "Rotate Image",
    category: "image",
    categories: ["Image Tools", "Editing & Adjustment"],
    tags: ["image", "rotate", "orientation", "editing"],
    description: "Rotate images to the correct orientation."
  },
  {
    slug: "flip-image",
    name: "Flip Image",
    category: "image",
    categories: ["Image Tools", "Editing & Adjustment"],
    tags: ["image", "flip", "mirror", "editing"],
    description: "Flip images horizontally or vertically."
  },
  {
    slug: "watermark-image",
    name: "Watermark Image",
    category: "image",
    categories: ["Image Tools", "Branding"],
    tags: ["image", "watermark", "branding", "copyright"],
    description: "Add a watermark to an image."
  },
  {
    slug: "remove-image-metadata",
    name: "Remove Image Metadata",
    category: "image",
    categories: ["Image Tools", "Privacy & Security"],
    tags: ["image", "metadata", "exif", "privacy", "strip"],
    description: "Remove embedded metadata from image files."
  },
  {
    slug: "image-to-text",
    name: "Image to Text (OCR)",
    category: "image",
    categories: ["Image Tools", "OCR & Text Extraction"],
    tags: ["image", "ocr", "text-recognition", "extract"],
    description: "Extract text from images."
  },
  {
    slug: "blur-redact-image",
    name: "Blur & Redact Image",
    category: "image",
    categories: ["Image Tools", "Privacy & Security"],
    tags: ["image", "blur", "redact", "privacy", "sensitive"],
    description: "Blur or cover sensitive image areas."
  },
  {
    slug: "add-text-to-image",
    name: "Add Text to Image",
    category: "image",
    categories: ["Image Tools", "Editing & Adjustment"],
    tags: ["image", "text", "overlay", "caption", "editing"],
    description: "Place text on top of an image."
  },


  {
    slug: "image-collage",
    name: "Image Collage",
    category: "image",
    categories: ["Image Tools", "Editing & Adjustment"],
    tags: ["image", "collage", "photo-grid", "layout", "editing"],
    description: "Create photo collages with customizable layouts and shapes."
  },
{
    slug: "photo-print",
    name: "Photo Print",
    category: "image",
    categories: ["Image Tools", "Editing & Adjustment"],
    tags: ["photo", "print", "photos", "pdf", "layout"],
    description: "Arrange photos on printable pages and export them as a PDF."
  },

];

export const converterTools: ToolDefinition[] = [
  {
    slug: "mp4-to-mp3",
    name: "MP4 to MP3",
    category: "converter",
    categories: ["Converters", "Audio & Video", "Media Processing"],
    tags: ["mp4", "mp3", "audio", "video", "converter", "extract"],
    description: "Extract audio from MP4 video files."
  },
  {
    slug: "mov-to-mp4",
    name: "MOV to MP4",
    category: "converter",
    categories: ["Converters", "Audio & Video", "Media Processing"],
    tags: ["mov", "mp4", "video", "converter", "apple"],
    description: "Convert MOV videos into MP4 format."
  },
  {
    slug: "mp4-to-gif",
    name: "MP4 to GIF",
    category: "converter",
    categories: ["Converters", "Audio & Video", "Image Processing"],
    tags: ["mp4", "gif", "animation", "video", "converter"],
    description: "Create animated GIFs from MP4 videos."
  },
  {
    slug: "m4a-to-mp3",
    name: "M4A to MP3",
    category: "converter",
    categories: ["Converters", "Audio & Video", "Media Processing"],
    tags: ["m4a", "mp3", "audio", "converter", "apple"],
    description: "Convert M4A audio files into MP3 format."
  },
  {
    slug: "wav-to-mp3",
    name: "WAV to MP3",
    category: "converter",
    categories: ["Converters", "Audio & Video", "Media Processing"],
    tags: ["wav", "mp3", "audio", "converter", "batch"],
    description: "Convert WAV audio files into MP3 format."
  },
  {
    slug: "flac-to-mp3",
    name: "FLAC to MP3",
    category: "converter",
    categories: ["Converters", "Audio & Video", "Media Processing"],
    tags: ["flac", "mp3", "audio", "converter", "lossless", "batch"],
    description: "Convert FLAC audio files into MP3 format."
  },
  {
    slug: "excel-to-csv",
    name: "Excel to CSV",
    category: "converter",
    categories: ["Converters", "Spreadsheets & Data", "Batch Processing"],
    tags: ["excel", "csv", "spreadsheet", "xlsx", "converter", "batch", "data"],
    description: "Convert Excel spreadsheets into CSV files."
  },
  {
    slug: "excel-to-pdf",
    name: "Excel to PDF",
    category: "converter",
    categories: ["Converters", "Spreadsheets & Data", "Batch Processing"],
    tags: ["excel", "pdf", "spreadsheet", "xlsx", "xls", "converter", "batch"],
    description: "Convert Excel spreadsheets into PDF files."
  },
  {
    slug: "csv-splitter",
    name: "CSV Splitter",
    category: "converter",
    categories: ["Converters", "Spreadsheets & Data", "Batch Processing"],
    tags: ["csv", "split", "splitter", "spreadsheet", "rows", "converter", "batch", "data"],
    description: "Split large CSV files into smaller parts by row count."
  },
  {
    slug: "csv-to-json",
    name: "CSV to JSON",
    category: "converter",
    categories: ["Converters", "Spreadsheets & Data", "Developer Utils", "Batch Processing"],
    tags: ["csv", "json", "data", "developer", "converter", "batch", "parsing"],
    description: "Convert CSV data into JSON format."
  },
  {
    slug: "epub-to-pdf",
    name: "EPUB to PDF",
    category: "converter",
    categories: ["Converters", "Documents & E-Books", "PDF Tools", "Batch Processing"],
    tags: ["epub", "pdf", "ebook", "converter", "document", "batch", "print"],
    description: "Convert EPUB e-books into PDF documents."
  },
  {
    slug: "html-to-pdf",
    name: "HTML to PDF",
    category: "converter",
    categories: ["Converters", "Documents & Web", "PDF Tools", "Developer Utils"],
    tags: ["html", "pdf", "web", "converter", "document", "print", "archive"],
    description: "Convert HTML files into PDF documents."
  },
  {
    slug: "weight-converter",
    name: "Weight Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["weight", "mass", "kilogram", "gram", "pound", "ounce", "stone", "units", "converter"],
    description: "Convert between metric, imperial, US, and specialized weight units."
  },
  {
    slug: "length-converter",
    name: "Length Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["length", "distance", "millimeter", "centimeter", "meter", "kilometer", "inch", "foot", "yard", "mile", "nautical mile", "units", "converter"],
    description: "Convert between metric and imperial length and distance units."
  },
  {
    slug: "volume-converter",
    name: "Volume Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["volume", "capacity", "milliliter", "liter", "cubic meter", "teaspoon", "tablespoon", "fluid ounce", "cup", "pint", "quart", "gallon", "units", "converter"],
    description: "Convert between metric, US, and imperial volume units."
  },
  {
    slug: "temperature-converter",
    name: "Temperature Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["temperature", "celsius", "fahrenheit", "kelvin", "thermometer", "units", "converter"],
    description: "Convert between Celsius, Fahrenheit, and Kelvin."
  },
  {
    slug: "speed-converter",
    name: "Speed Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["speed", "velocity", "kilometer per hour", "km/h", "miles per hour", "mph", "meters per second", "knots", "mach", "units", "converter"],
    description: "Convert between km/h, mph, m/s, knots, feet per second, and Mach."
  },
  {
    slug: "area-converter",
    name: "Area Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["area", "square millimeter", "square centimeter", "square meter", "square kilometer", "hectare", "square inch", "square foot", "square yard", "square mile", "acre", "units", "converter"],
    description: "Convert between metric, imperial, and land measurement units."
  },
  {
    slug: "time-converter",
    name: "Time Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["time", "duration", "millisecond", "microsecond", "second", "minute", "hour", "day", "week", "month", "year", "decade", "units", "converter"],
    description: "Convert between time units, from microseconds to average months, years, and decades."
  },
  {
    slug: "pressure-converter",
    name: "Pressure Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["pressure", "pascal", "kilopascal", "megapascal", "bar", "millibar", "psi", "atmosphere", "torr", "mmhg", "inhg", "units", "converter"],
    description: "Convert between metric and imperial pressure units."
  },
  {
    slug: "data-storage-converter",
    name: "Data Storage Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["data", "storage", "digital", "bit", "byte", "kilobyte", "megabyte", "gigabyte", "terabyte", "petabyte", "kibibyte", "mebibyte", "gibibyte", "tebibyte", "units", "converter"],
description: "Convert between decimal and binary digital storage units, from bits to petabytes."
},
{
slug: "power-converter",
name: "Power Converter",
category: "converter",
categories: ["Converters"],
tags: ["power", "watt", "kilowatt", "megawatt", "horsepower", "btu", "btu per hour", "kva", "power factor", "units", "converter"],
description: "Convert between watts, kilowatts, megawatts, horsepower, BTU/h, and kVA."
  },
  {
    slug: "energy-converter",
    name: "Energy Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["energy", "joule", "kilojoule", "calorie", "kilocalorie", "watt-hour", "kilowatt-hour", "btu", "units", "converter"],
    description: "Convert between joules, kilojoules, calories, kilocalories, watt-hours, kilowatt-hours, and BTU."
  },
  {
    slug: "frequency-converter",
    name: "Frequency Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["frequency", "hertz", "hz", "kilohertz", "khz", "megahertz", "mhz", "gigahertz", "ghz", "terahertz", "thz", "rpm", "revolutions per minute", "units", "converter"],
    description: "Convert between hertz, kilohertz, megahertz, gigahertz, terahertz, and revolutions per minute."
  },
  {
    slug: "torque-converter",
    name: "Torque Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["torque", "newton meter", "nm", "kilonewton meter", "knm", "pound-foot", "lb-ft", "pound-inch", "lb-in", "kilogram-force meter", "kgf-m", "units", "converter"],
    description: "Convert torque between metric, imperial, and gravitational units."
  },
  {
    slug: "fuel-consumption-converter",
    name: "Fuel Consumption Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["fuel", "consumption", "fuel economy", "miles per gallon", "mpg", "liters per 100 kilometers", "km per liter", "vehicle", "units", "converter"],
    description: "Convert fuel consumption between L/100 km, km/L, US MPG, and UK MPG."
  },
  {
    slug: "angle-converter",
    name: "Angle Converter",
    category: "converter",
    categories: ["Converters"],
    tags: ["angle", "degree", "degrees", "radian", "radians", "gradian", "gon", "arcminute", "arcsecond", "revolution", "rotation", "units", "converter"],
    description: "Convert angles between degrees, radians, gradians, arcminutes, arcseconds, and revolutions."
  }
];

export const productivityTools: ToolDefinition[] = [
  {
    slug: "compare-folders",
    name: "Compare Folders",
    category: "productivity",
    categories: ["Productivity Tools", "File Management"],
    tags: ["compare-folders", "folder-comparison", "directory-comparison", "file-diff", "compare-files", "folder-sync", "productivity"],
    description: "Compare two folders recursively, identify added, missing, changed and identical files, and download a CSV comparison report.",
  },
  {
    slug: "sticky-notes",
    name: "Sticky Notes",
    category: "productivity",
    categories: ["Productivity Tools"],
    tags: ["sticky-notes", "notes", "organize", "productivity"],
    description: "Create, organize, and save personal notes in your browser.",
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    category: "productivity",
    categories: ["Productivity Tools"],
    tags: ["qr-code", "qr-generator", "barcode", "url", "wifi", "contact", "productivity"],
    description: "Create QR codes for websites, text, Wi-Fi networks and contact details.",
  },
  {
    slug: "bulk-qr-generator",
    name: "Bulk QR Generator",
    category: "productivity",
    categories: ["Productivity Tools", "Batch Processing"],
    tags: ["bulk-qr", "bulk-qr-generator", "qr-code", "qr-generator", "batch", "csv", "excel", "productivity"],
    description: "Generate multiple QR codes from pasted text, CSV, or Excel files and download them individually or as a ZIP archive.",
  },
  {
    slug: "word-counter",
    name: "Word Counter",
    category: "productivity",
    categories: ["Productivity Tools"],
    tags: ["word-counter", "word-count", "character-count", "writing", "text", "productivity"],
    description: "Count words, characters, sentences and paragraphs, and estimate reading and speaking time.",
  },
  {
    slug: "find-replace-text",
    name: "Find & Replace Text",
    category: "productivity",
    categories: ["Productivity Tools"],
    tags: ["find-and-replace", "find-replace-text", "replace-text", "search-text", "text-editor", "text", "productivity"],
    description: "Find text in your content and replace all matching occurrences with new text.",
  },
  {
    slug: "text-case-converter",
    name: "Text Case Converter",
    category: "productivity",
    categories: ["Productivity Tools"],
    tags: ["text-case", "uppercase", "lowercase", "camel-case", "snake-case", "kebab-case", "text", "productivity"],
    description: "Convert text between uppercase, lowercase, title case and programming naming formats.",
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    category: "productivity",
    categories: ["Productivity Tools"],
    tags: ["json", "json-formatter", "json-beautifier", "json-minifier", "json-validator", "developer", "productivity"],
    description: "Format, minify and validate JSON data directly in your browser.",
  },
  {
    slug: "remove-duplicate-lines",
    name: "Remove Duplicate Lines",
    category: "productivity",
    categories: ["Productivity Tools"],
    tags: ["remove-duplicate-lines", "duplicate-lines", "text-cleaner", "deduplicate", "text", "productivity"],
    description: "Remove repeated lines from text, choose which occurrence to keep, and customize matching options.",
  },
  {
    slug: "text-diff-checker",
    name: "Text Diff Checker",
    category: "productivity",
    categories: ["Productivity Tools"],
    tags: ["text-diff", "diff-checker", "text-comparison", "compare-text", "added-lines", "removed-lines", "productivity"],
    description: "Compare two versions of text and identify added, removed, and unchanged lines.",
  },
  {
    slug: "markdown-editor",
    name: "Markdown Editor",
    category: "productivity",
    categories: ["Productivity Tools"],
    tags: ["markdown", "editor", "text", "formatting", "writing", "document", "productivity"],
    description: "Write, format, and preview Markdown in real time. Copy your Markdown or download it as a file.",
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    category: "productivity",
    categories: ["Productivity Tools", "Security", "Privacy"],
    tags: ["password-generator", "password", "secure-password", "random-password", "security", "privacy", "productivity"],
    description: "Generate strong, random passwords securely in your browser.",
  },
];
export const pdfTools = tools.filter((tool) => tool.category === "pdf");
export const imageTools = tools.filter((tool) => tool.category === "image");
export const allTools = [...tools, ...converterTools, ...productivityTools];

export function getToolBySlug(slug: string) {
  return allTools.find((tool) => tool.slug === slug);
}

/**
 * פונקציה משודרגת לשליפה חכמה של כלים קשורים (More tools you might like)
 * משלבת התאמה קטגוריאלית יחד עם חפיפה בתגיות משותפות (Tags overlap score)
 */
export function getRelatedTools(
  currentSlug: string,
  categoryOrLimit?: string | number,
  requestedLimit = 12
): ToolDefinition[] {
  const currentTool = getToolBySlug(currentSlug);

  const limit = Math.min(
    12,
    Math.max(
      0,
      Math.floor(
        typeof categoryOrLimit === "number"
          ? categoryOrLimit
          : requestedLimit
      )
    )
  );

  if (!currentTool || limit === 0) {
    return [];
  }

  const catalog: ToolDefinition[] = [];
  const seenSlugs = new Set<string>();

  for (const tool of allTools) {
    if (!seenSlugs.has(tool.slug)) {
      seenSlugs.add(tool.slug);
      catalog.push(tool);
    }
  }

  const categoryFrequency = new Map<string, number>();
  const tagFrequency = new Map<string, number>();

  for (const tool of catalog) {
    for (const category of new Set(tool.categories)) {
      categoryFrequency.set(
        category,
        (categoryFrequency.get(category) ?? 0) + 1
      );
    }

    for (const tag of new Set(tool.tags)) {
      tagFrequency.set(tag, (tagFrequency.get(tag) ?? 0) + 1);
    }
  }

  const currentCategories = new Set(currentTool.categories);
  const currentTags = new Set(currentTool.tags);

  const scoredCandidates = catalog
    .filter((tool) => tool.slug !== currentSlug)
    .map((tool, index) => {
      let score = 0;

      if (tool.category === currentTool.category) {
        score += 1.5;
      }

      for (const category of new Set(tool.categories)) {
        if (currentCategories.has(category)) {
          const frequency = categoryFrequency.get(category) ?? 0;
          if (frequency > 0) {
            score += 6 / Math.sqrt(frequency);
          }
        }
      }

      for (const tag of new Set(tool.tags)) {
        if (currentTags.has(tag)) {
          const frequency = tagFrequency.get(tag) ?? 0;
          if (frequency > 0) {
            score += 8 / Math.sqrt(frequency);
          }
        }
      }

      return { tool, score, index };
    });

  return scoredCandidates
    .filter((item) => item.score >= 5.5)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map((item) => item.tool);
}
export function slugifyUrlSegment(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, "-");
}

export function getCategoryUrl(category: string) {
  return `/tools/category/${encodeURIComponent(slugifyUrlSegment(category))}`;
}

export function getTagUrl(tag: string) {
  return `/tools/tag/${encodeURIComponent(slugifyUrlSegment(tag))}`;
}
