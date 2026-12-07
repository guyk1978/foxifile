import type {
  TextHistory,
  TextLayerSnapshot,
} from "./AddTextToImageWorkspace";

function cloneSnapshot(snapshot: TextLayerSnapshot): TextLayerSnapshot {
  return {
    selectedLayerId: snapshot.selectedLayerId,
    layers: snapshot.layers.map((layer) => ({
      ...layer,
      outline: { ...layer.outline },
      shadow: { ...layer.shadow },
      background: { ...layer.background },
    })),
  };
}

export function createTextHistory(
  initial: TextLayerSnapshot,
): TextHistory {
  return {
    past: [],
    present: cloneSnapshot(initial),
    future: [],
  };
}

export function pushTextHistory(
  history: TextHistory,
  next: TextLayerSnapshot,
): TextHistory {
  const current = history.present;
  const nextSnapshot = cloneSnapshot(next);

  if (JSON.stringify(current) === JSON.stringify(nextSnapshot)) {
    return history;
  }

  return {
    past: [...history.past, cloneSnapshot(current)],
    present: nextSnapshot,
    future: [],
  };
}

export function undoTextHistory(history: TextHistory): TextHistory {
  if (history.past.length === 0) return history;

  const previous = history.past[history.past.length - 1];

  return {
    past: history.past.slice(0, -1),
    present: cloneSnapshot(previous),
    future: [cloneSnapshot(history.present), ...history.future],
  };
}

export function redoTextHistory(history: TextHistory): TextHistory {
  if (history.future.length === 0) return history;

  const next = history.future[0];

  return {
    past: [...history.past, cloneSnapshot(history.present)],
    present: cloneSnapshot(next),
    future: history.future.slice(1),
  };
}
