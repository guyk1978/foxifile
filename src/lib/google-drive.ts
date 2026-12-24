"use client";

const GOOGLE_DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
const GOOGLE_API_BASE = "https://www.googleapis.com/drive/v3";
const GOOGLE_PICKER_SCRIPT = "https://apis.google.com/js/api.js";
const GOOGLE_IDENTITY_SCRIPT = "https://accounts.google.com/gsi/client";
const GOOGLE_EXPORT_LIMIT = 10 * 1024 * 1024;

type GoogleTokenResponse = {
  access_token?: string;
  expires_in?: number;
  error?: string;
  error_description?: string;
};

type GoogleTokenClient = {
  requestAccessToken: (options?: { prompt?: string }) => void;
};

type GooglePickerDocument = {
  id?: string;
  name?: string;
  mimeType?: string;
};

type GooglePickerResponse = {
  action?: string;
  docs?: GooglePickerDocument[];
};

type GoogleDriveFileMetadata = {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  capabilities?: {
    canDownload?: boolean;
  };
};

type GooglePickerView = {
  setIncludeFolders: (include: boolean) => GooglePickerView;
};

type GooglePickerInstance = {
  setOAuthToken: (token: string) => GooglePickerInstance;
  setDeveloperKey: (key: string) => GooglePickerInstance;
  setAppId: (appId: string) => GooglePickerInstance;
  setTitle: (title: string) => GooglePickerInstance;
  addView: (view: GooglePickerView) => GooglePickerInstance;
  enableFeature: (feature: string) => GooglePickerInstance;
  setCallback: (
    callback: (response: GooglePickerResponse) => void,
  ) => GooglePickerInstance;
  build: () => { setVisible: (visible: boolean) => void };
};

type GoogleNamespace = {
  accounts: {
    oauth2: {
      initTokenClient: (options: {
        client_id: string;
        scope: string;
        callback: (response: GoogleTokenResponse) => void;
        error_callback?: (error: { type?: string; message?: string }) => void;
      }) => GoogleTokenClient;
    };
  };
  picker: {
    PickerBuilder: new () => GooglePickerInstance;
    DocsView: new (viewId: string) => GooglePickerView;
    ViewId: {
      DOCS: string;
    };
    Feature: {
      MULTISELECT_ENABLED: string;
    };
    Action: {
      PICKED: string;
      CANCEL: string;
    };
  };
};

type GoogleApiLoader = {
  load: (
    module: string,
    options: { callback: () => void; onerror?: () => void },
  ) => void;
};

declare global {
  interface Window {
    google?: GoogleNamespace;
    gapi?: GoogleApiLoader;
  }
}

export type GoogleDrivePickerOptions = {
  accept?: string;
  multiple?: boolean;
};

let scriptsPromise: Promise<void> | null = null;
let pickerPromise: Promise<void> | null = null;
let cachedAccessToken: string | null = null;
let tokenExpiresAt = 0;

function getGoogleConfig() {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;
  const appId = process.env.NEXT_PUBLIC_GOOGLE_APP_ID;

  if (!clientId || !apiKey || !appId) {
    throw new Error("Google Drive is not configured. Check the public Google environment variables.");
  }

  return { clientId, apiKey, appId };
}

function loadScript(id: string, src: string): Promise<void> {
  const existing = document.getElementById(id) as HTMLScriptElement | null;

  if (existing?.dataset.loaded === "true") {
    return Promise.resolve();
  }

  if (existing) {
    return new Promise((resolve, reject) => {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("Google services could not be loaded.")),
        { once: true },
      );
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.id = id;
    script.src = src;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };

    script.onerror = () => {
      script.remove();
      reject(new Error("Google services could not be loaded."));
    };

    document.head.appendChild(script);
  });
}

async function loadGoogleScripts(): Promise<void> {
  if (!scriptsPromise) {
    scriptsPromise = Promise.all([
      loadScript("foxifile-google-identity", GOOGLE_IDENTITY_SCRIPT),
      loadScript("foxifile-google-api", GOOGLE_PICKER_SCRIPT),
    ]).then(() => undefined).catch((error: unknown) => {
      scriptsPromise = null;
      throw error;
    });
  }

  await scriptsPromise;
}

async function loadPickerApi(): Promise<void> {
  if (!pickerPromise) {
    pickerPromise = new Promise<void>((resolve, reject) => {
      const gapi = window.gapi;

      if (!gapi) {
        reject(new Error("Google Picker could not be initialized."));
        return;
      }

      gapi.load("picker", {
        callback: resolve,
        onerror: () => reject(
          new Error("Google Picker could not be initialized."),
        ),
      });
    }).catch((error: unknown) => {
      pickerPromise = null;
      throw error;
    });
  }

  await pickerPromise;
}

