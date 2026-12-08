import type { Localized } from "../i18n/types";
import estoqueImg from "../assets/projects/estoque.webp";
import gastosImg from "../assets/projects/gastos.webp";
import clipmakerImg from "../assets/projects/clipmaker.webp";
import inicinvestImg from "../assets/projects/inicinvest.webp";
import porscheImg from "../assets/projects/porsche.webp";
import xboxImg from "../assets/projects/xbox.webp";
import composioImg from "../assets/projects/composio.webp";
import linkshortenerImg from "../assets/projects/linkshortener.webp";
import textractImg from "../assets/projects/textract.webp";
import wikiAwsImg from "../assets/projects/wiki-aws.webp";
import awsCustosImg from "../assets/projects/aws-custos.webp";
import ton618Img from "../assets/projects/ton618.webp";
import fmTelaoImg from "../assets/projects/fm-telao.webp";
import fmPainelImg from "../assets/projects/fm-painel.webp";
import fmMapaImg from "../assets/projects/fm-mapa.webp";

const SAMPLE_CAPTION: Localized = {
  pt: "Interface real rodando com dados de exemplo",
  en: "Real interface running with sample data",
};

/** Cor do selo de status. Amber sempre indica algo incompleto (proposta, em construção). */
export type Tone = "green" | "blue" | "violet" | "amber";

export type TerminalLine = { type: "cmd" | "out" | "ok" | "warn"; text: Localized };

/** Imagem importada pelo Vite (vira URL com hash no build) + texto alternativo nos dois idiomas. */
export type ProjectImage = { src: string; alt: Localized };

export type Preview =
  | { kind: "terminal"; title: string; lines: TerminalLine[] }
  | {
      kind: "screenshot";
      image: ProjectImage;
      /** Texto da barra de endereço da moldura de navegador. */
      address: string;
      caption: Localized;
      /** Trecho de código real exibido sobre a imagem. */
      code?: { title: string; language: "csharp" | "js"; code: string };
    }
  | { kind: "code"; title: string; language: "csharp" | "js"; code: string }
  | { kind: "status"; title: string; rows: { label: Localized; value: Localized; tone: Tone }[] }
  | {
      kind: "gallery";
      /** Tela larga (desktop) em moldura de navegador. */
      main: { image: ProjectImage; address: string };
      /** Telas de celular sobrepostas à tela principal. */
      phones: { image: ProjectImage; label: Localized }[];
      caption: Localized;
    };

export type FeaturedProject = {
  id: string;
  name: string;
  tagline: Localized;
  status: Localized;
  tone: Tone;
  description: Localized;
  highlights: Localized[];
  stack: string[];
  repoUrl?: string;
  /** Link público de vídeo. Vazio = botão some. */
  videoUrl?: string;
  /** Link da aplicação publicada. Vazio = botão some. */
  demoUrl?: string;
  privateRepo?: boolean;
  preview: Preview;
};

export type Category = "frontend" | "fullstack" | "data-ai" | "cloud" | "academic";

export type Project = {
  id: string;
  name: string;
  description: Localized;
  status: Localized;
  tone: Tone;
  categories: Category[];
  stack: string[];
  repoUrl?: string;
  image?: ProjectImage;
};

const GH = "https://github.com/faelherkmann";

