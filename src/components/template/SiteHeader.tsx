"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { allTools, getCategoryUrl, getTagUrl } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";
import { dictionaries, taxonomyTranslations } from "@/features/localization/dictionary";
import LanguageSelector from "@/features/localization/LanguageSelector";
import PwaInstallButton from "@/components/template/PwaInstallButton";
import { translateTag } from "@/features/localization/tool-taxonomy";

const THEME_CHANGE_EVENT = "foxifile-theme-change";

function subscribeToTheme(callback: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, callback);
}

function getThemeSnapshot(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): "light" | "dark" | null {
  return null;
}

const categories = [
  { key: "header.pdfTools", href: getCategoryUrl("PDF Tools") },
  { key: "header.imageTools", href: getCategoryUrl("Image Tools") },
  { key: "header.converters", href: getCategoryUrl("Converters") },
  {
    key: "header.productivityTools",
    href: getCategoryUrl("productivity-tools"),
  },
] as const;

const visitorTags = [
  "compress",
  "merge",
  "split",
  "converter",
  "edit",
  "resize",
  "crop",
  "ocr",
  "protect",
  "sign",
  "audio",
] as const;

export default function SiteHeader() {
  const { language, t } = useLocalization();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [animatedPlaceholder, setAnimatedPlaceholder] = useState("");

  useEffect(() => {
    if (
      searchQuery.trim() ||
      searchFocused ||
      !window.matchMedia("(min-width: 761px)").matches
    ) {
      setAnimatedPlaceholder("");
      return;
    }

    const examplesByLanguage: Record<string, string[]> = {
      en: ["Find a PDF tool", "Compress a PDF", "Convert images to JPG", "Add page numbers"],
      he: ["חפש כלי PDF", "דחוס קובץ PDF", "המר תמונה ל־JPG", "הוסף מספרי עמודים"],
      es: ["Busca una herramienta PDF", "Comprime un PDF", "Convierte imágenes a JPG", "Añade números de página"],
      fr: ["Trouver un outil PDF", "Compresser un PDF", "Convertir une image en JPG", "Ajouter des numéros de page"],
      de: ["PDF-Werkzeug finden", "PDF komprimieren", "Bilder in JPG umwandeln", "Seitenzahlen hinzufügen"],
      it: ["Trova uno strumento PDF", "Comprimi un PDF", "Converti immagini in JPG", "Aggiungi numeri di pagina"],
      pt: ["Encontre uma ferramenta PDF", "Comprima um PDF", "Converta imagens para JPG", "Adicione números de página"],
      ru: ["Найти инструмент PDF", "Сжать PDF-файл", "Преобразовать изображения в JPG", "Добавить номера страниц"],
    };

    const phrases = examplesByLanguage[language] ?? examplesByLanguage.en;
    let phraseIndex = 0;
    let visibleChars = 0;
    let deleting = false;
    let timeoutId: number;

    const tick = () => {
      if (!window.matchMedia("(min-width: 761px)").matches) {
        setAnimatedPlaceholder("");
        return;
      }

      const phrase = phrases[phraseIndex];

      if (!deleting) {
        visibleChars = Math.min(visibleChars + 1, phrase.length);
        setAnimatedPlaceholder(
          phrase.slice(0, visibleChars) +
            (visibleChars < phrase.length ? "▏" : "")
        );

        if (visibleChars === phrase.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, 1450);
        } else {
          timeoutId = window.setTimeout(tick, 85);
        }
      } else {
        visibleChars = Math.max(0, visibleChars - 1);
        setAnimatedPlaceholder(phrase.slice(0, visibleChars) + "▏");

        if (visibleChars === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          timeoutId = window.setTimeout(tick, 320);
        } else {
          timeoutId = window.setTimeout(tick, 38);
        }
      }
    };

    timeoutId = window.setTimeout(tick, 250);

    return () => window.clearTimeout(timeoutId);
  }, [language, searchQuery, searchFocused]);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [tagsOpen, setTagsOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const isToolsMenuOpen = categoriesOpen || tagsOpen;
  const [isScrolled, setIsScrolled] = useState(false);
  const categoriesButtonRef = useRef<HTMLButtonElement>(null);
  const tagsButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const isDesktop = () => window.matchMedia("(min-width: 761px)").matches;

    const updateMenuPosition = () => {
      if (!isDesktop()) return;

      const activeMenu = categoriesOpen
        ? document.getElementById("ff-site-category-menu")
        : tagsOpen
          ? document.getElementById("ff-site-tag-menu")
          : null;

      const activeButton = categoriesOpen
        ? categoriesButtonRef.current
        : tagsOpen
          ? tagsButtonRef.current
          : null;

      if (!activeMenu || !activeButton) return;

      const rect = activeButton.getBoundingClientRect();
      const width = Math.min(390, window.innerWidth - 24);
      const isRtl = document.documentElement.dir === "rtl";

      let left = isRtl ? rect.right - width : rect.left;
      left = Math.max(12, Math.min(left, window.innerWidth - width - 12));

      activeMenu.style.position = "fixed";
      activeMenu.style.top = `${rect.bottom}px`;
      activeMenu.style.left = `${left}px`;
      activeMenu.style.right = "auto";
      activeMenu.style.width = `${width}px`;
    };

    if (!categoriesOpen && !tagsOpen) return;

    updateMenuPosition();

    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);

    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [categoriesOpen, tagsOpen]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileSearchOpen(false);
        setMobileMenuOpen(false);
        setCategoriesOpen(false);
        setTagsOpen(false);
        setLanguageOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const setThemeMode = (nextTheme: "light" | "dark") => {
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("foxifile-theme", nextTheme);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  const closeMenus = () => {
    setCategoriesOpen(false);
    setTagsOpen(false);
    setLanguageOpen(false);
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
  };

  const openToolsMenu = () => {
    setMobileSearchOpen(false);
    setMobileMenuOpen(true);
    setCategoriesOpen(true);
    setTagsOpen(false);
    setLanguageOpen(false);
  };

  const toggleMoreMenu = () => {
    const nextOpen = !(mobileMenuOpen && !isToolsMenuOpen);
    setMobileSearchOpen(false);
    setMobileMenuOpen(nextOpen);
    setCategoriesOpen(false);
    setTagsOpen(false);
    setLanguageOpen(false);
  };

  const toggleMobileSearch = () => {
    const nextOpen = !mobileSearchOpen;
    setMobileSearchOpen(nextOpen);
    setMobileMenuOpen(false);
    setCategoriesOpen(false);
    setTagsOpen(false);
    setLanguageOpen(false);

    if (!nextOpen) setSearchQuery("");
  };

  const searchResults = useMemo(() => {
    const normalize = (value: string) =>
      value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[\u0591-\u05BD\u05BF-\u05C7]/g, "")
        .toLowerCase();

    const query = normalize(searchQuery.trim());
    if (!query) return [];

    const categoryTranslations = taxonomyTranslations.categories as Record<
      string,
      Record<string, string>
    >;
    const tagTranslations = taxonomyTranslations.tags as Record<
      string,
      Record<string, string>
    >;

    return allTools
      .filter((tool) => {
        const nameKey = `tools.${tool.slug}.name`;
        const descriptionKey = `tools.${tool.slug}.description`;

        const localizedToolText = Object.values(dictionaries).flatMap(
          (dictionary) => {
            const translations = dictionary as Record<string, string>;
            return [
              translations[nameKey],
              translations[descriptionKey],
            ];
          }
        );

        const localizedCategories = [
          tool.category,
          ...tool.categories,
        ].flatMap((category) =>
          Object.values(categoryTranslations[category] ?? {})
        );

        const localizedTags = tool.tags.flatMap((tag) =>
          Object.values(tagTranslations[tag.toLowerCase()] ?? {})
        );

        const searchableText = [
          tool.name,
          tool.description,
          tool.category,
          ...tool.categories,
          ...tool.tags,
          ...localizedToolText,
          ...localizedCategories,
          ...localizedTags,
        ]
          .filter((value): value is string => typeof value === "string")
          .map(normalize);

        return searchableText.some((value) => value.includes(query));
      })
      .slice(0, 8);
  }, [searchQuery]);

  return (
    <>
      <header className={`ff-site-header${isScrolled ? " is-scrolled" : ""}`}>
        <div className="ff-site-header-inner">
          <Link
            href="/"
            className="ff-site-brand"
            aria-label={t("header.home")}
            onClick={closeMenus}
          >
            <Image
              src="/brand/foxifile-logo-light.svg"
              alt=""
              width={520}
              height={128}
              priority
              className="ff-site-brand-logo ff-site-brand-logo-light"
            />
            <Image
              src="/brand/foxifile-logo-dark.svg"
              alt=""
              width={520}
              height={128}
              className="ff-site-brand-logo ff-site-brand-logo-dark"
            />
          </Link>

          <div className="ff-mobile-header-actions">
            <button
              type="button"
              className="ff-mobile-icon-button ff-mobile-search-toggle"
              onClick={toggleMobileSearch}
              aria-label={t("header.searchPlaceholder")}
              aria-expanded={mobileSearchOpen}
              aria-controls="ff-header-search-row"
            >
              <span className="ff-mobile-search-icon" aria-hidden="true" />
            </button>
          </div>

          <div
            id="ff-header-search-row"
            className={`ff-header-search${mobileSearchOpen ? " is-mobile-open" : ""}`}
          >
            <label className="ff-visually-hidden" htmlFor="ff-tool-search">
              {t("header.searchPlaceholder")}
            </label>

            <input
              id="ff-tool-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setMobileSearchOpen(false);
                  setSearchQuery("");
                }
              }}
              placeholder={animatedPlaceholder || t("header.searchPlaceholder")}
              autoComplete="off"
              aria-expanded={searchQuery.trim().length > 0}
              aria-controls="ff-header-search-results"
            />

            {searchQuery.trim() && (
              <div
                className="ff-header-search-results"
                id="ff-header-search-results"
              >
                {searchResults.length > 0 ? (
                  searchResults.map((tool) => (
                    <Link
                      href={`/tools/${tool.slug}`}
                      key={tool.slug}
                      onClick={() => {
                        setSearchQuery("");
                        setMobileSearchOpen(false);
                      }}
                    >
                      {t(`tools.${tool.slug}.name`)}
                    </Link>
                  ))
                ) : (
                  <p>{t("header.noToolsFound")}</p>
                )}
              </div>
            )}
          </div>

          <nav
            id="ff-site-navigation"
            className={`ff-site-navigation${mobileMenuOpen ? " is-mobile-open" : ""}${isToolsMenuOpen ? " is-tools-open" : ""}${mobileMenuOpen && !isToolsMenuOpen ? " is-more-open" : ""}`}
            aria-label={t("header.mainNavigation")}
            onMouseLeave={() => {
              if (window.matchMedia("(min-width: 761px)").matches) {
                setCategoriesOpen(false);
                setTagsOpen(false);
              }
            }}
          >
            <button
              type="button"
              className="ff-site-menu-toggle"
              ref={categoriesButtonRef}
              onMouseEnter={() => {
                if (window.matchMedia("(min-width: 761px)").matches) {
                  setCategoriesOpen(true);
                  setTagsOpen(false);
                  setLanguageOpen(false);
                }
              }}
              onClick={() => {
                setCategoriesOpen((open) => !open);
                setTagsOpen(false);
                setLanguageOpen(false);
              }}
              aria-expanded={categoriesOpen}
              aria-controls="ff-site-category-menu"
            >
              {t("header.categories")}
            </button>

            <div
              className={`ff-site-category-menu${categoriesOpen ? " is-open" : ""}`}
              id="ff-site-category-menu"
              aria-hidden={!categoriesOpen}
              inert={!categoriesOpen}
            >
              <div className="ff-site-category-menu-inner">
                {categories.map((category) => (
                  <Link
                    href={category.href}
                    key={category.href}
                    onClick={closeMenus}
                    tabIndex={categoriesOpen ? 0 : -1}
                  >
                    {t(category.key)}
                  </Link>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="ff-site-menu-toggle"
              ref={tagsButtonRef}
              onMouseEnter={() => {
                if (window.matchMedia("(min-width: 761px)").matches) {
                  setTagsOpen(true);
                  setCategoriesOpen(false);
                  setLanguageOpen(false);
                }
              }}
              onClick={() => {
                setTagsOpen((open) => !open);
                setCategoriesOpen(false);
                setLanguageOpen(false);
              }}
              aria-expanded={tagsOpen}
              aria-controls="ff-site-tag-menu"
            >
              {t("header.tags")}
            </button>

            <div
              className={`ff-site-tag-menu${tagsOpen ? " is-open" : ""}`}
              id="ff-site-tag-menu"
              aria-hidden={!tagsOpen}
              inert={!tagsOpen}
            >
              <div className="ff-site-tag-menu-inner">
                {visitorTags.map((tag) => (
                  <Link
                    href={getTagUrl(tag)}
                    key={tag}
                    onClick={closeMenus}
                    tabIndex={tagsOpen ? 0 : -1}
                  >
                    {translateTag(tag, language)}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/favorites"
              className="ff-desktop-favorites-link"
              onClick={closeMenus}
              aria-label={t("header.favorites")}
              title={t("header.favorites")}
            >
              {t("header.favorites")}
            </Link>

            <PwaInstallButton />

            <LanguageSelector
              open={languageOpen}
              onToggle={() => {
                setLanguageOpen((open) => !open);
                setCategoriesOpen(false);
                setTagsOpen(false);
              }}
              onClose={() => setLanguageOpen(false)}
            />

            <div className="ff-theme-choice-group" role="group" aria-label="Color theme">
              <button
                type="button"
                className={`ff-theme-choice${theme === "light" ? " is-active" : ""}`}
                onClick={() => setThemeMode("light")}
                disabled={theme === null}
                aria-pressed={theme === "light"}
                aria-label={t("header.themeLight")}
                title={t("header.themeLight")}
              >
                <span className="ff-theme-choice-icon" aria-hidden="true">{"\u2600"}</span>
                <span>{t("header.themeLight")}</span>
              </button>
              <button
                type="button"
                className={`ff-theme-choice${theme === "dark" ? " is-active" : ""}`}
                onClick={() => setThemeMode("dark")}
                disabled={theme === null}
                aria-pressed={theme === "dark"}
                aria-label={t("header.themeDark")}
                title={t("header.themeDark")}
              >
                <span className="ff-theme-choice-icon" aria-hidden="true">{"\u263E"}</span>
                <span>{t("header.themeDark")}</span>
              </button>
            </div>

            <button
              type="button"
              className="ff-desktop-theme-toggle"
              onClick={() => setThemeMode(theme === "light" ? "dark" : "light")}
              disabled={theme === null}
              aria-label={theme === "light" ? t("header.themeDark") : t("header.themeLight")}
              title={theme === "light" ? t("header.themeDark") : t("header.themeLight")}
            >
              <span aria-hidden="true">{theme === "light" ? "\u263E" : "\u2600"}</span>
            </button>
          </nav>
        </div>
      </header>

      <nav
        className="ff-mobile-bottom-nav"
        aria-label={t("header.mainNavigation")}
      >
        <Link
          href="/"
          className="ff-mobile-bottom-nav-item"
          onClick={closeMenus}
          aria-label={t("header.home")}
        >
          <span className="ff-bottom-nav-icon ff-bottom-nav-home" aria-hidden="true" />
          <span>{t("header.home")}</span>
        </Link>

        <button
          type="button"
          className={`ff-mobile-bottom-nav-item${mobileMenuOpen && isToolsMenuOpen ? " is-active" : ""}`}
          onClick={openToolsMenu}
          aria-expanded={mobileMenuOpen && isToolsMenuOpen}
          aria-controls="ff-site-navigation"
        >
          <span className="ff-bottom-nav-icon ff-bottom-nav-tools" aria-hidden="true" />
          <span>{t("header.categories")}</span>
        </button>

        <Link
          href="/favorites"
          className="ff-mobile-bottom-nav-item"
          onClick={closeMenus}
          aria-label={t("header.favorites")}
        >
          <span className="ff-bottom-nav-icon ff-bottom-nav-favorites" aria-hidden="true" />
          <span>{t("header.favorites")}</span>
        </Link>

        <button
          type="button"
          className={`ff-mobile-bottom-nav-item${mobileMenuOpen && !isToolsMenuOpen ? " is-active" : ""}`}
          onClick={toggleMoreMenu}
          aria-expanded={mobileMenuOpen && !isToolsMenuOpen}
          aria-controls="ff-site-navigation"
        >
          <span className="ff-bottom-nav-icon ff-bottom-nav-more" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>{t("header.menu")}</span>
        </button>
      </nav>

      {(mobileSearchOpen || mobileMenuOpen) && (
        <button
          type="button"
          className="ff-mobile-ui-backdrop"
          aria-label={t("header.closeMenu")}
          onClick={closeMenus}
        />
      )}
    </>
  );
}