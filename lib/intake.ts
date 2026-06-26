export type IntakeEventDetail = { needIndex?: number };

export const INTAKE_EVENT = "aura:open-intake";

export function openIntake(needIndex?: number) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<IntakeEventDetail>(INTAKE_EVENT, { detail: { needIndex } })
  );
}

// Maps the wizard answers to one of the three service packages (index into
// content.services.items): 0 = website from zero, 1 = redesign, 2 = custom + care.
export function recommendService(needIdx: number, situationIdx: number): number {
  if (needIdx === 2) return 2; // online store -> custom + care
  if (needIdx === 1 || situationIdx === 1) return 1; // redesign / outdated -> rebuild
  if (needIdx === 0 && situationIdx === 0) return 0; // new + no site -> from zero
  if (needIdx === 3) return 2; // not sure -> consultative custom
  return 0;
}
