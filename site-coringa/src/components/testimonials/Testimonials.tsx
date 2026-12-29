import type { SiteConfig } from "../../types/siteConfig";
import { TestimonialsGoogleBadge } from "./TestimonialsGoogleBadge";
import { TestimonialsCardsGrid } from "./TestimonialsCardsGrid";

export interface TestimonialsProps {
  testimonials: SiteConfig["testimonials"];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  if (
    !testimonials?.enabled ||
    !testimonials.items ||
    testimonials.items.length === 0
  ) {
    return null;
  }

  switch (testimonials.variant) {
    case "cards-grid":
      return <TestimonialsCardsGrid testimonials={testimonials} />;
    case "google-badge":
    default:
      return <TestimonialsGoogleBadge testimonials={testimonials} />;
  }
}