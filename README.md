# Portfólio · Raphael Herkmann

**Site:** https://raphael-herkmann.vercel.app

Site pessoal com trajetória, stack e projetos, em português e inglês.
Temática geek de física e universo: papel creme quadriculado, quadro branco com equações, tabela periódica da stack e faixas de céu estrelado. A estrutura de seções veio do [stackbyte.dev](https://stackbyte.dev).

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Vitest · fontes Space Grotesk, JetBrains Mono e Caveat (self-hosted via Fontsource)

## Rodando local

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # testes de conteúdo, realce de sintaxe e do minigame
npm run build      # gera dist/ para deploy
```

## Onde editar o conteúdo

Todo o texto fica em `src/data` e `src/i18n`, separado dos componentes. Para mudar o site quase nunca é preciso abrir um `.tsx`.

| Arquivo | O que tem |
|---|---|
| `src/data/profile.ts` | Nome, links, **e-mail** e currículo (campos vazios somem do site) |
| `src/data/projects.ts` | Projetos em destaque e a grade de outros projetos |
| `src/data/timeline.ts` | Linha do tempo da seção "Do keyframe ao commit" |
| `src/data/stack.ts` | Elementos da tabela periódica (símbolo, nome, família) e onde cada família foi usada |
| `src/data/principles.ts` | Os 4 hábitos de "Meu método científico" |
| `src/i18n/strings.ts` | Textos fixos da interface (menu, títulos, botões) |

Todo texto visível usa o formato `{ pt: "...", en: "..." }`. O teste `src/data/data.test.ts` falha se algum lado ficar vazio, se aparecer travessão ou se um link não for https.

### Pendências

- [ ] `videoUrl` do projeto `future-makers`: link público do vídeo
- [ ] Fotos da antena e do ESP32 do Future Makers (opcional), em `src/assets/projects/`
- [ ] `profile.cvUrl` (opcional): coloque o PDF em `public/` e informe o caminho

## Imagens dos projetos

Ficam em `src/assets/projects/` (WebP) e são importadas em `src/data/projects.ts`, então o Vite gera nomes com hash no build.
Todas são capturas reais: dos repositórios, dos front-ends rodando com dados de exemplo, do protótipo do TON 618, do Figma do DePIN Urbano e do app publicado. Cada imagem tem texto alternativo em PT e EN.

## Estrutura

```
src/
├── components/        # uma seção por arquivo (Hero, Whiteboard, Story, Stack, GeekBreak...)
│   └── ui/            # peças reutilizáveis: Window, CodeView, StatusBadge, Section, Icons
├── data/              # conteúdo (projetos, timeline, stack)
├── hooks/useReveal.ts # animação de entrada com IntersectionObserver
├── i18n/              # contexto de idioma + textos da interface
├── lib/highlight.ts   # realce de sintaxe simples, sem innerHTML
└── lib/rpsls.ts       # regras de pedra, papel, tesoura, lagarto, Spock (função pura + testes)
```

## Decisões

- **Sem formulário de contato.** Um form precisaria de backend ou serviço de terceiros e abriria espaço para spam. Links diretos resolvem sem coletar dados.
- **Realce de sintaxe próprio.** O código vira tokens de texto renderizados pelo React, então não existe `dangerouslySetInnerHTML` nem risco de injeção.
- **Idioma salvo no `localStorage` com `try/catch`.** Se o navegador bloquear storage, o site continua funcionando em português.
- **Acessibilidade.** `lang` do `<html>` acompanha o idioma, botões com `aria-pressed`, foco visível, alvos de toque de 44px e animações desligadas em `prefers-reduced-motion`.
- **Referências geek sem material protegido.** Quadro, planetas e logo são desenhos originais em SVG. Nada de logo, personagem ou fala de série.
- **Headers de segurança** em `vercel.json`: CSP restrita a `'self'`, `nosniff`, `frame-ancestors 'none'`.

## Deploy na Vercel

1. Suba este projeto para um repositório no GitHub (ex.: `faelherkmann/portfolio`).
2. Na Vercel: **Add New → Project → Import** o repositório.
3. A Vercel detecta Vite sozinha (build `npm run build`, saída `dist`). Clique em **Deploy**.

## Prévia em arquivo único

`npm run build:preview` gera `dist-preview/index.html` com JS, CSS e fontes embutidos. Serve para mostrar o site sem servidor; não é o build de produção.
