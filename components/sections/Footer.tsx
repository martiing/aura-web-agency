"use client";

import { AuraLogo } from "@/components/LogoMark";
import { useLocale, CONTACT } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  const navLinks = [
    { href: "#services", label: t.nav.services },
    { href: "#work", label: t.nav.work },
    { href: "#process", label: t.nav.process },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="relative mt-10 border-t border-line">
      <div className="shell py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <AuraLogo size={40} />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-haze">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-aura-bright">
              {t.footer.nav}
            </p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-haze transition-colors hover:text-starlight"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-aura-bright">
              {t.footer.reach}
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-haze transition-colors hover:text-starlight"
                >
                  {CONTACT.email}
                </a>
              </li>
              {CONTACT.phones.map((p, i) => (
                <li key={p}>
                  <a
                    href={`tel:${CONTACT.phonesRaw[i]}`}
                    className="text-haze transition-colors hover:text-starlight"
                  >
                    {p}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-haze transition-colors hover:text-starlight"
                >
                  @{CONTACT.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-line pt-7 sm:flex-row">
          <p className="font-mono text-xs text-haze/70">
            © {year} AURA Web Agency. {t.footer.rights}
          </p>
          <p className="font-mono text-xs text-haze/70">Bulgaria</p>
        </div>
      </div>
    </footer>
  );
}
