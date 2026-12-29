import type { SiteConfig } from "../../types/siteConfig";
import { ServicesCarousel } from "./ServicesCarousel";
import { ServicesVertical } from "./ServicesVertical";
import { ServicesIconGrid } from "./ServicesIconGrid";

export interface ServicesProps {
  services: SiteConfig["services"];
  isPrototype?: boolean;
}

export function Services({ services, isPrototype }: ServicesProps) {
  if (!services?.enabled || !services.items || services.items.length === 0) {
    return null;
  }

  switch (services.layout) {
    case "vertical":
      return <ServicesVertical services={services} isPrototype={isPrototype} />;
    case "icon-grid":
      return <ServicesIconGrid services={services} isPrototype={isPrototype} />;
    case "carousel":
    default:
      return <ServicesCarousel services={services} isPrototype={isPrototype} />;
  }
}