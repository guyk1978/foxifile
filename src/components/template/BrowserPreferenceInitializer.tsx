"use client";

import { useLayoutEffect } from "react";

const SUPPORTED_LANGUAGES: Record<string, "ltr" | "rtl"> = {
  en: "ltr",
  he: "rtl",
  es: "ltr",
  fr: "ltr",
  de: "ltr",
  it: "ltr",
  pt: "ltr",
  ru: "ltr",
};

export default function BrowserPreferenceInitializer() {
  useLayoutEffect(() => {
    const root = document.documentElement;

    try {
      const savedTheme = window.localStorage.getItem("foxifile-theme");
      root.dataset.theme = savedTheme === "light" ? "light" : "dark";
    } catch {
      root.dataset.theme = "dark";
    }

    try {
      const savedLanguage = window.localStorage.getItem("foxifile-language");
      const language =
        savedLanguage &&
        Object.prototype.hasOwnProperty.call(SUPPORTED_LANGUAGES, savedLanguage)
          ? savedLanguage
          : "en";

      root.lang = language;
      root.dir = SUPPORTED_LANGUAGES[language];
    } catch {
      root.lang = "en";
      root.dir = "ltr";
    }

    root.classList.remove("language-loading");
  }, []);

  return null;
}