import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { ui } from "../i18n/strings";
import { profile } from "../data/profile";
import { useReveal } from "../hooks/useReveal";
import { Check, Copy, Download, GitHub, LinkedIn, Mail, MapPin } from "./ui/Icons";

type CopyState = "idle" | "copied" | "failed";

/**
 * Sem formulário de propósito: um form precisaria de backend (ou serviço de terceiros)
 * e abriria espaço para spam. Links diretos resolvem o objetivo sem coletar dados.
 */
export function Contact() {
  const { t } = useLanguage();
  const ref = useReveal<HTMLDivElement>();
  const [copy, setCopy] = useState<CopyState>("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
    window.setTimeout(() => setCopy("idle"), 2500);
  }

  const linkClass =
    "inline-flex min-h-12 items-center gap-2.5 rounded-full border border-on-space/30 px-5 font-medium text-on-space transition hover:border-accent-glow hover:text-accent-glow";

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-5 py-20 sm:px-8 md:py-28">
      <div ref={ref} className="starfield relative mx-auto max-w-5xl overflow-hidden rounded-3xl px-8 py-14 text-center sm:px-14 sm:py-20">
        {/* planeta com anel no canto, só decoração */}
        <svg viewBox="0 0 200 200" aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 w-56 opacity-90 sm:w-72">
          <circle cx="100" cy="100" r="52" fill="#e4572e" />
          <circle cx="84" cy="84" r="52" fill="#ff7a4d" opacity=".35" />
          <ellipse cx="100" cy="100" rx="92" ry="22" fill="none" stroke="#f3ead6" strokeWidth="3" opacity=".7" transform="rotate(-22 100 100)" />
        </svg>

        <h2 id="contact-title" className="relative text-[clamp(2.25rem,5vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.035em] text-on-space">
          {t(ui.contact.title)}
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-on-space-muted">{t(ui.contact.lead)}</p>

        <div className="relative mt-9 flex flex-wrap justify-center gap-3">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-5 font-semibold text-ink transition hover:bg-paper">
            <LinkedIn /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <GitHub /> GitHub
          </a>
          {profile.cvUrl && (
            <a href={profile.cvUrl} download className={linkClass}>
              <Download /> {t(ui.contact.cv)}
            </a>
          )}
        </div>

        {profile.email && (
          <div className="relative mx-auto mt-6 flex max-w-md flex-wrap items-center justify-center gap-3 rounded-2xl border border-on-space/20 bg-space-2/80 p-3">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 px-2 font-mono text-[14px] text-on-space">
              <Mail className="text-accent-glow" /> {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-paper px-4 text-[13px] font-semibold text-ink transition hover:bg-accent"
            >
              {copy === "copied" ? <Check width={16} height={16} /> : <Copy width={16} height={16} />}
              {t(copy === "copied" ? ui.contact.copied : ui.contact.copy)}
            </button>
            <p role="status" aria-live="polite" className="w-full text-[13px] text-star empty:hidden">
              {copy === "failed" ? t(ui.contact.copyFail) : ""}
            </p>
          </div>
        )}

        <p className="relative mt-8 inline-flex items-center gap-2 text-[14px] text-on-space-muted">
          <MapPin width={15} height={15} /> {profile.location}
        </p>
      </div>
    </section>
  );
}
