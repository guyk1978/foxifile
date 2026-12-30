const DATABASE_NAME = "foxifile-tool-file-handoff";
const DATABASE_VERSION = 1;
const STORE_NAME = "handoffs";
const HANDOFF_TTL_MS = 30 * 60 * 1000;

type HandoffRecord = {
  token: string;
  files: File[];
  createdAt: number;
  expiresAt: number;
};

function requestResult<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      reject(request.error ?? new Error("IndexedDB request failed."));
    };
  });
}

function transactionDone(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => {
      reject(transaction.error ?? new Error("IndexedDB transaction failed."));
    };
    transaction.onabort = () => {
      reject(transaction.error ?? new Error("IndexedDB transaction was aborted."));
    };
  });
}

function openDatabase(): Promise<IDBDatabase> {
  if (typeof window === "undefined" || !("indexedDB" in window)) {
    return Promise.reject(
      new Error("This browser does not support local file handoff storage."),
    );
  }

  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;

      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: "token" });
      }
    };

    request.onsuccess = () => {
      const database = request.result;
      database.onversionchange = () => database.close();
      resolve(database);
    };

    request.onerror = () => {
      reject(request.error ?? new Error("Could not open local handoff storage."));
    };

    request.onblocked = () => {
      reject(new Error("Local handoff storage is blocked by another database connection."));
    };
  });
}

function createToken(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  const values = new Uint8Array(16);
  crypto.getRandomValues(values);

  return Array.from(values, (value) => value.toString(16).padStart(2, "0")).join("");
}

async function removeExpiredRecords(database: IDBDatabase): Promise<void> {
  const transaction = database.transaction(STORE_NAME, "readwrite");
  const completion = transactionDone(transaction);
  const store = transaction.objectStore(STORE_NAME);
  const request = store.getAll();
  const now = Date.now();

  request.onsuccess = () => {
    const records = request.result as HandoffRecord[];

    for (const record of records) {
      if (record.expiresAt <= now) {
        store.delete(record.token);
      }
    }
  };

  await completion;
}

/**
 * Stores selected files locally and returns a one-time handoff token.
 * Files are never uploaded to a server by this module.
 */
export async function saveToolFileHandoff(
  files: FileList | readonly File[],
): Promise<string> {
  const selectedFiles = Array.from(files);

  if (selectedFiles.length === 0) {
    throw new Error("At least one file is required.");
  }

  if (selectedFiles.some((file) => !(file instanceof File))) {
    throw new Error("The handoff contains an invalid file.");
  }

  const database = await openDatabase();

  try {
    await removeExpiredRecords(database);

    const now = Date.now();
    const token = createToken();

    const record: HandoffRecord = {
      token,
      files: selectedFiles,
      createdAt: now,
      expiresAt: now + HANDOFF_TTL_MS,
    };

    const transaction = database.transaction(STORE_NAME, "readwrite");
    const completion = transactionDone(transaction);

    transaction.objectStore(STORE_NAME).put(record);

    await completion;

    return token;
  } finally {
    database.close();
  }
}

/**
 * Retrieves and consumes a handoff token.
 * A token can be used only once.
 * Returns null when the token is missing or expired.
 */
export async function consumeToolFileHandoff(
  token: string,
): Promise<File[] | null> {
  if (!token || typeof token !== "string") {
    return null;
  }

  const database = await openDatabase();

  try {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    const completion = transactionDone(transaction);
    const store = transaction.objectStore(STORE_NAME);

    const record = await requestResult(
      store.get(token) as IDBRequest<HandoffRecord | undefined>,
    );

    if (!record) {
      await completion;
      return null;
    }

    store.delete(token);

    await completion;

    if (record.expiresAt <= Date.now()) {
      return null;
    }

    return Array.isArray(record.files) ? record.files : null;
  } finally {
    database.close();
  }
}

/**
 * Explicitly removes a pending handoff.
 */
export async function deleteToolFileHandoff(token: string): Promise<void> {
  if (!token || typeof token !== "string") {
    return;
  }

  const database = await openDatabase();

  try {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    const completion = transactionDone(transaction);

    transaction.objectStore(STORE_NAME).delete(token);

    await completion;
  } finally {
    database.close();
  }
}

/**
 * Removes expired handoffs without affecting valid pending transfers.
 */
export async function cleanupToolFileHandoffs(): Promise<void> {
  const database = await openDatabase();

  try {
    await removeExpiredRecords(database);
  } finally {
    database.close();
  }
}