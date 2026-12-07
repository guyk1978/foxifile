import { createWorker } from "tesseract.js";

export type OcrProgress = {
  status: string;
  progress?: number;
};

export async function recognizeImageText(
  image: HTMLCanvasElement,
  languages: string[],
  onProgress: (progress: OcrProgress) => void,
): Promise<string> {
  if (!languages.length) {
    throw new Error("Please select at least one recognition language.");
  }

  const languageCode = languages.join("+");
  let worker: Awaited<ReturnType<typeof createWorker>> | null = null;

  try {
    try {
      worker = await createWorker(languageCode, 1, {
        workerPath: "/ocr/worker.min.js",
        corePath: "/ocr/",
        langPath: "/ocr/lang/",
        cachePath: "foxifile-ocr",
        cacheMethod: "write",
        workerBlobURL: false,
        gzip: true,
        logger: (event) => {
          onProgress({
            status: event.status,
            progress: event.progress,
          });
        },
      });
    } catch {
      throw new Error(
        "The selected language data could not be loaded. Please check your connection to the local app files and try again.",
      );
    }

    try {
      const result = await worker.recognize(image);
      return result.data.text;
    } catch {
      throw new Error(
        "Text recognition failed. Please try another image or select fewer languages.",
      );
    }
  } finally {
    if (worker) {
      await worker.terminate().catch(() => undefined);
    }
  }
}
