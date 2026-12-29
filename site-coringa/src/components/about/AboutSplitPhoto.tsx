import { useState } from "react";
import { Building2, Camera } from "lucide-react";
import type { AboutProps } from "./About";
import "./AboutSplitPhoto.css";

export function AboutSplitPhoto({ about, isPrototype }: AboutProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const imageUrl = about.imageUrl?.trim() || "";
  const hasValidImage = Boolean(imageUrl && failedUrl !== imageUrl);
  const showMediaColumn = Boolean(hasValidImage || isPrototype);
  const metrics = about.metrics ?? [];

  return (
    <section
      id="sobre"
      className={`about-split ${!showMediaColumn ? "about-split--no-photo" : ""}`}
    >
      <div className="container about-split-layout">
        {showMediaColumn && (
          <div className="about-split-media">
            {hasValidImage ? (
              <img
                src={imageUrl}
                alt={about.title}
                className="about-split-img"
                loading="lazy"
                onError={() => setFailedUrl(imageUrl)}
              />
            ) : (
              <div className="about-split-placeholder">
                <div className="about-split-placeholder-icon">
                  <Camera size={26} />
                </div>
                <p className="about-split-placeholder-title">
                  Foto do espaço ou da equipe
                </p>
                <p className="about-split-placeholder-hint">
                  Ideal para mostrar o ambiente da clínica, consultório ou loja.
                </p>
              </div>
            )}
          </div>
        )}

        <div className="about-split-content">
          <span className="about-split-eyebrow">
            <Building2 size={14} />
            Quem somos
          </span>

          <h2 className="section-title">{about.title}</h2>
          <p className="about-split-desc">{about.description}</p>

          {metrics.length > 0 && (
            <div className="about-split-highlights">
              {metrics.map((metric) => (
                <div key={metric.label} className="about-split-pill">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}