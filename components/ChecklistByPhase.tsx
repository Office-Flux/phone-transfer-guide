"use client";

import { AffiliateSlot } from "@/components/affiliate/AffiliateSlot";
import { TaskItem } from "@/components/TaskItem";
import { filterByPhase } from "@/lib/generate-checklist";
import type { ChecklistTask, Phase } from "@/types";
import { PHASE_LABELS } from "@/types";

type Props = {
  tasks: ChecklistTask[];
  phase: Phase;
  transferDate: string | null;
  onToggle: (taskId: string) => void;
  onDeleteCustom?: (taskId: string) => void;
};

export function ChecklistByPhase({
  tasks,
  phase,
  transferDate,
  onToggle,
  onDeleteCustom,
}: Props) {
  const phaseTasks = filterByPhase(tasks, phase);
  const done = phaseTasks.filter((t) => t.completed).length;
  const allDone = phaseTasks.length > 0 && done === phaseTasks.length;
  const percent =
    phaseTasks.length === 0
      ? 0
      : Math.round((done / phaseTasks.length) * 100);

  return (
    <section>
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-xl text-slate-900">
            {PHASE_LABELS[phase]}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            {done}/{phaseTasks.length} 完了
          </p>
        </div>
        <p className="font-display text-2xl text-teal-800">{percent}%</p>
      </div>

      <div className="mb-4 h-2 overflow-hidden rounded-full bg-slate-200/80">
        <div
          className="h-full rounded-full bg-teal-600 transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      {phaseTasks.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-500">
          このステップのタスクはありません
        </p>
      ) : (
        <ul className="space-y-3">
          {phaseTasks.map((task) => (
            <li key={task.id}>
              <TaskItem
                task={task}
                transferDate={transferDate}
                onToggle={onToggle}
                onDelete={task.isCustom ? onDeleteCustom : undefined}
              />
            </li>
          ))}
        </ul>
      )}

      {phase === "before" && allDone && (
        <AffiliateSlot
          placement="checklist_before_done"
          className="mt-4"
          compact
        />
      )}
    </section>
  );
}
