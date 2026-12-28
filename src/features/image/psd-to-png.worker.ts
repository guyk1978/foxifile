import Psd, { ColorMode, Depth } from "@webtoon/psd";

type WorkerRequest = { buffer: ArrayBuffer };
type WorkerResponse =
  | { ok: true; width: number; height: number; rgba: ArrayBuffer }
  | { ok: false; error: string };

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<WorkerRequest>) => void) | null;
  postMessage(message: WorkerResponse, transfer?: Transferable[]): void;
};

scope.onmessage = async (event) => {
  try {
    const psd = Psd.parse(event.data.buffer);

    if (psd.depth !== Depth.Eight) {
      scope.postMessage({ ok: false, error: "depthUnsupported" });
      return;
    }

    if (psd.colorMode !== ColorMode.Rgb) {
      scope.postMessage({ ok: false, error: "colorUnsupported" });
      return;
    }

    const pixelCount = psd.width * psd.height;
    if (
      !Number.isSafeInteger(pixelCount) ||
      psd.width <= 0 ||
      psd.height <= 0 ||
      pixelCount > 12_000_000
    ) {
      scope.postMessage({ ok: false, error: "imageTooLarge" });
      return;
    }

    let rgba: Uint8ClampedArray;

    try {
      rgba = await psd.composite();
    } catch {
      scope.postMessage({ ok: false, error: "noComposite" });
      return;
    }

    if (rgba.byteLength !== pixelCount * 4) {
      scope.postMessage({ ok: false, error: "noComposite" });
      return;
    }

    const buffer = rgba.buffer as ArrayBuffer;
    scope.postMessage({
      ok: true,
      width: psd.width,
      height: psd.height,
      rgba: buffer
    }, [buffer]);
  } catch {
    scope.postMessage({ ok: false, error: "unsupported" });
  }
};