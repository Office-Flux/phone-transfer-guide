import type { AppState, ServiceId } from "@/types";
import { STORAGE_KEY } from "@/types";

export const DEFAULT_STATE: AppState = {
  selectedServiceIds: [],
  transferDate: null,
  completedTaskIds: [],
  notificationsEnabled: false,
};

let cachedRaw: string | null | undefined = undefined;
let cachedState: AppState = DEFAULT_STATE;

function isServiceId(value: unknown): value is ServiceId {
  return (
    typeof value === "string" &&
    [
      "line",
      "mobile_suica",
      "paypay",
      "rakuten_pay",
      "au_pay",
      "bank",
      "instagram",
      "x",
      "game",
    ].includes(value)
  );
}

export function parseAppState(raw: string | null): AppState {
  if (!raw) return { ...DEFAULT_STATE };
  try {
    const data = JSON.parse(raw) as Partial<AppState>;
    return {
      selectedServiceIds: Array.isArray(data.selectedServiceIds)
        ? data.selectedServiceIds.filter(isServiceId)
        : [],
      transferDate:
        typeof data.transferDate === "string" ? data.transferDate : null,
      completedTaskIds: Array.isArray(data.completedTaskIds)
        ? data.completedTaskIds.filter((id): id is string => typeof id === "string")
        : [],
      notificationsEnabled: Boolean(data.notificationsEnabled),
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

/** Stable snapshot for useSyncExternalStore (same ref if raw unchanged). */
export function readAppState(): AppState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedState;
  cachedRaw = raw;
  cachedState = parseAppState(raw);
  return cachedState;
}

export function writeAppState(state: AppState): void {
  if (typeof window === "undefined") return;
  const raw = JSON.stringify(state);
  window.localStorage.setItem(STORAGE_KEY, raw);
  cachedRaw = raw;
  cachedState = state;
  window.dispatchEvent(new Event("phone-transfer-guide:storage"));
}

export function clearAppState(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  cachedRaw = null;
  cachedState = { ...DEFAULT_STATE };
  window.dispatchEvent(new Event("phone-transfer-guide:storage"));
}
