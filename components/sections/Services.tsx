"use client";

import Reveal from "@/components/Reveal";
import { useLocale } from "@/lib/i18n";

export default function Services() {
  const { t } = useLocale();

  return (
    <section id="services" className="section relative">
      <div className="shell">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">{t.services.eyebrow}</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display mt-5 text-4xl text-starlight sm:text-5xl">
              {t.services.title}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-lg text-haze">{t.services.lead}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {t.services.items.map((item, i) => {
            const featured = i === 2;
            return (
              <Reveal key={item.n} delay={i * 110}>
                <article
                  className={`group relative flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                    featured
                      ? "glass-strong border-aura/30"
                      : "glass hover:border-aura/30"
                  }`}
                >
                  {featured && (
                    <span className="absolute right-6 top-7 rounded-full bg-aura/15 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-aura-bright">
                      ★
                    </span>
                  )}
                  <span className="font-mono text-sm text-aura-bright/70">
                    {item.n}
                  </span>
                  <h3 className="display mt-5 text-2xl text-starlight">
                    {item.title}
                  </h3>
                  <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-haze">
                    {item.body}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {item.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-3 text-sm text-starlight/85"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-aura/15 text-[0.7rem] text-aura-bright">
                          ✓
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex items-center justify-between border-t border-line pt-5">
                    <span className="font-mono text-xs uppercase tracking-wider text-aura-bright">
                      {item.price}
                    </span>
                    <a
                      href="#contact"
                      className="text-sm text-haze transition-colors group-hover:text-starlight"
                      aria-label={item.title}
                    >
                      →
                    </a>
                  </div>

                  <div
                    className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      boxShadow: "0 30px 80px -30px rgba(139,92,255,0.5)",
                    }}
                    aria-hidden
                  />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
