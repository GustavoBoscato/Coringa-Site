import { useState } from "react";
import { ArrowDown, Award, MessageCircle, Sparkles } from "lucide-react";
import type { HeroProps } from "./Hero";
import "./HeroFullBg.css";

export function HeroFullBg({ tagline, hero, whatsappUrl }: HeroProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const bgUrl = hero.backgroundImageUrl?.trim() || "";
  const showBgImage = Boolean(bgUrl && failedUrl !== bgUrl);
  const owner = hero.ownerPhoto;

  return (
    <section id="inicio" className="hero-fullbg">
      {showBgImage && (
        <img
          src={bgUrl}
          alt=""
          aria-hidden="true"
          className="hero-fullbg-media"
          onError={() => setFailedUrl(bgUrl)}
        />
      )}

      <div className="hero-fullbg-overlay" />

      <div className="container">
        <div className="hero-fullbg-inner">
          <span className="hero-fullbg-tagline">
            <Sparkles size={14} />
            {tagline}
          </span>

          <h1 className="hero-fullbg-title">{hero.headline}</h1>
          <p className="hero-fullbg-subtitle">{hero.subheadline}</p>

          <div className="hero-fullbg-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-fullbg-cta"
            >
              <MessageCircle size={18} />
              {hero.ctaText}
            </a>

            <a href="#servicos" className="hero-fullbg-secondary">
              Ver serviços
              <ArrowDown size={16} />
            </a>
          </div>

          {owner?.enabled && (owner.name || owner.role) && (
            <div className="hero-fullbg-owner-chip">
              <Award size={15} />
              <span>
                {owner.name && <strong>{owner.name}</strong>}
                {owner.name && owner.role ? " — " : ""}
                {owner.role}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}