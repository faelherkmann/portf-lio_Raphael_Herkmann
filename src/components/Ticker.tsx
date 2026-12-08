import { useLanguage } from "../i18n/LanguageContext";
import type { Localized } from "../i18n/types";

const words: Localized[] = [
  { pt: "Código", en: "Code" },
  { pt: "Dados", en: "Data" },
  { pt: "Design", en: "Design" },
  { pt: "Automação", en: "Automation" },
  { pt: "IA", en: "AI" },
  { pt: "Banco de dados", en: "Databases" },
  { pt: "Café", en: "Coffee" },
];

/** Faixa de céu estrelado que rola na horizontal. A lista é duplicada para o loop não ter emenda. */
export function Ticker() {
  const { t } = useLanguage();
  const row = words.map((w) => t(w));

  return (
    <div className="starfield relative overflow-hidden py-6" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {[...row, ...row].map((word, i) => (
              <span key={`${copy}-${i}`} className="flex items-center text-[clamp(1.25rem,2.6vw,2rem)] font-bold tracking-tight text-on-space">
                <span className="px-6">{word}</span>
                <span className="text-star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
