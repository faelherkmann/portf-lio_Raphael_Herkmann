import type { Localized } from "../i18n/types";

/** Cada família vira uma cor na tabela periódica. */
export type StackFamily = "frontend" | "backend" | "data" | "ai" | "cloud" | "hardware";

export type Element = {
  /** Símbolo de duas letras, como na tabela periódica. */
  symbol: string;
  /** Texto simples quando o nome é igual nos dois idiomas. */
  name: string | Localized;
  family: StackFamily;
};

export type FamilyInfo = {
  title: Localized;
  usedIn: string[];
};

export const families: Record<StackFamily, FamilyInfo> = {
  frontend: {
    title: { pt: "Front-end", en: "Front end" },
    usedIn: ["Future Makers", "Gestão de Estoque", "Controle de Gastos", "InicInvest"],
  },
  backend: {
    title: { pt: "Back-end", en: "Back end" },
    usedIn: ["LinkShortener", "Controle de Gastos", "API Estados e Cidades", "Gestão de Estoque"],
  },
  data: {
    title: { pt: "Dados e bancos", en: "Data and databases" },
    usedIn: ["TON 618", "API Estados e Cidades", "Challenge Jovi", "Dashboard Xbox"],
  },
  ai: {
    title: { pt: "IA e automação", en: "AI and automation" },
    usedIn: ["TITUS", "Santander ETL", "Delivery Assistant"],
  },
  cloud: {
    title: { pt: "Cloud e infra", en: "Cloud and infra" },
    usedIn: ["Delivery Assistant", "LinkShortener", "Future Makers"],
  },
  hardware: {
    title: { pt: "Hardware", en: "Hardware" },
    usedIn: ["Future Makers"],
  },
};

export const elements: Element[] = [
  { symbol: "Re", name: "React", family: "frontend" },
  { symbol: "Ts", name: "TypeScript", family: "frontend" },
  { symbol: "Nx", name: "Next.js", family: "frontend" },
  { symbol: "Vi", name: "Vite", family: "frontend" },
  { symbol: "Tw", name: "Tailwind CSS", family: "frontend" },
  { symbol: "Ht", name: "HTML · CSS · JS", family: "frontend" },

  { symbol: "Cs", name: "C# · .NET 8", family: "backend" },
  { symbol: "As", name: "ASP.NET Core", family: "backend" },
  { symbol: "Ef", name: "EF Core", family: "backend" },
  { symbol: "No", name: "Node.js · Express", family: "backend" },
  { symbol: "Pr", name: "Prisma · Zod", family: "backend" },
  { symbol: "Jw", name: "JWT", family: "backend" },
  { symbol: "Xu", name: "xUnit · node:test", family: "backend" },

  { symbol: "Sq", name: "SQL Server", family: "data" },
  { symbol: "Pg", name: "PostgreSQL", family: "data" },
  { symbol: "Mg", name: "MongoDB", family: "data" },
  { symbol: "Or", name: { pt: "Oracle (modelagem)", en: "Oracle (modeling)" }, family: "data" },
  { symbol: "Sb", name: "Supabase", family: "data" },
  { symbol: "Xl", name: "Excel", family: "data" },

  { symbol: "Py", name: "Python", family: "ai" },
  { symbol: "Ge", name: "Gemini API", family: "ai" },
  { symbol: "Gq", name: "Groq", family: "ai" },
  { symbol: "Br", name: "Amazon Bedrock", family: "ai" },
  { symbol: "Oa", name: "OAuth 2.0", family: "ai" },
  { symbol: "N8", name: { pt: "n8n (estudando)", en: "n8n (learning)" }, family: "ai" },

  { symbol: "La", name: "AWS Lambda", family: "cloud" },
  { symbol: "Sf", name: "Step Functions", family: "cloud" },
  { symbol: "Cd", name: "AWS CDK", family: "cloud" },
  { symbol: "Dk", name: "Docker", family: "cloud" },
  { symbol: "Ga", name: "GitHub Actions", family: "cloud" },
  { symbol: "Vc", name: "Vercel", family: "cloud" },

  { symbol: "Es", name: "ESP32", family: "hardware" },
  { symbol: "3D", name: { pt: "Impressão 3D", en: "3D printing" }, family: "hardware" },
];
