"use client";

import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import { useLocale, CONTACT } from "@/lib/i18n";

export default function Contact() {
  const { t } = useLocale();
  const [form, setForm] = useState({
    name: "",
    business: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const apply = (label: string) =>
      setForm((f) =>
        f.message ? f : { ...f, message: `${t.contact.prefill}: ${label}` }
      );
    try {
      const saved = window.localStorage.getItem("aura-intake");
      if (saved) apply(saved);
    } catch {}
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as string;
      setForm((f) => ({ ...f, message: `${t.contact.prefill}: ${detail}` }));
    };
    window.addEventListener("aura-intake", handler);
    return () => window.removeEventListener("aura-intake", handler);
  }, [t.contact.prefill]);

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `New inquiry — ${form.name || form.business || "AURA"}`
    );
    const body = encodeURIComponent(
      [
        `${t.contact.form.name}: ${form.name}`,
        `${t.contact.form.business}: ${form.business}`,
        `${t.contact.form.email}: ${form.email}`,
        "",
        form.message,
      ].join("\n")
    );
    setSent(true);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const details = [
    {
      label: t.contact.emailLabel,
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
    {
      label: t.contact.phoneLabel,
      value: CONTACT.phones[0],
      href: `tel:${CONTACT.phonesRaw[0]}`,
    },
    {
      label: t.contact.phoneLabel,
      value: CONTACT.phones[1],
      href: `tel:${CONTACT.phonesRaw[1]}`,
    },
    {
      label: t.contact.instagramLabel,
      value: `@${CONTACT.instagram}`,
      href: CONTACT.instagramUrl,
    },
  ];

  return (
    <section id="contact" className="section relative">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal>
            <div>
              <span className="eyebrow">{t.contact.eyebrow}</span>
              <h2 className="display mt-5 text-4xl text-starlight sm:text-5xl">
                {t.contact.title}
              </h2>
              <p className="mt-5 max-w-md text-lg text-haze">
                {t.contact.body}
              </p>

              <div className="mt-10">
                <p className="font-mono text-xs uppercase tracking-widest text-aura-bright">
                  {t.contact.directTitle}
                </p>
                <ul className="mt-5 space-y-3">
                  {details.map((d) => (
                    <li key={d.label + d.value}>
                      <a
                        href={d.href}
                        target={d.href.startsWith("http") ? "_blank" : undefined}
                        rel={d.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="group flex items-baseline gap-4 rounded-xl py-1 transition-colors"
                      >
                        <span className="w-20 shrink-0 font-mono text-xs uppercase tracking-wider text-haze">
                          {d.label}
                        </span>
                        <span className="text-starlight transition-colors group-hover:text-aura-bright">
                          {d.value}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass-strong rounded-3xl p-6 sm:p-8">
              {sent ? (
                <div className="flex min-h-[20rem] flex-col items-center justify-center text-center">
                  <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-aura/15 text-2xl text-aura-bright">
                    ✓
                  </span>
                  <p className="display text-xl text-starlight">
                    {t.contact.form.sent}
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      className="field"
                      placeholder={t.contact.form.name}
                      value={form.name}
                      onChange={set("name")}
                      aria-label={t.contact.form.name}
                    />
                    <input
                      className="field"
                      placeholder={t.contact.form.business}
                      value={form.business}
                      onChange={set("business")}
                      aria-label={t.contact.form.business}
                    />
                  </div>
                  <input
                    type="email"
                    required
                    className="field"
                    placeholder={t.contact.form.email}
                    value={form.email}
                    onChange={set("email")}
                    aria-label={t.contact.form.email}
                  />
                  <textarea
                    required
                    rows={5}
                    className="field resize-none"
                    placeholder={t.contact.form.message}
                    value={form.message}
                    onChange={set("message")}
                    aria-label={t.contact.form.message}
                  />
                  <button type="submit" className="btn btn-primary mt-1 w-full">
                    {t.contact.form.submit}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
