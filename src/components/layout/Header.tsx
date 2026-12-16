
"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { allTools, getCategoryUrl, getTagUrl } from "@/config/tools";
import { translateTag } from "@/features/localization/tool-taxonomy";
import LanguageSelector from "@/features/localization/LanguageSelector";
import useLocalization from "@/features/localization/useLocalization";

export default function Header() {
  const { language, t } = useLocalization();
  const pathname = usePathname();

  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [tagsOpen, setTagsOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const allTags = useMemo(
    () => Array.from(new Set(allTools.flatMap((tool) => tool.tags || []))),
    []
  );

  const activeCategory =
    pathname === getCategoryUrl("PDF Tools")
      ? "header.pdfTools"
      : pathname === getCategoryUrl("Image Tools")
        ? "header.imageTools"
        : pathname === getCategoryUrl("Converters")
          ? "header.converters"
          : pathname === "/tools/category/productivity-tools"
            ? "header.productivityTools"
            : "";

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
    <header className="site-header">
      <a className="brand" href="/" aria-label={t("header.home")}>
        <img
          className="brand-mark"
          src="/brand/foxifile-fox-emblem.png"
          alt=""
          aria-hidden="true"
        />
        <span>FoxiFile</span>
      </a>

      <a
        className="header-favorites-link"
        href="/favorites"
        aria-label={t("header.favorites")}
        title={t("header.favorites")}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
        </svg>
      </a>

      {activeCategory && (
        <span className="header-category-label">
          {t(activeCategory)}
        </span>
      )}

      <div className="header-search">
        <svg
          className="header-search-icon"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 4 4" />
        </svg>

        <input
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setSearchQuery("");
          }}
          placeholder={t("header.searchPlaceholder")}
          aria-label={t("header.searchPlaceholder")}
          aria-expanded={searchQuery.trim().length > 0}
          aria-controls="header-search-results"
        />

        {searchQuery.trim() && (
          <div
            className="header-search-results"
            id="header-search-results"
          >
            {searchResults.length > 0 ? (
              searchResults.map((tool) => (
                <a
                  href={`/tools/${tool.slug}`}
                  key={tool.slug}
                  onClick={() => setSearchQuery("")}
                >
                  <span>{tool.name}</span>
                  <small>
                    {t(
                      tool.category === "pdf"
                        ? "header.pdfTools"
                        : tool.category === "image"
                          ? "header.imageTools"
                          : "header.converters"
                    )}
                  </small>
                </a>
              ))
            ) : (
              <p>{t("header.noToolsFound")}</p>
            )}
          </div>
        )}
      </div>

      <button
        className="mobile-menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-label={
          menuOpen ? t("header.closeMenu") : t("header.openMenu")
        }
        onClick={() => {
          setMenuOpen((open) => !open);
          setCategoriesOpen(false);
          setTagsOpen(false);
          setLanguageOpen(false);
        }}
      >
        {menuOpen ? t("common.close") : t("header.menu")}
      </button>

      <nav
        className={menuOpen ? "main-nav is-open" : "main-nav"}
        aria-label={t("header.mainNavigation")}
      >
        <div className="categories-control">
          <button
            type="button"
            className="categories-toggle"
            aria-expanded={categoriesOpen}
            onClick={() => {
              setCategoriesOpen((open) => !open);
              setTagsOpen(false);
              setLanguageOpen(false);
            }}
          >
            {t("header.categories")}
            <span aria-hidden="true">⌄</span>
          </button>

          {categoriesOpen && (
            <div className="categories-dropdown">
              <a
                href={getCategoryUrl("PDF Tools")}
                onClick={() => {
                  setCategoriesOpen(false);
                  setTagsOpen(false);
                  setLanguageOpen(false);
                  setMenuOpen(false);
                }}
              >
                {t("header.pdfTools")}
              </a>

              <a
                href={getCategoryUrl("Image Tools")}
                onClick={() => {
                  setCategoriesOpen(false);
                  setTagsOpen(false);
                  setLanguageOpen(false);
                  setMenuOpen(false);
                }}
              >
                {t("header.imageTools")}
              </a>

              <a
                href={getCategoryUrl("Converters")}
                onClick={() => {
                  setCategoriesOpen(false);
                  setTagsOpen(false);
                  setLanguageOpen(false);
                  setMenuOpen(false);
                }}
              >
                {t("header.converters")}
              </a>

              <a
                href="/tools/category/productivity-tools"
                onClick={() => {
                  setCategoriesOpen(false);
                  setTagsOpen(false);
                  setLanguageOpen(false);
                  setMenuOpen(false);
                }}
              >
                {t("header.productivityTools")}
              </a>
            </div>
          )}
        </div>

        <div className="categories-control">
          <button
            type="button"
            className="categories-toggle"
            aria-expanded={tagsOpen}
            onClick={() => {
              setTagsOpen((open) => !open);
              setCategoriesOpen(false);
              setLanguageOpen(false);
            }}
          >
            {t("header.tags")}
            <span aria-hidden="true">⌄</span>
          </button>

          {tagsOpen && (
            <div className="tags-dropdown">
              {allTags.map((tag) => (
                <a
                  key={tag}
                  href={getTagUrl(tag)}
                  onClick={() => {
                    setTagsOpen(false);
                    setCategoriesOpen(false);
                    setLanguageOpen(false);
                    setMenuOpen(false);
                  }}
                >
                  {translateTag(tag, language)}
                </a>
              ))}
            </div>
          )}
        </div>

        <LanguageSelector
          open={languageOpen}
          onToggle={() => {
            setLanguageOpen((open) => !open);
            setCategoriesOpen(false);
            setTagsOpen(false);
          }}
          onClose={() => {
            setLanguageOpen(false);
            setMenuOpen(false);
          }}
        />
      </nav>
    </header>
  );
}
