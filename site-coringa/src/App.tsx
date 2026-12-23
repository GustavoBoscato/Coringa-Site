import { useEffect, useMemo } from "react";
import type { SiteConfig } from "./types/siteConfig";
import demoData from "./data/cliente-demo.json";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WhatsappFloat } from "./components/WhatsappFloat";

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

export default function App() {
  const config = useMemo(() => {
    return isSiteConfig(demoData) ? demoData : null;
  }, []);

  useEffect(() => {
    if (!config) return;
    const root = document.documentElement;
    root.style.setProperty("--color-primary", config.theme.primaryColor);
    root.style.setProperty("--color-secondary", config.theme.secondaryColor);
    root.style.setProperty("--color-bg", config.theme.backgroundColor);
    root.style.setProperty("--color-text", config.theme.textColor);
    document.title = `${config.business.name} | ${config.business.city}`;
  }, [config]);

  if (!config) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6 text-slate-800">
        <div className="max-w-md rounded-xl bg-white p-6 shadow-md">
          <h1 className="text-lg font-bold text-red-600">JSON de configuração inválido</h1>
          <p className="mt-2 text-sm text-slate-600">
            Verifique o arquivo <code>src/data/cliente-demo.json</code>.
          </p>
        </div>
      </div>
    );
  }

  const whatsappUrl = `https://wa.me/${config.business.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    config.business.whatsappMessage
  )}`;

  return (
    <div
      className="min-h-screen font-sans antialiased"
      style={{
        backgroundColor: "var(--color-bg, #F8FAFC)",
        color: "var(--color-text, #0F172A)",
      }}
    >
      <Header
        business={config.business}
        isPrototype={config.isPrototype}
        whatsappUrl={whatsappUrl}
      />

      <main>
        <Hero
          tagline={config.business.tagline}
          hero={config.hero}
          whatsappUrl={whatsappUrl}
        />
        <Services services={config.services} />
        <About about={config.about} />
        <Testimonials testimonials={config.testimonials} />
        <Contact business={config.business} whatsappUrl={whatsappUrl} />
      </main>

      <Footer name={config.business.name} city={config.business.city} />
      <WhatsappFloat whatsappUrl={whatsappUrl} />
    </div>
  );
}