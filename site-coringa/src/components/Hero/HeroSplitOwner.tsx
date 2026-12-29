import { useState } from "react";
import { ArrowDown, Award, Camera, MessageCircle, Sparkles } from "lucide-react";
import type { HeroProps } from "./Hero";
import "./HeroSplitOwner.css";

export function HeroSplitOwner({
  tagline,
  hero,
  whatsappUrl,
  isPrototype,
}: HeroProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const owner = hero.ownerPhoto;
  const imageUrl = owner?.imageUrl?.trim() || "";
  const hasValidImage = Boolean(imageUrl && failedUrl !== imageUrl);
  const showPhotoColumn = Boolean(owner?.enabled && (hasValidImage || isPrototype));
  const hasBadge = Boolean(owner?.name || owner?.role);

  return (
    <section
      id="inicio"
      className={`hero-split ${!showPhotoColumn ? "hero-split--no-photo" : ""}`}
    >
      <div className="container hero-split-grid">
        <div className="hero-split-content">
          <span className="hero-split-tagline">
            <Sparkles size={14} />
            {tagline}
          </span>

          <h1 className="hero-split-title">{hero.headline}</h1>
          <p className="hero-split-subtitle">{hero.subheadline}</p>

          <div className="hero-split-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-split-cta"
            >
              <MessageCircle size={18} />
              {hero.ctaText}
            </a>

            <a href="#servicos" className="hero-split-secondary">
              Ver serviços
              <ArrowDown size={16} />
            </a>
          </div>
        </div>

        {showPhotoColumn && (
          <div className="hero-owner-frame">
            {hasValidImage ? (
              <img
                src={imageUrl}
                alt={owner?.name ? `Foto profissional de ${owner.name}` : "Foto do profissional"}
                className="hero-owner-image"
                onError={() => setFailedUrl(imageUrl)}
              />
            ) : (
              <div className="hero-owner-placeholder">
                <div className="hero-owner-placeholder-icon">
                  <Camera size={28} />
                </div>
                <p className="hero-owner-placeholder-title">
                  Sua foto profissional aqui
                </p>
                <p className="hero-owner-placeholder-hint">
                  Retrato com enquadramento automático para gerar confiança imediata.
                </p>
              </div>
            )}

            {hasBadge && (
              <div className="hero-owner-badge">
                <div className="hero-owner-badge-icon">
                  <Award size={17} />
                </div>
                <div className="hero-owner-badge-info">
                  {owner?.name && (
                    <strong className="hero-owner-name">{owner.name}</strong>
                  )}
                  {owner?.role && (
                    <span className="hero-owner-role">{owner.role}</span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}