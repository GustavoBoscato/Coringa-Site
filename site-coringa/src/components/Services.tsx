import type { SiteConfig } from "../types/siteConfig";
import "./Services.css";

interface ServicesProps {
  services: SiteConfig["services"];
}

export function Services({ services }: ServicesProps) {
  if (!services.enabled || services.items.length === 0) return null;

  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">{services.title}</h2>
        <div className="services-grid">
          {services.items.map((service, index) => (
            <article key={`${service.title}-${index}`} className="service-card">
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-description">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}