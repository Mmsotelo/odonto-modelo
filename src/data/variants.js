import {
  Bath,
  Scissors,
  HeartPulse,
  Bone,
  Package,
} from "lucide-react";

export const variants = {
  classicPetShop: {
    theme: {
      brandName: "PetCare",
      whatsappText: "Olá! Quero saber mais sobre os serviços do pet shop.",
      instagram: "@petcare.exemplo",
      address: "Rua Exemplo, 123 — Centro — Sua Cidade",
      hours: "Segunda a sexta das 8h às 18 e sábado das 8h às 14h",
    },

    topBar: {
      text: "OFERTA da semana: Banho e tosa higiênica com 10% de desconto.",
    },

    hero: {
      badge: "Atendimento com cuidado e segurança para o seu pet",
      title: "Banho e tosa com carinho, higiene e atenção ao bem-estar do seu pet.",
      description:
        "Ambiente organizado, equipe preparada e agendamento simples pelo WhatsApp. Tudo para garantir tranquilidade para você e conforto para o seu pet.",
      image:
        "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1400&q=80",
      imageTitle:
        "Atendimento personalizado",
      imageText:
        "",
    },

    stats: [
      { value: "Atendimento local", label: "com horário marcado" },
      { value: "Equipe cuidadosa", label: "experiência com pets" },
      { value: "Contato rápido", label: "direto no whatsapp" },
    ],

    servicesSection: {
      badge: "Serviços",
      title: "Banho, tosa e produtos para o cuidado do seu pet.",
      text: "Atendimento pensado para facilitar o dia a dia do tutor e garantir o bem-estar do pet.",
    },

    services: [
      {
        icon: Bath,
        title: "Banho e secagem",
        text: "Higiene completa com produtos adequados para cada tipo de pelagem.",
      },
      {
        icon: Scissors,
        title: "Tosa higiênica e completa",
        text: "Corte seguro e adaptado às necessidades do seu pet.",
      },
      {
        icon: Bone,
        title: "Produtos para pets",
        text: "Rações, acessórios e itens de higiene para o dia a dia.",
      },
      {
        icon: HeartPulse,
        title: "Cuidado e bem-estar",
        text: "Atendimento com atenção ao comportamento e conforto do animal.",
      },
    ],

    structure: {
      title: "Cuidado com o pet começa com confiança..",
      text: "Quando o tutor percebe organização, higiene e cuidado, a confiança vem naturalmente. Nosso objetivo é oferecer um atendimento seguro e tranquilo para você e seu pet.",
      highlights: [
        "Ambiente limpo e organizado",
        "Atendimento com horário marcado",
        "Equipe competente e preparada",
        "Contato rápido pelo WhatsApp",
      ],
      cards: [
        {
          title: "Ambiente preparado",
          text: "Espaço organizado para garantir segurança e conforto..",
        },
        {
          title: "Agendamento simples",
          text: "Marque o atendimento sem complicação pelo WhatsApp..",
        },
        {
          title: "Equipe cuidadosa",
          text: "Profissionais que entendem o comportamento dos pets.",
        },
        {
          title: "Confiança no atendimento",
          text: "Transparência e atenção em cada visita.",
        },
      ],
    },

    gallerySection: {
      badge: "Galeria",
      title: "Veja um pouco do nosso atendimento e da rotina do pet shop.",
      text: "Imagens ajudam o cliente a perceber organização, cuidado e confiança.",
    },

    gallery: [
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=1200&q=80",
    ],

    testimonialsSection: {
      badge: "Depoimentos",
      title: "O que nossos clientes dizem",
      text: "Depoimentos simples e reais ajudam a transmitir confiança.",
    },

    testimonials: [
      {
        name: "Mariana S.",
        text: "Meu cachorro saiu calmo, cheiroso e muito bem cuidado. Passa confiança.",
      },
      {
        name: "Carlos R.",
        text: "Agendamento fácil, atendimento organizado e resultado muito bom.",
      },
      {
        name: "Patrícia L.",
        text: "Foi a primeira vez e gostei bastante. Estrutura bonita e atendimento atencioso.",
      },
    ],

    cta: {
      badge: "Agendamento fácil e rápido",
      title: "Agende o próximo banho ou tosa do seu pet.",
      text: "Entre em contato pelo WhatsApp para tirar dúvidas e marcar o atendimento.",
    },

    contact: {
      title: "Informações da unidade",
      text: "Fácil estacionamento, ambiente climatizado.",
      mapTitle: "Mapa e localização",
      mapText:
        "Em excelente localização e fácil acesso",
    },
  },

  racaoBanho: {
    theme: {
      brandName: "Casa de Ração Modelo",
      whatsappText:
        "Olá! Quero saber mais sobre rações, acessórios e banho e tosa.",
      instagram: "@casaderacao.exemplo",
      address: "Rua Exemplo, 123 — Centro — Sua Cidade",
      hours: "Segunda a sábado, das 8h às 18h",
    },

    topBar: {
      text: "Rações, acessórios e banho e tosa com atendimento rápido no WhatsApp.",
    },

    hero: {
      badge: "Rações, acessórios e banho e tosa no mesmo lugar",
      title: "Os melhores produtos e serviços para o seu pet estão aqui.",
      description:
        "Rações, acessórios, produtos de higiene e serviço de banho e tosa com atendimento rápido pelo WhatsApp.",
      image:
        "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1400&q=80",
      imageTitle:
        "Atendimento personalizado",
      imageText:
        "",
    },

    stats: [
      { value: "Rações e acessórios", label: "para o dia a dia do pet" },
      { value: "Banho e tosa", label: "com agendamento fácil" },
      { value: "Atendimento rápido", label: "pelo WhatsApp" },
    ],

    servicesSection: {
      badge: "Produtos e serviços",
      title: "Tudo para o cuidado do seu pet em um só lugar.",
      text: "Rações, acessórios e serviço de banho e tosa com atendimento rápido.",
    },

    services: [
      {
        icon: Bone,
        title: "Rações e petiscos",
        text: "Opções para diferentes portes, idades e rotinas do pet.",
      },
      {
        icon: Package,
        title: "Acessórios e higiene",
        text: "Itens úteis para o cuidado diário do seu pet.",
      },
      {
        icon: Bath,
        title: "Banho e secagem",
        text: "Higiene e cuidado para deixar seu pet limpo e confortável.",
      },
      {
        icon: Scissors,
        title: "Tosa higiênica",
        text: "Serviço pensado para manter o pet limpo e bem cuidado.",
      },
    ],

    structure: {
      title: "Praticidade e confiança para o tutor.",
      text: "Aqui você encontra produtos essenciais e serviços para manter seu pet saudável e bem cuidado.",
      highlights: [
        "Rações e acessórios",
        "Atendimento rápido no WhatsApp",
        "Produtos e serviços de qualidade",
        "Banho e tosa com agendamento",
      ],
      cards: [
        {
          title: "Variedade de produtos",
          text: "Rações, acessórios e ítens essenciais para o seu pet.",
        },
        {
          title: "Contato rápido",
          text: "Tire dúvidas sobre disponibilidade e preços diretamente pelo whatsapp",
        },
        {
          title: "Serviço agregado",
          text: "Produtos e serviços que facilitam a vidad do tutor",
        },
        {
          title: "Presença local forte",
          text: "Atendimento próximo e confiável para os amantes de pets.",
        },
      ],
    },

    gallerySection: {
      badge: "Galeria",
      title: "Veja um pouco do nosso atendimento e da rotina do pet shop.",
      text: "Imagens ajudam o cliente a perceber organização, cuidado e confiança.",
    },

    gallery: [
      "https://images.unsplash.com/photo-1583512603806-077998240c7a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516750105099-4b8a83e217ee?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1200&q=80",
    ],

    testimonialsSection: {
      badge: "Depoimentos",
      title: "Quem compra e agenda, volta",
      text: "Comentários objetivos ajudam a mostrar praticidade, confiança e bom atendimento.",
    },
    testimonials: [
      {
        name: "Fernanda M.",
        text: "Consigo comprar ração e já deixar o banho agendado. Muito prático.",
      },
      {
        name: "Ricardo P.",
        text: "Atendimento rápido e loja organizada. Resolve tudo pelo WhatsApp.",
      },
      {
        name: "Juliana T.",
        text: "Boa variedade e serviço confiável. Ficou muito mais fácil pedir e agendar.",
      },
    ],

    cta: {
      badge: "Fale com a gente",
      title: "Precisa de ração ou quer agendar banho e tosa?",
      text: "Entre em contato pelo WhatsApp e veja disponibilidade de produtos e horários.",
    },

    contact: {
      title: "Informações da loja",
      text: "Esse bloco precisa passar sensação de negócio real, acessível e fácil de encontrar.",
      mapTitle: "Localização da loja",
      mapText:
        "Depois você troca esse bloco por mapa real ou embed do Google Maps.",
    },
  },
};