import { Award } from "lucide-react";
import type { AboutProps } from "./About";
import "./AboutMetricsStory.css";

export function AboutMetricsStory({ about }: AboutProps) {
  const metrics = about.metrics ?? [];
  const hasMetrics = metrics.length > 0;

  return (
    <section id="sobre" className="about-metrics">
      <div className="container">
        <div
          className={`about-metrics-card ${
            !hasMetrics ? "about-metrics-card--solo" : ""
          }`}
        >
          <div className="about-metrics-story">
            <span className="about-metrics-eyebrow">
              <Award size={14} />
              Nossa história
            </span>
            <h2 className="section-title">{about.title}</h2>
            <p className="about-metrics-desc">{about.description}</p>
          </div>

          {hasMetrics && (
            <div className="about-metrics-grid">
              {metrics.map((metric) => (
                <div key={metric.label} className="about-metric-box">
                  <strong className="about-metric-value">{metric.value}</strong>
                  <span className="about-metric-label">{metric.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}