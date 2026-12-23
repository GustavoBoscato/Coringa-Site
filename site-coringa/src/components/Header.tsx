import { MessageCircle } from "lucide-react";
import type { SiteConfig } from "../types/siteConfig";

interface HeaderProps {
  business: SiteConfig["business"];
  isPrototype?: boolean;
  whatsappUrl: string;
}

export function Header({ business, isPrototype, whatsappUrl }: HeaderProps) {
  return (
    <>
      {isPrototype && (
        <div className="bg-slate-900 px-4 py-2 text-center text-xs font-medium text-slate-200">
          Protótipo exclusivo criado para <strong className="text-white">{business.name}</strong>
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div>
            <span
              className="text-lg font-bold tracking-tight"
              style={{ color: "var(--color-primary)" }}
            >
              {business.name}
            </span>
            <p className="text-xs text-slate-500">{business.city}</p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            <MessageCircle className="h-4 w-4" />
            Falar agora
          </a>
        </div>
      </header>
    </>
  );
}