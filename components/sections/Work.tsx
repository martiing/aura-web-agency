"use client";

import Reveal from "@/components/Reveal";
import { AuraMark } from "@/components/LogoMark";
import { useLocale } from "@/lib/i18n";

export default function Work() {
  const { t } = useLocale();

  return (
    <section id="work" className="section relative">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <span className="eyebrow">{t.work.eyebrow}</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display mt-5 text-4xl text-starlight sm:text-5xl">
                {t.work.title}
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 max-w-lg text-lg text-haze">{t.work.body}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {t.work.slots.map((slot, i) => (
            <Reveal key={slot} delay={i * 110}>
              <div className="group relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-3xl border border-line bg-nebula/30">
                {/* ghost grid texture */}
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(196,177,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(196,177,255,0.05) 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                  aria-hidden
                />
                <div
                  className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(139,92,255,0.22), transparent 70%)",
                  }}
                  aria-hidden
                />
                <div className="relative z-10 flex flex-col items-center gap-5 transition-transform duration-500 group-hover:-translate-y-1">
                  <AuraMark
                    size={56}
                    className="opacity-50 transition-opacity duration-500 group-hover:opacity-90"
                  />
                  <span className="rounded-full border border-line px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-widest text-aura-bright">
                    {t.work.placeholder}
                  </span>
                </div>
                <span className="absolute bottom-5 left-6 font-mono text-xs text-haze/60">
                  {slot}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
