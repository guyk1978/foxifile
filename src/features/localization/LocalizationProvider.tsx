
"use client";

import {
  createContext,
  useCallback,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";

import {
  DEFAULT_LANGUAGE,
  getLanguageDirection,
  isLanguageCode,
  LANGUAGE_STORAGE_KEY,
} from "./config/languages";

import type {
  LanguageCode,
  LocalizationContextValue,
} from "./types/localization";

import { dictionaries } from "./dictionary";

export const LocalizationContext =
  createContext<LocalizationContextValue | null>(null);

type LocalizationProviderProps = {
  children: ReactNode;
};

export default function LocalizationProvider({
  children,
}: LocalizationProviderProps) {
  const [language, setLanguageState] =
    useState<LanguageCode>(DEFAULT_LANGUAGE);

  const [ready, setReady] = useState(false);

  const direction = getLanguageDirection(language);

  useLayoutEffect(() => {
    let initialLanguage: LanguageCode = DEFAULT_LANGUAGE;

    try {
      const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);

      if (isLanguageCode(savedLanguage)) {
        initialLanguage = savedLanguage;
      }
    } catch {
      // Continue with the default language if storage is unavailable.
    }

    document.documentElement.lang = initialLanguage;
    document.documentElement.dir =
      getLanguageDirection(initialLanguage);

    setLanguageState(initialLanguage);
    setReady(true);
  }, []);

  const setLanguage = useCallback((nextLanguage: LanguageCode) => {
    setLanguageState(nextLanguage);
  }, []);

  useLayoutEffect(() => {
    if (!ready) return;

    document.documentElement.lang = language;
    document.documentElement.dir = direction;

    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // The selected language remains active for the current session.
    }

    document.documentElement.classList.remove("language-loading");
  }, [language, direction, ready]);

  const t = useCallback(
    (key: string, values?: Record<string, string | number>) => {
      const dictionary = dictionaries[language] as Record<string, string>;
      const englishDictionary = dictionaries.en as Record<string, string>;
      const template = dictionary[key] ?? englishDictionary[key] ?? key;

      if (!values) return template;

      return template.replace(/\{(\w+)\}/g, (match: string, name: string) => {
        return String(values[name] ?? match);
      });
    },
    [language]
  );

  const contextValue = useMemo(
    () => ({
      language,
      direction,
      setLanguage,
      t,
    }),
    [language, direction, setLanguage, t]
  );

  return (
    <LocalizationContext.Provider value={contextValue}>
      {children}
    </LocalizationContext.Provider>
  );
}
