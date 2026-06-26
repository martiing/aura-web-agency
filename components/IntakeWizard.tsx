"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, CONTACT } from "@/lib/i18n";
import {
  recommendService,
  INTAKE_EVENT,
  type IntakeEventDetail,
} from "@/lib/intake";
import { AuraMark } from "@/components/LogoMark";

const TOTAL_Q = 4; // question steps 0..3, then the contact step at index 4

type Contact = {
  name: string;
  business: string;
  email: string;
  phone: string;
  note: string;
};

const EMPTY: Contact = { name: "", business: "", email: "", phone: "", note: "" };

export default function IntakeWizard() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([-1, -1, -1, -1]);
  const [contact, setContact] = useState<Contact>(EMPTY);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<IntakeEventDetail>).detail || {};
      setStep(0);
      setAnswers([-1, -1, -1, -1]);
      setContact(EMPTY);
      setSent(false);
      setError("");
      if (typeof detail.needIndex === "number" && detail.needIndex >= 0) {
        setAnswers([detail.needIndex, -1, -1, -1]);
        setStep(1);
      }
      setOpen(true);
    };
    window.addEventListener(INTAKE_EVENT, onOpen);
    return () => window.removeEventListener(INTAKE_EVENT, onOpen);
  }, []);

  useEffect(() => {
    const lenis = (window as Window & { __lenis?: { stop?: () => void; start?: () => void } })
      .__lenis;
    if (!open) {
      document.body.style.overflow = "";
      lenis?.start?.();
      return;
    }
    document.body.style.overflow = "hidden";
    lenis?.stop?.();
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const list = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (active === first || !panel.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !panel.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  const onContactStep = step >= TOTAL_Q;
  const recIdx = recommendService(answers[0], answers[2]);
  const recommended = t.services.items[recIdx];
  const pct = sent ? 100 : Math.round((Math.min(step, TOTAL_Q) / TOTAL_Q) * 100);

  const selectOption = (optIdx: number) => {
    setAnswers((a) => {
      const n = [...a];
      n[step] = optIdx;
      return n;
    });
    setError("");
    window.setTimeout(() => setStep((s) => Math.min(s + 1, TOTAL_Q)), 150);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.name.trim() || !contact.email.trim()) {
      setError(t.wizard.required);
      return;
    }
    const pick = (i: number) =>
      answers[i] >= 0 ? t.wizard.steps[i].options[answers[i]] : "—";
    const body = [
      `${t.wizard.steps[0].q} ${pick(0)}`,
      `${t.wizard.steps[1].q} ${pick(1)}`,
      `${t.wizard.steps[2].q} ${pick(2)}`,
      `${t.wizard.steps[3].q} ${pick(3)}`,
      "",
      `${t.wizard.recommendLabel}: ${recommended.title}`,
      "",
      `${t.wizard.fields.name}: ${contact.name}`,
      `${t.wizard.fields.business}: ${contact.business}`,
      `${t.wizard.fields.email}: ${contact.email}`,
      `${t.wizard.fields.phone}: ${contact.phone}`,
      `${t.wizard.fields.note}: ${contact.note}`,
    ].join("\n");
    const subject = `New brief — ${contact.business || contact.name}`;
    setSent(true);
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const setField =
    (k: keyof Contact) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setContact((c) => ({ ...c, [k]: e.target.value }));

  const currentStep = onContactStep ? null : t.wizard.steps[step];
  const cols =
    currentStep && currentStep.options.length > 4 ? "sm:grid-cols-2" : "grid-cols-1";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={t.wizard.title}
    >
      <div
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="glass-strong relative z-10 flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl outline-none sm:rounded-3xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 sm:px-8">
          <div className="flex items-center gap-3">
            <AuraMark size={30} />
            <span className="display text-base text-starlight">
              {t.wizard.title}
            </span>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-haze transition-colors hover:text-starlight"
          >
            ✕
          </button>
        </div>

        {/* Progress */}
        {!sent && (
          <div className="px-6 pt-5 sm:px-8">
            <div className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-widest text-haze">
              <span>
                {t.wizard.stepLabel} {Math.min(step + 1, TOTAL_Q + 1)}{" "}
                {t.wizard.ofLabel} {TOTAL_Q + 1}
              </span>
              <span>{pct}%</span>
            </div>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/8">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8b5cff] to-[#c4b1ff] transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
          {sent ? (
            <div className="flex flex-col items-center py-8 text-center">
              <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-aura/15 text-2xl text-aura-bright">
                ✓
              </span>
              <h3 className="display text-2xl text-starlight">
                {t.wizard.successTitle}
              </h3>
              <p className="mt-3 max-w-sm text-haze">{t.wizard.success}</p>
              <button
                onClick={() => setOpen(false)}
                className="btn btn-ghost mt-8"
              >
                {t.wizard.back}
              </button>
            </div>
          ) : !onContactStep ? (
            <div>
              <h3 className="display text-2xl text-starlight sm:text-[1.7rem]">
                {currentStep!.q}
              </h3>
              <div className={`mt-6 grid gap-2.5 ${cols}`}>
                {currentStep!.options.map((opt, i) => {
                  const active = answers[step] === i;
                  return (
                    <button
                      key={opt}
                      onClick={() => selectOption(i)}
                      className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left text-[0.95rem] transition-all hover:-translate-y-0.5 ${
                        active
                          ? "border-aura bg-aura/15 text-starlight"
                          : "border-line bg-white/[0.02] text-starlight/90 hover:border-aura/50 hover:bg-aura/8"
                      }`}
                    >
                      <span>{opt}</span>
                      <span
                        className={`ml-3 text-aura-bright transition-opacity ${
                          active ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        ✓
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-4">
              <div className="rounded-2xl border border-aura/25 bg-aura/8 px-5 py-4">
                <p className="font-mono text-[0.68rem] uppercase tracking-widest text-aura-bright">
                  {t.wizard.recommendLabel}
                </p>
                <p className="display mt-1.5 text-lg text-starlight">
                  {recommended.title}
                </p>
              </div>

              <h3 className="display mt-1 text-xl text-starlight">
                {t.wizard.contactTitle}
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  className="field"
                  placeholder={t.wizard.fields.name}
                  value={contact.name}
                  onChange={setField("name")}
                  aria-label={t.wizard.fields.name}
                />
                <input
                  className="field"
                  placeholder={t.wizard.fields.business}
                  value={contact.business}
                  onChange={setField("business")}
                  aria-label={t.wizard.fields.business}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="email"
                  className="field"
                  placeholder={t.wizard.fields.email}
                  value={contact.email}
                  onChange={setField("email")}
                  aria-label={t.wizard.fields.email}
                />
                <input
                  className="field"
                  placeholder={t.wizard.fields.phone}
                  value={contact.phone}
                  onChange={setField("phone")}
                  aria-label={t.wizard.fields.phone}
                />
              </div>
              <textarea
                rows={3}
                className="field resize-none"
                placeholder={t.wizard.fields.note}
                value={contact.note}
                onChange={setField("note")}
                aria-label={t.wizard.fields.note}
              />

              {error && (
                <p className="text-sm text-[#ff9b9b]" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="btn btn-primary mt-1 w-full">
                {t.wizard.submit}
              </button>
            </form>
          )}
        </div>

        {/* Footer */}
        {!sent && step > 0 && (
          <div className="border-t border-line px-6 py-4 sm:px-8">
            <button
              onClick={() => {
                setError("");
                setStep((s) => Math.max(0, s - 1));
              }}
              className="text-sm text-haze transition-colors hover:text-starlight"
            >
              ← {t.wizard.back}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
