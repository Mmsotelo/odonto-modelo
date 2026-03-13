import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../config/theme";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noreferrer"
      aria-label="Chamar no WhatsApp"
      className="fixed right-4 bottom-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-900/20 transition hover:scale-105 hover:bg-emerald-600 sm:right-5 sm:bottom-5"
    >
      <MessageCircle size={26} />
    </a>
  );
}