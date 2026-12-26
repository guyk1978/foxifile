export type ReplaceTextOptions = {
  matchCase: boolean;
  wholeWordsOnly: boolean;
};

export type ReplaceTextResult = {
  count: number;
  text: string;
};

export function findTextMatches(
  source: string,
  query: string,
  options: ReplaceTextOptions,
): number {
  if (!query) return 0;

  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = options.wholeWordsOnly
    ? `(?<![\\p{L}\\p{N}_])${escaped}(?![\\p{L}\\p{N}_])`
    : escaped;

  const flags = options.matchCase ? "gu" : "giu";
  const expression = new RegExp(pattern, flags);

  let count = 0;

  for (const _match of source.matchAll(expression)) {
    count += 1;
  }

  return count;
}

export function replaceText(
  source: string,
  query: string,
  replacement: string,
  options: ReplaceTextOptions,
): ReplaceTextResult {
  if (!query) {
    return { count: 0, text: source };
  }

  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = options.wholeWordsOnly
    ? `(?<![\\p{L}\\p{N}_])${escaped}(?![\\p{L}\\p{N}_])`
    : escaped;

  const flags = options.matchCase ? "gu" : "giu";
  const expression = new RegExp(pattern, flags);
  const matches = source.match(expression);

  if (!matches?.length) {
    return { count: 0, text: source };
  }

  return {
    count: matches.length,
    text: source.replace(expression, () => replacement),
  };
}