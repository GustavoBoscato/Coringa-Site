import { useState } from "react";
import {
  Check,
  Copy,
  LayoutGrid,
  Palette,
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type {
  AboutVariant,
  ContactVariant,
  HeaderVariant,
  HeroVariant,
  ServicesLayout,
  SiteConfig,
  TestimonialsVariant,
} from "../../types/siteConfig";
import {
  THEMES,
  matchesThemeFilter,
  type ThemeFilter,
  type ThemePreset,
} from "../../data/themes";
import "./StudioBar.css";

interface StudioBarProps {
  config: SiteConfig;
  onChangeConfig: (next: SiteConfig) => void;
  onReset: () => void;
}

type StudioTab = "themes" | "layout";

const THEME_FILTERS: { id: ThemeFilter; label: string }[] = [
  { id: "all", label: `Todos (${THEMES.length})` },
  { id: "saude", label: "Saúde" },
  { id: "premium", label: "Premium" },
  { id: "dark", label: "Escuros" },
];

const HEADER_OPTIONS: { value: HeaderVariant; label: string }[] = [
  { value: "classic", label: "Clássica" },
  { value: "floating-pill", label: "Flutuante" },
];

const HERO_OPTIONS: { value: HeroVariant; label: string }[] = [
  { value: "split-owner", label: "Foto do Dono" },
  { value: "full-background", label: "Fundo Cheio" },
  { value: "centered", label: "Centralizado" },
  { value: "photo-grid", label: "Mosaico" },
];

const SERVICES_OPTIONS: { value: ServicesLayout; label: string }[] = [
  { value: "carousel", label: "Lateral (Foto)" },
  { value: "vertical", label: "Vertical" },
  { value: "icon-grid", label: "Grade Ícones" },
];

const ABOUT_OPTIONS: { value: AboutVariant; label: string }[] = [
  { value: "metrics-story", label: "Números" },
  { value: "split-photo", label: "Foto + Texto" },
  { value: "steps", label: "3 Passos" },
];

const TESTIMONIALS_OPTIONS: { value: TestimonialsVariant; label: string }[] = [
  { value: "google-badge", label: "Selo Google" },
  { value: "cards-grid", label: "Cards" },
];

const CONTACT_OPTIONS: { value: ContactVariant; label: string }[] = [
  { value: "map-split", label: "Mapa ao Lado" },
  { value: "map-banner", label: "Mapa Banner" },
];

export function StudioBar({ config, onChangeConfig, onReset }: StudioBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<StudioTab>("themes");
  const [themeFilter, setThemeFilter] = useState<ThemeFilter>("all");
  const [copied, setCopied] = useState(false);

  const filteredThemes = THEMES.filter((theme) =>
    matchesThemeFilter(theme, themeFilter)
  );

  function handleSelectTheme(theme: ThemePreset) {
    onChangeConfig({
      ...config,
      theme: {
        presetId: theme.id,
        primaryColor: theme.colors.primary,
        secondaryColor: theme.colors.secondary,
        backgroundColor: theme.colors.bg,
        textColor: theme.colors.text,
      },
    });
  }

  async function handleCopyJson() {
    const jsonString = JSON.stringify(config, null, 2);
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      console.log(jsonString);
    }
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        className="studio-trigger"
        onClick={() => setIsOpen(true)}
      >
        <SlidersHorizontal size={17} />
        Personalizar Visual ({THEMES.length} temas)
      </button>
    );
  }

  return (
    <aside className="studio-panel" aria-label="Painel de personalização ao vivo">
      <div className="studio-header">
        <div className="studio-title-group">
          <Palette size={17} color="#38bdf8" />
          <span className="studio-title">Studio Coringa</span>
          <span className="studio-badge">Ao vivo</span>
        </div>
        <button
          type="button"
          className="studio-close"
          aria-label="Fechar painel"
          onClick={() => setIsOpen(false)}
        >
          <X size={18} />
        </button>
      </div>

      <div className="studio-tabs">
        <button
          type="button"
          className={`studio-tab ${activeTab === "themes" ? "studio-tab--active" : ""}`}
          onClick={() => setActiveTab("themes")}
        >
          <Palette size={15} />
          Temas ({THEMES.length})
        </button>
        <button
          type="button"
          className={`studio-tab ${activeTab === "layout" ? "studio-tab--active" : ""}`}
          onClick={() => setActiveTab("layout")}
        >
          <LayoutGrid size={15} />
          Peças & Layout
        </button>
      </div>

      <div className="studio-body">
        {activeTab === "themes" ? (
          <>
            <div className="studio-filter-row">
              {THEME_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className={`studio-filter-pill ${
                    themeFilter === filter.id ? "studio-filter-pill--active" : ""
                  }`}
                  onClick={() => setThemeFilter(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="studio-themes-grid">
              {filteredThemes.map((theme) => {
                const isSelected = config.theme.presetId === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    className={`studio-theme-card ${
                      isSelected ? "studio-theme-card--active" : ""
                    }`}
                    onClick={() => handleSelectTheme(theme)}
                  >
                    <div className="studio-swatches">
                      <span
                        className="studio-swatch"
                        style={{ backgroundColor: theme.colors.primary }}
                      />
                      <span
                        className="studio-swatch"
                        style={{ backgroundColor: theme.colors.secondary }}
                      />
                      <span
                        className="studio-swatch"
                        style={{ backgroundColor: theme.colors.bg }}
                      />
                    </div>
                    <span className="studio-theme-name">{theme.name}</span>
                    <span className="studio-theme-niche">{theme.niche}</span>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="studio-variants-list">
            <div className="studio-control-group">
              <div className="studio-control-label">
                <span>Navbar</span>
                <span className="studio-control-status">Ativo</span>
              </div>
              <div className="studio-options-row">
                {HEADER_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`studio-option-btn ${
                      config.header?.variant === option.value
                        ? "studio-option-btn--active"
                        : ""
                    }`}
                    onClick={() =>
                      onChangeConfig({
                        ...config,
                        header: { variant: option.value },
                      })
                    }
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="studio-control-group">
              <div className="studio-control-label">
                <span>Hero (Abertura)</span>
                <span className="studio-control-status">Ativo</span>
              </div>
              <div className="studio-options-row">
                {HERO_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`studio-option-btn ${
                      config.hero.variant === option.value
                        ? "studio-option-btn--active"
                        : ""
                    }`}
                    onClick={() =>
                      onChangeConfig({
                        ...config,
                        hero: { ...config.hero, variant: option.value },
                      })
                    }
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="studio-control-group">
              <div className="studio-control-label">
                <span>Serviços</span>
                <span className="studio-control-status">Ativo</span>
              </div>
              <div className="studio-options-row">
                {SERVICES_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`studio-option-btn ${
                      config.services.layout === option.value
                        ? "studio-option-btn--active"
                        : ""
                    }`}
                    onClick={() =>
                      onChangeConfig({
                        ...config,
                        services: { ...config.services, layout: option.value },
                      })
                    }
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="studio-control-group">
              <div className="studio-control-label">
                <span>Sobre</span>
                <span className="studio-control-status">Ativo</span>
              </div>
              <div className="studio-options-row">
                {ABOUT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`studio-option-btn ${
                      config.about.variant === option.value
                        ? "studio-option-btn--active"
                        : ""
                    }`}
                    onClick={() =>
                      onChangeConfig({
                        ...config,
                        about: { ...config.about, variant: option.value },
                      })
                    }
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="studio-control-group">
              <div className="studio-control-label">
                <span>Depoimentos</span>
                <span className="studio-control-status">Ativo</span>
              </div>
              <div className="studio-options-row">
                {TESTIMONIALS_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`studio-option-btn ${
                      config.testimonials.variant === option.value
                        ? "studio-option-btn--active"
                        : ""
                    }`}
                    onClick={() =>
                      onChangeConfig({
                        ...config,
                        testimonials: {
                          ...config.testimonials,
                          variant: option.value,
                        },
                      })
                    }
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="studio-control-group">
              <div className="studio-control-label">
                <span>Mapa / Contato</span>
                <span className="studio-control-status">Ativo</span>
              </div>
              <div className="studio-options-row">
                {CONTACT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`studio-option-btn ${
                      config.contact?.variant === option.value
                        ? "studio-option-btn--active"
                        : ""
                    }`}
                    onClick={() =>
                      onChangeConfig({
                        ...config,
                        contact: { ...config.contact, variant: option.value },
                      })
                    }
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="studio-footer">
        <button
          type="button"
          className="studio-action-btn studio-action-btn--primary"
          onClick={handleCopyJson}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? "JSON copiado!" : "Copiar JSON"}
        </button>

        <button
          type="button"
          className="studio-action-btn studio-action-btn--secondary"
          onClick={onReset}
          title="Voltar à configuração original"
        >
          <RotateCcw size={15} />
          Resetar
        </button>
      </div>
    </aside>
  );
}