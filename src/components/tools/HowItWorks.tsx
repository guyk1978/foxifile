"use client";

import useLocalization from "@/features/localization/useLocalization";
import howItWorksContent from "@/features/how-it-works/howItWorksContent";

type HowItWorksProps = {
  slug: string;
};

function StepIcon({ type }: { type: "upload" | "convert" | "download" }) {
  if (type === "upload") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 16V4m0 0L7 9m5-5 5 5" />
        <path d="M5 14v5h14v-5" />
      </svg>
    );
  }

  if (type === "convert") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 7h13l-3-3m6 13H7l3 3" />
        <path d="M17 4l3 3-3 3M7 14l-3 3 3 3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12m0 0 5-5m-5 5-5-5" />
      <path d="M5 17v4h14v-4" />
    </svg>
  );
}

export default function HowItWorks({ slug }: HowItWorksProps) {
  const { t, direction } = useLocalization();
  const content = howItWorksContent[slug];

  if (!content) {
    return null;
  }

  return (
    <section
      className="how-it-works"
      dir={direction}
      aria-labelledby={`how-it-works-title-${slug}`}
    >
      <header className="how-it-works__header">
        <h3 id={`how-it-works-title-${slug}`}>
          {t(content.titleKey)}
        </h3>
        <p>{t(content.introKey)}</p>
      </header>

      <div className="how-it-works__steps">
        {content.steps.map((step, index) => (
          <article className="how-it-works__step" key={step.titleKey}>
            <div className="how-it-works__step-top">
              <span className="how-it-works__number">{index + 1}</span>
              <span className="how-it-works__icon">
                <StepIcon type={step.icon} />
              </span>
            </div>
            <h4>{t(step.titleKey)}</h4>
            <p>{t(step.descriptionKey)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}