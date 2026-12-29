export type HeaderVariant = "classic" | "floating-pill";
export type HeroVariant = "split-owner" | "full-background" | "centered" | "photo-grid";
export type ServicesLayout = "carousel" | "vertical" | "icon-grid";
export type AboutVariant = "split-photo" | "metrics-story" | "steps";
export type TestimonialsVariant = "cards-grid" | "google-badge";
export type ContactVariant = "map-split" | "map-banner";

export interface ServiceItem {
  title: string;
  description: string;
  icon?: string;
  imageUrl?: string;
}

export interface TestimonialItem {
  author: string;
  text: string;
  rating: number;
}

export interface AboutMetric {
  value: string;
  label: string;
}

export interface AboutStep {
  title: string;
  description: string;
}

export interface SiteConfig {
  isPrototype?: boolean;
  theme: {
    presetId: string;
    primaryColor: string;
    secondaryColor: string;
    backgroundColor: string;
    textColor: string;
  };
  header: {
    variant: HeaderVariant;
  };
  business: {
    name: string;
    tagline: string;
    whatsapp: string;
    whatsappMessage: string;
    address: string;
    neighborhood?: string;
    city: string;
    hours: string;
    instagram?: string;
    googleMapsEmbedUrl?: string;
    googleMapsLink?: string;
  };
  hero: {
    variant: HeroVariant;
    headline: string;
    subheadline: string;
    ctaText: string;
    backgroundImageUrl?: string;
    galleryImages?: string[];
    ownerPhoto?: {
      enabled: boolean;
      imageUrl?: string;
      name?: string;
      role?: string;
    };
  };
  services: {
    enabled: boolean;
    title: string;
    layout: ServicesLayout;
    items: ServiceItem[];
  };
  about: {
    enabled: boolean;
    variant: AboutVariant;
    title: string;
    description: string;
    imageUrl?: string;
    metrics?: AboutMetric[];
    steps?: AboutStep[];
  };
  testimonials: {
    enabled: boolean;
    variant: TestimonialsVariant;
    title: string;
    googleRating?: number;
    totalReviews?: number;
    items: TestimonialItem[];
  };
  contact: {
    variant: ContactVariant;
    title: string;
    ctaTitle?: string;
    ctaButtonText?: string;
  };
}