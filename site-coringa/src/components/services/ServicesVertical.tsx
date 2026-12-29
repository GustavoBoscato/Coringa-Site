import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ServicesProps } from "./Services";
import { ServiceIcon } from "./ServiceIcon";
import "./ServicesVertical.css";

export function ServicesVertical({ services }: ServicesProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  function toggleItem(index: number) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <section id="servicos" className="services-vertical">
      <div className="container">
        <div className="services-vertical-header">
          <h2 className="section-title">{services.title}</h2>
          <p className="services-vertical-subtitle">
            Clique em um serviço para ver os detalhes do atendimento
          </p>
        </div>

        <div className="services-vertical-list">
          {services.items.map((item, index) => {
            const isOpen = openIndex === index;
            const url = item.imageUrl?.trim() || "";
            const hasValidImage = Boolean(url && !failedImages[index]);

            return (
              <div
                key={item.title}
                className={`services-vertical-item ${
                  isOpen ? "services-vertical-item--open" : ""
                }`}
              >
                <button
                  type="button"
                  className="services-vertical-trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(index)}
                >
                  <div className="services-vertical-trigger-left">
                    <span className="services-vertical-icon-box">
                      <ServiceIcon name={item.icon} size={20} />
                    </span>
                    <span className="services-vertical-item-title">
                      {item.title}
                    </span>
                  </div>

                  <ChevronDown size={20} className="services-vertical-chevron" />
                </button>

                {isOpen && (
                  <div className="services-vertical-panel">
                    <div
                      className={`services-vertical-panel-content ${
                        hasValidImage ? "services-vertical-panel-content--with-img" : ""
                      }`}
                    >
                      {hasValidImage && (
                        <img
                          src={url}
                          alt={item.title}
                          className="services-vertical-thumb"
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [index]: true }))
                          }
                        />
                      )}
                      <p className="services-vertical-desc">{item.description}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}