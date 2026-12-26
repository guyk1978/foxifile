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
    <div
      className="ff-language-selector"
      onMouseEnter={() => {
        if (
          typeof window !== "undefined" &&
          window.matchMedia("(min-width: 761px)").matches &&
          !open
        ) {
          onToggle();
        }
      }}
      onMouseLeave={() => {
        if (
          typeof window !== "undefined" &&
          window.matchMedia("(min-width: 761px)").matches &&
          open
        ) {
          onClose();
        }
      }}
    >
      <button
        type="button"
        className="ff-language-toggle"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="ff-site-language-menu"
        aria-label={t("language.select")}
      >
        <span>{selectedLanguage.nativeName}</span>
        <span
          className="ff-language-mobile-indicator"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 12 12"
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
          </svg>
        </span>
        <svg
          className="ff-language-globe-icon"
          viewBox="0 0 24 24"
          width="17"
          height="17"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a15 15 0 0 1 0 18" />
          <path d="M12 3a15 15 0 0 0 0 18" />
        </svg>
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
                <svg
                  className="ff-language-selected-icon"
                  viewBox="0 0 16 16"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m3 8 3.2 3.2L13 4.5" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}