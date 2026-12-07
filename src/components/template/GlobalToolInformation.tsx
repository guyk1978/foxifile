
"use client";

import ToolGrid from "@/components/home/ToolGrid";
import { allTools } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";

export default function GlobalToolInformation() {
  const { t } = useLocalization();

  const steps = [
    { number: "1", title: t("global.uploadYourFiles") },
    { number: "2", title: t("global.chooseWhatToDo") },
    { number: "3", title: t("global.downloadYourResults") },
  ];

  const questions = [
    {
      question: t("global.filesUploadedQuestion"),
      answer: t("global.filesUploadedAnswer"),
    },
    {
      question: t("global.multipleFilesQuestion"),
      answer: t("global.multipleFilesAnswer"),
    },
    {
      question: t("global.installSoftwareQuestion"),
      answer: t("global.installSoftwareAnswer"),
    },
  ];

  return (
    <div className="ff-global-sections">
      <section className="ff-global-panel" aria-labelledby="ff-how-it-works">
        <h2 id="ff-how-it-works">{t("global.howItWorks")}</h2>
        <div className="ff-process-grid">
          {steps.map((step) => (
            <div className="ff-process-step" key={step.number}>
              <span>{step.number}.</span>
              <strong>{step.title}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="ff-global-panel" aria-labelledby="ff-faq-heading">
        <h2 id="ff-faq-heading">{t("global.frequentlyAskedQuestions")}</h2>
        <div className="ff-faq-list">
          {questions.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ff-global-panel" aria-labelledby="ff-tool-selection">
        <h2 id="ff-tool-selection">{t("global.chooseATool")}</h2>
        <ToolGrid items={allTools} />
      </section>
    </div>
  );
}
