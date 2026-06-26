"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import StaticAura from "@/components/StaticAura";
import { useLocale } from "@/lib/i18n";
import { openIntake } from "@/lib/intake";

const AuraScene = dynamic(() => import("@/components/AuraScene"), {
  ssr: false,
});

export default function Hero() {
  const { t } = useLocale();
  const [use3D, setUse3D] = useState(false);

  useEffect(() => {
    const ok =
      window.matchMedia("(min-width: 768px) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setUse3D(ok);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Ambient aura + 3D scene */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute right-[-20%] top-1/2 h-[130vmin] w-[130vmin] -translate-y-1/2 rounded-full md:right-[-8%]"
          style={{
            background:
              "radial-gradient(circle, rgba(139,92,255,0.22), transparent 60%)",
          }}
        />
        <div className="absolute inset-0 opacity-50 md:left-auto md:right-[-6%] md:w-[62%] md:opacity-100">
          {use3D ? <AuraScene /> : <StaticAura />}
        </div>
        {/* readability veil on small screens */}
        <div className="absolute inset-0 bg-ink/45 md:hidden" />
      </div>

      <div className="shell relative z-10 grid w-full gap-10 py-32 md:grid-cols-[1.06fr_0.94fr] md:items-center">
        <div className="max-w-xl">
          <Reveal>
            <span className="eyebrow">{t.hero.eyebrow}</span>
          </Reveal>

          <h1 className="display mt-6 text-[2.7rem] leading-[1.02] text-starlight sm:text-6xl lg:text-7xl">
            <Reveal delay={80}>
              <span className="block">{t.hero.titleLine1}</span>
            </Reveal>
            <Reveal delay={160}>
              <span className="block bg-gradient-to-r from-[#d3c4ff] via-[#8b5cff] to-[#6d3bff] bg-clip-text text-transparent">
                {t.hero.titleLine2}
              </span>
            </Reveal>
          </h1>

          <Reveal delay={260}>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-haze">
              {t.hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button onClick={() => openIntake()} className="btn btn-primary">
                {t.hero.ctaPrimary}
              </button>
              <a href="#work" className="btn btn-ghost">
                {t.hero.ctaSecondary}
              </a>
            </div>
          </Reveal>

          <Reveal delay={460}>
            <ul className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-widest text-haze">
              {t.hero.trust.map((item, i) => (
                <li key={item} className="flex items-center gap-5">
                  {i > 0 && (
                    <span className="h-1 w-1 rounded-full bg-aura/60" aria-hidden />
                  )}
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className="hidden md:block" aria-hidden />
      </div>

      {/* Scroll hint */}
      <a
        href="#services"
        aria-label="Scroll down"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-haze transition-colors hover:text-starlight md:flex"
      >
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em]">
          scroll
        </span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-line pt-1.5">
          <span className="h-1.5 w-1 animate-bounce rounded-full bg-aura-bright" />
        </span>
      </a>
    </section>
  );
}
