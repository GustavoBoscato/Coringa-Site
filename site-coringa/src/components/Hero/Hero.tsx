import type { SiteConfig } from "../../types/siteConfig";
import { HeroSplitOwner } from "./HeroSplitOwner";
import { HeroFullBg } from "./HeroFullBg";
import { HeroCentered } from "./HeroCentered";
import { HeroPhotoGrid } from "./HeroPhotoGrid";

export interface HeroProps {
  tagline: string;
  hero: SiteConfig["hero"];
  whatsappUrl: string;
  isPrototype?: boolean;
}

export function Hero(props: HeroProps) {
  switch (props.hero.variant) {
    case "full-background":
      return <HeroFullBg {...props} />;
    case "centered":
      return <HeroCentered {...props} />;
    case "photo-grid":
      return <HeroPhotoGrid {...props} />;
    case "split-owner":
    default:
      return <HeroSplitOwner {...props} />;
  }
}