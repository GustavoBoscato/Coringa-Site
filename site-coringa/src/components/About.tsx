import type { SiteConfig } from "../types/siteConfig";
import "./About.css";

interface AboutProps {
  about: SiteConfig["about"];
}

export function About({ about }: AboutProps) {
  if (!about.enabled) return null;

  return (
    <section className="about-section">
      <div className="container">
        <div className="about-content">
          <h2 className="section-title">{about.title}</h2>
          <p className="about-description">{about.description}</p>
        </div>
      </div>
    </section>
  );
}