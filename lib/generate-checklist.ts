import { COMMON_GUIDE, getServiceById } from "@/data/services";
import { TASK_TEMPLATES } from "@/data/task-templates";
import type {
  ChecklistTask,
  CustomTask,
  Phase,
  ServiceId,
  TaskTemplate,
} from "@/types";
import { computeDueDate } from "@/lib/schedule";

const PHASE_ORDER: Record<Phase, number> = {
  before: 0,
  day: 1,
  after: 2,
};

const DEFAULT_DAYS_BEFORE: Record<Phase, number> = {
  before: 3,
  day: 0,
  after: -1,
};

function sortTasks(tasks: ChecklistTask[]): ChecklistTask[] {
  return tasks.sort((a, b) => {
    const phaseDiff = PHASE_ORDER[a.phase] - PHASE_ORDER[b.phase];
    if (phaseDiff !== 0) return phaseDiff;
    const da = a.daysBefore ?? 0;
    const db = b.daysBefore ?? 0;
    return db - da;
  });
}

function resolveTemplateGuide(template: TaskTemplate): {
  instructions?: string;
  officialUrl?: string;
} {
  if (template.instructions || template.officialUrl) {
    return {
      instructions: template.instructions,
      officialUrl: template.officialUrl,
    };
  }
  if (template.serviceId === "common") {
    return { ...COMMON_GUIDE };
  }
  const service = getServiceById(template.serviceId);
  if (!service) return {};
  return {
    instructions: service.instructions,
    officialUrl: service.officialUrl,
  };
}

function normalizeUrl(url: string): string | undefined {
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function customToChecklistTask(
  custom: CustomTask,
  completedTaskIds: string[],
  transferDate: string | null,
): ChecklistTask {
  const daysBefore = custom.daysBefore ?? DEFAULT_DAYS_BEFORE[custom.phase];
  const tips = custom.memo.trim()
    ? [custom.memo.trim()]
    : ["自分で追加したカスタムタスクです"];

  return {
    id: custom.id,
    serviceId: "custom",
    phase: custom.phase,
    title: custom.title,
    tips,
    instructions: custom.memo.trim() || undefined,
    officialUrl: normalizeUrl(custom.referenceUrl),
    daysBefore,
    completed: completedTaskIds.includes(custom.id),
    dueDate:
      transferDate != null
        ? computeDueDate(transferDate, daysBefore)
        : undefined,
    isCustom: true,
    customAppName: custom.appName,
  };
}

/**
 * Merge common tasks with templates for selected services and custom tasks.
 * Dedupes by task id and sorts by phase then daysBefore.
 */
export function generateChecklist(
  selectedServiceIds: ServiceId[],
  completedTaskIds: string[] = [],
  transferDate: string | null = null,
  customTasks: CustomTask[] = [],
): ChecklistTask[] {
  const selected = new Set<ServiceId | "common">([
    "common",
    ...selectedServiceIds,
  ]);

  const byId = new Map<string, ChecklistTask>();

  for (const template of TASK_TEMPLATES) {
    if (!selected.has(template.serviceId)) continue;
    if (byId.has(template.id)) continue;

    const guide = resolveTemplateGuide(template);
    byId.set(template.id, {
      ...template,
      ...guide,
      completed: completedTaskIds.includes(template.id),
      dueDate:
        transferDate != null && template.daysBefore != null
          ? computeDueDate(transferDate, template.daysBefore)
          : undefined,
    });
  }

  for (const custom of customTasks) {
    byId.set(
      custom.id,
      customToChecklistTask(custom, completedTaskIds, transferDate),
    );
  }

  return sortTasks(Array.from(byId.values()));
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
