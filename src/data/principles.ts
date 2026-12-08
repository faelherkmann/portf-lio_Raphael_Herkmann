import type { Localized } from "../i18n/types";

export type Principle = {
  icon: "target" | "database" | "shield" | "doc";
  /** Etapa do "método científico" que o hábito representa. */
  step: Localized;
  title: Localized;
  text: Localized;
  /** Projeto onde o hábito aparece de verdade. */
  evidence: string;
};

export const principles: Principle[] = [
  {
    icon: "target",
    step: { pt: "Observação", en: "Observation" },
    title: { pt: "Começo pelo problema real", en: "I start from a real problem" },
    text: {
      pt: "O TITUS nasceu da minha própria busca por estágio: separar candidaturas de verdade do mar de alertas e newsletters.",
      en: "TITUS came from my own internship search: telling real applications apart from a sea of alerts and newsletters.",
    },
    evidence: "TITUS",
  },
  {
    icon: "database",
    step: { pt: "Modelo", en: "Model" },
    title: { pt: "Modelo os dados antes da tela", en: "I model data before screens" },
    text: {
      pt: "No TON 618, a primeira entrega foi o banco: preço congelado no pedido, DECIMAL para dinheiro e máquina de estados validada por constraint.",
      en: "In TON 618, the first deliverable was the database: price frozen on the order, DECIMAL for money and a state machine enforced by a constraint.",
    },
    evidence: "TON 618",
  },
  {
    icon: "shield",
    step: { pt: "Controle", en: "Control" },
    title: { pt: "IA sugere, humano decide", en: "AI suggests, a human decides" },
    text: {
      pt: "Ação destrutiva passa por confirmação explícita e fica em log de auditoria. Permissão sempre no escopo mínimo.",
      en: "Destructive actions need explicit confirmation and are written to an audit log. Permissions stay at the minimum scope.",
    },
    evidence: "TITUS · Delivery Assistant",
  },
  {
    icon: "doc",
    step: { pt: "Reprodutibilidade", en: "Reproducibility" },
    title: { pt: "Documento o que fiz e o que não fiz", en: "I document what I did and didn't do" },
    text: {
      pt: "Sem conta AWS, medi o Tesseract de verdade e deixei o Textract como referência não executada, sem inventar números.",
      en: "With no AWS account, I measured Tesseract for real and left Textract as a reference that was never run, without making up numbers.",
    },
    evidence: "OCR Textract",
  },
];
