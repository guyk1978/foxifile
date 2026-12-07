export type StickyNote = {
  id: string;
  number: number;
  title: string;
  content: string;
  color: string;
  tags: string[];
  image: Blob | null;
  createdAt: string;
  updatedAt: string;
  order: number;
  direction: "ltr" | "rtl";
};

const DATABASE_NAME = "foxifile-sticky-notes";
const DATABASE_VERSION = 1;
const STORE_NAME = "notes";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB is not available in this browser."));
      return;
    }

    const request = window.indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;

      if (!database.objectStoreNames.contains(STORE_NAME)) {
        const store = database.createObjectStore(STORE_NAME, {
          keyPath: "id",
        });

        store.createIndex("order", "order", { unique: false });
        store.createIndex("number", "number", { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(
      request.error ?? new Error("Could not open the notes database.")
    );
    request.onblocked = () => reject(
      new Error("The notes database is blocked by another open connection.")
    );
  });
}

export async function getStickyNotes(): Promise<StickyNote[]> {
  const database = await openDatabase();

  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readonly");
      const request = transaction.objectStore(STORE_NAME).getAll();

      request.onsuccess = () => {
        const notes = request.result as StickyNote[];
        resolve(notes.sort((a, b) => a.order - b.order));
      };

      request.onerror = () => reject(
        request.error ?? new Error("Could not load sticky notes.")
      );
    });
  } finally {
    database.close();
  }
}

export async function saveStickyNote(note: StickyNote): Promise<void> {
  const database = await openDatabase();

  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readwrite");
      transaction.objectStore(STORE_NAME).put(note);

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not save the sticky note.")
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Saving the sticky note was aborted.")
      );
    });
  } finally {
    database.close();
  }
}

export async function deleteStickyNote(id: string): Promise<void> {
  const database = await openDatabase();

  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readwrite");
      transaction.objectStore(STORE_NAME).delete(id);

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(
        transaction.error ?? new Error("Could not delete the sticky note.")
      );
      transaction.onabort = () => reject(
        transaction.error ?? new Error("Deleting the sticky note was aborted.")
      );
    });
  } finally {
    database.close();
  }
}