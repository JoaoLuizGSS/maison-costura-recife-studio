export type ContactId = "tatiana" | "laura";
export type CourseId = "costura" | "modelagem" | "ajustes";
export type WorkshopId = "infantil" | "crepagem";
export type ContactSubject = CourseId | WorkshopId;

export const contacts = [
  { id: "tatiana" as const, name: "Tatiana", phone: "(81) 99132-4803", wa: "5581991324803" },
  { id: "laura" as const, name: "Laura", phone: "(81) 98652-7779", wa: "5581986527779" },
];

export const courseNames: Record<CourseId, string> = {
  costura: "Corte e Costura",
  modelagem: "Modelagem",
  ajustes: "Ajustes e Reformas",
};

export function whatsappMessage(contact: ContactId, course?: ContactSubject) {
  const c = contacts.find((x) => x.id === contact)!;
  if (course === "infantil" || course === "crepagem") {
    const workshop = workshops.find((w) => w.id === course)!;
    return `Olá, ${c.name}! Tenho interesse na ${workshop.name} do Maison da Costura, de ${workshop.date}. Gostaria de receber mais informações.`;
  }
  if (course) {
    return `Olá, ${c.name}! Tenho interesse no curso de ${courseNames[course]} do Maison da Costura. Gostaria de receber mais informações.`;
  }
  return `Olá, ${c.name}! Encontrei o site do Maison da Costura e gostaria de receber informações sobre os cursos.`;
}

export function whatsappLink(contact: ContactId, course?: ContactSubject) {
  const c = contacts.find((x) => x.id === contact)!;
  return `https://wa.me/${c.wa}?text=${encodeURIComponent(whatsappMessage(contact, course))}`;
}

export const businessName = "Maison da Costura";
export const contactEmail = "contato@maisondacostura.com.br";
export const instagramUrl = "https://www.instagram.com/maisondacosturarecife/";
export const siteDescription = "Cursos e oficinas de corte, costura e modelagem em Santo Amaro, Recife-PE. Veja datas e valores e faça sua pré-inscrição.";

export const address =
  "Av. Visconde de Suassuna, 337, Loja 7, Santo Amaro. Recife-PE.";
const q = "Av. Visconde de Suassuna, 337, Santo Amaro, Recife, PE";
export const mapsSearchUrl =
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const mapsRouteUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

export const courses = {
  costura: { duration: "3 meses", price: "R$ 300,00", priceLabel: "Mensalidade" },
  modelagem: { duration: "1 mês e meio", price: "R$ 600,00", priceLabel: "Valor total do curso" },
  ajustes: {
    duration: "3 meses",
    price: "R$ 300,00",
    priceLabel: "Mensalidade",
    totalPrice: "R$ 900,00",
    perMachine: "1 aluno por máquina",
  },
};

export const ajustesExpiresAt = "2027-01-10T00:00:00-03:00";

/** Keep the announced class throughout January 9 in America/Recife. */
export function getAjustesCourse(now: Date = new Date()) {
  const announced = now.getTime() < Date.parse(ajustesExpiresAt);
  return {
    ...courses.ajustes,
    period: announced ? "Próxima turma: 09/01/2027" : "Próxima turma: consulte a equipe",
    cta: announced ? "Garantir Vaga" : "Quero saber da próxima turma",
  };
}

export const workshops = [
  {
    id: "infantil" as const,
    name: "Oficina de Corte e Costura Infantil (3ª turma extra)",
    description: "Uma semana para as crianças aprenderem, criarem e descobrirem o mundo da costura de forma prática e divertida.",
    date: "18/01 a 22/01/2027",
    endDate: "2027-01-22",
    expiresAt: "2027-01-23T00:00:00-03:00",
    schedule: "13h às 16h",
    price: "R$ 300,00",
    payment: "Pix ou cartão em até 2x",
    group: "1 aluno por máquina",
    badge: "Restam 2 vagas",
    age: "de 7 a 15 anos",
    question: "Tem oficina para crianças?",
    answer: "Sim. A próxima turma da Oficina de Corte e Costura Infantil é de 18/01 a 22/01/2027, das 13h às 16h, por R$ 300,00. É para crianças e adolescentes de 7 a 15 anos.",
  },
  {
    id: "crepagem" as const,
    name: "Oficina de Modelagem Tridimensional em Crepagem",
    description: "Aprenda uma técnica especial de modelagem e explore novas possibilidades na criação de roupas.",
    date: "25/01/2027",
    endDate: "2027-01-25",
    expiresAt: "2027-01-26T00:00:00-03:00",
    schedule: "8h às 12h (4 horas)",
    price: "R$ 120,00, com material incluso",
    payment: "Pix, cartão à vista ou em até 2x",
    group: "Turma de 8 vagas",
    badge: null,
    age: null,
    question: "O que é a oficina de crepagem?",
    answer: "É uma oficina de modelagem tridimensional, no dia 25/01/2027, das 8h às 12h, por R$ 120,00, com material incluso.",
  },
];

/** Calendar-day cutoff in America/Recife, independent of the visitor's timezone. */
export function getActiveWorkshops(now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Recife", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const date = `${part("year")}-${part("month")}-${part("day")}`;
  return workshops.filter((workshop) => date <= workshop.endDate);
}

export function contactSubjectName(subject: ContactSubject) {
  return subject === "infantil" || subject === "crepagem"
    ? workshops.find((w) => w.id === subject)!.name
    : `curso de ${courseNames[subject]}`;
}

export const materiais = [
  {
    id: "ebook-corte-costura",
    name: "Ebook Corte e Costura do Zero",
    description:
      "Um guia digital para aprender corte e costura desde o início, no seu ritmo.",
    url: "https://pay.kiwify.com.br/tDF58eq",
  },
  {
    id: "guia-precificacao",
    name: "Guia de Precificação para Costureiras",
    description:
      "Aprenda a precificar seus serviços de costura de forma justa e profissional.",
    url: "https://pay.kiwify.com.br/9J86mah",
  },
] as const;
