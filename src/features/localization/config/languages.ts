import type { LanguageCode, TextDirection } from "../types/localization";

export type LanguageOption = {
  code: LanguageCode;
  name: string;
  nativeName: string;
  direction: TextDirection;
};

export const DEFAULT_LANGUAGE: LanguageCode = "en";
export const LANGUAGE_STORAGE_KEY = "foxifile-language";

export const LANGUAGE_OPTIONS = [
  { code: "en", name: "English", nativeName: "English", direction: "ltr" },
  { code: "he", name: "Hebrew", nativeName: "עברית", direction: "rtl" },
  { code: "es", name: "Spanish", nativeName: "Español", direction: "ltr" },
  { code: "fr", name: "French", nativeName: "Français", direction: "ltr" },
  { code: "de", name: "German", nativeName: "Deutsch", direction: "ltr" },
  { code: "it", name: "Italian", nativeName: "Italiano", direction: "ltr" },
  { code: "pt", name: "Portuguese", nativeName: "Português", direction: "ltr" },
  { code: "ru", name: "Russian", nativeName: "Русский", direction: "ltr" },
] as const satisfies readonly LanguageOption[];

export function isLanguageCode(value: string | null): value is LanguageCode {
  return LANGUAGE_OPTIONS.some((language) => language.code === value);
}

export function getLanguageDirection(language: LanguageCode): TextDirection {
  return LANGUAGE_OPTIONS.find((option) => option.code === language)?.direction ?? "ltr";
}