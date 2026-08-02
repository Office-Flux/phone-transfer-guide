import type { ChecklistTask, ScheduledTask } from "@/types";

/** Parse YYYY-MM-DD as local calendar date (no UTC shift). */
export function parseLocalDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatLocalDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayLocal(): string {
  return formatLocalDate(new Date());
}

/**
 * daysBefore > 0 → N days before transfer
 * daysBefore === 0 → transfer day
 * daysBefore < 0 → |N| days after transfer
 */
export function computeDueDate(
  transferDate: string,
  daysBefore: number,
): string {
  const date = parseLocalDate(transferDate);
  date.setDate(date.getDate() - daysBefore);
  return formatLocalDate(date);
}

export function daysUntil(fromIso: string, toIso: string): number {
  const from = parseLocalDate(fromIso);
  const to = parseLocalDate(toIso);
  const ms = to.getTime() - from.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function classifyDue(
  dueDate: string,
  today: string = todayLocal(),
): ScheduledTask["status"] {
  if (dueDate < today) return "overdue";
  if (dueDate === today) return "today";
  return "upcoming";
}

export function buildSchedule(
  tasks: ChecklistTask[],
  today: string = todayLocal(),
): {
  overdue: ScheduledTask[];
  today: ScheduledTask[];
  upcoming: ScheduledTask[];
} {
  const scheduled: ScheduledTask[] = tasks
    .filter((t) => t.dueDate && !t.completed)
    .map((t) => ({
      ...t,
      dueDate: t.dueDate!,
      status: classifyDue(t.dueDate!, today),
    }))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return {
    overdue: scheduled.filter((t) => t.status === "overdue"),
    today: scheduled.filter((t) => t.status === "today"),
    upcoming: scheduled.filter((t) => t.status === "upcoming"),
  };
}

export function formatDisplayDate(isoDate: string): string {
  const date = parseLocalDate(isoDate);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

export function relativeLabel(
  dueDate: string,
  transferDate: string | null,
  today: string = todayLocal(),
): string {
  const until = daysUntil(today, dueDate);
  if (until === 0) return "今日";
  if (until === 1) return "明日";
  if (until === -1) return "昨日が期限";
  if (until < 0) return `${Math.abs(until)}日前が期限`;
  if (transferDate && dueDate === transferDate) return "機種変更当日";
  return `${until}日後`;
}
