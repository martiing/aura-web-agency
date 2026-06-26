"use client";

import { useEffect, useState } from "react";
import { AuraLogo } from "@/components/LogoMark";
import { useLocale } from "@/lib/i18n";
import { openIntake } from "@/lib/intake";

export default function Nav() {
  const { t, locale, toggle } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#services", label: t.nav.services },
    { href: "#process", label: t.nav.process },
    { href: "#work", label: t.nav.work },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="shell">
        <div
          className={`mt-4 flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 ${
            scrolled ? "glass-strong shadow-[0_8px_40px_rgba(0,0,0,0.45)]" : ""
          }`}
        >
          <a href="#top" aria-label="AURA — home" className="shrink-0">
            <AuraLogo size={34} />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-haze transition-colors hover:text-starlight"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Switch language"
              className="flex items-center gap-1 rounded-full border border-line px-3 py-1.5 font-mono text-xs tracking-wider text-haze transition-colors hover:border-aura/40 hover:text-starlight"
            >
              <span className={locale === "bg" ? "text-aura-bright" : ""}>BG</span>
              <span className="opacity-30">/</span>
              <span className={locale === "en" ? "text-aura-bright" : ""}>EN</span>
            </button>
            <button
              onClick={() => openIntake()}
              className="btn btn-primary hidden px-5 py-2 text-sm sm:inline-flex"
            >
              {t.nav.cta}
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              aria-expanded={open}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-starlight md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 block h-0.5 w-4 bg-current transition-all ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-0.5 w-4 bg-current transition-all ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-0.5 w-4 bg-current transition-all ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {open && (
          <div className="glass-strong mt-2 flex flex-col gap-1 rounded-2xl bg-ink/95 p-3 md:hidden">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base text-starlight transition-colors hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                openIntake();
              }}
              className="btn btn-primary mt-1 w-full"
            >
              {t.nav.cta}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
