import { variants } from "../data/variants";

export const activeVariant = "advocaciaEmpresarial";
// "advocaciaEmpresarial"
// "advocaciaPrevidenciaria"
// "contabilidadePremium"

const baseWhatsappNumber = "5517991234567"; // Substitua pelo número de telefone real, no formato internacional (código do país + número)

export const currentVariant = variants[activeVariant];

export const theme = {
  brandName: currentVariant.theme?.brandName ?? "Advogados Associados",
  whatsappNumber: currentVariant.theme?.whatsappNumber ?? baseWhatsappNumber,
  whatsappText:
    currentVariant.theme?.whatsappText ??
    "Olá! Gostaria de agendar um atendimento jurídico.",
  instagram: currentVariant.theme?.instagram ?? "@almeidacosta.adv",
  instagramUrl:
    currentVariant.theme?.instagramUrl ?? "https://instagram.com/",
  facebook:
    currentVariant.theme?.facebook ?? "https://facebook.com/",
  linkedin:
    currentVariant.theme?.linkedin ?? "https://linkedin.com/",
  telegram:
    currentVariant.theme?.telegram ?? "https://t.me/",
  address:
    currentVariant.theme?.address ?? "Rua Marechal Deodoro da Fonseca, 123 — Centro — São José do Rio Preto — SP",
  hours:
    currentVariant.theme?.hours ?? "Segunda a sexta, das 8h às 18h",
};

export const whatsappLink = `https://wa.me/${theme.whatsappNumber}?text=${encodeURIComponent(
  theme.whatsappText
)}`;
