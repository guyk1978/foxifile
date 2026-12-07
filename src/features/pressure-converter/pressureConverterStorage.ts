export type SavedPressureConversion = {
  id: string;
  name: string;
  color: string;
  fromUnitId: string;
  toUnitId: string;
  fromValue: string;
  createdAt: string;
  updatedAt: string;
};

export type RecentPressureConversion = {
  id: string;
  fromUnitId: string;
  toUnitId: string;
  fromValue: string;
  toValue: string;
  createdAt: string;
};

const DATABASE_NAME = "foxifile-pressure-converter";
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
      request.error ?? new Error("Could not open the pressure converter database."),
    );
    request.onblocked = () => reject(
      new Error("The pressure converter database is blocked by another open connection."),
    );
  });
}

export async function getSavedPressureConversions(): Promise<SavedPressureConversion[]> {
  const database = await openDatabase();

  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(SAVED_STORE, "readonly");
      const request = transaction.objectStore(SAVED_STORE).getAll();

      request.onsuccess = () => {
        const items = request.result as SavedPressureConversion[];
        resolve(items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
      };

      request.onerror = () => reject(
        request.error ?? new Error("Could not load saved pressure conversions."),
      );
    });
  } finally {
    database.close();
  }
}

export async function savePressureConversion(
  conversion: SavedPressureConversion,
): Promise<void> {
  const database = await openDatabase();

  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(SAVED_STORE, "readwrite");
      transaction.objectStore(SAVED_STORE).put(conversion);

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not save the pressure conversion."),
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Saving the pressure conversion was aborted."),
      );
    });
  } finally {
    database.close();
  }
}

export async function deleteSavedPressureConversion(id: string): Promise<void> {
  const database = await openDatabase();

  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(SAVED_STORE, "readwrite");
      transaction.objectStore(SAVED_STORE).delete(id);

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not delete the saved pressure conversion."),
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Deleting the saved pressure conversion was aborted."),
      );
    });
  } finally {
    database.close();
  }
}

export async function getRecentPressureConversions(): Promise<RecentPressureConversion[]> {
  const database = await openDatabase();

  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(RECENT_STORE, "readonly");
      const request = transaction.objectStore(RECENT_STORE).getAll();

      request.onsuccess = () => {
        const items = request.result as RecentPressureConversion[];
        resolve(items.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
      };

      request.onerror = () => reject(
        request.error ?? new Error("Could not load recent pressure conversions."),
      );
    });
  } finally {
    database.close();
  }
}

export async function addRecentPressureConversion(
  conversion: RecentPressureConversion,
): Promise<void> {
  const database = await openDatabase();

  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(RECENT_STORE, "readwrite");
      const store = transaction.objectStore(RECENT_STORE);

      store.put(conversion);

      const request = store.getAll();

      request.onsuccess = () => {
        const items = (request.result as RecentPressureConversion[])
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
        transaction.error ?? new Error("Could not update recent pressure conversions."),
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Updating recent pressure conversions was aborted."),
      );
    });
  } finally {
    database.close();
  }
}