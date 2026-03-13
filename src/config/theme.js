import { variants } from "../data/variants";

export const activeVariant = "classicPetShop";
// outras opções:
// "racaoBanho"
// "classicPetShop"

const baseWhatsappNumber = "5518996627977";

export const currentVariant = variants[activeVariant];

export const theme = {
  brandName: currentVariant.theme.brandName,
  whatsappNumber: baseWhatsappNumber,
  whatsappText: currentVariant.theme.whatsappText,
  instagram: currentVariant.theme.instagram,
  address: currentVariant.theme.address,
  hours: currentVariant.theme.hours,

  colors: {
    pageBg: "bg-[#fcfcfa]",
    text: "text-slate-900",
    primary: "bg-emerald-600",
    primaryHover: "hover:bg-emerald-700",
    primarySoft: "bg-emerald-50",
    primaryText: "text-emerald-600",
    dark: "bg-slate-900",
    darkTextSoft: "text-white/70",
  },
};

export const whatsappLink = `https://wa.me/${theme.whatsappNumber}?text=${encodeURIComponent(
  theme.whatsappText
)}`;