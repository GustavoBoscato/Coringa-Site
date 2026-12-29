import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import type { HeaderVariant, SiteConfig } from "../types/siteConfig";
import "./Header.css";

interface HeaderProps {
  business: SiteConfig["business"];
  variant?: HeaderVariant;
  isPrototype?: boolean;
  whatsappUrl: string;
  sections: {
    services: boolean;
    about: boolean;
    testimonials: boolean;
  };
}

interface NavLinkItem {
  label: string;
  href: string;
  visible: boolean;
}

export function Header({
  business,
  variant = "classic",
  isPrototype,
  whatsappUrl,
  sections,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: NavLinkItem[] = [
    { label: "Início", href: "#inicio", visible: true },
    { label: "Serviços", href: "#servicos", visible: sections.services },
    { label: "Sobre", href: "#sobre", visible: sections.about },
    { label: "Depoimentos", href: "#depoimentos", visible: sections.testimonials },
    { label: "Contato", href: "#contato", visible: true },
  ].filter((link) => link.visible);

  const isFloating = variant === "floating-pill";

  return (
    <>
      {isPrototype && (
        <div className="prototype-banner">
          Protótipo exclusivo criado para <strong>{business.name}</strong>
        </div>
      )}

      <header className={`site-header ${isFloating ? "site-header--floating" : ""}`}>
        <div className="container header-content">
          <a href="#inicio" className="header-brand">
            <span className="header-brand-name">{business.name}</span>
            <p className="header-brand-city">{business.city}</p>
          </a>

          <nav className="header-nav" aria-label="Navegação principal">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="header-nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="header-cta"
            >
              <MessageCircle size={16} />
              <span className="header-cta-label">Falar agora</span>
            </a>

            <button
              type="button"
              className="header-menu-toggle"
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="header-mobile-nav" aria-label="Navegação mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="header-mobile-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}