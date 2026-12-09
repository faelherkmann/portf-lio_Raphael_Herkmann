import type { Localized } from "./types";

/** Textos fixos da interface, agrupados por seção. */
export const ui = {
  nav: {
    story: { pt: "História", en: "Story" },
    principles: { pt: "Método", en: "Method" },
    stack: { pt: "Stack", en: "Stack" },
    projects: { pt: "Projetos", en: "Projects" },
    contact: { pt: "Contato", en: "Contact" },
    cta: { pt: "Fale comigo", en: "Let's talk" },
    available: { pt: "Aberto a estágio", en: "Open to internships" },
    availableFront: { pt: "Aberto a estágio em front-end", en: "Open to front-end internships" },
    langLabel: { pt: "Idioma", en: "Language" },
    menu: { pt: "Abrir menu", en: "Open menu" },
    close: { pt: "Fechar menu", en: "Close menu" },
  },
  hero: {
    titleStart: { pt: "Todo universo começa com um Big Bang. O meu começou ", en: "Every universe begins with a Big Bang. Mine began " },
    titleAccent: { pt: "na animação.", en: "in animation." },
    lead: {
      pt: "Sou estudante de Análise e Desenvolvimento de Sistemas na FIAP e meu foco é front-end: interfaces em React e TypeScript, com o olhar que trouxe do Design de Animação. Também tenho base em back-end e dados, com pós em Ciência de Dados e IA e em Administração de Banco de Dados.",
      en: "I'm a Systems Analysis and Development student at FIAP and my focus is front end: React and TypeScript interfaces, with the eye I brought from Animation Design. I also have a background in back-end development and data, with postgraduate degrees in Data Science & AI and in Database Administration.",
    },
    ctaProjects: { pt: "Ver projetos", en: "See projects" },
    ctaContact: { pt: "Vamos conversar", en: "Get in touch" },
    facts: [
      { value: { pt: "2 pós", en: "2 postgrad" }, label: { pt: "concluídas em 2025", en: "degrees completed in 2025" } },
      { value: { pt: "Nota máxima", en: "Top grade" }, label: { pt: "no Challenge Jovi, FIAP", en: "in FIAP's Jovi Challenge" } },
      { value: { pt: "FIAP Next", en: "FIAP Next" }, label: { pt: "com o Future Makers, 2026", en: "with Future Makers, 2026" } },
    ] satisfies { value: Localized; label: Localized }[],
  },
  story: {
    title: { pt: "Do keyframe ao commit", en: "From keyframe to commit" },
    paragraphs: [
      {
        pt: "Concluí a graduação em Design de Animação em 2023. A animação me ensinou a pensar em quadros, em ritmo e em quem está do outro lado da tela, e foi essa base que usei como ponte para a tecnologia.",
        en: "I graduated in Animation Design in 2023. Animation taught me to think in frames, in rhythm and about the person on the other side of the screen, and I used that foundation as a bridge into tech.",
      },
      {
        pt: "Fiz duas pós-graduações, uma em Ciência de Dados e IA e outra em Administração de Banco de Dados, e hoje curso ADS na FIAP. Enquanto estudava, trabalhei com atendimento e rotinas administrativas, o que me deu prática com pessoas, sistemas de gestão e volume.",
        en: "I completed two postgraduate programs, one in Data Science & AI and one in Database Administration, and I'm now studying Systems Development at FIAP. While studying, I worked in customer service and admin routines, which gave me practice with people, management systems and volume.",
      },
      {
        pt: "Meu foco agora é front-end, onde junto design e código, e sigo estudando UX/UI e dados.",
        en: "My focus now is front end, where design and code meet, and I keep studying UX/UI and data.",
      },
    ] satisfies Localized[],
    continuous: {
      pt: "Aprendizado contínuo: bootcamps na DIO (TOTVS, Santander, Nexa e Nublify), NLW 22 da Rocketseat e a Formação Lógica de Programação da DIO, em andamento.",
      en: "Continuous learning: DIO bootcamps (TOTVS, Santander, Nexa and Nublify), Rocketseat's NLW 22 and DIO's Programming Logic track, in progress.",
    },
  },
  principles: {
    title: { pt: "Meu método científico", en: "My scientific method" },
    lead: {
      pt: "Quatro hábitos que aparecem nos meus repositórios, cada um com o experimento onde foi testado.",
      en: "Four habits you can find in my repositories, each with the experiment where it was tested.",
    },
  },
  stack: {
    title: { pt: "Tabela periódica da minha stack", en: "The periodic table of my stack" },
    lead: {
      pt: "Nível estudante: uso estas tecnologias em projetos acadêmicos, desafios técnicos e projetos pessoais, ainda sem experiência profissional com elas.",
      en: "Student level: I use these technologies in academic work, technical challenges and personal projects, not yet professionally.",
    },
    usedIn: { pt: "Onde usei", en: "Used in" },
    legend: { pt: "Famílias", en: "Groups" },
  },
  projects: {
    title: { pt: "Projetos em destaque", en: "Featured projects" },
    lead: {
      pt: "Cada card mostra o estado real do projeto, sem superposição: funcional, em construção, proposta ou desafio.",
      en: "Each card shows the project's real state, no superposition: working, in progress, proposal or challenge.",
    },
    responsibilities: { pt: "O que fiz", en: "What I did" },
    repo: { pt: "Código no GitHub", en: "Code on GitHub" },
    video: { pt: "Ver vídeo", en: "Watch video" },
    demo: { pt: "Ver app publicado", en: "See live app" },
    privateRepo: { pt: "Repositório privado", en: "Private repository" },
    moreTitle: { pt: "Outros projetos", en: "More projects" },
    moreLead: {
      pt: "Desafios técnicos, bootcamps e trabalhos da faculdade. As imagens são capturas reais de cada projeto.",
      en: "Technical challenges, bootcamps and coursework. Images are real captures of each project.",
    },
    noLink: { pt: "Sem repositório público", en: "No public repository" },
    filterLabel: { pt: "Filtrar projetos", en: "Filter projects" },
  },
  contact: {
    title: { pt: "Vamos conversar", en: "Let's talk" },
    lead: {
      pt: "Busco estágio em front-end e também tenho interesse em vagas full stack. Moro em Mauá e estou aberto a vagas em São Paulo e no ABC.",
      en: "I'm looking for a front-end internship and I'm also open to full stack roles. I live in Mauá, near São Paulo, and I'm open to roles in the São Paulo area.",
    },
    copy: { pt: "Copiar e-mail", en: "Copy email" },
    copied: { pt: "E-mail copiado", en: "Email copied" },
    copyFail: { pt: "Não deu para copiar. Selecione o endereço acima.", en: "Couldn't copy. Select the address above." },
    cv: { pt: "Baixar currículo", en: "Download résumé" },
  },
  hero2: {
    boardLabel: {
      pt: "Quadro branco com a equação estágio igual a foco vezes código ao quadrado, uma linha do tempo de 2023 a 2027 e um sistema solar com React e TypeScript na órbita mais próxima das minhas iniciais, e C#, Python e SQL mais afastados.",
      en: "Whiteboard with the equation internship equals focus times code squared, a timeline from 2023 to 2027 and a solar system with React and TypeScript on the orbit closest to my initials, and C#, Python and SQL further out.",
    },
  },
  game: {
    title: { pt: "Pausa geek", en: "Geek break" },
    lead: {
      pt: "Pedra, papel, tesoura, lagarto, Spock. Melhor de infinitas contra o navegador.",
      en: "Rock, paper, scissors, lizard, Spock. Best of infinity against the browser.",
    },
    you: { pt: "Você", en: "You" },
    browser: { pt: "Navegador", en: "Browser" },
    pick: { pt: "Escolha sua jogada", en: "Pick your move" },
    win: { pt: "Você venceu", en: "You win" },
    lose: { pt: "O navegador venceu", en: "The browser wins" },
    draw: { pt: "Empate. Ninguém sai da órbita.", en: "Draw. Nobody leaves orbit." },
    reset: { pt: "Zerar placar", en: "Reset score" },
  },
  footer: {
    built: { pt: "Feito com React, TypeScript e Vite.", en: "Built with React, TypeScript and Vite." },
    top: { pt: "Voltar ao topo", en: "Back to top" },
  },
} as const;
