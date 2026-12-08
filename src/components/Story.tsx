import { useLanguage } from "../i18n/LanguageContext";
import { ui } from "../i18n/strings";
import { timeline } from "../data/timeline";
import { Section } from "./ui/Section";

export function Story() {
  const { t } = useLanguage();

  return (
    <Section id="story" title={t(ui.story.title)}>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5 text-[17px] leading-relaxed text-muted">
          {ui.story.paragraphs.map((p) => (
            <p key={p.pt}>{t(p)}</p>
          ))}
          <p className="card p-4 text-[15px] text-ink/85">{t(ui.story.continuous)}</p>
        </div>

        {/* Linha do tempo como uma trajetória pontilhada; cada marco é um pequeno planeta. */}
        <ol className="relative space-y-5 pl-9">
          <span className="absolute bottom-4 left-[9px] top-4 border-l-2 border-dashed border-ink/25" aria-hidden="true" />
          {timeline.map((item) => (
            <li key={item.title.pt} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-9 top-6 grid size-5 place-items-center rounded-full border-2 ${
                  item.current ? "border-accent-ink bg-accent" : "border-ink/60 bg-card"
                }`}
              >
                <span className={`h-[3px] w-7 -rotate-[20deg] rounded-full ${item.current ? "bg-ink" : "bg-ink/40"}`} />
              </span>
              <article className="card p-5">
                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="rounded-md bg-ink px-2 py-0.5 font-semibold text-paper">{t(item.period)}</span>
                  <span className="text-faint">{t(item.kind)}</span>
                </div>
                <h3 className="mt-3 text-[18px] font-bold leading-snug tracking-tight">{t(item.title)}</h3>
                <p className="mt-0.5 text-[14px] font-medium text-accent-ink">{item.place}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{t(item.detail)}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
