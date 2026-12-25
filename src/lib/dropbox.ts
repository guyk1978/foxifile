type DropboxChooserFile = {
  name: string;
  bytes: number;
  link: string;
};

type DropboxChooserOptions = {
  success: (files: DropboxChooserFile[]) => void;
  cancel?: () => void;
  linkType: "direct";
  multiselect: boolean;
  extensions?: string[];
};

type DropboxApi = {
  choose: (options: DropboxChooserOptions) => void;
  isBrowserSupported?: () => boolean;
};

declare global {
  interface Window {
    Dropbox?: DropboxApi;
  }
}

type DropboxPickerOptions = {
  accept?: string;
  multiple?: boolean;
};

const DROPBOX_SCRIPT_ID = "dropboxjs";
const DROPBOX_SCRIPT_URL =
  "https://www.dropbox.com/static/api/2/dropins.js";

let scriptPromise: Promise<void> | null = null;

function getDropboxAppKey(): string {
  const appKey = process.env.NEXT_PUBLIC_DROPBOX_APP_KEY?.trim();

  if (!appKey) {
    throw new Error("Dropbox is not configured.");
  }

  return appKey;
}

function getMimeTypeFromName(name: string): string {
  const extension = name.split(".").pop()?.toLowerCase() ?? "";

  const mimeTypes: Record<string, string> = {
    aac: "audio/aac",
    csv: "text/csv",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    epub: "application/epub+zip",
    gif: "image/gif",
    heic: "image/heic",
    heif: "image/heif",
    jpeg: "image/jpeg",
    jpg: "image/jpeg",
    json: "application/json",
    m4a: "audio/mp4",
    md: "text/markdown",
    mov: "video/quicktime",
    mp3: "audio/mpeg",
    mp4: "video/mp4",
    pdf: "application/pdf",
    png: "image/png",
    ppt: "application/vnd.ms-powerpoint",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    svg: "image/svg+xml",
    tif: "image/tiff",
    tiff: "image/tiff",
    txt: "text/plain",
    wav: "audio/wav",
    webp: "image/webp",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    xml: "application/xml",
    zip: "application/zip",
  };

  return mimeTypes[extension] ?? "application/octet-stream";
}

function acceptsFile(file: File, accept: string): boolean {
  const rules = accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);

  if (rules.length === 0) return true;

  const fileName = file.name.toLowerCase();
  const mimeType = file.type.toLowerCase();

  return rules.some((rule) => {
    if (rule === "*/*") return true;

    if (rule.startsWith(".")) {
      return fileName.endsWith(rule);
    }

    if (rule.endsWith("/*")) {
      return mimeType.startsWith(rule.slice(0, -1));
    }

    return mimeType === rule;
  });
}

function getChooserExtensions(accept: string): string[] | undefined {
  const rules = accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);

  if (rules.length === 0 || rules.includes("*/*")) {
    return undefined;
  }

  const mimeExtensions: Record<string, string[]> = {
    "application/pdf": [".pdf"],
    "application/msword": [".doc"],
    "application/epub+zip": [".epub"],
    "application/json": [".json"],
    "application/zip": [".zip"],
    "application/vnd.ms-excel": [".xls"],
    "application/vnd.ms-powerpoint": [".ppt"],
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
    "application/vnd.openxmlformats-officedocument.presentationml.presentation": [".pptx"],
    "audio/aac": [".aac"],
    "audio/mp4": [".m4a"],
    "audio/mpeg": [".mp3"],
    "audio/wav": [".wav"],
    "image/gif": [".gif"],
    "image/heic": [".heic"],
    "image/heif": [".heif"],
    "image/jpeg": [".jpg", ".jpeg"],
    "image/png": [".png"],
    "image/svg+xml": [".svg"],
    "image/tiff": [".tif", ".tiff"],
    "image/webp": [".webp"],
    "text/csv": [".csv"],
    "text/markdown": [".md"],
    "text/plain": [".txt"],
    "video/mp4": [".mp4"],
    "video/quicktime": [".mov"],
  };

  const extensions = new Set<string>();

  for (const rule of rules) {
    if (rule.startsWith(".")) {
      extensions.add(rule);
      continue;
    }

    if (rule === "image/*") {
      extensions.add("images");
      continue;
    }

    if (rule === "audio/*") {
      extensions.add("audio");
      continue;
    }

    if (rule === "video/*") {
      extensions.add("video");
      continue;
    }

    if (rule === "text/*") {
      extensions.add("text");
      continue;
    }

    const mapped = mimeExtensions[rule];

    if (!mapped) {
      return undefined;
    }

    mapped.forEach((extension) => extensions.add(extension));
  }

  return extensions.size > 0 ? Array.from(extensions) : undefined;
}

