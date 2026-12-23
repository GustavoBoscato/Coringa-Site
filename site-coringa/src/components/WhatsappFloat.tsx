import { MessageCircle } from "lucide-react";
import "./WhatsappFloat.css";

interface WhatsappFloatProps {
  whatsappUrl: string;
}

export function WhatsappFloat({ whatsappUrl }: WhatsappFloatProps) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="whatsapp-float"
    >
      <MessageCircle size={28} />
    </a>
  );
}