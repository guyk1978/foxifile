export type TextAnalysis = {
  words: number;
  characters: number;
  charactersWithoutSpaces: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingMinutes: number;
  speakingMinutes: number;
  averageWordsPerSentence: number;
  averageWordLength: number;
};

const WORD_PATTERN =
  /[\p{L}\p{M}\p{N}]+(?:[’'\u05F3\u05F4\-־][\p{L}\p{M}\p{N}]+)*/gu;

const SENTENCE_PATTERN =
  /[^.!?。！？؟؛׃]+(?:[.!?。！？؟؛׃]+|$)/gu;

export function analyzeText(text: string): TextAnalysis {
  if (!text.trim()) {
    return {
      words: 0,
      characters: 0,
      charactersWithoutSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      lines: 0,
      readingMinutes: 0,
      speakingMinutes: 0,
      averageWordsPerSentence: 0,
      averageWordLength: 0,
    };
  }

  const words = text.match(WORD_PATTERN) ?? [];
  const sentenceMatches = text.match(SENTENCE_PATTERN) ?? [];
  const sentences = sentenceMatches.filter((item) => item.trim().length > 0).length;

  const normalized = text.replace(/\r\n?/g, "\n");
  const paragraphs = normalized
    .trim()
    .split(/\n[ \t]*\n+/u)
    .filter((paragraph) => paragraph.trim().length > 0)
    .length;

  const lines = normalized.split("\n").length;
  const characters = Array.from(text).length;
  const charactersWithoutSpaces = Array.from(
    text.replace(/\s/gu, ""),
  ).length;

  const totalWordLength = words.reduce(
    (total, word) => total + Array.from(word).length,
    0,
  );

  return {
    words: words.length,
    characters,
    charactersWithoutSpaces,
    sentences,
    paragraphs,
    lines,
    readingMinutes: words.length === 0 ? 0 : Math.ceil(words.length / 200),
    speakingMinutes: words.length === 0 ? 0 : Math.ceil(words.length / 130),
    averageWordsPerSentence:
      sentences === 0 ? 0 : Number((words.length / sentences).toFixed(1)),
    averageWordLength:
      words.length === 0 ? 0 : Number((totalWordLength / words.length).toFixed(1)),
  };
}