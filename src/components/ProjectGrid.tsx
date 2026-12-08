import { useMemo, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { ui } from "../i18n/strings";
import { categoryLabels, projects, type Category } from "../data/projects";
import { Section } from "./ui/Section";
import { StatusBadge } from "./ui/StatusBadge";
import { ArrowUpRight } from "./ui/Icons";

type Filter = Category | "all";
const FILTERS: Filter[] = ["all", "frontend", "fullstack", "data-ai", "cloud", "academic"];

export function ProjectGrid() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");

  // Contagem calculada uma vez por render da lista, usada nos botões de filtro.
  const counts = useMemo(() => {
    const result: Record<Filter, number> = { all: projects.length, frontend: 0, fullstack: 0, "data-ai": 0, cloud: 0, academic: 0 };
    for (const p of projects) for (const c of p.categories) result[c] += 1;
    return result;
  }, []);

  const visible = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <Section id="more" title={t(ui.projects.moreTitle)} lead={t(ui.projects.moreLead)} className="pt-4 md:pt-8">
      <div role="group" aria-label={t(ui.projects.filterLabel)} className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-[14px] transition-colors ${
              filter === f
                ? "border-ink bg-ink text-paper"
                : "border-rule bg-card text-muted hover:border-ink/40 hover:text-ink"
            }`}
          >
            {t(categoryLabels[f])}
            <span className="font-mono text-[12px] opacity-70">{counts[f]}</span>
          </button>
        ))}
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => {
          const body = (
            <>
              {p.image && (
                <div className="-mx-6 -mt-6 mb-5 overflow-hidden rounded-t-2xl border-b border-rule bg-paper">
                  <img
                    src={p.image.src}
                    alt={t(p.image.alt)}
                    width={720}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[19px] font-bold leading-snug tracking-tight">{p.name}</h3>
                {p.repoUrl && (
                  <ArrowUpRight className="mt-1 shrink-0 text-faint transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink" />
                )}
              </div>
              <div className="mt-3">
                <StatusBadge tone={p.tone}>{t(p.status)}</StatusBadge>
              </div>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted">{t(p.description)}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
              {!p.repoUrl && <p className="mt-4 text-[13px] text-faint">{t(ui.projects.noLink)}</p>}
            </>
          );

          return (
            <li key={p.id} className="flex">
              {p.repoUrl ? (
                <a
                  href={p.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card group flex w-full flex-col overflow-hidden p-6 transition hover:-translate-y-0.5 hover:border-ink/30"
                >
                  {body}
                </a>
              ) : (
                <div className="card group flex w-full flex-col overflow-hidden p-6">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
