export type UrlFileErrorCode =
  | "invalidUrl"
  | "cors"
  | "tooLarge"
  | "unsupportedType"
  | "failed";

export class UrlFileError extends Error {
  constructor(public readonly code: UrlFileErrorCode) {
    super(code);
    this.name = "UrlFileError";
  }
}

const MAX_FILE_SIZE = 100 * 1024 * 1024;
const DOWNLOAD_TIMEOUT_MS = 30000;

function isAcceptedFile(file: File, accept: string): boolean {
  const rules = accept
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

  if (rules.length === 0) return true;

  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();

  return rules.some((rule) => {
    if (rule.startsWith(".")) return name.endsWith(rule);
    if (rule.endsWith("/*")) {
      return type.startsWith(rule.slice(0, -1));
    }
    return type === rule;
  });
}

function getFileName(response: Response, url: URL): string {
  const disposition = response.headers.get("content-disposition") || "";

  const encodedMatch = disposition.match(/filename\*=UTF-8''([^;]+)/i);
  const plainMatch = disposition.match(/filename="?([^";]+)"?/i);

  let candidate = "";

  if (encodedMatch?.[1]) {
    try {
      candidate = decodeURIComponent(encodedMatch[1].trim());
    } catch {
      candidate = "";
    }
  }

  if (!candidate && plainMatch?.[1]) {
    candidate = plainMatch[1].trim();
  }

  if (!candidate) {
    const lastSegment = url.pathname.split("/").filter(Boolean).pop() || "";
    try {
      candidate = decodeURIComponent(lastSegment);
    } catch {
      candidate = lastSegment;
    }
  }

  candidate = candidate
    .replace(/[\/\\:*?"<>|\u0000-\u001F]/g, "_")
    .trim()
    .slice(0, 180);

  if (!candidate || candidate === "." || candidate === "..") {
    candidate = "downloaded-file";
  }

  return candidate;
}

export async function downloadFileFromUrl(
  rawUrl: string,
  accept: string,
): Promise<File> {
  let url: URL;

  try {
    url = new URL(rawUrl.trim());

    if (
      (url.protocol !== "https:" && url.protocol !== "http:") ||
      !url.hostname ||
      url.username ||
      url.password
    ) {
      throw new Error("Invalid URL");
    }
  } catch {
    throw new UrlFileError("invalidUrl");
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(
    () => controller.abort(),
    DOWNLOAD_TIMEOUT_MS,
  );

  let response: Response;

  try {
    response = await fetch(url.toString(), {
      method: "GET",
      mode: "cors",
      credentials: "omit",
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new UrlFileError("failed");
    }

    if (error instanceof TypeError) {
      throw new UrlFileError("cors");
    }

    throw new UrlFileError("failed");
  } finally {
    window.clearTimeout(timeout);
  }

  if (!response.ok) {
    throw new UrlFileError("failed");
  }

  const declaredLength = Number(response.headers.get("content-length") || 0);

  if (declaredLength > MAX_FILE_SIZE) {
    throw new UrlFileError("tooLarge");
  }

  let blob: Blob;

  try {
    blob = await response.blob();
  } catch {
    throw new UrlFileError("failed");
  }

  if (blob.size === 0) {
    throw new UrlFileError("failed");
  }

  if (blob.size > MAX_FILE_SIZE) {
    throw new UrlFileError("tooLarge");
  }

  const name = getFileName(response, url);
  const contentType = (
    response.headers.get("content-type") ||
    blob.type ||
    ""
  ).split(";")[0].trim().toLowerCase();

  const file = new File([blob], name, {
    type: contentType,
    lastModified: Date.now(),
  });

  if (!isAcceptedFile(file, accept)) {
    throw new UrlFileError("unsupportedType");
  }

  return file;
}