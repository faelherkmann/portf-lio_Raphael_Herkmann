import { useLanguage } from "../i18n/LanguageContext";
import { ui } from "../i18n/strings";
import { elements, families, type StackFamily } from "../data/stack";
import { Section } from "./ui/Section";

/** Cor de cada família. Todas passam de 4.5:1 sobre o fundo dos cartões. */
const familyColor: Record<StackFamily, string> = {
  frontend: "#2f55d4",
  backend: "#b8401b",
  data: "#1a7049",
  ai: "#6a46c2",
  cloud: "#0e6a83",
  hardware: "#8f5d00",
};

export function Stack() {
  const { t } = useLanguage();
  const order = Object.keys(families) as StackFamily[];

  return (
    <Section id="stack" title={t(ui.stack.title)} lead={t(ui.stack.lead)}>
      <ol className="grid grid-cols-[repeat(auto-fill,minmax(98px,1fr))] gap-2">
        {elements.map((el, i) => {
          const color = familyColor[el.family];
          const name = typeof el.name === "string" ? el.name : t(el.name);
          return (
            <li
              key={el.symbol}
              className="flex aspect-[1/1.08] flex-col rounded-lg border-2 p-2"
              style={{ borderColor: `${color}55`, backgroundColor: `${color}12` }}
              title={`${name} · ${t(families[el.family].title)}`}
            >
              <span className="font-mono text-[11px] text-faint">{i + 1}</span>
              <span className="mt-auto text-[30px] font-bold leading-none tracking-tight" style={{ color }}>
                {el.symbol}
              </span>
              <span className="mt-1.5 line-clamp-2 text-[12px] leading-tight text-ink/85">{name}</span>
            </li>
          );
        })}
      </ol>

      <h3 className="sr-only">{t(ui.stack.legend)}</h3>
      <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {order.map((key) => (
          <li key={key} className="flex gap-3">
            <span className="mt-1 size-3.5 shrink-0 rounded-sm" style={{ backgroundColor: familyColor[key] }} aria-hidden="true" />
            <div className="text-[14px] leading-snug">
              <p className="font-semibold text-ink">{t(families[key].title)}</p>
              <p className="text-faint">
                {t(ui.stack.usedIn)}: {families[key].usedIn.join(", ")}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
