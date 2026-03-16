import { variants } from "../data/variants";

export const activeVariant = "esteticaImplantes";
//"clinicaGeral"
//"esteticaImplantes"

const baseWhatsappNumber = "5511999999999";

export const currentVariant = variants[activeVariant];

export const theme = {
  brandName: "Clínica OdontoCare",
  whatsappNumber: baseWhatsappNumber,
  whatsappText: "Olá! Gostaria de agendar uma avaliação odontológica.",
  instagram: "@odontocare.exemplo",
  address: "Rua Exemplo, 123 — Centro — Sua Cidade",
  hours: "Segunda a sexta, das 8h às 18h",

  colors: {
    pageBg: "bg-[#fcfcfa]",
    text: "text-slate-900",
    primary: "bg-sky-600",
    primaryHover: "hover:bg-sky-700",
    primarySoft: "bg-sky-50",
    primaryText: "text-sky-600",
    dark: "bg-slate-950",
    darkTextSoft: "text-white/70",
  },
};

export const whatsappLink = `https://wa.me/${theme.whatsappNumber}?text=${encodeURIComponent(
  theme.whatsappText
)}`;