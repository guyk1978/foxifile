"use client";

import HomeToolSections from "@/components/home/HomeToolSections";
import useLocalization from "@/features/localization/useLocalization";

export default function GlobalToolInformation() {
  const { t } = useLocalization();

  const steps = [
    {
      number: "1",
      title: t("global.uploadYourFiles"),
      description: t("global.uploadYourFilesDescription"),
      image: "/images/how-it-works/how-it-works-upload.png",
    },
    {
      number: "2",
      title: t("global.chooseWhatToDo"),
      description: t("global.chooseWhatToDoDescription"),
      image: "/images/how-it-works/how-it-works-choose.png",
    },
    {
      number: "3",
      title: t("global.downloadYourResults"),
      description: t("global.downloadYourResultsDescription"),
      image: "/images/how-it-works/how-it-works-download.png",
    },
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
      <section
        className="ff-global-panel ff-global-how-it-works"
        aria-labelledby="ff-how-it-works"
      >
        <h2 id="ff-how-it-works">{t("global.howItWorks")}</h2>

        <div className="ff-process-grid">
          {steps.map((step) => (
            <article className="ff-process-step" key={step.number}>
              <span className="ff-process-step-number">{step.number}</span>

              <img
                className="ff-process-step-image"
                src={step.image}
                alt=""
                aria-hidden="true"
                loading="lazy"
              />

              <strong>{step.title}</strong>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

            <section
        className="ff-global-panel ff-global-faq"
        aria-labelledby="ff-faq-heading"
      >
        <h2 id="ff-faq-heading">{t("global.frequentlyAskedQuestions")}</h2>

        <div className="ff-faq-list">
          {questions.map((item) => (
            <article className="ff-faq-item" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

            <section
        className="ff-global-panel ff-global-tool-selection"
        aria-labelledby="ff-tool-selection"
      >
        <h2 id="ff-tool-selection">{t("global.chooseATool")}</h2>
        <HomeToolSections />
      </section>
    </div>
  );
}