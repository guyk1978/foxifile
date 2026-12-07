
import type { ReactNode } from "react";

type LegalPageProps = {
  title: string;
  intro?: string;
  children: ReactNode;
};

export default function LegalPage({
  title,
  intro,
  children,
}: LegalPageProps) {
  return (
    <main className="ff-home-page">
      <section className="ff-home-panel">
        <header className="taxonomy-archive-heading">
          <h1 className="ff-home-heading taxonomy-archive-title">
            {title}
          </h1>

          {intro ? (
            <p className="taxonomy-archive-description">
              {intro}
            </p>
          ) : null}
        </header>

        <div className="legal-body">{children}</div>
      </section>
    </main>
  );
}
