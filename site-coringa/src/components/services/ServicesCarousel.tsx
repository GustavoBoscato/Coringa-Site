import { useRef, useState } from "react";
import { Camera, ChevronLeft, ChevronRight } from "lucide-react";
import type { ServicesProps } from "./Services";
import { ServiceIcon } from "./ServiceIcon";
import "./ServicesCarousel.css";

export function ServicesCarousel({ services, isPrototype }: ServicesProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  function scrollTrack(direction: "prev" | "next") {
    const track = trackRef.current;
    if (!track) return;
    const distance = Math.max(track.clientWidth * 0.75, 280);
    track.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  }

  return (
    <section id="servicos" className="services-carousel">
      <div className="container">
        <div className="services-carousel-header">
          <div>
            <h2 className="section-title">{services.title}</h2>
            <p className="services-carousel-subtitle">
              Deslize para conhecer os principais atendimentos
            </p>
          </div>

          <div className="services-carousel-controls">
            <button
              type="button"
              className="services-carousel-arrow"
              aria-label="Serviço anterior"
              onClick={() => scrollTrack("prev")}
            >
              <ChevronLeft size={19} />
            </button>
            <button
              type="button"
              className="services-carousel-arrow"
              aria-label="Próximo serviço"
              onClick={() => scrollTrack("next")}
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>

        <div ref={trackRef} className="services-carousel-track">
          {services.items.map((item, index) => {
            const url = item.imageUrl?.trim() || "";
            const hasValidImage = Boolean(url && !failedImages[index]);

            return (
              <article key={item.title} className="services-carousel-card">
                <div className="services-carousel-media">
                  {hasValidImage ? (
                    <img
                      src={url}
                      alt={item.title}
                      className="services-carousel-img"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [index]: true }))
                      }
                    />
                  ) : (
                    <div className="services-carousel-fallback">
                      <div className="services-carousel-fallback-icon">
                        <ServiceIcon name={item.icon} size={24} />
                      </div>
                      {isPrototype && (
                        <span className="services-carousel-fallback-hint">
                          <Camera size={12} />
                          Foto do serviço
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="services-carousel-body">
                  <h3 className="services-carousel-card-title">{item.title}</h3>
                  <p className="services-carousel-card-desc">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}