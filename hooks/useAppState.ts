"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { generateChecklist, progressSummary } from "@/lib/generate-checklist";
import { buildSchedule } from "@/lib/schedule";
import {
  DEFAULT_STATE,
  readAppState,
  writeAppState,
} from "@/lib/storage";
import type { AppState, ServiceId } from "@/types";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("phone-transfer-guide:storage", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("phone-transfer-guide:storage", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getSnapshot(): AppState {
  return readAppState();
}

function getServerSnapshot(): AppState {
  return DEFAULT_STATE;
}

export function useAppState() {
  const state = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const setState = useCallback((updater: (prev: AppState) => AppState) => {
    const next = updater(readAppState());
    writeAppState(next);
  }, []);

  const setSelectedServices = useCallback(
    (ids: ServiceId[]) => {
      setState((prev) => ({ ...prev, selectedServiceIds: ids }));
    },
    [setState],
  );

  const setTransferDate = useCallback(
    (date: string | null) => {
      setState((prev) => ({ ...prev, transferDate: date }));
    },
    [setState],
  );

  const toggleTask = useCallback(
    (taskId: string) => {
      setState((prev) => {
        const exists = prev.completedTaskIds.includes(taskId);
        return {
          ...prev,
          completedTaskIds: exists
            ? prev.completedTaskIds.filter((id) => id !== taskId)
            : [...prev.completedTaskIds, taskId],
        };
      });
    },
    [setState],
  );

  const setNotificationsEnabled = useCallback(
    (enabled: boolean) => {
      setState((prev) => ({ ...prev, notificationsEnabled: enabled }));
    },
    [setState],
  );

  const saveSetup = useCallback(
    (selectedServiceIds: ServiceId[], transferDate: string | null) => {
      setState((prev) => ({
        ...prev,
        selectedServiceIds,
        transferDate,
      }));
    },
    [setState],
  );

  const tasks = useMemo(
    () =>
      generateChecklist(
        state.selectedServiceIds,
        state.completedTaskIds,
        state.transferDate,
      ),
    [state.selectedServiceIds, state.completedTaskIds, state.transferDate],
  );

  const progress = useMemo(() => progressSummary(tasks), [tasks]);
  const schedule = useMemo(() => buildSchedule(tasks), [tasks]);
  const isSetupComplete =
    state.selectedServiceIds.length > 0 && Boolean(state.transferDate);

  return {
    state,
    tasks,
    progress,
    schedule,
    isSetupComplete,
    setSelectedServices,
    setTransferDate,
    toggleTask,
    setNotificationsEnabled,
    saveSetup,
  };
}
