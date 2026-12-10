export type TextCaseMode =
  | "uppercase"
  | "lowercase"
  | "title"
  | "sentence"
  | "camel"
  | "pascal"
  | "snake"
  | "kebab"
  | "constant";

const WORD_PATTERN = /[\p{L}\p{M}\p{N}]+/gu;
const SENTENCE_START_PATTERN =
  /(^|[.!?。！？؟؛׃]\s*|\n\s*)(\p{L})/gu;

function splitWords(value: string): string[] {
  const separated = value
    .replace(/([\p{Ll}\p{M}\p{N}])(\p{Lu})/gu, "$1 $2")
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2");

  return separated.match(WORD_PATTERN) ?? [];
}

function capitalizeWord(word: string): string {
  const characters = Array.from(word.toLowerCase());
  if (characters.length === 0) return word;
  characters[0] = characters[0].toUpperCase();
  return characters.join("");
}

export function convertTextCase(
  text: string,
  mode: TextCaseMode
): string {
  switch (mode) {
    case "uppercase":
      return text.toUpperCase();
    case "lowercase":
      return text.toLowerCase();
    case "title":
      return text.replace(
        /[\p{L}\p{M}][\p{L}\p{M}\p{N}]*/gu,
        capitalizeWord
      );
    case "sentence":
      return text.toLowerCase().replace(
        SENTENCE_START_PATTERN,
        (_match, prefix: string, letter: string) =>
          prefix + letter.toUpperCase()
      );
    case "camel":
      return splitWords(text).map((word, index) =>
        index === 0 ? word.toLowerCase() : capitalizeWord(word)
      ).join("");
    case "pascal":
      return splitWords(text).map(capitalizeWord).join("");
    case "snake":
      return splitWords(text).map((word) => word.toLowerCase()).join("_");
    case "kebab":
      return splitWords(text).map((word) => word.toLowerCase()).join("-");
    case "constant":
      return splitWords(text).map((word) => word.toUpperCase()).join("_");
    default:
      return text;
  }
}