import { useLanguage } from "../i18n/LanguageContext";
import { ui } from "../i18n/strings";
import { principles, type Principle } from "../data/principles";
import { Section } from "./ui/Section";
import { Database, FileText, Shield, Target } from "./ui/Icons";

const icons: Record<Principle["icon"], typeof Target> = {
  target: Target,
  database: Database,
  shield: Shield,
  doc: FileText,
};

/** Cartões como fichas de caderno de laboratório: margem vermelha e etapa escrita à mão. */
export function Principles() {
  const { t } = useLanguage();

  return (
    <Section id="principles" title={t(ui.principles.title)} lead={t(ui.principles.lead)}>
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.icon} className="card relative flex flex-col overflow-hidden p-6 pl-8">
              <span className="absolute inset-y-0 left-4 w-px bg-accent/50" aria-hidden="true" />
              <div className="flex items-center justify-between gap-3">
                <span className="font-hand text-[26px] leading-none text-accent-ink">{t(item.step)}</span>
                <Icon width={20} height={20} className="shrink-0 text-ink/70" />
              </div>
              <h3 className="mt-4 text-[18px] font-bold leading-snug tracking-tight">{t(item.title)}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{t(item.text)}</p>
              <p className="mt-5 border-t border-rule pt-3 font-mono text-[12px] text-faint">
                <span className="text-accent-ink">→</span> {item.evidence}
              </p>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
