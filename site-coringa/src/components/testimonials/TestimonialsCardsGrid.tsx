import { Quote, Star } from "lucide-react";
import type { TestimonialsProps } from "./Testimonials";
import "./TestimonialsCardsGrid.css";

function renderStars(rating: number) {
  const safeRating = Math.min(5, Math.max(1, Math.round(rating)));
  return Array.from({ length: 5 }, (_, index) => {
    const filled = index < safeRating;
    return (
      <Star
        key={index}
        size={14}
        fill={filled ? "currentColor" : "none"}
        className={filled ? "" : "testimonials-card-star-empty"}
      />
    );
  });
}

export function TestimonialsCardsGrid({ testimonials }: TestimonialsProps) {
  return (
    <section id="depoimentos" className="testimonials-cards">
      <div className="container">
        <div className="testimonials-cards-header">
          <span className="testimonials-cards-eyebrow">
            <Quote size={13} />
            Depoimentos
          </span>
          <h2 className="section-title">{testimonials.title}</h2>
        </div>

        <div className="testimonials-cards-grid">
          {testimonials.items.map((item, index) => (
            <article
              key={`${item.author}-${index}`}
              className="testimonials-card-item"
            >
              <div className="testimonials-card-top">
                <Quote size={24} className="testimonials-card-quote-icon" />
                <div
                  className="testimonials-card-stars"
                  aria-label={`${item.rating} de 5 estrelas`}
                >
                  {renderStars(item.rating)}
                </div>
              </div>

              <p className="testimonials-card-text">“{item.text}”</p>

              <footer className="testimonials-card-footer">
                <span className="testimonials-card-dot" />
                <strong className="testimonials-card-author">{item.author}</strong>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}