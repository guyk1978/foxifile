import ImageUpscalerWorkspace from "@/features/image/ImageUpscalerWorkspace";
import Mp4ToGifWorkspace from "@/features/converters/Mp4ToGifWorkspace";
import Mp4ToMp3Workspace from "@/features/converters/Mp4ToMp3Workspace";
import M4aToMp3Workspace from "@/features/converters/M4aToMp3Workspace";
import WavToMp3Workspace from "@/features/converters/WavToMp3Workspace";
import FlacToMp3Workspace from "@/features/converters/FlacToMp3Workspace";
import ExcelToCsvWorkspace from "@/features/converters/ExcelToCsvWorkspace";
import ExcelToPdfWorkspace from "@/features/converters/ExcelToPdfWorkspace";
import CsvToJsonWorkspace from "@/features/converters/CsvToJsonWorkspace";
import CsvSplitterWorkspace from "@/features/converters/CsvSplitterWorkspace";
import EpubToPdfWorkspace from "@/features/converters/EpubToPdfWorkspace";
import HtmlToPdfWorkspace from "@/features/converters/HtmlToPdfWorkspace";
import MovToMp4Workspace from "@/features/converters/MovToMp4Workspace";
import CompressImageWorkspace from "@/features/image/CompressImageWorkspace";
import FaviconGeneratorWorkspace from "@/features/image/FaviconGeneratorWorkspace";
import SvgToPngWorkspace from "@/features/image/SvgToPngWorkspace";
import PngToIcoWorkspace from "@/features/image/PngToIcoWorkspace";
import PsdToPngWorkspace from "@/features/image/PsdToPngWorkspace";
import ImageColorPickerWorkspace from "@/features/image/ImageColorPickerWorkspace";
import ResizeImageWorkspace from "@/features/image/ResizeImageWorkspace";
import ConvertImageWorkspace from "@/features/image/ConvertImageWorkspace";
import RemoveBackgroundWorkspace from "@/features/image/RemoveBackgroundWorkspace";
import CropImageWorkspace from "@/features/image/CropImageWorkspace";
import CircleCropWorkspace from "@/features/image/CircleCropWorkspace";
import RotateImageWorkspace from "@/features/image/RotateImageWorkspace";
import FlipImageWorkspace from "@/features/image/FlipImageWorkspace";
import WatermarkImageWorkspace from "@/features/image/WatermarkImageWorkspace";
import RemoveImageMetadataWorkspace from "@/features/image/RemoveImageMetadataWorkspace";
import ImageToTextWorkspace from "@/features/image/ImageToTextWorkspace";
import HeicToJpgWorkspace from "@/features/image/HeicToJpgWorkspace";
import BlurRedactImageWorkspace from "@/features/image/BlurRedactImageWorkspace";
import AddTextToImageWorkspace from "@/features/image/AddTextToImageWorkspace";
import ImageCollageWorkspace from "@/features/image/ImageCollageWorkspace";
import PhotoPrintWorkspace from "@/features/image/PhotoPrintWorkspace";
import ToolPageShell from "@/components/tools/ToolPageShell";
import LocalizedToolPlaceholder from "@/components/tools/LocalizedToolPlaceholder";
import type { ToolDefinition } from "@/config/tools";
import PdfToolWorkspace from "@/features/pdf/PdfToolWorkspace";
import SplitPdfWorkspace from "@/features/pdf/SplitPdfWorkspace";
import AddPageNumbersWorkspace from "@/features/pdf/AddPageNumbersWorkspace";
import ExtractPdfPagesWorkspace from "@/features/pdf/ExtractPdfPagesWorkspace";
import OrganizePdfWorkspace from "@/features/pdf/OrganizePdfWorkspace";
import ComparePdfWorkspace from "@/features/pdf/ComparePdfWorkspace";
import CompressPdfWorkspace from "@/features/pdf/CompressPdfWorkspace";
import RepairPdfWorkspace from "@/features/pdf/RepairPdfWorkspace";
import PdfToWordWorkspace from "@/features/pdf/PdfToWordWorkspace";
import PdfToExcelWorkspace from "@/features/pdf/PdfToExcelWorkspace";
import WordToPdfWorkspace from "@/features/pdf/WordToPdfWorkspace";
import ImagesToPdfWorkspace from "@/features/pdf/ImagesToPdfWorkspace";
import PdfToImagesWorkspace from "@/features/pdf/PdfToImagesWorkspace";
import ExtractImagesFromPdfWorkspace from "@/features/pdf/ExtractImagesFromPdfWorkspace";
import EditPdfWorkspace from "@/features/pdf/EditPdfWorkspace";
import AnnotatePdfWorkspace from "@/features/pdf/AnnotatePdfWorkspace";
import CropPdfWorkspace from "@/features/pdf/CropPdfWorkspace";
import FlattenPdfWorkspace from "@/features/pdf/FlattenPdfWorkspace";
import RemoveBlankPagesWorkspace from "@/features/pdf/RemoveBlankPagesWorkspace";
import SignPdfWorkspace from "@/features/pdf/SignPdfWorkspace";
import ProtectPdfWorkspace from "@/features/pdf/ProtectPdfWorkspace";
import PdfProtectionLabWorkspace from "@/features/pdf-protection-lab/PdfProtectionLabWorkspace";
import UnlockPdfWorkspace from "@/features/pdf/UnlockPdfWorkspace";
import OcrPdfWorkspace from "@/features/pdf/OcrPdfWorkspace";
import WatermarkPdfWorkspace from "@/features/pdf/WatermarkPdfWorkspace";
import FillPdfFormsWorkspace from "@/features/pdf/FillPdfFormsWorkspace";
import type { ReactNode } from "react";
import StickyNotesWorkspace from "@/features/productivity/StickyNotesWorkspace";
import QrCodeGeneratorWorkspace from "@/features/productivity/qr-code-generator/QrCodeGeneratorWorkspace";
import BulkQrGeneratorWorkspace from "@/features/productivity/bulk-qr-generator/BulkQrGeneratorWorkspace";
import WordCounterWorkspace from "@/features/productivity/word-counter/WordCounterWorkspace";
import TextCaseConverterWorkspace from "@/features/productivity/text-case-converter/TextCaseConverterWorkspace";
import FindReplaceTextWorkspace from "@/features/productivity/find-replace-text/FindReplaceTextWorkspace";
import JsonFormatterWorkspace from "@/features/productivity/json-formatter/JsonFormatterWorkspace";
import MarkdownEditorWorkspace from "@/features/productivity/markdown-editor/MarkdownEditorWorkspace";
import RemoveDuplicateLinesWorkspace from "@/features/productivity/remove-duplicate-lines/RemoveDuplicateLinesWorkspace";
import TextDiffCheckerWorkspace from "@/features/productivity/text-diff-checker/TextDiffCheckerWorkspace";
import CompareFoldersWorkspace from "@/features/productivity/compare-folders/CompareFoldersWorkspace";
import PasswordGeneratorWorkspace from "@/features/productivity/password-generator/PasswordGeneratorWorkspace";
import WeightConverterWorkspace from "@/features/weight-converter/WeightConverterWorkspace";
import LengthConverterWorkspace from "@/features/length-converter/LengthConverterWorkspace";
import VolumeConverterWorkspace from "@/features/volume-converter/VolumeConverterWorkspace";
import TemperatureConverterWorkspace from "@/features/temperature-converter/TemperatureConverterWorkspace";
import SpeedConverterWorkspace from "@/features/speed-converter/SpeedConverterWorkspace";
import AreaConverterWorkspace from "@/features/area-converter/AreaConverterWorkspace";
import TimeConverterWorkspace from "@/features/time-converter/TimeConverterWorkspace";
import PressureConverterWorkspace from "@/features/pressure-converter/PressureConverterWorkspace";
import DataStorageConverterWorkspace from "@/features/data-storage-converter/DataStorageConverterWorkspace";
import PowerConverterWorkspace from "@/features/power-converter/PowerConverterWorkspace";
import EnergyConverterWorkspace from "@/features/energy-converter/EnergyConverterWorkspace";
import FrequencyConverterWorkspace from "@/features/frequency-converter/FrequencyConverterWorkspace";
import TorqueConverterWorkspace from "@/features/torque-converter/TorqueConverterWorkspace";
import FuelConsumptionConverterWorkspace from "@/features/fuel-consumption-converter/FuelConsumptionConverterWorkspace";
import AngleConverterWorkspace from "@/features/angle-converter/AngleConverterWorkspace";

