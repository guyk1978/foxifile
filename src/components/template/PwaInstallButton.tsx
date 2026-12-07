"use client";

import { useEffect, useState } from "react";
import useLocalization from "@/features/localization/useLocalization";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
};

export default function PwaInstallButton() {
  const { t } = useLocalization();

  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showInstructions, setShowInstructions] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const userAgent = navigator.userAgent;
    const isAppleMobile =
      /iPhone|iPad|iPod/i.test(userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    const standaloneNavigator = navigator as Navigator & {
      standalone?: boolean;
    };

    const displayMode = window.matchMedia("(display-mode: standalone)");

    setIsIOS(isAppleMobile);
    setIsInstalled(
      displayMode.matches || standaloneNavigator.standalone === true
    );

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setShowInstructions(false);
      setInstallPrompt(null);
    };

    window.addEventListener(
      "beforeinstallprompt",
      handleBeforeInstallPrompt
    );
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  useEffect(() => {
    if (!showInstructions) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowInstructions(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showInstructions]);

  const handleInstall = async () => {
    if (!installPrompt) {
      setShowInstructions((current) => !current);
      return;
    }

    const promptEvent = installPrompt;
    setInstallPrompt(null);

    try {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;

      if (choice.outcome === "accepted") {
        setIsInstalled(true);
      } else {
        setShowInstructions(true);
      }
    } catch {
      setShowInstructions(true);
    }
  };

  if (isInstalled) return null;

  return (
    <div className="ff-pwa-install-wrapper">
      <button
        type="button"
        className="ff-pwa-install"
        onClick={handleInstall}
        aria-expanded={showInstructions}
        aria-controls="ff-pwa-install-instructions"
      >
        {t("pwa.installApp")}
      </button>

      {showInstructions && (
        <div
          className="ff-pwa-install-panel"
          id="ff-pwa-install-instructions"
          role="dialog"
          aria-label={t("pwa.dialogTitle")}
        >
          <div className="ff-pwa-install-panel-header">
            <strong>{t("pwa.dialogTitle")}</strong>
            <button
              type="button"
              className="ff-pwa-install-close"
              onClick={() => setShowInstructions(false)}
              aria-label={t("pwa.close")}
            >
              ×
            </button>
          </div>

          <p>
            {isIOS
              ? t("pwa.iosInstructions")
              : t("pwa.browserInstructions")}
          </p>
        </div>
      )}
    </div>
  );
}