function requestAccessToken(): Promise<string> {
  if (cachedAccessToken && Date.now() < tokenExpiresAt - 60_000) {
    return Promise.resolve(cachedAccessToken);
  }

  const { clientId } = getGoogleConfig();

  return new Promise((resolve, reject) => {
    const google = window.google;

    if (!google?.accounts?.oauth2) {
      reject(new Error("Google sign-in is unavailable."));
      return;
    }

    const client = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: GOOGLE_DRIVE_SCOPE,
      callback: (response) => {
        if (response.error || !response.access_token) {
          cachedAccessToken = null;
          tokenExpiresAt = 0;
          reject(
            new Error(
              response.error_description ||
                response.error ||
                "Google authorization was not completed.",
            ),
          );
          return;
        }

        cachedAccessToken = response.access_token;
        tokenExpiresAt =
          Date.now() + (response.expires_in ?? 3600) * 1000;

        resolve(response.access_token);
      },
      error_callback: (error) => {
        reject(
          new Error(
            error.message || "Google authorization was not completed.",
          ),
        );
      },
    });

    client.requestAccessToken({ prompt: "" });
  });
}

function extensionOf(name: string): string {
  const index = name.lastIndexOf(".");
  return index >= 0 ? name.slice(index).toLowerCase() : "";
}

function acceptsFile(
  file: Pick<File, "name" | "type">,
  accept = "",
): boolean {
  const rules = accept
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

  if (rules.length === 0) return true;

  const extension = extensionOf(file.name);
  const mime = file.type.toLowerCase();

  return rules.some((rule) => {
    if (rule.startsWith(".")) return extension === rule;
    if (rule.endsWith("/*")) {
      return mime.startsWith(rule.slice(0, -1));
    }
    if (rule.includes("/")) return mime === rule;
    return false;
  });
}

function getWorkspaceExport(
  mimeType: string,
  accept = "",
): { mimeType: string; extension: string } {
  const rules = accept.toLowerCase();

  const wants = (...values: string[]) =>
    values.some((value) => rules.includes(value));

  if (mimeType === "application/vnd.google-apps.document") {
    if (wants(".docx", "wordprocessingml")) {
      return {
        mimeType:
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        extension: ".docx",
      };
    }

    if (wants(".pdf", "application/pdf")) {
      return { mimeType: "application/pdf", extension: ".pdf" };
    }

    if (wants(".txt", "text/plain")) {
      return { mimeType: "text/plain", extension: ".txt" };
    }

    throw new Error("This tool does not accept a Google Docs export format.");
  }

  if (mimeType === "application/vnd.google-apps.spreadsheet") {
    if (wants(".csv", "text/csv")) {
      return { mimeType: "text/csv", extension: ".csv" };
    }

    if (
      wants(".xlsx", "spreadsheetml") ||
      rules.includes("application/vnd.ms-excel")
    ) {
      return {
        mimeType:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        extension: ".xlsx",
      };
    }

    if (wants(".pdf", "application/pdf")) {
      return { mimeType: "application/pdf", extension: ".pdf" };
    }

    throw new Error("This tool does not accept a Google Sheets export format.");
  }

  if (mimeType === "application/vnd.google-apps.presentation") {
    if (wants(".pptx", "presentationml")) {
      return {
        mimeType:
          "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        extension: ".pptx",
      };
    }

    if (wants(".pdf", "application/pdf")) {
      return { mimeType: "application/pdf", extension: ".pdf" };
    }

    throw new Error("This tool does not accept a Google Slides export format.");
  }

  if (mimeType === "application/vnd.google-apps.drawing") {
    if (wants(".pdf", "application/pdf")) {
      return { mimeType: "application/pdf", extension: ".pdf" };
    }

    if (wants(".png", "image/png")) {
      return { mimeType: "image/png", extension: ".png" };
    }

    return { mimeType: "image/svg+xml", extension: ".svg" };
  }

  throw new Error("This Google Workspace file type is not supported.");
}

async function fetchDriveResponse(
  url: string,
  token: string,
): Promise<Response> {
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 401) {
    cachedAccessToken = null;
    tokenExpiresAt = 0;
  }

  if (!response.ok) {
    let detail = "";

    try {
      const body = await response.json() as {
        error?: { message?: string };
      };
      detail = body.error?.message || "";
    } catch {
      // Keep the generic error below.
    }

    throw new Error(
      detail || `Google Drive request failed (${response.status}).`,
    );
  }

  return response;
}

