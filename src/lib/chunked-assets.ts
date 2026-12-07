const assetBytesCache = new Map<string, Promise<Uint8Array>>();
const assetObjectUrlCache = new Map<string, Promise<string>>();

function getAssetKey(chunks: readonly string[]): string {
  if (chunks.length === 0) {
    throw new Error("At least one asset chunk is required.");
  }

  return chunks.join("\n");
}

export function fetchChunkedAsset(
  chunks: readonly string[],
): Promise<Uint8Array> {
  const key = getAssetKey(chunks);
  const cached = assetBytesCache.get(key);

  if (cached) {
    return cached;
  }

  const pending = Promise.all(
    chunks.map(async (chunkPath) => {
      const response = await fetch(chunkPath);

      if (!response.ok) {
        throw new Error(
          `Failed to fetch asset chunk "${chunkPath}": ${response.status} ${response.statusText}`,
        );
      }

      return new Uint8Array(await response.arrayBuffer());
    }),
  )
    .then((parts) => {
      const totalLength = parts.reduce(
        (total, part) => total + part.byteLength,
        0,
      );

      const assembled = new Uint8Array(totalLength);
      let offset = 0;

      for (const part of parts) {
        assembled.set(part, offset);
        offset += part.byteLength;
      }

      return assembled;
    })
    .catch((error: unknown) => {
      assetBytesCache.delete(key);
      throw error;
    });

  assetBytesCache.set(key, pending);
  return pending;
}

export function getChunkedAssetObjectUrl(
  chunks: readonly string[],
  mimeType: string,
): Promise<string> {
  const assetKey = getAssetKey(chunks);
  const cacheKey = `${mimeType}\n${assetKey}`;
  const cached = assetObjectUrlCache.get(cacheKey);

  if (cached) {
    return cached;
  }

  const pending = fetchChunkedAsset(chunks)
    .then((bytes) => {
      const blob = new Blob([bytes.buffer as ArrayBuffer], {
        type: mimeType,
      });

      return URL.createObjectURL(blob);
    })
    .catch((error: unknown) => {
      assetObjectUrlCache.delete(cacheKey);
      throw error;
    });

  assetObjectUrlCache.set(cacheKey, pending);
  return pending;
}