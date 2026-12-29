import { useEffect, useState } from "react";
import type { SiteConfig } from "./types/siteConfig";
import demoData from "./data/cliente-demo.json";
import { getThemeById } from "./data/themes";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero/Hero";
import { Services } from "./components/services/Services";
import { About } from "./components/about/About";
import { Testimonials } from "./components/testimonials/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WhatsappFloat } from "./components/WhatsappFloat";
import { StudioBar } from "./components/prototype/StudioBar";
import "./App.css";

function isSiteConfig(data: unknown): data is SiteConfig {
  if (typeof data !== "object" || data === null) return false;
  const obj = data as Record<string, unknown>;
  return (
    typeof obj.business === "object" &&
    obj.business !== null &&
    typeof obj.theme === "object" &&
    obj.theme !== null &&
    typeof obj.hero === "object" &&
    obj.hero !== null
  );
}

const initialConfig: SiteConfig | null = isSiteConfig(demoData) ? demoData : null;

export default function App() {
  const [config, setConfig] = useState<SiteConfig | null>(initialConfig);

  useEffect(() => {
    if (!config) return;

    const preset = getThemeById(config.theme.presetId);
    const root = document.documentElement;

    root.style.setProperty("--color-primary", preset.colors.primary);
    root.style.setProperty("--color-secondary", preset.colors.secondary);
    root.style.setProperty("--color-bg", preset.colors.bg);
    root.style.setProperty("--color-surface", preset.colors.surface);
    root.style.setProperty("--color-text", preset.colors.text);
    root.style.setProperty("--color-muted", preset.colors.muted);
    root.style.setProperty("--color-border", preset.colors.border);
    root.style.setProperty("--radius-card", preset.radius.card);
    root.style.setProperty("--radius-button", preset.radius.button);
    root.style.setProperty("--font-heading", preset.fonts.heading);
    root.style.setProperty("--font-body", preset.fonts.body);

    document.title = `${config.business.name} | ${config.business.city}`;
  }, [config]);

  if (!config) {
    return (
      <div className="config-error-screen">
        <div className="config-error-card">
          <h1 className="config-error-title">JSON de configuração inválido</h1>
          <p className="config-error-message">
            Verifique o arquivo <code>src/data/cliente-demo.json</code>.
          </p>
        </div>
      </div>
    );
  }

  const whatsappUrl = `https://wa.me/${config.business.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    config.business.whatsappMessage
  )}`;

  const contactConfig = config.contact ?? {
    variant: "map-split" as const,
    title: "Onde estamos",
  };

  return (
    <div className="app-wrapper">
      <Header
        business={config.business}
        variant={config.header?.variant}
        isPrototype={config.isPrototype}
        whatsappUrl={whatsappUrl}
        sections={{
          services: Boolean(config.services?.enabled && config.services.items.length > 0),
          about: Boolean(config.about?.enabled),
          testimonials: Boolean(config.testimonials?.enabled && config.testimonials.items.length > 0),
        }}
      />

      <main className="app-main">
        <Hero
          tagline={config.business.tagline}
          hero={config.hero}
          whatsappUrl={whatsappUrl}
          isPrototype={config.isPrototype}
        />
        <Services services={config.services} isPrototype={config.isPrototype} />
        <About about={config.about} isPrototype={config.isPrototype} />
        <Testimonials testimonials={config.testimonials} />
        <Contact
          business={config.business}
          contact={contactConfig}
          whatsappUrl={whatsappUrl}
        />
      </main>

      <Footer name={config.business.name} city={config.business.city} />
      <WhatsappFloat whatsappUrl={whatsappUrl} />

      {config.isPrototype && (
        <StudioBar
          config={config}
          onChangeConfig={setConfig}
          onReset={() => setConfig(initialConfig)}
        />
      )}
    </div>
  );
}