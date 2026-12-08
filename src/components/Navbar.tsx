import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { ui } from "../i18n/strings";
import { LANGS } from "../i18n/types";
import { Close, Logo, Menu } from "./ui/Icons";

const links = [
  { href: "#story", label: ui.nav.story },
  { href: "#principles", label: ui.nav.principles },
  { href: "#stack", label: ui.nav.stack },
  { href: "#projects", label: ui.nav.projects },
  { href: "#contact", label: ui.nav.contact },
];

function LangSwitch() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div role="group" aria-label={t(ui.nav.langLabel)} className="flex rounded-full border border-rule bg-card p-0.5 font-mono text-[12px]">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`min-h-8 rounded-full px-2.5 uppercase transition-colors ${
            lang === code ? "bg-ink text-paper" : "text-muted hover:text-ink"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu mobile com Esc.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "border-rule bg-paper/85 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-mono text-[14px] font-medium tracking-tight">
          <Logo />
          <span>
            raphael<span className="text-accent-ink">.</span>herkmann
          </span>
        </a>

        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="rounded-md px-3 py-2 text-[14px] text-muted transition-colors hover:text-ink">
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2.5 lg:ml-4">
          <span className="hidden items-center gap-2 rounded-full border border-rule bg-card px-3 py-1.5 text-[12px] text-muted xl:inline-flex">
            <span className="size-1.5 rounded-full bg-ok" />
            {t(ui.nav.available)}
          </span>
          <LangSwitch />
          <a
            href="#contact"
            className="hidden rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-paper transition hover:bg-accent hover:text-ink sm:inline-flex"
          >
            {t(ui.nav.cta)}
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg border border-rule bg-card text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t(open ? ui.nav.close : ui.nav.menu)}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-rule px-5 pb-5 pt-2 lg:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-rule/70 text-[17px] text-ink"
              >
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
