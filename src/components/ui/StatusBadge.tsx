import type { Tone } from "../../data/projects";

const toneStyles: Record<Tone, string> = {
  green: "border-ok/35 bg-ok/10 text-ok",
  blue: "border-blue/35 bg-blue/10 text-blue",
  violet: "border-violet/35 bg-violet/10 text-violet",
  amber: "border-warn/40 bg-star/30 text-warn",
};

/** Selo de status do projeto. A cor carrega significado, mas o texto sempre diz o status por escrito. */
export function StatusBadge({ tone, children }: { tone: Tone; children: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[12px] font-semibold ${toneStyles[tone]}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}
