import { useLanguage } from "../i18n/LanguageContext";
import { ui } from "../i18n/strings";
import { profile } from "../data/profile";
import { GitHub, LinkedIn, Logo } from "./ui/Icons";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const iconLink =
    "grid size-11 place-items-center rounded-full border border-rule bg-card text-muted transition hover:text-accent-ink";

  return (
    <footer className="border-t border-rule px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <div>
            <p className="text-[14px] font-semibold">© {year} {profile.name}</p>
            <p className="text-[13px] text-faint">{t(ui.footer.built)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
            <GitHub />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}>
            <LinkedIn />
          </a>
          <a href="#top" className="ml-2 text-[13px] text-faint transition hover:text-ink">
            {t(ui.footer.top)} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
