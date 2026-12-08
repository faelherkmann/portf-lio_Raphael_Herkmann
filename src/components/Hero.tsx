import { useLanguage } from "../i18n/LanguageContext";
import { ui } from "../i18n/strings";
import { profile } from "../data/profile";
import { ArrowRight, MapPin } from "./ui/Icons";
import { CodeView, Window } from "./ui/Window";
import { Whiteboard } from "./Whiteboard";
import type { Localized } from "../i18n/types";

// O "MyStory.tsx" vira um objeto com dados reais, nos dois idiomas.
const storyCode: Localized = {
  pt: `const raphael = {
  base: "Mauá, SP",
  curso: "ADS · FIAP (2027)",
  origem: "Design de Animação",
  stack: ["React", "TypeScript", "Tailwind", "C#"],
  busca: "estágio em front-end",
};`,
  en: `const raphael = {
  base: "Mauá, SP · Brazil",
  degree: "Systems Dev · FIAP (2027)",
  origin: "Animation Design",
  stack: ["React", "TypeScript", "Tailwind", "C#"],
  seeking: "front-end internship",
};`,
};

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative px-5 pb-16 pt-28 sm:px-8 md:pb-24 md:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1.08fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-rule bg-card px-3 py-1.5 text-[13px] text-muted">
            <MapPin width={14} height={14} className="text-accent-ink" />
            {profile.location} · {t(ui.nav.availableFront)}
          </p>

          <h1 className="text-[clamp(2.4rem,5.6vw,4rem)] font-bold leading-[1.03] tracking-[-0.035em] text-balance">
            {t(ui.hero.titleStart)}
            <span className="relative inline-block whitespace-nowrap text-accent-ink">
              {t(ui.hero.titleAccent)}
              {/* risco de marcador sob a palavra, desenhado à mão */}
              <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-2 left-0 h-3 w-full">
                <path d="M3 9 C 48 3, 118 2, 197 7" stroke="#e4572e" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-muted">{t(ui.hero.lead)}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-ink shadow-[0_10px_24px_-12px] shadow-accent transition hover:bg-ink hover:text-paper"
            >
              {t(ui.hero.ctaProjects)}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center rounded-full border border-ink/25 bg-card px-6 font-medium text-ink transition hover:border-ink"
            >
              {t(ui.hero.ctaContact)}
            </a>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-rule pt-6">
            {ui.hero.facts.map((fact) => (
              <div key={fact.value.pt}>
                <dt className="sr-only">{t(fact.label)}</dt>
                <dd className="text-[clamp(1.1rem,2.2vw,1.45rem)] font-bold tracking-tight text-ink">{t(fact.value)}</dd>
                <dd className="mt-1 text-[13px] leading-snug text-faint">{t(fact.label)}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Quadro branco com a janela de código "presa" na borda de baixo. */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="lg:-rotate-1">
            <Whiteboard />
          </div>
          <div className="relative z-10 -mt-8 ml-auto w-[92%] sm:w-[78%] lg:rotate-1" aria-hidden="true">
            <Window title="MyStory.tsx">
              <CodeView code={t(storyCode)} />
            </Window>
          </div>
        </div>
      </div>
    </section>
  );
}
