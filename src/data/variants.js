import { Briefcase, Users, FileText, Landmark } from "lucide-react";

export const variants = {
  advocaciaEmpresarial: {
    theme: {
      brandName: "Advogados Associados",
      whatsappText: "Olá! Gostaria de agendar um atendimento jurídico.",
      instagram: "@advogados.adv",
      address: "Rua Marechal Deodoro da Fonseca, 123 — Centro — São José do Rio Preto — SP",
      hours: "Segunda a sexta, das 8h às 18h",
      colors: {
        pageBg: "bg-[#0b1020]",
        text: "text-white",
        primary: "bg-amber-600",
        primaryHover: "hover:bg-amber-700",
        primarySoft: "bg-amber-500/10",
        primaryText: "text-amber-400",
        dark: "bg-[#060b16]",
        darkTextSoft: "text-white/70",
      },
    },

    topBar: {
      text: "Atendimento jurídico com agendamento rápido pelo WhatsApp.",
    },

    heroLayout: {
      showStats: true,
      textWidth: "max-w-3xl",
    },

    hero: {
      badge: "Atendimento jurídico com estratégia e seriedade",
      title: "Orientação jurídica clara para decisões que exigem segurança.",
      description:
        "Escritório de advocacia com atendimento responsável, análise técnica e acompanhamento próximo para pessoas e empresas.",
    },

    stats: [
      { value: "Atendimento", label: "claro e objetivo" },
      { value: "Análise", label: "técnica do caso" },
      { value: "Atuação", label: "responsável e estratégica" },
    ],

    servicesSection: {
      badge: "Áreas de atuação",
      title: "Atuação jurídica com análise técnica e condução responsável",
      text: "O escritório oferece atendimento jurídico em áreas estratégicas, com foco em orientação clara, avaliação cuidadosa do caso e acompanhamento próximo.",
    },

    services: [
      {
        icon: Briefcase,
        title: "Direito Empresarial",
        text: "Orientação jurídica para empresas, contratos, estrutura societária e prevenção de riscos no ambiente de negócios.",
      },
      {
        icon: Users,
        title: "Direito de Família",
        text: "Atuação em questões familiares com seriedade, discrição e atenção aos impactos jurídicos e pessoais envolvidos.",
      },
      {
        icon: FileText,
        title: "Direito Civil",
        text: "Análise e condução de demandas cíveis com foco em segurança jurídica, estratégia e defesa adequada dos interesses do cliente.",
      },
      {
        icon: Landmark,
        title: "Direito Previdenciário",
        text: "Atendimento para benefícios, revisões e orientações previdenciárias com análise técnica e acompanhamento individualizado.",
      },
    ],

    structure: {
      title: "Atendimento jurídico com clareza, estratégia e responsabilidade",
      text: "Cada caso exige análise técnica, comunicação objetiva e condução cuidadosa. O escritório atua com foco em orientação segura e acompanhamento próximo em todas as etapas.",
      highlights: [
        "Atendimento personalizado para cada situação",
        "Análise técnica com visão estratégica",
        "Comunicação clara durante todo o processo",
        "Sigilo, responsabilidade e seriedade profissional",
      ],
      cards: [
        {
          title: "Atuação estratégica",
          text: "Cada caso é avaliado com critério para definir a abordagem jurídica mais adequada ao contexto do cliente.",
        },
        {
          title: "Atendimento próximo",
          text: "Orientação direta e comunicação objetiva para reduzir dúvidas e dar segurança na tomada de decisão.",
        },
        {
          title: "Agilidade e organização",
          text: "Fluxo de atendimento estruturado para garantir mais previsibilidade e acompanhamento adequado do caso.",
        },
        {
          title: "Compromisso profissional",
          text: "Condução responsável, com atenção aos detalhes, sigilo e seriedade em cada etapa do atendimento.",
        },
      ],
    },

    testimonialsSection: {
      badge: "Depoimentos",
      title: "Percepções de clientes sobre o atendimento do escritório",
      text: "Relatos ajudam a transmitir clareza, confiança e seriedade na condução de cada caso.",
    },

    testimonials: [
      {
        name: "Fernanda R.",
        text: "Recebi um atendimento claro, objetivo e cuidadoso desde o primeiro contato.",
      },
      {
        name: "Ricardo M.",
        text: "O escritório passou segurança na análise do caso e conduziu tudo com seriedade.",
      },
      {
        name: "Juliana S.",
        text: "A comunicação foi muito boa durante todo o processo e isso trouxe mais confiança na decisão.",
      },
    ],

    faqSection: {
      badge: "Dúvidas frequentes",
      title: "Informações importantes antes do atendimento.",
      text: "Perguntas frequentes ajudam a esclarecer o funcionamento do escritório e reduzem atrito no primeiro contato.",
    },

    faq: [
      {
        question: "Preciso agendar antes do atendimento?",
        answer:
          "Sim. O ideal é entrar em contato pelo WhatsApp para verificar disponibilidade e organizar o melhor horário para o atendimento.",
      },
      {
        question: "O escritório atende presencialmente e online?",
        answer:
          "Isso pode variar conforme o tipo de demanda e a forma de atendimento adotada pelo escritório. O primeiro contato permite orientar o formato mais adequado.",
      },
      {
        question: "Quais documentos devo separar para a primeira análise?",
        answer:
          "Os documentos dependem do tipo de caso. No primeiro atendimento, o escritório orienta quais informações são importantes para uma avaliação inicial mais precisa.",
      },
      {
        question: "Como saber se meu caso tem viabilidade?",
        answer:
          "A análise inicial serve justamente para entender o contexto, avaliar os elementos disponíveis e indicar o caminho jurídico mais adequado para a situação.",
      },
    ],

    cta: {
      badge: "Atendimento jurídico",
      title:
        "Converse com o escritório e entenda o melhor caminho para o seu caso.",
      text: "Agende um atendimento para receber orientação jurídica com clareza, responsabilidade e análise técnica adequada à sua situação.",
    },

    contact: {
      title: "Informações para contato",
      text: "Conheça nossas redes spciais",
      mapTitle: "Localização do escritório",
      mapEmbedUrl:
        "https://www.google.com/maps?q=Rua+Marechal+Deodoro+da+Fonseca,+123,+Centro,+São+José+do+Rio+Preto,+SP&output=embed",
    },
  },
};
