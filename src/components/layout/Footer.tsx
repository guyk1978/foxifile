"use client";

import useLocalization from "@/features/localization/useLocalization";

export default function Footer() {
  const { t } = useLocalization();
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="/">
        <img
          className="footer-brand-mark"
          src="/brand/foxifile-fox-emblem.png"
          alt=""
          aria-hidden="true"
        />
        <span>FoxiFile</span>
      </a>

      <nav aria-label={t("header.mainNavigation")}>
        <a href="/about">{t("footer.about")}</a>
        <a href="/contact">{t("footer.contact")}</a>
        <a href="/privacy">{t("footer.privacy")}</a>
        <a href="/cookies">{t("footer.cookies")}</a>
        <a href="/terms">{t("footer.terms")}</a>
        <a href="/disclaimer">{t("footer.disclaimer")}</a>
      </nav>

      <span>© {new Date().getFullYear()} FoxiFile</span>
    </footer>
  );
}
