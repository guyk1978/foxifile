"use client";

import Link from "next/link";
import useLocalization from "@/features/localization/useLocalization";
import SiteTrustSignals from "@/components/template/SiteTrustSignals";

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
    <footer className="ff-site-footer ff-site-footer--integrated">
      <svg
        className="ff-footer-wave"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0 67 C190 12 360 12 540 43 C720 74 850 91 1030 57 C1190 27 1320 15 1440 37 L1440 100 L0 100 Z"
          fill="var(--ff-surface)"
          stroke="var(--ff-border)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <SiteTrustSignals />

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
        </nav>

        <span>© {new Date().getFullYear()} FoxiFile</span>
      </div>
    </footer>
  );
}