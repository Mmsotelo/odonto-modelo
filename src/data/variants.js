import { Smile, Sparkles, ShieldCheck, HeartPulse } from "lucide-react";

export const variants = {
  clinicaGeral: {
    theme: {
      brandName: "Clínica OdontoCare",
      whatsappText: "Olá! Gostaria de agendar uma avaliação odontológica.",
      instagram: "@odontocare.exemplo",
      address: "Rua Exemplo, 123 — Centro — Sua Cidade",
      hours: "Segunda a sexta, das 8h às 18h",
    },

    topBar: {
      text: "Agende sua avaliação odontológica pelo WhatsApp.",
    },

    heroLayout: {
      showStats: true,
      showStars: true,
    },

    hero: {
      badge: "Atendimento odontológico com agendamento fácil",
      title: "Cuidado profissional para a saúde e estética do seu sorriso.",
      description:
        "Clínica odontológica com ambiente moderno, atendimento humanizado e agendamento simples pelo WhatsApp.",
      image:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80",
      imageTitle:
        "Ambiente profissional para transmitir confiança desde a primeira visita.",
      imageText:
        "Estrutura moderna, atendimento humanizado e foco em cuidado real com o paciente.",
    },

    stats: [
      { value: "Avaliação completa", label: "com orientação profissional" },
      { value: "Atendimento moderno", label: "em ambiente confortável" },
      { value: "Contato rápido", label: "direto no WhatsApp" },
    ],

    servicesSection: {
      badge: "Tratamentos",
      title: "Serviços odontológicos para prevenção, saúde e estética.",
      text: "Uma estrutura pensada para apresentar os principais tratamentos de forma clara e profissional.",
    },

    services: [
      {
        icon: Smile,
        title: "Limpeza e prevenção",
        text: "Acompanhamento regular para manter a saúde bucal em dia.",
      },
      {
        icon: Sparkles,
        title: "Clareamento dental",
        text: "Procedimentos voltados para estética e melhoria do sorriso.",
      },
      {
        icon: ShieldCheck,
        title: "Restaurações",
        text: "Tratamentos restauradores com segurança e materiais adequados.",
      },
      {
        icon: HeartPulse,
        title: "Avaliação clínica",
        text: "Diagnóstico profissional e orientação personalizada para cada caso.",
      },
    ],

    structure: {
      title: "Confiança começa na forma como a clínica se apresenta.",
      text: "Uma boa presença digital ajuda o paciente a perceber organização, profissionalismo e segurança antes mesmo do primeiro contato.",
      highlights: [
        "Ambiente organizado",
        "Atendimento profissional",
        "Agendamento simples",
        "Contato rápido no WhatsApp",
      ],
      cards: [
        {
          title: "Ambiente acolhedor",
          text: "A apresentação da clínica transmite conforto, higiene e profissionalismo.",
        },
        {
          title: "Contato fácil",
          text: "O paciente precisa conseguir tirar dúvidas e agendar sem complicação.",
        },
        {
          title: "Mais confiança",
          text: "Um site bem estruturado ajuda a clínica a parecer mais séria e preparada.",
        },
        {
          title: "Imagem profissional",
          text: "Layout limpo e moderno melhora a percepção do atendimento prestado.",
        },
      ],
    },

    gallerySection: {
      badge: "Estrutura",
      title: "Conheça o ambiente da clínica.",
      text: "Imagens ajudam a transmitir limpeza, organização e confiança.",
    },

    gallery: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    ],

    testimonialsSection: {
      badge: "Depoimentos",
      title: "O que nossos pacientes dizem",
      text: "Comentários simples e reais ajudam a transmitir segurança no atendimento.",
    },

    testimonials: [
      {
        name: "Fernanda R.",
        text: "Fui muito bem atendida e me senti segura durante todo o processo",
      },
      {
        name: "Ricardo M.",
        text: "Clínica organizada, atendimento claro e equipe muito cuidadosa",
      },
      {
        name: "Juliana S.",
        text: "Consegui agendar rápido e tive uma ótima experiência na consulta",
      },
    ],

    teamSection: {
      badge: "Equipe",
      title: "Atendimento profissional com foco em confiança e clareza.",
      text: "Apresentar o responsável pela clínica ajuda o paciente a perceber autoridade e segurança.",
    },

    team: {
      name: "Dra. Mariana Almeida",
      role: "Cirurgiã-Dentista",
      registration: "CRO 00000",
      description:
        "Atendimento voltado para prevenção, estética e cuidado individualizado, com foco em conforto e clareza em cada etapa da consulta.",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=80",
    },

    faqSection: {
      badge: "Dúvidas frequentes",
      title: "Informações importantes antes da consulta.",
      text: "Perguntas simples ajudam o paciente a entender o atendimento e reduzem atrito no contato.",
    },

    faq: [
      {
        question: "Precisa agendar antes?",
        answer:
          "Sim. O ideal é entrar em contato pelo WhatsApp para verificar horários disponíveis e organizar seu atendimento.",
      },
      {
        question: "Quais tratamentos a clínica realiza?",
        answer:
          "A clínica pode apresentar aqui seus principais atendimentos, como avaliação, limpeza, clareamento, restaurações e outros procedimentos.",
      },
      {
        question: "Como funciona a primeira avaliação?",
        answer:
          "Na avaliação inicial, o profissional entende sua necessidade, analisa o caso e orienta sobre o melhor caminho de tratamento.",
      },
      {
        question: "Onde a clínica está localizada?",
        answer:
          "A localização completa fica na seção de contato, junto com horário de atendimento e WhatsApp.",
      },
    ],

    cta: {
      badge: "Agendamento",
      title: "Agende sua avaliação odontológica.",
      text: "Entre em contato pelo WhatsApp e escolha o melhor horário para sua consulta.",
    },

    contact: {
      title: "Informações da clínica",
      text: "Esse bloco precisa passar sensação de negócio real, acessível e confiável.",
      mapTitle: "Localização da clínica",
      mapText:
        "Depois você troca esse bloco por mapa real ou embed do Google Maps.",
    },
  },

  esteticaImplantes: {
    theme: {
      brandName: "Odonto Prime",
      whatsappText:
        "Olá! Gostaria de agendar uma avaliação para estética dental ou implantes.",
      instagram: "@odontoprime.exemplo",
      address: "Rua Exemplo, 123 — Centro — Sua Cidade",
      hours: "Segunda a sexta, das 8h às 18h",
    },

    topBar: {
      text: "Estética dental e implantes com agendamento fácil pelo WhatsApp.",
    },

    heroLayout: {
      showStats: false,
      showStars: false,
    },

    hero: {
      badge: "Implantes e estética dental",
      title: "Recupere a confiança no seu sorriso com tratamentos modernos.",
      description:
        "Clínica odontológica focada em estética dental e implantes, com planejamento cuidadoso, tecnologia atual e atendimento profissional.",
      image:
        "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1400&q=80",
      imageTitle: "Ambiente moderno e atendimento profissional.",
      imageText:
        "Estrutura preparada para oferecer segurança, conforto e resultados estéticos naturais.",
    },

    stats: [
      { value: "Implantes dentários", label: "planejamento e avaliação" },
      { value: "Estética do sorriso", label: "procedimentos modernos" },
      { value: "Agendamento rápido", label: "direto pelo WhatsApp" },
    ],

    servicesSection: {
      badge: "Tratamentos",
      title: "Soluções modernas para saúde e estética do sorriso.",
      text: "Procedimentos pensados para melhorar função, aparência e confiança ao sorrir.",
    },

    services: [
      {
        icon: ShieldCheck,
        title: "Implantes dentários",
        text: "Recupere função e estética com planejamento seguro e tecnologia atual.",
      },
      {
        icon: Sparkles,
        title: "Clareamento dental",
        text: "Procedimento voltado para melhorar a aparência e luminosidade do sorriso.",
      },
      {
        icon: Smile,
        title: "Estética do sorriso",
        text: "Tratamentos voltados para harmonia e naturalidade do sorriso.",
      },
      {
        icon: HeartPulse,
        title: "Avaliação personalizada",
        text: "Análise cuidadosa para indicar o melhor caminho para seu caso.",
      },
    ],

    structure: {
      title: "Confiança começa antes mesmo da consulta.",
      text: "Quando a clínica transmite organização, clareza e profissionalismo, o paciente se sente mais seguro para iniciar o tratamento.",
      highlights: [
        "Atendimento profissional",
        "Ambiente moderno",
        "Avaliação clara e objetiva",
        "Contato rápido pelo WhatsApp",
      ],
      cards: [
        {
          title: "Percepção de qualidade",
          text: "Um site mais refinado ajuda a clínica a transmitir valor e profissionalismo.",
        },
        {
          title: "Contato sem atrito",
          text: "Pacientes querem clareza e um caminho simples para agendar avaliação.",
        },
        {
          title: "Imagem premium",
          text: "Design mais limpo e elegante combina melhor com procedimentos estéticos.",
        },
        {
          title: "Mais confiança",
          text: "Boa apresentação digital melhora a percepção antes do primeiro atendimento.",
        },
      ],
    },

    teamSection: {
      badge: "Especialista",
      title: "Autoridade e confiança no atendimento.",
      text: "Apresentar o profissional responsável fortalece a percepção de segurança e experiência.",
    },

    team: {
      name: "Dr. Rafael Martins",
      role: "Cirurgião-Dentista",
      registration: "CRO 00000",
      description:
        "Atendimento com foco em estética dental, implantes e reabilitação oral, unindo planejamento cuidadoso, clareza e conforto para o paciente.",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1200&q=80",
    },

    gallerySection: {
      badge: "Clínica",
      title: "Um ambiente que transmite tecnologia, cuidado e confiança.",
      text: "Imagens da estrutura ajudam a clínica a parecer mais séria, moderna e preparada.",
    },

    gallery: [
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    ],

    testimonialsSection: {
      badge: "Depoimentos",
      title: "Experiências que reforçam confiança.",
      text: "Comentários curtos e realistas ajudam a clínica a transmitir credibilidade.",
    },

    testimonials: [
      {
        name: "Patrícia A.",
        text: "Atendimento muito profissional, clínica moderna e explicação clara em todas as etapas.",
      },
      {
        name: "Eduardo L.",
        text: "Gostei muito da organização e da segurança transmitida na avaliação.",
      },
      {
        name: "Camila R.",
        text: "A experiência foi excelente. Ambiente bonito, atendimento cuidadoso e processo bem explicado.",
      },
    ],

    faqSection: {
      badge: "Dúvidas frequentes",
      title: "Informações importantes antes de agendar.",
      text: "Perguntas simples ajudam o paciente a entender o atendimento e reduzem objeções.",
    },

    faq: [
      {
        question: "Precisa agendar a avaliação antes?",
        answer:
          "Sim. O ideal é entrar em contato pelo WhatsApp para verificar horários disponíveis e organizar o atendimento.",
      },
      {
        question: "A clínica atende implantes e estética dental?",
        answer:
          "Essa versão do site foi estruturada justamente para destacar tratamentos de implantes, clareamento e estética do sorriso.",
      },
      {
        question: "Como funciona a primeira avaliação?",
        answer:
          "Na avaliação inicial, o profissional analisa seu caso, entende sua necessidade e orienta sobre o melhor plano de tratamento.",
      },
      {
        question: "Onde a clínica está localizada?",
        answer:
          "A localização completa fica na seção de contato, junto com horário de atendimento e WhatsApp.",
      },
    ],

    cta: {
      badge: "Avaliação odontológica",
      title:
        "Agende sua avaliação e descubra o melhor tratamento para seu sorriso.",
      text: "Entre em contato pelo WhatsApp e escolha o melhor horário para conversar com a clínica.",
    },

    contact: {
      title: "Informações da clínica",
      text: "Esse bloco precisa passar sensação de negócio real, acessível e confiável.",
      mapTitle: "Localização da clínica",
      mapText:
        "Depois você troca esse bloco por mapa real ou embed do Google Maps.",
    },
  },
};
