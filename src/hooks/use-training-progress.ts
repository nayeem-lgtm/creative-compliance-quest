import { useCallback, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "omniwork.training.v1";
const listeners = new Set<() => void>();

type AllProgress = Record<string, string[]>;

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function parse(raw: string): AllProgress {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null) return {};
    const result: AllProgress = {};
    for (const [programId, ids] of Object.entries(value)) {
      if (Array.isArray(ids))
        result[programId] = ids.filter((v): v is string => typeof v === "string");
    }
    return result;
  } catch {
    return {};
  }
}

function write(next: AllProgress) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

const readRaw = () => window.localStorage.getItem(STORAGE_KEY) ?? "";
const noop = () => () => {};

/**
 * Passed steps for every program, kept in this browser.
 * `ready` is false until the page has loaded them, so nothing shows as locked or done too early.
 */
export function useAllTrainingProgress() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  const ready = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const all = useMemo(() => parse(raw), [raw]);
  const reset = useCallback(() => write({}), []);
  return { all, ready, reset };
}

export function useTrainingProgress(programId: string) {
  const { all, ready } = useAllTrainingProgress();
  const completed = useMemo(() => all[programId] ?? [], [all, programId]);

  const completeStep = useCallback(
    (stepId: string) => {
      const current = parse(readRaw());
      const done = current[programId] ?? [];
      if (!done.includes(stepId)) write({ ...current, [programId]: [...done, stepId] });
    },
    [programId],
  );

  return { completed, ready, completeStep };
}
