export type SavedPowerConversion = {
  id: string;
  name: string;
  color: string;
  fromUnitId: string;
  toUnitId: string;
  fromValue: string;
  powerFactor: number;
  createdAt: string;
  updatedAt: string;
};

export type RecentPowerConversion = {
  id: string;
  fromUnitId: string;
  toUnitId: string;
  fromValue: string;
  toValue: string;
  powerFactor: number;
  createdAt: string;
};

const DATABASE_NAME = "foxifile-power-converter";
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
      request.error ?? new Error("Could not open the power converter database."),
    );
    request.onblocked = () => reject(
      new Error("The power converter database is blocked by another open connection."),
    );
  });
}

export async function getSavedPowerConversions(): Promise<SavedPowerConversion[]> {
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(SAVED_STORE, "readonly");
      const request = transaction.objectStore(SAVED_STORE).getAll();

      request.onsuccess = () => {
        const items = request.result as SavedPowerConversion[];
        resolve(items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
      };
      request.onerror = () => reject(
        request.error ?? new Error("Could not load saved power conversions."),
      );
    });
  } finally {
    database.close();
  }
}

export async function savePowerConversion(conversion: SavedPowerConversion): Promise<void> {
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(SAVED_STORE, "readwrite");
      transaction.objectStore(SAVED_STORE).put(conversion);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not save the power conversion."),
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Saving the power conversion was aborted."),
      );
    });
  } finally {
    database.close();
  }
}

export async function deleteSavedPowerConversion(id: string): Promise<void> {
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(SAVED_STORE, "readwrite");
      transaction.objectStore(SAVED_STORE).delete(id);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not delete the saved power conversion."),
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Deleting the saved power conversion was aborted."),
      );
    });
  } finally {
    database.close();
  }
}

export async function getRecentPowerConversions(): Promise<RecentPowerConversion[]> {
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(RECENT_STORE, "readonly");
      const request = transaction.objectStore(RECENT_STORE).getAll();

      request.onsuccess = () => {
        const items = request.result as RecentPowerConversion[];
        resolve(items.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
      };
      request.onerror = () => reject(
        request.error ?? new Error("Could not load recent power conversions."),
      );
    });
  } finally {
    database.close();
  }
}

export async function addRecentPowerConversion(conversion: RecentPowerConversion): Promise<void> {
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(RECENT_STORE, "readwrite");
      const store = transaction.objectStore(RECENT_STORE);
      store.put(conversion);

      const request = store.getAll();
      request.onsuccess = () => {
        const items = (request.result as RecentPowerConversion[])
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

        for (const item of items.slice(MAX_RECENT_CONVERSIONS)) {
          store.delete(item.id);
        }
      };
      request.onerror = () => transaction.abort();

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not update recent power conversions."),
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Updating recent power conversions was aborted."),
      );
    });
  } finally {
    database.close();
  }
}