"use client";

import Reveal from "@/components/Reveal";
import { useLocale } from "@/lib/i18n";

export default function Process() {
  const { t } = useLocale();

  return (
    <section id="process" className="section relative">
      <div className="shell">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">{t.process.eyebrow}</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display mt-5 text-4xl text-starlight sm:text-5xl">
              {t.process.title}
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-16">
          {/* connecting line (desktop) */}
          <div
            className="absolute left-0 right-0 top-6 hidden h-px md:block"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(196,177,255,0.25) 12%, rgba(196,177,255,0.25) 88%, transparent)",
            }}
            aria-hidden
          />
          <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
            {t.process.steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 110}>
                <li className="relative">
                  <div className="mb-6 flex items-center gap-4 md:block">
                    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-aura/40 bg-ink font-mono text-sm text-aura-bright shadow-[0_0_24px_rgba(139,92,255,0.35)]">
                      {step.n}
                    </span>
                  </div>
                  <h3 className="display text-xl text-starlight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-haze">
                    {step.body}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