export const featuredProjects: FeaturedProject[] = [
  {
    id: "gestao-estoque",
    name: "Gestão de Estoque",
    tagline: {
      pt: "CRUD full stack de estoque para supermercado",
      en: "Full stack inventory CRUD for a supermarket",
    },
    status: { pt: "Desafio técnico · nov/2026", en: "Technical challenge · Nov 2026" },
    tone: "blue",
    description: {
      pt: "Interface em Next.js 16 com React 19 que consome uma API REST em Node.js, Express 5 e MongoDB. A lista atualiza na hora depois de cadastrar, editar ou excluir, sem recarregar a página.",
      en: "Next.js 16 and React 19 interface consuming a REST API in Node.js, Express 5 and MongoDB. The list updates right after creating, editing or deleting, without reloading the page.",
    },
    highlights: [
      { pt: "Validação no cliente e no servidor", en: "Validation on both client and server" },
      { pt: "Erros com status HTTP adequados: 400, 404, 413 e 500", en: "Errors with proper HTTP status: 400, 404, 413 and 500" },
      { pt: "Testes da API com node:test, Supertest e MongoDB em memória", en: "API tests with node:test, Supertest and in-memory MongoDB" },
    ],
    stack: ["Next.js", "React", "Node.js", "Express", "MongoDB"],
    repoUrl: `${GH}/gestao-estoque`,
    preview: {
      kind: "screenshot",
      image: {
        src: estoqueImg,
        alt: {
          pt: "Tela do sistema Gestão de Estoque com formulário de novo produto e tabela com nome, preço, quantidade e ações de editar e excluir",
          en: "Inventory screen with a new product form and a table with name, price, quantity and edit and delete actions",
        },
      },
      address: "localhost:3000",
      caption: SAMPLE_CAPTION,
      code: {
        title: "produtoValidator.js",
        language: "js",
        code: `if (estaAusente(preco)) {
  erros.push('O campo preco é obrigatório');
} else if (typeof preco !== 'number' || !Number.isFinite(preco)) {
  erros.push('O campo preco deve ser um número');
} else if (preco <= 0) {
  erros.push('O campo preco deve ser maior que zero');
}`,
      },
    },
  },
  {
    id: "controle-gastos",
    name: "Controle de Gastos Residenciais",
    tagline: {
      pt: "Front em React e TypeScript com API em .NET 8 para os gastos da casa",
      en: "React and TypeScript front end with a .NET 8 API for household expenses",
    },
    status: { pt: "Desafio técnico", en: "Technical challenge" },
    tone: "blue",
    description: {
      pt: "Interface em React 18 com TypeScript e Vite para cadastrar pessoas e transações e ver os totais por pessoa e no geral. Consome uma API em ASP.NET Core Minimal APIs com persistência local em JSON.",
      en: "React 18 interface with TypeScript and Vite to register people and transactions and see totals per person and overall. It consumes an ASP.NET Core Minimal API with local JSON persistence.",
    },
    highlights: [
      { pt: "Regra de negócio: menores de 18 anos só registram despesas", en: "Business rule: people under 18 can only record expenses" },
      { pt: "Excluir uma pessoa remove as transações ligadas a ela", en: "Deleting a person removes their transactions" },
      { pt: "Saldo calculado como receitas menos despesas", en: "Balance computed as income minus expenses" },
    ],
    stack: ["C#", ".NET 8", "React", "TypeScript", "Vite"],
    repoUrl: `${GH}/Desafio_Controle_Gastos_Residenciais`,
    preview: {
      kind: "screenshot",
      image: {
        src: gastosImg,
        alt: {
          pt: "Tela do Controle de Gastos com contadores de pessoas, transações e saldo, e formulários de cadastro de pessoas e de transações",
          en: "Household expenses screen with counters for people, transactions and balance, plus forms to register people and transactions",
        },
      },
      address: "localhost:5173",
      caption: SAMPLE_CAPTION,
      code: {
        title: "HouseholdStore.cs",
        language: "csharp",
        code: `if (person.Age < 18 && request.Type == TransactionType.Income)
{
    throw new InvalidOperationException(
        "Menores de idade podem cadastrar apenas despesas.");
}

// ...

state.Transactions.RemoveAll(
    transaction => transaction.PersonId == personId);`,
      },
    },
  },
  {
    id: "future-makers",
    name: "Future Makers · DePIN Urbano",
    tagline: {
      pt: "Iniciação científica sobre infraestrutura urbana descentralizada",
      en: "Undergraduate research on decentralized urban infrastructure",
    },
    status: { pt: "Pesquisa · em dupla", en: "Research · team of two" },
    tone: "violet",
    description: {
      pt: "Projeto da FIAP que combina blockchain e DePIN com hardware próprio. Sou responsável pela antena impressa em 3D, pelo nó com ESP32 e, nesta fase, pelo front-end em React e TypeScript ligado ao ChainTrack.",
      en: "A FIAP project combining blockchain and DePIN with custom hardware. I'm responsible for the 3D-printed antenna, the ESP32 node and, in this phase, the React and TypeScript front end connected to ChainTrack.",
    },
    highlights: [
      { pt: "Aprovado pela banca em agosto de 2026", en: "Approved by the review board in August 2026" },
      { pt: "Apresentado no Talent Summit e levado ao FIAP Next, evento com mais de 7 mil pessoas", en: "Presented at Talent Summit and taken to FIAP Next, an event with over 7,000 people" },
      { pt: "Front com Vite, Tailwind e Supabase, com deploy na Vercel", en: "Front end with Vite, Tailwind and Supabase, deployed on Vercel" },
    ],
    stack: ["React", "TypeScript", "Supabase", "ESP32", "3D"],
    privateRepo: true,
    /** TODO: colar aqui o link público do vídeo do projeto. */
    videoUrl: "",
    preview: {
      kind: "gallery",
      main: {
        address: "figma · telão",
        image: {
          src: fmTelaoImg,
          alt: {
            pt: "Telão da gincana com o placar ao vivo, lista de participantes com pontos e uma ilustração geométrica colorida",
            en: "Event big screen with the live leaderboard, a list of participants with points and a colorful geometric illustration",
          },
        },
      },
      phones: [
        {
          label: { pt: "Painel · Figma", en: "Dashboard · Figma" },
          image: {
            src: fmPainelImg,
            alt: {
              pt: "Painel do participante no celular com a ocorrência em andamento, pontos, posição e os nós já encontrados",
              en: "Participant dashboard on mobile with the current report, points, rank and nodes already found",
            },
          },
        },
        {
          label: { pt: "Mapa · app no ar", en: "Map · live app" },
          image: {
            src: fmMapaImg,
            alt: {
              pt: "Tela do mapa das 10 antenas no app publicado, dividida em quatro zonas com filtros Todas, Faltam e Tenho",
              en: "Map of the 10 antennas in the published app, split into four zones with All, Missing and Owned filters",
            },
          },
        },
      ],
      caption: {
        pt: "Telão e painel: protótipo no Figma com dados de exemplo. Mapa: app publicado.",
        en: "Big screen and dashboard: Figma prototype with sample data. Map: published app.",
      },
    },
  },
  {
    id: "titus",
    name: "TITUS",
    tagline: {
      pt: "Assistente de e-mail com IA para organizar a busca por estágio",
      en: "AI email assistant to organize an internship search",
    },
    status: { pt: "Funcional · projeto pessoal", en: "Working · personal project" },
    tone: "green",
    description: {
      pt: "Construído sobre a Gmail API e o Gemini, o TITUS busca, tria e organiza e-mails, e conversa com a caixa de entrada em português usando tool calling. Também extrai vagas de alertas do LinkedIn em JSON estruturado.",
      en: "Built on the Gmail API and Gemini, TITUS searches, triages and organizes email, and lets you talk to your inbox in Portuguese through tool calling. It also extracts openings from LinkedIn alerts as structured JSON.",
    },
    highlights: [
      { pt: "Human-in-the-loop: a IA só propõe, e a lixeira exige confirmação digitada", en: "Human-in-the-loop: the AI only proposes, and trashing needs a typed confirmation" },
      { pt: "Soft delete e trilha de auditoria em CSV para cada ação", en: "Soft delete and a CSV audit trail for every action" },
      { pt: "OAuth 2.0 com escopo mínimo (gmail.modify)", en: "OAuth 2.0 with minimum scope (gmail.modify)" },
    ],
    stack: ["Python", "Gmail API", "Gemini", "OAuth 2.0"],
    repoUrl: `${GH}/Titus_copiloto_candidaturas`,
    preview: {
      kind: "terminal",
      title: "titus_ai.py",
      lines: [
        { type: "cmd", text: { pt: "python titus_ai.py", en: "python titus_ai.py" } },
        { type: "out", text: { pt: "você › separa os alertas de vaga antigos", en: "you › set aside the old job alerts" } },
        { type: "out", text: { pt: "titus › encontrei os alertas e deixei na área de espera", en: "titus › found the alerts and put them on hold" } },
        { type: "warn", text: { pt: "titus › nada foi apagado. confirme para mover para a lixeira", en: "titus › nothing was deleted. confirm to move to trash" } },
        { type: "ok", text: { pt: "log › ação registrada em titus_log.csv", en: "log › action written to titus_log.csv" } },
      ],
    },
  },
];

