export type SavedDataStorageConversion = {
  id: string;
  name: string;
  color: string;
  fromUnitId: string;
  toUnitId: string;
  fromValue: string;
  createdAt: string;
  updatedAt: string;
};

export type RecentDataStorageConversion = {
  id: string;
  fromUnitId: string;
  toUnitId: string;
  fromValue: string;
  toValue: string;
  createdAt: string;
};

const DATABASE_NAME = "foxifile-data-storage-converter";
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
        const savedStore = database.createObjectStore(SAVED_STORE, {
          keyPath: "id",
        });
        savedStore.createIndex("updatedAt", "updatedAt", { unique: false });
      }

      if (!database.objectStoreNames.contains(RECENT_STORE)) {
        const recentStore = database.createObjectStore(RECENT_STORE, {
          keyPath: "id",
        });
        recentStore.createIndex("createdAt", "createdAt", { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(
      request.error ?? new Error("Could not open the data storage converter database."),
    );
    request.onblocked = () => reject(
      new Error("The data storage converter database is blocked by another open connection."),
    );
  });
}

export async function getSavedDataStorageConversions(): Promise<SavedDataStorageConversion[]> {
  const database = await openDatabase();

  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(SAVED_STORE, "readonly");
      const request = transaction.objectStore(SAVED_STORE).getAll();

      request.onsuccess = () => {
        const items = request.result as SavedDataStorageConversion[];
        resolve(items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
      };

      request.onerror = () => reject(
        request.error ?? new Error("Could not load saved data storage conversions."),
      );
    });
  } finally {
    database.close();
  }
}

export async function saveDataStorageConversion(
  conversion: SavedDataStorageConversion,
): Promise<void> {
  const database = await openDatabase();

  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(SAVED_STORE, "readwrite");
      transaction.objectStore(SAVED_STORE).put(conversion);

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not save the data storage conversion."),
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Saving the data storage conversion was aborted."),
      );
    });
  } finally {
    database.close();
  }
}

export async function deleteSavedDataStorageConversion(id: string): Promise<void> {
  const database = await openDatabase();

  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(SAVED_STORE, "readwrite");
      transaction.objectStore(SAVED_STORE).delete(id);

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not delete the saved data storage conversion."),
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Deleting the saved data storage conversion was aborted."),
      );
    });
  } finally {
    database.close();
  }
}

export async function getRecentDataStorageConversions(): Promise<RecentDataStorageConversion[]> {
  const database = await openDatabase();

  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(RECENT_STORE, "readonly");
      const request = transaction.objectStore(RECENT_STORE).getAll();

      request.onsuccess = () => {
        const items = request.result as RecentDataStorageConversion[];
        resolve(items.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
      };

      request.onerror = () => reject(
        request.error ?? new Error("Could not load recent data storage conversions."),
      );
    });
  } finally {
    database.close();
  }
}

export async function addRecentDataStorageConversion(
  conversion: RecentDataStorageConversion,
): Promise<void> {
  const database = await openDatabase();

  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(RECENT_STORE, "readwrite");
      const store = transaction.objectStore(RECENT_STORE);

      store.put(conversion);

      const request = store.getAll();

      request.onsuccess = () => {
        const items = (request.result as RecentDataStorageConversion[])
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

        for (const item of items.slice(MAX_RECENT_CONVERSIONS)) {
          store.delete(item.id);
        }
      };

      request.onerror = () => {
        transaction.abort();
      };

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not update recent data storage conversions."),
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Updating recent data storage conversions was aborted."),
      );
    });
  } finally {
    database.close();
  }
}
