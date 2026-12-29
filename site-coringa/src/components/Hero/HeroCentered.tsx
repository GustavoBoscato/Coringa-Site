import { ArrowDown, Award, MessageCircle, Sparkles } from "lucide-react";
import type { HeroProps } from "./Hero";
import "./HeroCentered.css";

export function HeroCentered({ tagline, hero, whatsappUrl }: HeroProps) {
  const owner = hero.ownerPhoto;

  return (
    <section id="inicio" className="hero-centered">
      <div className="container">
        <div className="hero-centered-inner">
          <span className="hero-centered-tagline">
            <Sparkles size={14} />
            {tagline}
          </span>

          <h1 className="hero-centered-title">{hero.headline}</h1>
          <p className="hero-centered-subtitle">{hero.subheadline}</p>

          <div className="hero-centered-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-centered-cta"
            >
              <MessageCircle size={18} />
              {hero.ctaText}
            </a>

            <a href="#servicos" className="hero-centered-secondary">
              Conhecer serviços
              <ArrowDown size={16} />
            </a>
          </div>

          {owner?.enabled && (owner.name || owner.role) && (
            <div className="hero-centered-signature">
              <Award size={15} color="var(--color-primary)" />
              <span>
                {owner.name && <strong>{owner.name}</strong>}
                {owner.name && owner.role ? " • " : ""}
                {owner.role}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}