
"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { allTools, getCategoryUrl, getTagUrl } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";
import LanguageSelector from "@/features/localization/LanguageSelector";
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
  { key: "header.pdfTools", href: "/pdf-tools" },
  { key: "header.imageTools", href: "/image-tools" },
  { key: "header.converters", href: "/converters" },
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
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [tagsOpen, setTagsOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";

    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("foxifile-theme", nextTheme);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  const closeMenus = () => {
    setCategoriesOpen(false);
    setTagsOpen(false);
    setLanguageOpen(false);
  };

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];

    return allTools
      .filter((tool) =>
        `${tool.name} ${tool.description} ${tool.category}`
          .toLowerCase()
          .includes(query)
      )
      .slice(0, 8);
  }, [searchQuery]);

  return (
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

        <div className="ff-header-search">
          <label className="ff-visually-hidden" htmlFor="ff-tool-search">
            {t("header.searchPlaceholder")}
          </label>

          <input
            id="ff-tool-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setSearchQuery("");
            }}
            placeholder={t("header.searchPlaceholder")}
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
                    onClick={() => setSearchQuery("")}
                  >
                    {tool.name}
                  </Link>
                ))
              ) : (
                <p>{t("header.noToolsFound")}</p>
              )}
            </div>
          )}
        </div>

        <nav
          className="ff-site-navigation"
          aria-label={t("header.mainNavigation")}
        >
          <button
            type="button"
            className="ff-site-menu-toggle"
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

          <button
            type="button"
            className="ff-site-menu-toggle"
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

          <Link href="/favorites" onClick={closeMenus}>
            {t("header.favorites")}
          </Link>

          <LanguageSelector
            open={languageOpen}
            onToggle={() => {
              setLanguageOpen((open) => !open);
              setCategoriesOpen(false);
              setTagsOpen(false);
            }}
            onClose={() => setLanguageOpen(false)}
          />

          <button
            type="button"
            className={`ff-theme-toggle${
              theme === null
                ? " is-unresolved"
                : theme === "dark"
                  ? " is-dark"
                  : " is-light"
            }`}
            onClick={toggleTheme}
            disabled={theme === null}
            aria-pressed={theme === "dark"}
            aria-label={
              theme === null
                ? "Loading color theme"
                : theme === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
            }
            title={
              theme === null
                ? "Loading color theme"
                : theme === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
            }
          >
            <span className="ff-theme-toggle-track" aria-hidden="true">
              <span>☀</span>
              <span>☾</span>
            </span>
          </button>
        </nav>
      </div>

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
    </header>
  );
}
