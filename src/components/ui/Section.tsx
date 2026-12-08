import type { ReactNode } from "react";
import { useReveal } from "../../hooks/useReveal";

type SectionProps = {
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
};

/** Seção padrão: título grande, texto de apoio e conteúdo com revelação ao rolar. */
export function Section({ id, title, lead, children, className = "" }: SectionProps) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <div ref={ref} className="mx-auto max-w-6xl">
        <header className="mb-12 max-w-2xl">
          <h2 id={`${id}-title`} className="text-[clamp(2rem,4.5vw,3.1rem)] font-bold leading-[1.05] tracking-[-0.03em] text-balance">
            {title}
          </h2>
          {lead && <p className="mt-4 text-[17px] leading-relaxed text-muted">{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
