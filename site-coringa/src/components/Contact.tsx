import { Clock, ExternalLink, Globe, MapPin, MessageCircle } from "lucide-react";
import type { SiteConfig } from "../types/siteConfig";
import "./Contact.css";

interface ContactProps {
  business: SiteConfig["business"];
  contact: SiteConfig["contact"];
  whatsappUrl: string;
}

export function Contact({ business, contact, whatsappUrl }: ContactProps) {
  const fullAddress = `${business.address}${business.neighborhood ? `, ${business.neighborhood}` : ""} — ${business.city}`;
  const encodedQuery = encodeURIComponent(`${business.address}, ${business.city}`);

  const mapEmbedUrl =
    business.googleMapsEmbedUrl?.trim() ||
    `https://www.google.com/maps?q=${encodedQuery}&output=embed`;

  const mapDirectLink =
    business.googleMapsLink?.trim() ||
    `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  const ctaTitle = contact.ctaTitle || "Pronto para agendar ou tirar dúvidas?";
  const ctaButtonText = contact.ctaButtonText || "Chamar no WhatsApp";

  const infoContent = (
    <>
      <div className="contact-details">
        <h2 className="section-title">{contact.title || "Onde estamos"}</h2>

        <p className="contact-item">
          <MapPin size={16} className="contact-icon" />
          <span>{fullAddress}</span>
        </p>

        <p className="contact-item">
          <Clock size={16} className="contact-icon" />
          <span>{business.hours}</span>
        </p>

        <div className="contact-links-row">
          <a
            href={mapDirectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            <ExternalLink size={15} />
            Abrir no Google Maps
          </a>

          {business.instagram && (
            <a
              href={`https://instagram.com/${business.instagram.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <Globe size={15} />
              {business.instagram}
            </a>
          )}
        </div>
      </div>

      <div className="contact-cta-box">
        <p className="contact-cta-text">{ctaTitle}</p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-cta-button"
        >
          <MessageCircle size={16} />
          {ctaButtonText}
        </a>
      </div>
    </>
  );

  const mapIframe = (
    <iframe
      title={`Localização de ${business.name}`}
      src={mapEmbedUrl}
      className="contact-map-iframe"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );

  return (
    <section id="contato" className="contact-section">
      <div className="container">
        {contact.variant === "map-banner" ? (
          <div className="contact-banner-wrapper">
            <div className="contact-banner-map">{mapIframe}</div>
            <div className="contact-banner-card">{infoContent}</div>
          </div>
        ) : (
          <div className="contact-split-card">
            <div className="contact-info-column">{infoContent}</div>
            <div className="contact-map-frame-wrapper">{mapIframe}</div>
          </div>
        )}
      </div>
    </section>
  );
}