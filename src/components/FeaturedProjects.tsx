import type { ReactNode } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { ui } from "../i18n/strings";
import { featuredProjects, type FeaturedProject, type Preview } from "../data/projects";
import { useReveal } from "../hooks/useReveal";
import { Section } from "./ui/Section";
import { StatusBadge } from "./ui/StatusBadge";
import { CodeView, TerminalView, Window, toneDot } from "./ui/Window";
import { ArrowUpRight, Check, GitHub, Lock, Play } from "./ui/Icons";

/** Moldura clara de navegador para as capturas de tela, contrastando com as janelas escuras de código. */
function BrowserFrame({ address, children }: { address: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-rule bg-card shadow-[0_24px_50px_-28px] shadow-ink/50">
      <div className="flex items-center gap-3 border-b border-rule bg-paper px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-ink/20" />
          <span className="size-2.5 rounded-full bg-ink/20" />
          <span className="size-2.5 rounded-full bg-ink/20" />
        </span>
        <span className="flex-1 truncate rounded-md border border-rule bg-card px-3 py-1 text-center font-mono text-[12px] text-faint">
          {address}
        </span>
      </div>
      {children}
    </div>
  );
}

/** Moldura de celular (borda escura e alto-falante) para as telas mobile. */
function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-[26px] border-[6px] border-ink bg-ink shadow-[0_20px_40px_-20px] shadow-ink/70">
      <span className="absolute left-1/2 top-1.5 z-10 h-1.5 w-12 -translate-x-1/2 rounded-full bg-ink" aria-hidden="true" />
      <div className="overflow-hidden rounded-[20px]">{children}</div>
    </div>
  );
}

function PreviewPanel({ preview }: { preview: Preview }) {
  const { t } = useLanguage();
  switch (preview.kind) {
    case "terminal":
      return (
        <Window title={preview.title}>
          <TerminalView lines={preview.lines} />
        </Window>
      );
    case "code":
      return (
        <Window title={preview.title}>
          <CodeView code={preview.code} />
        </Window>
      );
    case "screenshot":
      return (
        <figure>
          <BrowserFrame address={preview.address}>
            <img
              src={preview.image.src}
              alt={t(preview.image.alt)}
              width={1100}
              height={687}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </BrowserFrame>
          {preview.code && (
            <div className="relative z-10 mt-3 sm:-mt-14 sm:ml-auto sm:w-[80%]">
              <Window title={preview.code.title}>
                <CodeView code={preview.code.code} />
              </Window>
            </div>
          )}
          <figcaption className="mt-3 text-right text-[13px] text-faint">{t(preview.caption)}</figcaption>
        </figure>
      );
    case "gallery":
      return (
        <figure>
          <BrowserFrame address={preview.main.address}>
            <img
              src={preview.main.image.src}
              alt={t(preview.main.image.alt)}
              width={1100}
              height={619}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </BrowserFrame>
          {/* Celulares sobrepostos à borda de baixo da tela principal. */}
          <div className="relative z-10 -mt-6 flex justify-end gap-3 px-2 sm:-mt-20 sm:gap-4 sm:pr-4">
            {preview.phones.map((phone) => (
              <div key={phone.label.pt} className="w-[44%] sm:w-[30%]">
                <PhoneFrame>
                  <img
                    src={phone.image.src}
                    alt={t(phone.image.alt)}
                    width={400}
                    height={866}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </PhoneFrame>
                <p className="mt-2 text-center text-[12px] text-faint">{t(phone.label)}</p>
              </div>
            ))}
          </div>
          <figcaption className="mt-3 text-right text-[13px] text-faint">{t(preview.caption)}</figcaption>
        </figure>
      );
    case "status":
      return (
        <Window title={preview.title}>
          <ul className="divide-y divide-white/10">
            {preview.rows.map((row) => (
              <li key={row.label.pt} className="flex items-center justify-between gap-4 px-5 py-3.5 text-[14px]">
                <span className="flex items-center gap-2.5 text-on-space">
                  <span className={`size-2 rounded-full ${toneDot[row.tone]}`} />
                  {t(row.label)}
                </span>
                <span className="font-mono text-[13px] text-on-space-muted">{t(row.value)}</span>
              </li>
            ))}
          </ul>
        </Window>
      );
  }
}

function FeaturedCard({ project, index }: { project: FeaturedProject; index: number }) {
  const { t } = useLanguage();
  const ref = useReveal<HTMLElement>();
  const flip = index % 2 === 1;

  return (
    <article
      ref={ref}
      aria-labelledby={`p-${project.id}`}
      className="card relative overflow-hidden p-6 sm:p-8 lg:p-10"
    >
      <div className={`relative grid items-center gap-10 ${flip ? "lg:grid-cols-[1.15fr_1fr] lg:[&>*:first-child]:order-2" : "lg:grid-cols-[1fr_1.15fr]"}`}>
        <div>
          <StatusBadge tone={project.tone}>{t(project.status)}</StatusBadge>
          <h3 id={`p-${project.id}`} className="mt-4 text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold leading-[1.05] tracking-[-0.03em]">
            {project.name}
          </h3>
          <p className="mt-2 text-[17px] font-medium text-blue">{t(project.tagline)}</p>
          <p className="mt-4 text-[16px] leading-relaxed text-muted">{t(project.description)}</p>

          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h.pt} className="flex gap-2.5 text-[15px] leading-snug text-ink/85">
                <Check width={17} height={17} className="mt-0.5 shrink-0 text-accent-ink" />
                {t(h)}
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
            {project.stack.map((s) => (
              <li key={s} className="chip">{s}</li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-[14px] font-medium text-paper transition hover:bg-accent hover:text-ink"
              >
                <GitHub /> {t(ui.projects.repo)} <ArrowUpRight width={15} height={15} />
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-[14px] font-semibold text-ink transition hover:bg-ink hover:text-paper"
              >
                <Play /> {t(ui.projects.video)}
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 bg-card px-5 text-[14px] font-medium text-ink transition hover:border-ink"
              >
                {t(ui.projects.demo)} <ArrowUpRight width={15} height={15} />
              </a>
            )}
            {project.privateRepo && (
              <span className="inline-flex items-center gap-2 text-[13px] text-faint">
                <Lock width={15} height={15} /> {t(ui.projects.privateRepo)}
              </span>
            )}
          </div>
        </div>

        <div className="min-w-0">
          <PreviewPanel preview={project.preview} />
        </div>
      </div>
    </article>
  );
}

export function FeaturedProjects() {
  const { t } = useLanguage();
  return (
    <Section id="projects" title={t(ui.projects.title)} lead={t(ui.projects.lead)}>
      <div className="space-y-8">
        {featuredProjects.map((project, i) => (
          <FeaturedCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}
