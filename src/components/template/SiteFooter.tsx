"use client";

import Link from "next/link";
import useLocalization from "@/features/localization/useLocalization";

const links = [
  { key: "footer.about", href: "/about" },
  { key: "footer.contact", href: "/contact" },
  { key: "footer.articles", href: "/articles/" },
  { key: "footer.privacy", href: "/privacy" },
  { key: "footer.cookies", href: "/cookies" },
  { key: "footer.terms", href: "/terms" },
  { key: "footer.disclaimer", href: "/disclaimer" },
] as const;

export default function SiteFooter() {
  const { t } = useLocalization();

  return (
    <footer className="ff-site-footer">
      <div className="ff-site-footer-inner">
        <Link href="/" className="ff-footer-brand">
          {t("brand.name")}
        </Link>

        <nav aria-label="Footer navigation">
          {links.map((link) => (
            <Link href={link.href} key={link.href}>
              {t(link.key)}
            </Link>
          ))}
          <button
            type="button"
            className="ff-footer-cookie-settings"
            onClick={() =>
              window.dispatchEvent(new Event("foxifile-open-cookie-settings"))
            }
          >
            {t("cookieConsent.settings")}
          </button>
        </nav>

        <span>© {new Date().getFullYear()} FoxiFile</span>
      </div>
    </footer>
  );
}