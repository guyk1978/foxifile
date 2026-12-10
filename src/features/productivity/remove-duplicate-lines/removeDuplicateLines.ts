export type DuplicateLineOptions = {
  keep: "first" | "last";
  ignoreWhitespace: boolean;
  caseSensitive: boolean;
  removeEmpty: boolean;
};

export type DuplicateLineResult = {
  output: string;
  originalLines: number;
  outputLines: number;
  duplicatesRemoved: number;
};

export function removeDuplicateLines(
  input: string,
  options: DuplicateLineOptions
): DuplicateLineResult {
  const lines = input.length > 0 ? input.split(/\r\n|\n|\r/) : [];
  const originalLines = lines.length;

  const getKey = (line: string) => {
    const normalized = options.ignoreWhitespace ? line.trim() : line;
    return options.caseSensitive ? normalized : normalized.toLocaleLowerCase();
  };

  const candidates = lines
    .map((line, index) => ({ line, index }))
    .filter(({ line }) => !(options.removeEmpty && line.trim().length === 0));

  const seen = new Set<string>();
  const retained = new Set<number>();

  if (options.keep === "first") {
    for (const item of candidates) {
      const key = getKey(item.line);

      // Empty lines remain independent unless the user chooses to remove them.
      if (key.length === 0 && !options.removeEmpty) {
        retained.add(item.index);
        continue;
      }

      if (!seen.has(key)) {
        seen.add(key);
        retained.add(item.index);
      }
    }
  } else {
    for (let i = candidates.length - 1; i >= 0; i--) {
      const item = candidates[i];
      const key = getKey(item.line);

      if (key.length === 0 && !options.removeEmpty) {
        retained.add(item.index);
        continue;
      }

      if (!seen.has(key)) {
        seen.add(key);
        retained.add(item.index);
      }
    }
  }

  const outputLinesArray = candidates
    .filter(({ index }) => retained.has(index))
    .map(({ line }) => line);

  const output = outputLinesArray.join("\n");

  return {
    output,
    originalLines,
    outputLines: outputLinesArray.length,
    duplicatesRemoved: originalLines - outputLinesArray.length,
  };
}