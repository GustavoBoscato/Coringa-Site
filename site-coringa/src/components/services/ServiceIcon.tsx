import {
  Briefcase,
  CheckCircle2,
  Heart,
  Layers,
  Shield,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Wrench,
  Zap,
} from "lucide-react";

interface ServiceIconProps {
  name?: string;
  size?: number;
}

export function ServiceIcon({ name, size = 22 }: ServiceIconProps) {
  switch (name?.toLowerCase().trim()) {
    case "shield":
      return <Shield size={size} />;
    case "sparkles":
      return <Sparkles size={size} />;
    case "smile":
      return <Smile size={size} />;
    case "check-circle":
    case "check":
      return <CheckCircle2 size={size} />;
    case "heart":
      return <Heart size={size} />;
    case "stethoscope":
      return <Stethoscope size={size} />;
    case "wrench":
      return <Wrench size={size} />;
    case "briefcase":
      return <Briefcase size={size} />;
    case "zap":
      return <Zap size={size} />;
    case "star":
      return <Star size={size} />;
    default:
      return <Layers size={size} />;
  }
}