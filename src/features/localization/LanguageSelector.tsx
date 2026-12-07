
"use client";

import { LANGUAGE_OPTIONS } from "./config/languages";
import useLocalization from "./useLocalization";

type LanguageSelectorProps = {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export default function LanguageSelector({
  open,
  onToggle,
  onClose,
}: LanguageSelectorProps) {
  const { language, setLanguage, t } = useLocalization();

  const selectedLanguage =
    LANGUAGE_OPTIONS.find((option) => option.code === language) ??
    LANGUAGE_OPTIONS[0];

  return (
    <div className="ff-language-selector">
      <button
        type="button"
        className="ff-language-toggle"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="ff-site-language-menu"
        aria-label={t("language.select")}
      >
        <span>{selectedLanguage.nativeName}</span>
        <span aria-hidden="true">⌄</span>
      </button>

      <div
        className={`ff-site-language-menu${open ? " is-open" : ""}`}
        id="ff-site-language-menu"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="ff-site-language-menu-inner">
          {LANGUAGE_OPTIONS.map((option) => (
            <button
              key={option.code}
              type="button"
              className="ff-language-option"
              aria-pressed={language === option.code}
              tabIndex={open ? 0 : -1}
              onClick={() => {
                setLanguage(option.code);
                onClose();
              }}
            >
              <span>{option.nativeName}</span>
              {language === option.code && (
                <span aria-hidden="true">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
