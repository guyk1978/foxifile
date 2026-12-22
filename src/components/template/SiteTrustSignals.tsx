"use client";

import Link from "next/link";
import useLocalization from "@/features/localization/useLocalization";

const trustItems = [
  {
    icon: "01",
    title: "trust.local.title",
    description: "trust.local.description",
  },
  {
    icon: "02",
    title: "trust.upload.title",
    description: "trust.upload.description",
  },
  {
    icon: "03",
    title: "trust.controls.title",
    description: "trust.controls.description",
  },
  {
    icon: "04",
    title: "trust.policy.title",
    description: "trust.policy.description",
  },
] as const;

export default function SiteTrustSignals() {
  const { t } = useLocalization();

  return (
    <section className="ff-trust-section" aria-labelledby="ff-trust-title">
      <div className="ff-trust-inner">
        <div className="ff-trust-heading">
          <h2 id="ff-trust-title">{t("trust.title")}</h2>
          <p>{t("trust.subtitle")}</p>
        </div>

        <div className="ff-trust-grid">
          {trustItems.map((item) => (
            <article className="ff-trust-card" key={item.title}>
              <span className="ff-trust-icon" aria-hidden="true">
                {item.icon}
              </span>
              <h3>{t(item.title)}</h3>
              <p>{t(item.description)}</p>
            </article>
          ))}
        </div>

        <div className="ff-trust-links">
          <Link href="/privacy" className="ff-trust-link">
            {t("trust.privacyLink")}
          </Link>

          <a
            className="ff-trust-link"
            href="https://transparencyreport.google.com/safe-browsing/search?url=foxifile.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("trust.googleCheck")}
          </a>

          <a
            className="ff-trust-link"
            href="https://sitecheck.sucuri.net/results/foxifile.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("trust.sucuriCheck")}
          </a>

          <button
            type="button"
            className="ff-trust-link ff-trust-cookie-button"
            onClick={() =>
              window.dispatchEvent(new Event("foxifile-open-cookie-settings"))
            }
          >
            {t("cookieConsent.settings")}
          </button>
        </div>
      </div>
    </section>
  );
}
