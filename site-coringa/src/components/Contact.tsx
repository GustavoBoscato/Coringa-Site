import { Clock, Globe, MapPin, MessageCircle } from "lucide-react";
import type { SiteConfig } from "../types/siteConfig";
import "./Contact.css";

interface ContactProps {
  business: SiteConfig["business"];
  whatsappUrl: string;
}

export function Contact({ business, whatsappUrl }: ContactProps) {
  return (
    <section className="contact-section">
      <div className="container">
        <div className="contact-card">
          <div className="contact-info">
            <h2 className="section-title">Onde estamos</h2>

            <p className="contact-item">
              <MapPin size={16} className="contact-icon" />
              <span>
                {business.address} — {business.city}
              </span>
            </p>

            <p className="contact-item">
              <Clock size={16} className="contact-icon" />
              <span>{business.hours}</span>
            </p>

            {business.instagram && (
              <a
                href={`https://instagram.com/${business.instagram.replace("@", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
              >
                <Globe size={16} />
                {business.instagram}
              </a>
            )}
          </div>

          <div className="contact-cta-box">
            <p className="contact-cta-text">
              Pronto para agendar ou tirar dúvidas?
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-cta-button"
            >
              <MessageCircle size={16} />
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}