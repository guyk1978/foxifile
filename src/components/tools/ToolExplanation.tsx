
import Link from "next/link";
import type { ToolContent } from "@/features/localization/tool-content/types";

type ToolExplanationProps = {
  content: ToolContent;
};

export default function ToolExplanation({
  content
}: ToolExplanationProps) {
  return (
    <section
      className="ff-tool-explanation"
      aria-labelledby="ff-tool-explanation-title"
    >
      <div className="ff-tool-explanation__inner">
        <header className="ff-tool-explanation__header">
          <h2 id="ff-tool-explanation-title">
            {content.title}
          </h2>

          <p>{content.intro}</p>
        </header>

        <div className="ff-tool-explanation__sections">
          {content.sections.map((section, index) => (
            <section
              className="ff-tool-explanation__section"
              key={`${index}-${section.heading}`}
            >
              <h3>{section.heading}</h3>

              {section.paragraphs?.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul>
                  {section.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {content.articleLink && (
          <footer className="ff-tool-explanation__footer">
            <Link href={content.articleLink.href}>
              {content.articleLink.label}
            </Link>
          </footer>
        )}
      </div>
    </section>
  );
}
