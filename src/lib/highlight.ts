export type TokenType = "comment" | "string" | "keyword" | "number" | "plain";
export type Token = { text: string; type: TokenType };

const KEYWORDS = new Set([
  "if", "else", "throw", "new", "return", "const", "let", "var", "typeof",
  "null", "true", "false", "function", "async", "await", "public", "var",
]);

// Um único regex varre o código em ordem: comentário, string, palavra, número.
// O resultado vira tokens (texto puro), renderizados como <span> pelo React,
// então não existe innerHTML nem risco de injeção de HTML.
const PATTERN = /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|([A-Za-z_]\w*)|(\d+(?:\.\d+)?)/g;

export function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;

  for (const match of code.matchAll(PATTERN)) {
    const index = match.index ?? 0;
    if (index > last) tokens.push({ text: code.slice(last, index), type: "plain" });

    const [full, comment, str, word, num] = match;
    if (comment) tokens.push({ text: full, type: "comment" });
    else if (str) tokens.push({ text: full, type: "string" });
    else if (word) tokens.push({ text: full, type: KEYWORDS.has(word) ? "keyword" : "plain" });
    else if (num) tokens.push({ text: full, type: "number" });

    last = index + full.length;
  }

  if (last < code.length) tokens.push({ text: code.slice(last), type: "plain" });
  return tokens;
}
