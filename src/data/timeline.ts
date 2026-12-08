import type { Localized } from "../i18n/types";

export type TimelineItem = {
  period: Localized;
  kind: Localized;
  title: Localized;
  place: string;
  detail: Localized;
  /** Destaca o item atual na linha do tempo. */
  current?: boolean;
};

/** Do mais recente para o mais antigo, como na referência. */
export const timeline: TimelineItem[] = [
  {
    period: { pt: "t = agora", en: "t = now" },
    kind: { pt: "Graduação", en: "Degree" },
    title: { pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development" },
    place: "FIAP",
    detail: { pt: "EAD, conclusão prevista em dezembro de 2027.", en: "Online program, expected to graduate in December 2027." },
    current: true,
  },
  {
    period: { pt: "2026", en: "2026" },
    kind: { pt: "Pesquisa", en: "Research" },
    title: { pt: "Future Makers, iniciação científica", en: "Future Makers, undergraduate research" },
    place: "FIAP",
    detail: {
      pt: "Aprovado pela banca em agosto, apresentado no Talent Summit em setembro e levado ao FIAP Next em novembro.",
      en: "Approved by the review board in August, presented at Talent Summit in September and taken to FIAP Next in November.",
    },
  },
  {
    period: { pt: "2025", en: "2025" },
    kind: { pt: "Pós-graduação", en: "Postgraduate" },
    title: { pt: "Ciência de Dados e IA · Administração de Banco de Dados", en: "Data Science & AI · Database Administration" },
    place: "Pitágoras Unopar",
    detail: { pt: "Duas especializações concluídas.", en: "Two specializations completed." },
  },
  {
    period: { pt: "2023 a 2026", en: "2023 to 2026" },
    kind: { pt: "Trabalho", en: "Work" },
    title: { pt: "Atendimento e administrativo", en: "Customer service and admin" },
    place: "A Melhor Academia · GVX Company",
    detail: {
      pt: "Recepção de academia com cerca de 100 alunos por dia no sistema Pacto, depois pedidos de insumos para 6 unidades. Antes, bilheteria em evento de Fórmula 1.",
      en: "Gym front desk serving about 100 members a day in the Pacto system, then supply requests for 6 locations. Before that, ticketing at a Formula 1 event.",
    },
  },
  {
    period: { pt: "t₀ · 2023", en: "t₀ · 2023" },
    kind: { pt: "Graduação", en: "Degree" },
    title: { pt: "Design de Animação", en: "Animation Design" },
    place: "Anhembi Morumbi",
    detail: { pt: "Narrativa visual, ritmo e comunicação.", en: "Visual storytelling, rhythm and communication." },
  },
];
