import type { ServicesProps } from "./Services";
import { ServiceIcon } from "./ServiceIcon";
import "./ServicesIconGrid.css";

export function ServicesIconGrid({ services }: ServicesProps) {
  return (
    <section id="servicos" className="services-grid">
      <div className="container">
        <div className="services-grid-header">
          <h2 className="section-title">{services.title}</h2>
          <p className="services-grid-subtitle">
            Soluções pensadas para oferecer segurança, clareza e resultado
          </p>
        </div>

        <div className="services-grid-cards">
          {services.items.map((item) => (
            <article key={item.title} className="services-grid-card">
              <div className="services-grid-icon-wrap">
                <ServiceIcon name={item.icon} size={22} />
              </div>
              <h3 className="services-grid-card-title">{item.title}</h3>
              <p className="services-grid-card-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}