import { MessageCircle } from "lucide-react";
import type { SiteConfig } from "../types/siteConfig";
import "./Hero.css";

interface HeroProps {
  tagline: string;
  hero: SiteConfig["hero"];
  whatsappUrl: string;
}

export function Hero({ tagline, hero, whatsappUrl }: HeroProps) {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <span className="hero-badge">{tagline}</span>
          <h1 className="hero-title">{hero.headline}</h1>
          <p className="hero-subtitle">{hero.subheadline}</p>

          <div className="hero-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta"
            >
              <MessageCircle size={20} />
              {hero.ctaText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}