export function prepareDropboxChooser(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(
      new Error("Dropbox can only be opened in a browser."),
    );
  }

  try {
    const appKey = getDropboxAppKey();

    if (window.Dropbox?.choose) {
      return Promise.resolve();
    }

    if (scriptPromise) return scriptPromise;

    const existingScript = document.getElementById(
      DROPBOX_SCRIPT_ID,
    ) as HTMLScriptElement | null;

    if (existingScript) {
      const existingKey = existingScript.getAttribute("data-app-key");

      if (existingKey && existingKey !== appKey) {
        return Promise.reject(
          new Error("Dropbox was initialized with a different app key."),
        );
      }

      return Promise.reject(
        new Error("Dropbox is not ready. Please reopen the upload menu."),
      );
    }

    scriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");

      script.id = DROPBOX_SCRIPT_ID;
      script.src = DROPBOX_SCRIPT_URL;
      script.async = true;
      script.setAttribute("data-app-key", appKey);

      script.onload = () => {
        if (window.Dropbox?.choose) {
          resolve();
        } else {
          script.remove();
          scriptPromise = null;
          reject(new Error("Dropbox could not be initialized."));
        }
      };

      script.onerror = () => {
        script.remove();
        scriptPromise = null;
        reject(new Error("Dropbox could not be loaded."));
      };

      document.head.appendChild(script);
    });

    return scriptPromise;
  } catch (error) {
    return Promise.reject(error);
  }
}

async function downloadDropboxFile(
  selected: DropboxChooserFile,
  accept: string,
): Promise<File> {
  const response = await fetch(selected.link);

  if (!response.ok) {
    throw new Error(`Could not download "${selected.name}" from Dropbox.`);
  }

  const blob = await response.blob();
  const file = new File([blob], selected.name, {
    type: blob.type || getMimeTypeFromName(selected.name),
    lastModified: Date.now(),
  });

  if (!acceptsFile(file, accept)) {
    throw new Error(
      `"${selected.name}" is not supported by this tool. Choose a compatible file.`,
    );
  }

  return file;
}

export function openDropboxChooser(
  options: DropboxPickerOptions = {},
): Promise<File[]> {
  if (typeof window === "undefined") {
    return Promise.reject(
      new Error("Dropbox can only be opened in a browser."),
    );
  }

  const dropbox = window.Dropbox;

  if (!dropbox?.choose) {
    return Promise.reject(
      new Error("Dropbox is not ready. Please reopen the upload menu."),
    );
  }

  if (
    dropbox.isBrowserSupported &&
    !dropbox.isBrowserSupported()
  ) {
    return Promise.reject(
      new Error("This browser does not support Dropbox Chooser."),
    );
  }

  const accept = options.accept ?? "";
  const multiple = options.multiple ?? false;
  const extensions = getChooserExtensions(accept);

  return new Promise<File[]>((resolve, reject) => {
    try {
      dropbox.choose({
        linkType: "direct",
        multiselect: multiple,
        ...(extensions ? { extensions } : {}),
        success: (selectedFiles) => {
          void Promise.all(
            selectedFiles.map((selected) =>
              downloadDropboxFile(selected, accept),
            ),
          ).then(resolve).catch(reject);
        },
        cancel: () => resolve([]),
      });
    } catch (error) {
      reject(error);
    }
  });
}