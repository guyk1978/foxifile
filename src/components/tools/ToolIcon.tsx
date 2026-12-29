import {
  Activity,
  ArrowLeftRight,
  Battery,
  BookOpen,
  Braces,
  Calculator,
  Circle,
  Clock,
  Combine,
  Crop,
  Database,
  FileAudio,
  FileCode,
  FileImage,
  FileJson,
  FileMinus,
  FileOutput,
  FileSpreadsheet,
  FileText,
  FileType,
  FileVideo,

  Film,
  Fingerprint,
  FlipHorizontal,
  Fuel,
  FolderSync,
  Gauge,
  GitCompareArrows,
  Highlighter,
  Image,
  ImagePlus,
  Images,
  Printer,
  KeyRound,
  Layers,
  ListMinus,
  ListOrdered,

  Maximize,
  Music,
  PenLine,
  Pencil,
  QrCode,
  RotateCw,
  Ruler,
  ScanSearch,
  ScanText,
  Scissors,
  Shield,
  ShieldCheck,
  StickyNote,
  Thermometer,
  Type,
  UnlockKeyhole,

  Weight,
  WandSparkles,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const toolIcons: Record<string, LucideIcon> = {
  "compress-pdf": FileMinus,
  "repair-pdf": WandSparkles,
  "merge-pdf": Combine,
  "split-pdf": Scissors,
  "add-page-numbers": ListOrdered,
  "extract-pdf-pages": FileOutput,
  "compare-pdf": GitCompareArrows,
  "organize-pdf": Layers,
  "pdf-to-word": FileType,
  "pdf-to-excel": FileSpreadsheet,
  "word-to-pdf": FileText,
  "images-to-pdf": Images,
  "pdf-to-images": FileImage,
  "extract-images-from-pdf": Images,
  "edit-pdf": Pencil,
  "annotate-pdf": Highlighter,
  "sign-pdf": PenLine,
  "protect-pdf": ShieldCheck,
  "pdf-protection-lab": Shield,
  "unlock-pdf": UnlockKeyhole,
  "ocr-pdf": ScanText,
  "watermark-pdf": Image,
  "fill-pdf-forms": FileText,

  "compress-image": Image,
  "favicon-generator": ImagePlus,
  "svg-to-png": FileImage,
  "resize-image": Maximize,
  "convert-image": ArrowLeftRight,
  "remove-background": ImagePlus,
  "crop-image": Crop,
  "crop-pdf": Crop,
  "flatten-pdf": Layers,
  "remove-blank-pages": FileMinus,
  "heic-to-jpg": FileImage,
  "image-upscaler": WandSparkles,
  "circle-crop": Circle,
  "rotate-image": RotateCw,
  "flip-image": FlipHorizontal,
  "watermark-image": ImagePlus,
  "remove-image-metadata": Fingerprint,
  "image-to-text": ScanSearch,
  "blur-redact-image": Shield,
  "add-text-to-image": Type,
  "image-collage": Images,
  "photo-print": Printer,

  "mp4-to-mp3": FileAudio,
  "mov-to-mp4": FileVideo,
  "mp4-to-gif": Film,
  "m4a-to-mp3": Music,
  "wav-to-mp3": FileAudio,
  "flac-to-mp3": Music,

  "excel-to-csv": FileSpreadsheet,
  "excel-to-pdf": FileSpreadsheet,
  "csv-to-json": FileJson,
  "epub-to-pdf": BookOpen,
  "html-to-pdf": FileCode,

  "weight-converter": Weight,
  "length-converter": Ruler,
  "volume-converter": Calculator,
  "temperature-converter": Thermometer,
  "speed-converter": Gauge,
  "area-converter": Maximize,
  "time-converter": Clock,
  "pressure-converter": Gauge,
  "data-storage-converter": Database,
  "power-converter": Zap,
  "energy-converter": Battery,
  "frequency-converter": Activity,
  "torque-converter": RotateCw,
  "fuel-consumption-converter": Fuel,
  "angle-converter": Calculator,

  "sticky-notes": StickyNote,
  "qr-code-generator": QrCode,
  "bulk-qr-generator": QrCode,
  "word-counter": ListOrdered,
  "find-replace-text": ArrowLeftRight,
  "text-case-converter": Type,
  "json-formatter": Braces,
  "remove-duplicate-lines": ListMinus,
  "text-diff-checker": GitCompareArrows,
  "compare-folders": FolderSync,
  "markdown-editor": FileText,
  "password-generator": KeyRound,
};

type ToolIconProps = {
  slug: string;
  size?: number;
  className?: string;
};

export default function ToolIcon({
  slug,
  size = 20,
  className,
}: ToolIconProps) {
  const Icon = toolIcons[slug] ?? FileText;

  return (
    <Icon
      size={size}
      className={className}
      color="#2563EB"
      strokeWidth={1.9}
      aria-hidden="true"
      focusable="false"
    />
  );
}