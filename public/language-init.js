
(function () {
  document.documentElement.classList.add("language-loading");

  try {
    const savedLanguage = localStorage.getItem("foxifile-language");

    const supportedLanguages = {
      en: "ltr",
      he: "rtl",
      es: "ltr",
      fr: "ltr",
      de: "ltr",
      it: "ltr",
      pt: "ltr",
      ru: "ltr",
    };

    const language = Object.prototype.hasOwnProperty.call(
      supportedLanguages,
      savedLanguage
    )
      ? savedLanguage
      : "en";

    document.documentElement.lang = language;
    document.documentElement.dir = supportedLanguages[language];
  } catch {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  }
})();
