import { taxonomyTranslations } from "./dictionary";
import type { LanguageCode } from "./types/localization";

type LocaleMap = Partial<Record<LanguageCode, string>>;

const categoryTranslations: Record<string, LocaleMap> = taxonomyTranslations.categories as Record<string, LocaleMap>;
const tagTranslations: Record<string, LocaleMap> = taxonomyTranslations.tags as Record<string, LocaleMap>;










export function translateCategory(value: string, language: LanguageCode): string {
  return categoryTranslations[value]?.[language] ?? value;
}

export function translateTag(value: string, language: LanguageCode): string {
  return tagTranslations[value.toLowerCase()]?.[language] ?? value;
}