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
};

export function ChecklistByPhase({
  tasks,
  phase,
  transferDate,
  onToggle,
}: Props) {
  const phaseTasks = filterByPhase(tasks, phase);
  const done = phaseTasks.filter((t) => t.completed).length;
  const allDone = phaseTasks.length > 0 && done === phaseTasks.length;

  return (
    <section>
      <div className="mb-3 flex items-end justify-between">
        <h2 className="font-display text-xl text-slate-900">
          {PHASE_LABELS[phase]}
        </h2>
        <p className="text-sm text-slate-500">
          {done}/{phaseTasks.length} 完了
        </p>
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
