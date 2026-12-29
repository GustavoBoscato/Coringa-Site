import { ListChecks } from "lucide-react";
import type { AboutProps } from "./About";
import "./AboutSteps.css";

function cleanStepTitle(title: string): string {
  return title.replace(/^\d+[\.\-\)]\s*/, "");
}

export function AboutSteps({ about }: AboutProps) {
  const steps = about.steps ?? [];

  return (
    <section id="sobre" className="about-steps">
      <div className="container">
        <div className="about-steps-header">
          <span className="about-steps-eyebrow">
            <ListChecks size={14} />
            Como funciona
          </span>
          <h2 className="section-title">{about.title}</h2>
          <p className="about-steps-desc">{about.description}</p>
        </div>

        {steps.length > 0 && (
          <div className="about-steps-grid">
            {steps.map((step, index) => (
              <article key={step.title} className="about-step-card">
                <span className="about-step-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="about-step-title">{cleanStepTitle(step.title)}</h3>
                <p className="about-step-text">{step.description}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}