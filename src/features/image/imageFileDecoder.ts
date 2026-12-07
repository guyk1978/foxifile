const convertedImageCache = new WeakMap<File, Promise<Blob>>();

const HEIC_EXTENSIONS = new Set(["heic", "heif"]);
const HEIC_MIME_PATTERN = /^image\/hei[cf](?:-sequence)?$/i;

export function getImageSourceBlob(file: File): Promise<Blob> {
  const cached = convertedImageCache.get(file);
  if (cached) return cached;

  const conversion = (async (): Promise<Blob> => {
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    const isHeicCandidate =
      HEIC_EXTENSIONS.has(extension) ||
      HEIC_MIME_PATTERN.test(file.type);

    if (!isHeicCandidate) return file;

    const { isHeic, heicTo } = await import("heic-to/next");

    if (!(await isHeic(file))) {
      throw new Error("The selected file is not a valid HEIC or HEIF image.");
    }

    const converted = await heicTo({
      blob: file,
      type: "image/png",
    });

    if (!converted.size) {
      throw new Error("The HEIC or HEIF image could not be converted.");
    }

    return converted;
  })();

  convertedImageCache.set(file, conversion);

  void conversion.catch(() => {
    convertedImageCache.delete(file);
  });

  return conversion;
}
