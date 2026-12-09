export const siteConfig = {
  name: "Júnior Car Auto Mecânica",
  legalName: "Junior Car Auto Mecanica LTDA",
  cnpj: "42.452.314/0001-75",
  founded: 2021,
  phoneDisplay: "(48) 99619-3771",
  phoneInternational: "+5548996193771",
  whatsappNumber: "5548996193771",
  whatsappMessage:
    "Olá! Encontrei a Júnior Car pelo site e gostaria de informações sobre atendimento para meu veículo.",
  email: "juniorcarautomecanicatb@gmail.com",
  instagramHandle: "@juniorcarsc",
  instagramUrl: "https://www.instagram.com/juniorcarsc",
  address: {
    street: "Rua Antônia Goulart Pereira, 63",
    district: "Bairro São Martinho",
    city: "Tubarão, SC",
    postalCode: "88708-736",
  },
  coordinates: {
    latitude: -28.4457055,
    longitude: -49.0260052,
  },
  mapsUrl:
    "https://www.google.com/maps/place/J%C3%BAnior+Car+Auto+Mec%C3%A2nica/@-28.4455578,-49.0258142,15z/data=!4m15!1m8!3m7!1s0x952143767300c151:0xf5e673f27e45ca37!2sJ%C3%BAnior+Car+Auto+Mec%C3%A2nica!8m2!3d-28.4457055!4d-49.0260052!10e1!16s%2Fg%2F11zcjg4kms!3m5!1s0x952143767300c151:0xf5e673f27e45ca37!8m2!3d-28.4457055!4d-49.0260052!16s%2Fg%2F11zcjg4kms?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
  mapEmbedUrl:
    "https://www.google.com/maps?q=-28.4457055,-49.0260052&z=16&output=embed",
  hours: {
    days: "Segunda a sexta",
    morning: "08h às 12h",
    afternoon: "13h30 às 18h20",
  },
  google: {
    rating: "5,0",
    reviewCount: 38,
  },
} as const;

export const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre nós", href: "#sobre" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Contato", href: "#contato" },
] as const;

export const differentials = [
  {
    title: "Diagnóstico preciso",
    description:
      "Identificação da origem do problema com conhecimento técnico e equipamentos de diagnóstico.",
  },
  {
    title: "Transparência no atendimento",
    description:
      "Entenda o que seu veículo precisa e converse com a equipe sobre os serviços necessários.",
  },
  {
    title: "Cuidado em cada reparo",
    description:
      "Atenção aos detalhes em serviços de manutenção e reparação mecânica.",
  },
  {
    title: "Compromisso com você",
    description:
      "Atendimento responsável, organização e respeito aos prazos combinados.",
  },
] as const;

export const serviceGroups = [
  {
    title: "Motor e injeção eletrônica",
    description:
      "Diagnóstico e manutenção dos sistemas responsáveis pelo funcionamento e desempenho do motor.",
    services: ["Motor", "Injeção eletrônica"],
  },
  {
    title: "Câmbio e embreagem",
    description:
      "Avaliação e reparação dos componentes responsáveis pela transmissão de força e funcionamento do conjunto de transmissão.",
    services: ["Câmbio", "Embreagem"],
  },
  {
    title: "Freios e suspensão",
    description:
      "Manutenção de componentes essenciais para a estabilidade, o conforto e a segurança do seu veículo.",
    services: ["Freios", "Suspensão"],
  },
  {
    title: "Revisão e manutenção preventiva",
    description:
      "Cuidados periódicos para manter o funcionamento do veículo e ajudar a evitar problemas mecânicos.",
    services: ["Troca de óleo", "Revisão geral"],
  },
] as const;

export const reviews = [
  {
    name: "João Pedro Füchter",
    quote:
      "Junior e Maicon prestam um serviço sem igual, são extremamente competentes e técnicos, se você procura uma oficina de confiança, é aqui.",
  },
  {
    name: "Ramon Mendes",
    quote:
      "Atendimento e servico de qualidade! Para quem procura um lugar seguro, profissional e de confiança pode levar de olhos fechados! Além da honestidade o capricho de cada serviço fala por si só!",
  },
  {
    name: "Franciele Sorato",
    quote:
      "Atendimento excelente, equipe muito profissional e honesta. Serviço de qualidade, realizado com rapidez e transparência. Recomendo a todos que procuram confiança e competência.",
  },
] as const;

export const faqs = [
  {
    question: "Vocês atendem carros importados?",
    answer:
      "Sim. Atendemos veículos nacionais e importados, incluindo veículos de linha leve e utilitários.",
  },
  {
    question: "Vocês atendem veículos a diesel?",
    answer:
      "Sim. Trabalhamos com veículos de linha leve e utilitários a gasolina e diesel. Entre em contato para consultar o atendimento para o seu modelo.",
  },
  {
    question: "Quais serviços a oficina realiza?",
    answer:
      "Realizamos serviços de motor, câmbio, embreagem, freios, suspensão, injeção eletrônica, troca de óleo e revisão geral.",
  },
  {
    question: "Preciso agendar meu atendimento?",
    answer:
      "Recomendamos entrar em contato pelo WhatsApp para consultar a disponibilidade e combinar o atendimento do seu veículo.",
  },
  {
    question: "Como solicitar um orçamento?",
    answer:
      "Entre em contato pelo WhatsApp, informe o modelo do veículo e descreva o serviço necessário ou o problema apresentado. A equipe poderá orientar você sobre os próximos passos.",
  },
] as const;