export default function ToolPage({ tool }: { tool: ToolDefinition }) {

  let pageClassName: string | undefined;
  let workbenchClassName: string | undefined;
  let headerPlacement: "shell" | "workspace" | "workspace-panel" = "shell";
  let workspace: ReactNode;

  const accept =
    tool.category === "pdf" ? ".pdf,application/pdf" : "image/*";

  workspace = <LocalizedToolPlaceholder toolName={tool.name} accept={accept} />;

  switch (tool.slug) {
    case "repair-pdf":
      headerPlacement = "workspace";
      pageClassName = "circle-crop-page";
      workspace = <RepairPdfWorkspace />;
      break;
    case "compress-pdf":
      headerPlacement = "workspace";
      pageClassName = "circle-crop-page";
      workspace = <CompressPdfWorkspace />;
      break;

    case "pdf-to-word":
      headerPlacement = "workspace";
      pageClassName = "pdf-to-word-page";
      workbenchClassName = "pdf-to-word-workbench";
      workspace = <PdfToWordWorkspace />;
      break;
    case "pdf-to-excel":
      headerPlacement = "workspace";
      pageClassName = "pdf-to-excel-page";
      workbenchClassName = "pdf-to-excel-workbench";
      workspace = <PdfToExcelWorkspace />;
      break;

    case "word-to-pdf":
      headerPlacement = "workspace";
      pageClassName = "word-to-pdf-page";
      workbenchClassName = "word-to-pdf-workbench";
      workspace = <WordToPdfWorkspace />;
      break;

    case "html-to-pdf":
  headerPlacement = "workspace";
  pageClassName = "html-to-pdf-page";
  workbenchClassName = "html-to-pdf-workbench";
  workspace = <HtmlToPdfWorkspace />;
  break;
    case "images-to-pdf":
      headerPlacement = "workspace";
      pageClassName = "images-to-pdf-page";
      workbenchClassName = "images-to-pdf-workbench";
      workspace = <ImagesToPdfWorkspace />;
      break;

    case "pdf-to-images":
      headerPlacement = "workspace";
      pageClassName = "pdf-to-images-page";
      workbenchClassName = "pdf-to-images-workbench";
      workspace = <PdfToImagesWorkspace />;
      break;
    case "extract-images-from-pdf":
      headerPlacement = "workspace";
      pageClassName = "extract-images-from-pdf-page";
      workbenchClassName = "extract-images-from-pdf-workbench";
      workspace = <ExtractImagesFromPdfWorkspace />;
      break;

    case "sign-pdf":
      headerPlacement = "workspace";
      pageClassName = "sign-pdf-page";
      workbenchClassName = "sign-pdf-workbench";
      workspace = <SignPdfWorkspace />;
      break;

    case "protect-pdf":
      headerPlacement = "workspace";
      workspace = <ProtectPdfWorkspace />;
      break;
      case "pdf-protection-lab":
        headerPlacement = "workspace";
        workspace = <PdfProtectionLabWorkspace />;
        break;

    case "fill-pdf-forms":
      headerPlacement = "workspace";
      workspace = <FillPdfFormsWorkspace />;
      break;

    case "watermark-pdf":
      headerPlacement = "workspace";
      workspace = <WatermarkPdfWorkspace />;
      break;

    case "ocr-pdf":
      headerPlacement = "workspace";
      workspace = <OcrPdfWorkspace />;
      break;

    case "unlock-pdf":
      headerPlacement = "workspace";
      workspace = <UnlockPdfWorkspace />;
      break;

        case "edit-pdf":
      headerPlacement = "workspace";
      pageClassName = "edit-pdf-page";
      workbenchClassName = "edit-pdf-workbench";
      workspace = <EditPdfWorkspace />;
      break;

    case "annotate-pdf":
      headerPlacement = "workspace";
      pageClassName = "annotate-pdf-page";
      workbenchClassName = "annotate-pdf-workbench";
      workspace = <AnnotatePdfWorkspace />;
      break;
    case "flatten-pdf":
      headerPlacement = "workspace";
      pageClassName = "flatten-pdf-page";
      workbenchClassName = "flatten-pdf-workbench";
      workspace = <FlattenPdfWorkspace />;
      break;
    case "remove-blank-pages":
      headerPlacement = "workspace";
      pageClassName = "remove-blank-pages-page";
      workbenchClassName = "remove-blank-pages-workbench";
      workspace = <RemoveBlankPagesWorkspace />;
      break;
    case "crop-pdf":
      headerPlacement = "workspace";
      pageClassName = "crop-pdf-page";
      workbenchClassName = "crop-pdf-workbench";
      workspace = <CropPdfWorkspace />;
      break;
    case "merge-pdf":
      headerPlacement = "workspace";
      pageClassName = "merge-pdf-page";
      workbenchClassName = "merge-pdf-workbench";
      workspace = <PdfToolWorkspace slug={tool.slug} />;
      break;

    case "organize-pdf":
      headerPlacement = "workspace";
      pageClassName = "organize-pdf-page";
      workbenchClassName = "organize-pdf-workbench";
      workspace = <OrganizePdfWorkspace />;
      break;

    case "compare-pdf":
      headerPlacement = "workspace";
      pageClassName = "merge-pdf-page compare-pdf-page";
      workbenchClassName = "merge-pdf-workbench compare-pdf-workbench";
      workspace = <ComparePdfWorkspace />;
      break;

    case "add-page-numbers":
      headerPlacement = "workspace";
      pageClassName = "merge-pdf-page add-page-numbers-page";
      workbenchClassName = "merge-pdf-workbench add-page-numbers-workbench";
      workspace = <AddPageNumbersWorkspace />;
      break;
    case "extract-pdf-pages":
      headerPlacement = "workspace";
      pageClassName = "merge-pdf-page extract-pdf-pages-tool-page";
      workbenchClassName = "merge-pdf-workbench extract-pdf-pages-workbench";
      workspace = <ExtractPdfPagesWorkspace />;
      break;

    case "split-pdf":
      pageClassName = "merge-pdf-page split-pdf-page";
      headerPlacement = "workspace";
      workbenchClassName = "merge-pdf-workbench";
      workspace = <SplitPdfWorkspace />;
      break;

    case "heic-to-jpg":
      headerPlacement = "workspace";
      workspace = <HeicToJpgWorkspace />;
      break;

    case "rotate-image":
      headerPlacement = "workspace";
      pageClassName = "rotate-image-page";
      workspace = <RotateImageWorkspace />;
      break;

    case "image-to-text":
  headerPlacement = "workspace";
  workspace = <ImageToTextWorkspace />;
  break;

    case "remove-image-metadata":
      headerPlacement = "workspace";
      workspace = <RemoveImageMetadataWorkspace />;
      break;

    case "watermark-image":
      headerPlacement = "workspace";
      workspace = <WatermarkImageWorkspace />;
      break;

    case "flip-image":
      headerPlacement = "workspace";
      workspace = <FlipImageWorkspace />;
      break;

    case "blur-redact-image":
      headerPlacement = "workspace";
      workspace = <BlurRedactImageWorkspace />;
      break;

    case "add-text-to-image":
  headerPlacement = "workspace";
  workspace = <AddTextToImageWorkspace />;
  break;

      case "image-collage":
      headerPlacement = "workspace";
      workspace = <ImageCollageWorkspace />;
      break;
      case "photo-print":
      headerPlacement = "workspace";
      workspace = <PhotoPrintWorkspace />;
      break;

    case "circle-crop":
      pageClassName = "circle-crop-page";
      headerPlacement = "workspace";
      workbenchClassName = "circle-crop-workbench";
      workspace = <CircleCropWorkspace />;
      break;

    case "crop-image":
      headerPlacement = "workspace";
      workspace = <CropImageWorkspace />;
      break;

    case "remove-background":
      headerPlacement = "workspace";
      workspace = <RemoveBackgroundWorkspace />;
      break;

    case "convert-image":
      headerPlacement = "workspace";
      workspace = <ConvertImageWorkspace />;
      break;

    case "favicon-generator":
      headerPlacement = "workspace";
      workspace = <FaviconGeneratorWorkspace />;
      break;

    case "svg-to-png":
      headerPlacement = "workspace";
      workspace = <SvgToPngWorkspace />;
      break;
    case "psd-to-png":
      headerPlacement = "workspace";
      workspace = <PsdToPngWorkspace />;
      break;
    case "png-to-ico":
      headerPlacement = "workspace";
      workspace = <PngToIcoWorkspace />;
      break;
    case "image-color-picker":
      headerPlacement = "workspace";
      workspace = <ImageColorPickerWorkspace />;
      break;
    case "resize-image":
      headerPlacement = "workspace";
      workspace = <ResizeImageWorkspace />;
      break;

    case "compress-image":
      headerPlacement = "workspace";
      workspace = <CompressImageWorkspace />;
      break;

    case "image-upscaler":
      headerPlacement = "workspace";
      workspace = <ImageUpscalerWorkspace />;
      break;

    case "mp4-to-gif":
  headerPlacement = "workspace";
  workspace = <Mp4ToGifWorkspace />;
  break;
    case "mov-to-mp4":
      headerPlacement = "workspace";
      workspace = <MovToMp4Workspace />;
      break;

    case "mp4-to-mp3":
  headerPlacement = "workspace";
  workspace = <Mp4ToMp3Workspace />;
  break;
    case "m4a-to-mp3":
      headerPlacement = "workspace";
      workspace = <M4aToMp3Workspace />;
      break;
    case "wav-to-mp3":
      headerPlacement = "workspace";
      workspace = <WavToMp3Workspace />;
      break;
    case "flac-to-mp3":
      headerPlacement = "workspace";
      workspace = <FlacToMp3Workspace />;
      break;
    case "excel-to-csv":
      headerPlacement = "workspace";
      workspace = <ExcelToCsvWorkspace />;
      break;
    case "excel-to-pdf":
      headerPlacement = "workspace";
      workspace = <ExcelToPdfWorkspace />;
      break;
    case "csv-splitter":
      headerPlacement = "workspace";
      workspace = <CsvSplitterWorkspace />;
      break;
    case "csv-to-json":
      headerPlacement = "workspace";
      workspace = <CsvToJsonWorkspace />;
      break;
    case "epub-to-pdf":
  headerPlacement = "workspace";
  workspace = <EpubToPdfWorkspace />;
  break;
    case "weight-converter":
      workspace = <WeightConverterWorkspace />;
      break;
    case "length-converter":
      workspace = <LengthConverterWorkspace />;
      break;
    case "volume-converter":
      workspace = <VolumeConverterWorkspace />;
      break;
    case "temperature-converter":
      workspace = <TemperatureConverterWorkspace />;
      break;
    case "speed-converter":
      workspace = <SpeedConverterWorkspace />;
      break;
    case "area-converter":
      workspace = <AreaConverterWorkspace />;
      break;
    case "time-converter":
      workspace = <TimeConverterWorkspace />;
      break;
    case "pressure-converter":
      workspace = <PressureConverterWorkspace />;
      break;
    case "data-storage-converter":
      workspace = <DataStorageConverterWorkspace />;
      break;
    case "power-converter":
      workspace = <PowerConverterWorkspace />;
      break;
    case "energy-converter":
      workspace = <EnergyConverterWorkspace />;
      break;
    case "frequency-converter":
      workspace = <FrequencyConverterWorkspace />;
      break;
    case "fuel-consumption-converter":
      workspace = <FuelConsumptionConverterWorkspace />;
      break;
    case "angle-converter":
      workspace = <AngleConverterWorkspace />;
      break;
    case "torque-converter":
      workspace = <TorqueConverterWorkspace />;
      break;
    case "sticky-notes":
      workspace = <StickyNotesWorkspace />;
      break;
    case "qr-code-generator":

      workspace = <QrCodeGeneratorWorkspace />;

      break;

    case "bulk-qr-generator":
      workspace = <BulkQrGeneratorWorkspace />;
      break;
    case "word-counter":
      workspace = <WordCounterWorkspace />;
      break;
    case "find-replace-text":
      workspace = <FindReplaceTextWorkspace />;
      break;
    case "text-case-converter":
      workspace = <TextCaseConverterWorkspace />;
      break;

    case "json-formatter":
      workspace = <JsonFormatterWorkspace />;
      break;
    case "markdown-editor":

      workspace = <MarkdownEditorWorkspace />;
      break;

    case "compare-folders":
      headerPlacement = "workspace";
      pageClassName = "compare-folders-page";
      workspace = <CompareFoldersWorkspace />;
      break;
    case "text-diff-checker":

      workspace = <TextDiffCheckerWorkspace />;
      break;
    case "remove-duplicate-lines":

      workspace = <RemoveDuplicateLinesWorkspace />;
      break;    case "password-generator":

      workspace = <PasswordGeneratorWorkspace />;
      break;
  }

  return (
    <ToolPageShell
      category={tool.category}
      title={tool.name}
      description={tool.description}
      slug={tool.slug}
      pageClassName={pageClassName}
      workbenchClassName={workbenchClassName}
      headerPlacement={headerPlacement}
    >

      {workspace}
    </ToolPageShell>
  );
}
