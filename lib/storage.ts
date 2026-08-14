import type { AppState, CustomTask, Phase, ServiceId } from "@/types";
import { DEFAULT_PRESET_SERVICE_IDS, STORAGE_KEY } from "@/types";

export const DEFAULT_STATE: AppState = {
  selectedServiceIds: [...DEFAULT_PRESET_SERVICE_IDS],
  transferDate: null,
  completedTaskIds: [],
  customTasks: [],
  notificationsEnabled: false,
};

let cachedRaw: string | null | undefined = undefined;
let cachedState: AppState = DEFAULT_STATE;

const VALID_SERVICE_IDS: ServiceId[] = [
  "line",
  "mobile_suica",
  "paypay",
  "rakuten_pay",
  "au_pay",
  "bank",
  "instagram",
  "x",
  "game",
  "authenticator",
];

const VALID_PHASES: Phase[] = ["before", "day", "after"];

function isServiceId(value: unknown): value is ServiceId {
  return typeof value === "string" && VALID_SERVICE_IDS.includes(value as ServiceId);
}

function isPhase(value: unknown): value is Phase {
  return typeof value === "string" && VALID_PHASES.includes(value as Phase);
}

function parseCustomTasks(value: unknown): CustomTask[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as Partial<CustomTask>;
    if (
      typeof row.id !== "string" ||
      typeof row.appName !== "string" ||
      typeof row.title !== "string" ||
      !isPhase(row.phase)
    ) {
      return [];
    }
    return [
      {
        id: row.id,
        appName: row.appName,
        title: row.title,
        phase: row.phase,
        memo: typeof row.memo === "string" ? row.memo : "",
        referenceUrl:
          typeof row.referenceUrl === "string" ? row.referenceUrl : "",
        daysBefore:
          typeof row.daysBefore === "number" ? row.daysBefore : undefined,
        createdAt:
          typeof row.createdAt === "string"
            ? row.createdAt
            : new Date().toISOString(),
      },
    ];
  });
}

export function parseAppState(raw: string | null): AppState {
  if (!raw) return { ...DEFAULT_STATE, selectedServiceIds: [...DEFAULT_PRESET_SERVICE_IDS], customTasks: [] };
  try {
    const data = JSON.parse(raw) as Partial<AppState>;
    const selected = Array.isArray(data.selectedServiceIds)
      ? data.selectedServiceIds.filter(isServiceId)
      : [...DEFAULT_PRESET_SERVICE_IDS];

    return {
      selectedServiceIds:
        selected.length > 0 ? selected : [...DEFAULT_PRESET_SERVICE_IDS],
      transferDate:
        typeof data.transferDate === "string" ? data.transferDate : null,
      completedTaskIds: Array.isArray(data.completedTaskIds)
        ? data.completedTaskIds.filter((id): id is string => typeof id === "string")
        : [],
      customTasks: parseCustomTasks(data.customTasks),
      notificationsEnabled: Boolean(data.notificationsEnabled),
    };
  } catch {
    return {
      ...DEFAULT_STATE,
      selectedServiceIds: [...DEFAULT_PRESET_SERVICE_IDS],
      customTasks: [],
    };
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
  cachedState = {
    ...DEFAULT_STATE,
    selectedServiceIds: [...DEFAULT_PRESET_SERVICE_IDS],
    customTasks: [],
  };
  window.dispatchEvent(new Event("phone-transfer-guide:storage"));
}

export function createCustomTaskId(): string {
  return `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
