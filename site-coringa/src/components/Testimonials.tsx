import { Star } from "lucide-react";
import type { SiteConfig } from "../types/siteConfig";
import "./Testimonials.css";

interface TestimonialsProps {
  testimonials: SiteConfig["testimonials"];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  if (!testimonials.enabled || testimonials.items.length === 0) return null;

  return (
    <section className="testimonials-section">
      <div className="container">
        <h2 className="section-title">{testimonials.title}</h2>
        <div className="testimonials-grid">
          {testimonials.items.map((item, index) => (
            <article key={`${item.author}-${index}`} className="testimonial-card">
              <div className="testimonial-stars">
                {Array.from({ length: Math.min(Math.max(item.rating, 1), 5) }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="testimonial-text">"{item.text}"</p>
              <p className="testimonial-author">{item.author}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}