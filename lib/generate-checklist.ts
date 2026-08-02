import { TASK_TEMPLATES } from "@/data/task-templates";
import type { ChecklistTask, Phase, ServiceId } from "@/types";
import { computeDueDate } from "@/lib/schedule";

const PHASE_ORDER: Record<Phase, number> = {
  before: 0,
  day: 1,
  after: 2,
};

/**
 * Merge common tasks with templates for selected services.
 * Dedupes by task id and sorts by phase then daysBefore (descending urgency).
 */
export function generateChecklist(
  selectedServiceIds: ServiceId[],
  completedTaskIds: string[] = [],
  transferDate: string | null = null,
): ChecklistTask[] {
  const selected = new Set<ServiceId | "common">([
    "common",
    ...selectedServiceIds,
  ]);

  const byId = new Map<string, ChecklistTask>();

  for (const template of TASK_TEMPLATES) {
    if (!selected.has(template.serviceId)) continue;
    if (byId.has(template.id)) continue;

    byId.set(template.id, {
      ...template,
      completed: completedTaskIds.includes(template.id),
      dueDate:
        transferDate != null && template.daysBefore != null
          ? computeDueDate(transferDate, template.daysBefore)
          : undefined,
    });
  }

  return Array.from(byId.values()).sort((a, b) => {
    const phaseDiff = PHASE_ORDER[a.phase] - PHASE_ORDER[b.phase];
    if (phaseDiff !== 0) return phaseDiff;
    const da = a.daysBefore ?? 0;
    const db = b.daysBefore ?? 0;
    return db - da;
  });
}

export function filterByPhase(
  tasks: ChecklistTask[],
  phase: Phase,
): ChecklistTask[] {
  return tasks.filter((t) => t.phase === phase);
}

export function progressSummary(tasks: ChecklistTask[]) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { total, completed, percent };
}
