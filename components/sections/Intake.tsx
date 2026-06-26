"use client";

import Reveal from "@/components/Reveal";
import { useLocale } from "@/lib/i18n";

export default function Intake() {
  const { t } = useLocale();

  const pick = (label: string) => {
    try {
      window.localStorage.setItem("aura-intake", label);
    } catch {}
    window.dispatchEvent(new CustomEvent("aura-intake", { detail: label }));
  };

  return (
    <section className="section">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] glass-strong px-6 py-14 text-center sm:px-12 md:py-20">
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/3 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(139,92,255,0.3), transparent 70%)",
              }}
              aria-hidden
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="eyebrow">{t.intake.eyebrow}</span>
              <h2 className="display mx-auto mt-5 max-w-xl text-3xl text-starlight sm:text-4xl">
                {t.intake.title}
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-haze">{t.intake.body}</p>

              <div className="mt-9 flex flex-wrap justify-center gap-3">
                {t.intake.options.map((opt) => (
                  <a
                    key={opt}
                    href="#contact"
                    onClick={() => pick(opt)}
                    className="rounded-full border border-line bg-white/[0.02] px-5 py-2.5 text-sm text-starlight transition-all hover:-translate-y-0.5 hover:border-aura/50 hover:bg-aura/10"
                  >
                    {opt}
                  </a>
                ))}
              </div>

              <a
                href="#contact"
                onClick={() => pick(t.intake.options[3])}
                className="btn btn-primary mt-10"
              >
                {t.intake.cta}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