export const categoryLabels: Record<Category | "all", Localized> = {
  all: { pt: "Todos", en: "All" },
  frontend: { pt: "Front-end", en: "Front end" },
  fullstack: { pt: "Full stack", en: "Full stack" },
  "data-ai": { pt: "Dados e IA", en: "Data and AI" },
  cloud: { pt: "Cloud", en: "Cloud" },
  academic: { pt: "Faculdade", en: "Coursework" },
};

export const projects: Project[] = [
  {
    id: "ton-618",
    name: "TON 618",
    description: {
      pt: "Sistema de pedidos para pizzaria com tema de universo. Prontos: o modelo de dados em SQL Server (9 tabelas, preço congelado no pedido, máquina de estados por constraint) e o protótipo do quadro da cozinha, com colunas em neon, cronômetro por pedido e dados de exemplo. API e app do garçom ainda não existem.",
      en: "Space-themed pizzeria order system. Done so far: the SQL Server data model (9 tables, price frozen on the order, state machine enforced by a constraint) and the kitchen board prototype, with neon columns, a timer per order and sample data. The API and waiter app don't exist yet.",
    },
    status: { pt: "Em construção", en: "In progress" },
    tone: "amber",
    categories: ["frontend", "fullstack"],
    stack: ["SQL Server", "Tailwind CSS v4", "JavaScript"],
    repoUrl: `${GH}/TON-618`,
    image: {
      src: ton618Img,
      alt: {
        pt: "Quadro da cozinha da pizzaria TON 618 em tema escuro com colunas Novo, Preparando, Pronto e Saiu para entrega, cada uma com borda neon e cards de pedido",
        en: "TON 618 pizzeria kitchen board in a dark theme with New, Preparing, Ready and Out for delivery columns, each with a neon border and order cards",
      },
    },
  },
  {
    id: "clipmaker",
    name: "ClipMaker AI",
    description: {
      pt: "App web do NLW 22 da Rocketseat para gerar cortes curtos de vídeos longos com Gemini e Cloudinary, com modo claro e escuro.",
      en: "Web app from Rocketseat's NLW 22 that generates short clips from long videos with Gemini and Cloudinary, with light and dark modes.",
    },
    status: { pt: "Em desenvolvimento", en: "In development" },
    tone: "amber",
    categories: ["frontend", "fullstack", "data-ai"],
    stack: ["HTML", "CSS", "JavaScript", "Gemini", "Cloudinary"],
    repoUrl: `${GH}/nlw-22_Projeto`,
    image: {
      src: clipmakerImg,
      alt: { pt: "Tela inicial do ClipMaker AI com o título da landing page e o formulário para gerar um corte", en: "ClipMaker AI landing screen with the headline and the clip generation form" },
    },
  },
  {
    id: "inicinvest",
    name: "InicInvest",
    description: {
      pt: "Caso acadêmico do challenge de fintech da FIAP: telas de uma plataforma de investimentos com simulação de rentabilidade por juros compostos, além da modelagem de dados.",
      en: "Academic case from FIAP's fintech challenge: screens for an investment platform with a compound interest simulator, plus the data modeling.",
    },
    status: { pt: "Challenge FIAP", en: "FIAP Challenge" },
    tone: "violet",
    categories: ["frontend", "academic", "fullstack"],
    stack: ["HTML", "Tailwind CSS", "JavaScript", "Oracle"],
    repoUrl: `${GH}/inicinvest-simulacao`,
    image: {
      src: inicinvestImg,
      alt: { pt: "Tela de simulação do InicInvest com campos de valor, prazo e tipo de investimento e um gráfico de crescimento", en: "InicInvest simulation screen with amount, term and investment type fields and a growth chart" },
    },
  },
  {
    id: "dashboard-porsche",
    name: "Dashboard Porsche",
    description: {
      pt: "Painel de vendas interativo feito com HTML, CSS e JavaScript puro, sem biblioteca de gráficos.",
      en: "Interactive sales dashboard built with plain HTML, CSS and JavaScript, no chart library.",
    },
    status: { pt: "Bootcamp DIO", en: "DIO bootcamp" },
    tone: "violet",
    categories: ["frontend", "data-ai"],
    stack: ["HTML", "CSS", "JavaScript"],
    repoUrl: `${GH}/dashboard_porsche_sales`,
    image: {
      src: porscheImg,
      alt: { pt: "Painel de vendas Porsche em tema escuro com filtros, indicadores e gráficos de barras", en: "Dark Porsche sales dashboard with filters, KPIs and bar charts" },
    },
  },
  {
    id: "dashboard-xbox",
    name: "Dashboard Xbox",
    description: {
      pt: "Dashboard em Excel com 4 KPIs e 5 gráficos sobre 500 registros de vendas, com agregações em SUMIF e SUMPRODUCT que se atualizam sozinhas.",
      en: "Excel dashboard with 4 KPIs and 5 charts over 500 sales records, using SUMIF and SUMPRODUCT aggregations that update on their own.",
    },
    status: { pt: "Bootcamp TOTVS · DIO", en: "TOTVS bootcamp · DIO" },
    tone: "violet",
    categories: ["data-ai"],
    stack: ["Excel"],
    repoUrl: `${GH}/xbox-game-pass-dashboard`,
    image: {
      src: xboxImg,
      alt: { pt: "Dashboard de vendas Xbox no Excel com indicadores e gráficos de receita por categoria e por canal", en: "Xbox sales dashboard in Excel with KPIs and revenue charts by category and channel" },
    },
  },
  {
    id: "composio-graph",
    name: "Composio Dependency Graph",
    description: {
      pt: "Lê 1.307 ferramentas da Composio e gera um grafo interativo do que cada uma consome e produz, mostrando quais valores sempre vêm do usuário. Python só com biblioteca padrão.",
      en: "Reads 1,307 Composio tools and builds an interactive graph of what each one consumes and produces, showing which values always come from the user. Python standard library only.",
    },
    status: { pt: "Desafio técnico", en: "Technical challenge" },
    tone: "blue",
    categories: ["data-ai"],
    stack: ["Python", "JSON", "HTML"],
    repoUrl: `${GH}/composio-dependency-graph`,
    image: {
      src: composioImg,
      alt: { pt: "Grafo de dependências com milhares de ligações entre ferramentas e um painel de estatísticas", en: "Dependency graph with thousands of links between tools and a statistics panel" },
    },
  },
  {
    id: "link-shortener",
    name: "LinkShortener",
    description: {
      pt: "Encurtador de links em ASP.NET Core 8 com Clean Architecture em 5 projetos: JWT com refresh token, rate limiting, QR Code e geolocalização em BackgroundService.",
      en: "ASP.NET Core 8 link shortener with Clean Architecture across 5 projects: JWT with refresh tokens, rate limiting, QR codes and geolocation in a BackgroundService.",
    },
    status: { pt: "Testes xUnit e CI", en: "xUnit tests and CI" },
    tone: "green",
    categories: ["fullstack"],
    stack: [".NET 8", "EF Core", "SQL Server", "JWT", "xUnit"],
    repoUrl: `${GH}/Encurtador_links_com_analytics`,
    image: {
      src: linkshortenerImg,
      alt: { pt: "Documentação Swagger da API do LinkShortener com as rotas de autenticação, dashboard e links", en: "Swagger docs for the LinkShortener API with auth, dashboard and link routes" },
    },
  },
  {
    id: "textract-ocr",
    name: "OCR Textract",
    description: {
      pt: "Baseline de OCR com Tesseract, medido por CER e WER em comparação com o texto original. O Textract ficou como implementação de referência não executada, por falta de conta AWS.",
      en: "Tesseract OCR baseline, measured by CER and WER against the original text. Textract was left as a reference implementation that was never run, since I had no AWS account.",
    },
    status: { pt: "Bootcamp Nexa · DIO", en: "Nexa bootcamp · DIO" },
    tone: "violet",
    categories: ["data-ai", "cloud"],
    stack: ["Python", "Tesseract", "Amazon Textract"],
    repoUrl: `${GH}/textract-ocr-analise-imagens`,
    image: {
      src: textractImg,
      alt: { pt: "Anotação manuscrita fotografada com baixa qualidade, usada como caso difícil no teste de OCR", en: "Low-quality photo of a handwritten note, used as the hard case in the OCR test" },
    },
  },
  {
    id: "wiki-aws",
    name: "Wiki Corporativa na AWS",
    description: {
      pt: "Arquitetura RAG serverless para transformar PDFs, imagens escaneadas e CSV em uma base consultável em linguagem natural. É uma proposta técnica, sem implementação.",
      en: "Serverless RAG architecture to turn PDFs, scanned images and CSV into a knowledge base you can query in natural language. A technical proposal, not implemented.",
    },
    status: { pt: "Proposta · Nublify DIO", en: "Proposal · Nublify DIO" },
    tone: "amber",
    categories: ["cloud", "data-ai"],
    stack: ["S3", "Textract", "Bedrock", "Step Functions"],
    repoUrl: `${GH}/laboratorio-wiki-aws`,
    image: {
      src: wikiAwsImg,
      alt: { pt: "Diagrama da arquitetura RAG proposta na AWS, do upload dos documentos até a consulta", en: "Diagram of the proposed AWS RAG architecture, from document upload to querying" },
    },
  },
  {
    id: "aws-custos",
    name: "AWS Redução de Custos",
    description: {
      pt: "Relatório que propõe três serviços AWS para reduzir os custos de uma empresa fictícia: EC2 Auto Scaling, S3 Intelligent-Tiering e Cost Explorer com Budgets.",
      en: "Report proposing three AWS services to cut costs for a fictional company: EC2 Auto Scaling, S3 Intelligent-Tiering and Cost Explorer with Budgets.",
    },
    status: { pt: "Relatório · DIO", en: "Report · DIO" },
    tone: "violet",
    categories: ["cloud"],
    stack: ["AWS", "FinOps"],
    repoUrl: `${GH}/aws-reducao-custos-dio`,
    image: {
      src: awsCustosImg,
      alt: { pt: "Diagrama de arquitetura AWS em três camadas com Route 53, CloudFront, Auto Scaling e S3", en: "Three-tier AWS architecture diagram with Route 53, CloudFront, Auto Scaling and S3" },
    },
  },
  {
    id: "api-estados-cidades",
    name: "API Estados e Cidades",
    description: {
      pt: "CRUD de estados e cidades em Node.js e TypeScript, com Prisma, PostgreSQL em Docker, validação com Zod e soft delete para preservar histórico.",
      en: "States and cities CRUD in Node.js and TypeScript, with Prisma, PostgreSQL in Docker, Zod validation and soft delete to keep history.",
    },
    status: { pt: "Desafio técnico", en: "Technical challenge" },
    tone: "blue",
    categories: ["fullstack"],
    stack: ["Node.js", "Express 5", "TypeScript", "Prisma", "PostgreSQL"],
    repoUrl: `${GH}/API-REST-para-gerenciamento-de-Estados-e-Cidades-`,
  },
  {
    id: "santander-etl",
    name: "Santander Dev Week ETL",
    description: {
      pt: "Pipeline ETL em Python que classifica clientes por perfil de investidor e gera mensagens personalizadas com IA (Groq), com fallback quando a IA não responde.",
      en: "Python ETL pipeline that classifies customers by investor profile and writes personalized messages with AI (Groq), with a fallback when the AI doesn't respond.",
    },
    status: { pt: "Bootcamp DIO", en: "DIO bootcamp" },
    tone: "violet",
    categories: ["data-ai"],
    stack: ["Python", "pandas", "Groq"],
    repoUrl: `${GH}/santander-dev-week-2023-etl`,
  },
  {
    id: "delivery-assistant",
    name: "Delivery Assistant",
    description: {
      pt: "Fluxo de pedidos com Step Functions, Lambda e Bedrock, infra em CDK e IAM de privilégio mínimo. O CDK sintetiza e os testes locais passam; o deploy na AWS não foi executado.",
      en: "Order flow with Step Functions, Lambda and Bedrock, CDK infrastructure and least-privilege IAM. The CDK app synthesizes and local tests pass; the AWS deploy was never run.",
    },
    status: { pt: "Desafio DIO · sem deploy", en: "DIO challenge · not deployed" },
    tone: "amber",
    categories: ["cloud", "data-ai"],
    stack: ["AWS CDK", "Step Functions", "Lambda", "Bedrock", "pytest"],
    repoUrl: `${GH}/delivery_assistant`,
  },
  {
    id: "jovi",
    name: "Challenge Jovi",
    description: {
      pt: "Projeto completo do Challenge Jovi na FIAP, com modelagem de dados em Oracle. Recebeu nota máxima.",
      en: "Full project for FIAP's Jovi Challenge, with Oracle data modeling. It received the top grade.",
    },
    status: { pt: "Nota máxima · FIAP", en: "Top grade · FIAP" },
    tone: "green",
    categories: ["academic"],
    stack: ["Oracle"],
  },
  {
    id: "miniguia-notebooklm",
    name: "Miniguia de Investimentos",
    description: {
      pt: "Caderno de estudos sobre fundamentos de investimento montado no NotebookLM, com curadoria de fontes oficiais (BCB, CVM) e teste de prompts.",
      en: "Study notebook on investing fundamentals built in NotebookLM, with curated official sources (Brazil's central bank and securities regulator) and prompt testing.",
    },
    status: { pt: "Desafio DIO", en: "DIO challenge" },
    tone: "violet",
    categories: ["academic", "data-ai"],
    stack: ["NotebookLM"],
    repoUrl: `${GH}/miniguia-estudos-notebooklm`,
  },
];
