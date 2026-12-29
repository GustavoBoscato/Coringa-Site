import type { SiteConfig } from "../../types/siteConfig";
import { AboutMetricsStory } from "./AboutMetricsStory";
import { AboutSplitPhoto } from "./AboutSplitPhoto";
import { AboutSteps } from "./AboutSteps";

export interface AboutProps {
  about: SiteConfig["about"];
  isPrototype?: boolean;
}

export function About({ about, isPrototype }: AboutProps) {
  if (!about?.enabled) {
    return null;
  }

  switch (about.variant) {
    case "split-photo":
      return <AboutSplitPhoto about={about} isPrototype={isPrototype} />;
    case "steps":
      return <AboutSteps about={about} isPrototype={isPrototype} />;
    case "metrics-story":
    default:
      return <AboutMetricsStory about={about} isPrototype={isPrototype} />;
  }
}