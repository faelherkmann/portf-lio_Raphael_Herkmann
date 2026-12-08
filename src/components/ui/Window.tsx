import type { ReactNode } from "react";
import { tokenize, type TokenType } from "../../lib/highlight";
import { useLanguage } from "../../i18n/LanguageContext";
import type { TerminalLine, Tone } from "../../data/projects";

/** Moldura de janela escura (três bolinhas + nome do arquivo): a "tela" sobre o papel creme. */
export function Window({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-space-2 bg-space text-on-space shadow-[0_24px_50px_-24px] shadow-space/60 ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/10 bg-space-2 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate font-mono text-[12px] text-on-space-muted">{title}</span>
      </div>
      {children}
    </div>
  );
}

const tokenClass: Record<TokenType, string> = {
  comment: "text-on-space-muted italic",
  string: "text-[#a6e3b8]",
  keyword: "text-[#9db4ff]",
  number: "text-star",
  plain: "",
};

/** Bloco de código com numeração de linhas e realce de sintaxe simples. */
export function CodeView({ code }: { code: string }) {
  const lines = code.split("\n");
  return (
    <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-6 text-on-space [font-variant-ligatures:none]">
      <code>
        {lines.map((line, i) => (
          <span key={i} className="block whitespace-pre">
            <span className="mr-4 inline-block w-5 select-none text-right text-on-space-muted/60">{i + 1}</span>
            {tokenize(line).map((tok, j) => (
              <span key={j} className={tokenClass[tok.type]}>
                {tok.text}
              </span>
            ))}
          </span>
        ))}
      </code>
    </pre>
  );
}

const lineClass: Record<TerminalLine["type"], string> = {
  cmd: "text-on-space",
  out: "text-on-space-muted",
  ok: "text-[#7ee2a8]",
  warn: "text-star",
};

export function TerminalView({ lines }: { lines: TerminalLine[] }) {
  const { t } = useLanguage();
  return (
    <div className="space-y-1.5 p-4 font-mono text-[12.5px] leading-relaxed">
      {lines.map((line, i) => (
        <p key={i} className={lineClass[line.type]}>
          {line.type === "cmd" && <span className="mr-2 text-accent-glow">$</span>}
          {t(line.text)}
        </p>
      ))}
      <p className="text-accent-glow">
        $ <span className="inline-block h-3.5 w-2 translate-y-0.5 animate-blink bg-accent-glow" />
      </p>
    </div>
  );
}

/** Pontos de status dentro das janelas escuras (cores claras para contrastar com o fundo). */
export const toneDot: Record<Tone, string> = {
  green: "bg-[#7ee2a8]",
  blue: "bg-[#9db4ff]",
  violet: "bg-[#c4b2ff]",
  amber: "bg-star",
};
