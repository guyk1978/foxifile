import type { LanguageCode as CentralLanguageCode } from "../dictionary";

export type LanguageCode = CentralLanguageCode;

export type TextDirection = "ltr" | "rtl";

export type TranslationValues = Record<string, string | number>;

export type TranslationFunction = (
  key: string,
  values?: TranslationValues
) => string;

export type LocalizationContextValue = {
  language: LanguageCode;
  direction: TextDirection;
  setLanguage: (language: LanguageCode) => void;
  t: TranslationFunction;
};