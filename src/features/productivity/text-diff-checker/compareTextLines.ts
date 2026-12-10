export type DiffOptions = {
  ignoreWhitespace: boolean;
  caseSensitive: boolean;
};

export type DiffLineType = "added" | "removed" | "unchanged";

export type DiffLine = {
  type: DiffLineType;
  text: string;
};

export type DiffResult = {
  lines: DiffLine[];
  added: number;
  removed: number;
  unchanged: number;
};

export function compareTextLines(
  original: string,
  modified: string,
  options: DiffOptions
): DiffResult {
  const originalLines = original.length > 0 ? original.split(/\r\n|\n|\r/) : [];
  const modifiedLines = modified.length > 0 ? modified.split(/\r\n|\n|\r/) : [];

  const normalize = (line: string) => {
    const value = options.ignoreWhitespace ? line.replace(/\s+/g, "") : line;
    return options.caseSensitive ? value : value.toLocaleLowerCase();
  };

  const left = originalLines.map(normalize);
  const right = modifiedLines.map(normalize);
  const rows = left.length + 1;
  const columns = right.length + 1;
  const cells = rows * columns;

  if (cells > 8_000_000) {
    throw new RangeError("TEXT_TOO_LARGE");
  }

  const table = new Uint32Array(cells);

  for (let i = left.length - 1; i >= 0; i--) {
    for (let j = right.length - 1; j >= 0; j--) {
      const index = i * columns + j;

      table[index] = left[i] === right[j]
        ? table[(i + 1) * columns + j + 1] + 1
        : Math.max(
            table[(i + 1) * columns + j],
            table[i * columns + j + 1]
          );
    }
  }

  const lines: DiffLine[] = [];
  let i = 0;
  let j = 0;
  let added = 0;
  let removed = 0;
  let unchanged = 0;

  while (i < left.length && j < right.length) {
    if (left[i] === right[j]) {
      lines.push({ type: "unchanged", text: originalLines[i] });
      unchanged++;
      i++;
      j++;
    } else if (
      table[(i + 1) * columns + j] >=
      table[i * columns + j + 1]
    ) {
      lines.push({ type: "removed", text: originalLines[i] });
      removed++;
      i++;
    } else {
      lines.push({ type: "added", text: modifiedLines[j] });
      added++;
      j++;
    }
  }

  while (i < left.length) {
    lines.push({ type: "removed", text: originalLines[i] });
    removed++;
    i++;
  }

  while (j < right.length) {
    lines.push({ type: "added", text: modifiedLines[j] });
    added++;
    j++;
  }

  return { lines, added, removed, unchanged };
}

export function formatDiffResult(result: DiffResult): string {
  return result.lines
    .map((line) => {
      const prefix =
        line.type === "added" ? "+ " :
        line.type === "removed" ? "- " : "  ";

      return `${prefix}${line.text}`;
    })
    .join("\n");
}