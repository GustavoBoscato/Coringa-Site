import { CheckCircle2, Star } from "lucide-react";
import type { TestimonialsProps } from "./Testimonials";
import "./TestimonialsGoogleBadge.css";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "C";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function renderStars(rating: number, size = 15) {
  const safeRating = Math.min(5, Math.max(1, Math.round(rating)));
  return Array.from({ length: 5 }, (_, index) => {
    const filled = index < safeRating;
    return (
      <Star
        key={index}
        size={size}
        fill={filled ? "currentColor" : "none"}
        className={filled ? "" : "testimonials-star-empty"}
      />
    );
  });
}

export function TestimonialsGoogleBadge({ testimonials }: TestimonialsProps) {
  const averageRating =
    testimonials.googleRating ??
    testimonials.items.reduce((sum, item) => sum + item.rating, 0) /
      testimonials.items.length;

  const formattedRating = averageRating.toFixed(1).replace(".", ",");
  const totalReviews = testimonials.totalReviews ?? testimonials.items.length;

  return (
    <section id="depoimentos" className="testimonials-google">
      <div className="container">
        <div className="testimonials-google-top">
          <div className="testimonials-google-heading">
            <h2 className="section-title">{testimonials.title}</h2>
            <p className="testimonials-google-subtitle">
              Avaliações reais de quem já conhece nosso atendimento
            </p>
          </div>

          <div className="testimonials-google-badge">
            <span className="testimonials-google-score">{formattedRating}</span>
            <div className="testimonials-google-meta">
              <div
                className="testimonials-google-stars"
                aria-label={`Nota ${formattedRating} de 5`}
              >
                {renderStars(averageRating, 16)}
              </div>
              <span className="testimonials-google-count">
                Baseado em <strong>{totalReviews} avaliações</strong> no Google
              </span>
            </div>
          </div>
        </div>

        <div className="testimonials-google-grid">
          {testimonials.items.map((item, index) => (
            <article
              key={`${item.author}-${index}`}
              className="testimonials-google-card"
            >
              <div>
                <div className="testimonials-google-card-head">
                  <div className="testimonials-google-author">
                    <span className="testimonials-google-avatar">
                      {getInitials(item.author)}
                    </span>
                    <div className="testimonials-google-author-info">
                      <strong className="testimonials-google-author-name">
                        {item.author}
                      </strong>
                      <span className="testimonials-google-verified">
                        <CheckCircle2 size={12} />
                        Avaliação verificada
                      </span>
                    </div>
                  </div>
                </div>

                <p
                  className="testimonials-google-text"
                  style={{ marginTop: "1rem" }}
                >
                  “{item.text}”
                </p>
              </div>

              <div
                className="testimonials-google-stars"
                aria-label={`${item.rating} de 5 estrelas`}
              >
                {renderStars(item.rating, 14)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}