export type CollageLayoutMode = "grid" | "free";

export type CollageShape =
  | "square"
  | "circle"
  | "star"
  | "triangle"
  | "diamond"
  | "hexagon"
  | "heart";

export type CollageImageState = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  shape: CollageShape;
  imageScale: number;
  imageOffsetX: number;
  imageOffsetY: number;
  borderWidth: number;
  borderColor: string;
};

export type CollageSnapshot = {
  mode: CollageLayoutMode;
  templateId: string;
  canvasWidth: number;
  canvasHeight: number;
  gap: number;
  backgroundColor: string;
  images: CollageImageState[];
  selectedImageId: string | null;
};

export type CollageHistory = {
  past: CollageSnapshot[];
  present: CollageSnapshot;
  future: CollageSnapshot[];
};

function cloneSnapshot(
  snapshot: CollageSnapshot,
): CollageSnapshot {
  return {
    ...snapshot,
    images: snapshot.images.map((image) => ({ ...image })),
  };
}

export function createCollageHistory(
  initial: CollageSnapshot,
): CollageHistory {
  return {
    past: [],
    present: cloneSnapshot(initial),
    future: [],
  };
}

export function pushCollageHistory(
  history: CollageHistory,
  next: CollageSnapshot,
): CollageHistory {
  const nextSnapshot = cloneSnapshot(next);

  if (
    JSON.stringify(history.present) ===
    JSON.stringify(nextSnapshot)
  ) {
    return history;
  }

  return {
    past: [...history.past, cloneSnapshot(history.present)],
    present: nextSnapshot,
    future: [],
  };
}

export function undoCollageHistory(
  history: CollageHistory,
): CollageHistory {
  if (history.past.length === 0) return history;

  const previous = history.past[history.past.length - 1];

  return {
    past: history.past.slice(0, -1),
    present: cloneSnapshot(previous),
    future: [
      cloneSnapshot(history.present),
      ...history.future,
    ],
  };
}

export function redoCollageHistory(
  history: CollageHistory,
): CollageHistory {
  if (history.future.length === 0) return history;

  const next = history.future[0];

  return {
    past: [...history.past, cloneSnapshot(history.present)],
    present: cloneSnapshot(next),
    future: history.future.slice(1),
  };
}