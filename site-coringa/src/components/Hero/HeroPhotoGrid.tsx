import { useState } from "react";
import { ArrowDown, Building2, Camera, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import type { HeroProps } from "./Hero";
import "./HeroPhotoGrid.css";

interface SlotConfig {
  url: string;
  label: string;
  accent?: boolean;
}

export function HeroPhotoGrid({ tagline, hero, whatsappUrl }: HeroProps) {
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  const gallery = (hero.galleryImages ?? []).map((u) => u.trim()).filter(Boolean);
  const ownerUrl = hero.ownerPhoto?.imageUrl?.trim() || "";

  const slots: SlotConfig[] = [
    {
      url: gallery[0] || ownerUrl || "",
      label: hero.ownerPhoto?.name || "Atendimento",
      accent: true,
    },
    {
      url: gallery[1] || "",
      label: "Estrutura",
    },
    {
      url: gallery[2] || "",
      label: "Resultados",
    },
  ];

  function renderSlot(slot: SlotConfig, index: number) {
    const hasValidImage = Boolean(slot.url && !failedUrls[slot.url]);
    const isMain = index === 0;

    return (
      <div
        key={index}
        className={`hero-mosaic-tile ${isMain ? "hero-mosaic-tile--main" : ""}`}
      >
        {hasValidImage ? (
          <img
            src={slot.url}
            alt={slot.label}
            className="hero-mosaic-img"
            onError={() =>
              setFailedUrls((prev) => ({ ...prev, [slot.url]: true }))
            }
          />
        ) : (
          <div
            className={`hero-mosaic-fallback ${
              slot.accent ? "hero-mosaic-fallback--accent" : ""
            }`}
          >
            {index === 0 ? (
              <Camera size={24} />
            ) : index === 1 ? (
              <Building2 size={22} />
            ) : (
              <ShieldCheck size={22} />
            )}
            <span className="hero-mosaic-fallback-label">{slot.label}</span>
          </div>
        )}

        {isMain && hero.ownerPhoto?.name && (
          <div className="hero-mosaic-caption">{hero.ownerPhoto.name}</div>
        )}
      </div>
    );
  }

  return (
    <section id="inicio" className="hero-mosaic">
      <div className="container hero-mosaic-layout">
        <div className="hero-mosaic-content">
          <span className="hero-mosaic-tagline">
            <Sparkles size={14} />
            {tagline}
          </span>

          <h1 className="hero-mosaic-title">{hero.headline}</h1>
          <p className="hero-mosaic-subtitle">{hero.subheadline}</p>

          <div className="hero-mosaic-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-mosaic-cta"
            >
              <MessageCircle size={18} />
              {hero.ctaText}
            </a>

            <a href="#servicos" className="hero-mosaic-secondary">
              Ver serviços
              <ArrowDown size={16} />
            </a>
          </div>
        </div>

        <div className="hero-mosaic-grid">
          {slots.map((slot, index) => renderSlot(slot, index))}
        </div>
      </div>
    </section>
  );
}