export type SavedAngleConversion = {
  id: string;
  name: string;
  color: string;
  fromUnitId: string;
  toUnitId: string;
  fromValue: string;
  createdAt: string;
  updatedAt: string;
};

export type RecentAngleConversion = {
  id: string;
  fromUnitId: string;
  toUnitId: string;
  fromValue: string;
  toValue: string;
  createdAt: string;
};

const DATABASE_NAME = "foxifile-angle-converter";
const DATABASE_VERSION = 1;
const SAVED_STORE = "savedConversions";
const RECENT_STORE = "recentConversions";
const MAX_RECENT_CONVERSIONS = 50;

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB is not available in this browser."));
      return;
    }

    const request = window.indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;

      if (!database.objectStoreNames.contains(SAVED_STORE)) {
        const store = database.createObjectStore(SAVED_STORE, { keyPath: "id" });
        store.createIndex("updatedAt", "updatedAt", { unique: false });
      }

      if (!database.objectStoreNames.contains(RECENT_STORE)) {
        const store = database.createObjectStore(RECENT_STORE, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt", { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(
      request.error ?? new Error("Could not open the angle converter database."),
    );
    request.onblocked = () => reject(
      new Error("The angle converter database is blocked by another open connection."),
    );
  });
}

export async function getSavedAngleConversions(): Promise<SavedAngleConversion[]> {
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(SAVED_STORE, "readonly");
      const request = transaction.objectStore(SAVED_STORE).getAll();

      request.onsuccess = () => {
        const items = request.result as SavedAngleConversion[];
        resolve(items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
      };
      request.onerror = () => reject(
        request.error ?? new Error("Could not load saved angle conversions."),
      );
    });
  } finally {
    database.close();
  }
}

export async function saveAngleConversion(conversion: SavedAngleConversion): Promise<void> {
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(SAVED_STORE, "readwrite");
      transaction.objectStore(SAVED_STORE).put(conversion);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not save the angle conversion."),
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Saving the angle conversion was aborted."),
      );
    });
  } finally {
    database.close();
  }
}

export async function deleteSavedAngleConversion(id: string): Promise<void> {
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(SAVED_STORE, "readwrite");
      transaction.objectStore(SAVED_STORE).delete(id);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not delete the saved angle conversion."),
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Deleting the saved angle conversion was aborted."),
      );
    });
  } finally {
    database.close();
  }
}

export async function getRecentAngleConversions(): Promise<RecentAngleConversion[]> {
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(RECENT_STORE, "readonly");
      const request = transaction.objectStore(RECENT_STORE).getAll();

      request.onsuccess = () => {
        const items = request.result as RecentAngleConversion[];
        resolve(items.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
      };
      request.onerror = () => reject(
        request.error ?? new Error("Could not load recent angle conversions."),
      );
    });
  } finally {
    database.close();
  }
}

export async function addRecentAngleConversion(conversion: RecentAngleConversion): Promise<void> {
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(RECENT_STORE, "readwrite");
      const store = transaction.objectStore(RECENT_STORE);
      store.put(conversion);

      const request = store.getAll();
      request.onsuccess = () => {
        const items = (request.result as RecentAngleConversion[])
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

        for (const item of items.slice(MAX_RECENT_CONVERSIONS)) {
          store.delete(item.id);
        }
      };
      request.onerror = () => transaction.abort();

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not update recent angle conversions."),
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Updating recent angle conversions was aborted."),
      );
    });
  } finally {
    database.close();
  }
}