async function downloadDriveFile(
  document: GooglePickerDocument,
  token: string,
  accept: string,
): Promise<File> {
  if (!document.id) {
    throw new Error("Google Drive returned a file without an ID.");
  }

  const metadataUrl = new URL(
    `${GOOGLE_API_BASE}/files/${encodeURIComponent(document.id)}`,
  );
  metadataUrl.searchParams.set(
    "fields",
    "id,name,mimeType,size,capabilities(canDownload)",
  );

  const metadataResponse = await fetchDriveResponse(
    metadataUrl.toString(),
    token,
  );

  const metadata =
    await metadataResponse.json() as GoogleDriveFileMetadata;

  if (metadata.capabilities?.canDownload === false) {
    throw new Error(`You do not have permission to download "${metadata.name}".`);
  }

  const isWorkspaceFile = metadata.mimeType.startsWith(
    "application/vnd.google-apps.",
  );

  let downloadUrl: string;
  let outputName = metadata.name;
  let expectedMime = metadata.mimeType;

  if (isWorkspaceFile) {
    const exportFormat = getWorkspaceExport(metadata.mimeType, accept);
    downloadUrl = new URL(
      `${GOOGLE_API_BASE}/files/${encodeURIComponent(metadata.id)}/export`,
    ).toString();

    const url = new URL(downloadUrl);
    url.searchParams.set("mimeType", exportFormat.mimeType);
    downloadUrl = url.toString();

    outputName = `${metadata.name}${exportFormat.extension}`;
    expectedMime = exportFormat.mimeType;
  } else {
    downloadUrl = new URL(
      `${GOOGLE_API_BASE}/files/${encodeURIComponent(metadata.id)}`,
    ).toString();

    const url = new URL(downloadUrl);
    url.searchParams.set("alt", "media");
    downloadUrl = url.toString();
  }

  const response = await fetchDriveResponse(downloadUrl, token);

  const blob = await response.blob();

  if (
    isWorkspaceFile &&
    blob.size > GOOGLE_EXPORT_LIMIT
  ) {
    throw new Error("Google Workspace exports are limited to 10 MB.");
  }

  const file = new File([blob], outputName, {
    type: blob.type || expectedMime || "application/octet-stream",
    lastModified: Date.now(),
  });

  if (!acceptsFile(file, accept)) {
    throw new Error(
      `"${outputName}" is not supported by this tool. Choose a compatible file.`,
    );
  }

  return file;
}

export function prepareGoogleDrivePicker(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(
      new Error("Google Drive can only be opened in a browser."),
    );
  }

  getGoogleConfig();
  return loadGoogleScripts().then(loadPickerApi);
}

export async function openGoogleDrivePicker(
  options: GoogleDrivePickerOptions = {},
): Promise<File[]> {
  if (typeof window === "undefined") {
    throw new Error("Google Drive can only be opened in a browser.");
  }

  const { apiKey, appId } = getGoogleConfig();
  const accept = options.accept ?? "";
  const multiple = options.multiple ?? false;

  const google = window.google;

  if (!google?.accounts?.oauth2 || !google?.picker) {
    throw new Error("Google Drive is not ready. Please close and reopen the upload menu, then try again.");
  }

  // Start OAuth immediately from the user's explicit menu action.
  const tokenPromise = requestAccessToken();
  const token = await tokenPromise;

  if (!google?.picker) {
    throw new Error("Google Picker is unavailable.");
  }

  return new Promise<File[]>((resolve, reject) => {
    let completed = false;

    const finish = (callback: () => void) => {
      if (completed) return;
      completed = true;
      callback();
    };

    const view = new google.picker.DocsView(
      google.picker.ViewId.DOCS,
    ).setIncludeFolders(false);

    const builder = new google.picker.PickerBuilder()
      .setOAuthToken(token)
      .setDeveloperKey(apiKey)
      .setAppId(appId)
      .setTitle("Select files from Google Drive")
      .addView(view)
      .setCallback((response) => {
        if (response.action === google.picker.Action.CANCEL) {
          finish(() => resolve([]));
          return;
        }

        if (response.action !== google.picker.Action.PICKED) {
          return;
        }

        const documents = response.docs ?? [];

        if (!multiple && documents.length > 1) {
          finish(() => reject(
            new Error("Please select only one file."),
          ));
          return;
        }

        finish(() => {
          void Promise.all(
            documents.map((document) =>
              downloadDriveFile(document, token, accept),
            ),
          ).then(resolve).catch(reject);
        });
      });

    if (multiple) {
      builder.enableFeature(
        google.picker.Feature.MULTISELECT_ENABLED,
      );
    }

    builder.build().setVisible(true);
  });
}
