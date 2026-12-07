"use client";

import { useEffect, useState } from "react";
import useLocalization from "@/features/localization/useLocalization";

const CONSENT_STORAGE_KEY = "foxifile-cookie-consent";
const GTM_ID = "GTM-WC2VDFSV";

type ConsentChoice = {
  version: 1;
  analytics: boolean;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function loadAnalytics() {
  window.dataLayer = window.dataLayer || [];

  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(arguments as unknown);
    };

  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  if (!document.getElementById("foxifile-gtm")) {
    const script = document.createElement("script");
    script.id = "foxifile-gtm";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;

    window.dataLayer.push({
      "gtm.start": Date.now(),
      event: "gtm.js",
    });

    document.head.appendChild(script);
    window.dataLayer.push({ event: "analytics_consent_granted" });
  }
}

function readConsent(): ConsentChoice | null {
  try {
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY);

    if (!stored) return null;

    const parsed = JSON.parse(stored) as Partial<ConsentChoice>;

    if (parsed.version !== 1 || typeof parsed.analytics !== "boolean") {
      return null;
    }

    return {
      version: 1,
      analytics: parsed.analytics,
    };
  } catch {
    return null;
  }
}

export default function CookieConsent() {
  const { t } = useLocalization();

  const [consent, setConsent] = useState<ConsentChoice | null | undefined>(undefined);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState(false);

  useEffect(() => {
    const saved = readConsent();
    setConsent(saved);

    if (saved?.analytics) {
      loadAnalytics();
    }
  }, []);

  useEffect(() => {
    const openSettings = () => {
      setDraftAnalytics(consent?.analytics ?? false);
      setSettingsOpen(true);
    };

    window.addEventListener("foxifile-open-cookie-settings", openSettings);

    return () => {
      window.removeEventListener(
        "foxifile-open-cookie-settings",
        openSettings,
      );
    };
  }, [consent]);

  function saveChoice(analytics: boolean) {
    const nextConsent: ConsentChoice = {
      version: 1,
      analytics,
    };

    try {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify(nextConsent),
      );
    } catch {
      // The current session can still honor the explicit choice.
    }

    setConsent(nextConsent);
    setSettingsOpen(false);

    if (analytics) {
      loadAnalytics();
      return;
    }

    if (consent?.analytics) {
      window.gtag?.("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });

      window.location.reload();
    }
  }

  if (consent === null) {
    return (
      <>
        <section
          className="ff-cookie-banner"
          aria-labelledby="ff-cookie-title"
          aria-describedby="ff-cookie-description"
        >
          <div className="ff-cookie-banner-copy">
            <h2 id="ff-cookie-title">{t("cookieConsent.title")}</h2>
            <p id="ff-cookie-description">
              {t("cookieConsent.description")}
            </p>
          </div>

          <div className="ff-cookie-actions">
            <button
              type="button"
              className="ff-cookie-button ff-cookie-button-primary"
              onClick={() => saveChoice(true)}
            >
              {t("cookieConsent.acceptAll")}
            </button>
            <button
              type="button"
              className="ff-cookie-button"
              onClick={() => saveChoice(false)}
            >
              {t("cookieConsent.rejectAll")}
            </button>
            <button
              type="button"
              className="ff-cookie-button ff-cookie-button-text"
              onClick={() => {
                setDraftAnalytics(false);
                setSettingsOpen(true);
              }}
            >
              {t("cookieConsent.settings")}
            </button>
          </div>
        </section>

        {settingsOpen && (
          <CookieSettingsDialog
            analytics={draftAnalytics}
            onAnalyticsChange={setDraftAnalytics}
            onSave={() => saveChoice(draftAnalytics)}
            onClose={() => setSettingsOpen(false)}
            t={t}
          />
        )}
      </>
    );
  }

  return settingsOpen ? (
    <CookieSettingsDialog
      analytics={draftAnalytics}
      onAnalyticsChange={setDraftAnalytics}
      onSave={() => saveChoice(draftAnalytics)}
      onClose={() => setSettingsOpen(false)}
      t={t}
    />
  ) : null;
}

type CookieSettingsDialogProps = {
  analytics: boolean;
  onAnalyticsChange: (value: boolean) => void;
  onSave: () => void;
  onClose: () => void;
  t: (key: string) => string;
};

function CookieSettingsDialog({
  analytics,
  onAnalyticsChange,
  onSave,
  onClose,
  t,
}: CookieSettingsDialogProps) {
  return (
    <div className="ff-cookie-dialog-backdrop">
      <section
        className="ff-cookie-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ff-cookie-settings-title"
      >
        <div className="ff-cookie-dialog-header">
          <h2 id="ff-cookie-settings-title">
            {t("cookieConsent.settingsTitle")}
          </h2>
          <button
            type="button"
            className="ff-cookie-close"
            onClick={onClose}
            aria-label={t("cookieConsent.close")}
          >
            ×
          </button>
        </div>

        <div className="ff-cookie-option">
          <div>
            <h3>{t("cookieConsent.necessaryLabel")}</h3>
            <p>{t("cookieConsent.necessaryDescription")}</p>
          </div>
          <input type="checkbox" checked disabled readOnly />
        </div>

        <div className="ff-cookie-option">
          <div>
            <h3>{t("cookieConsent.analyticsLabel")}</h3>
            <p>{t("cookieConsent.analyticsDescription")}</p>
          </div>
          <input
            type="checkbox"
            checked={analytics}
            onChange={(event) => onAnalyticsChange(event.target.checked)}
          />
        </div>

        <div className="ff-cookie-dialog-actions">
          <button
            type="button"
            className="ff-cookie-button ff-cookie-button-primary"
            onClick={onSave}
          >
            {t("cookieConsent.save")}
          </button>
          <button
            type="button"
            className="ff-cookie-button"
            onClick={onClose}
          >
            {t("cookieConsent.close")}
          </button>
        </div>
      </section>
    </div>
  );
}