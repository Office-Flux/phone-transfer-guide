"use client";

import { useState } from "react";
import { TaskDetailModal } from "@/components/TaskDetailModal";
import { getServiceById } from "@/data/services";
import {
  formatDisplayDate,
  relativeLabel,
} from "@/lib/schedule";
import { getServiceVisual } from "@/lib/service-visuals";
import type { ChecklistTask } from "@/types";

type Props = {
  task: ChecklistTask;
  transferDate: string | null;
  onToggle: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
};

export function TaskItem({ task, transferDate, onToggle, onDelete }: Props) {
  const [detailOpen, setDetailOpen] = useState(false);
  const visual = getServiceVisual(task.serviceId);
  const serviceName = task.isCustom
    ? (task.customAppName ?? "カスタム")
    : task.serviceId === "common"
      ? "共通"
      : (getServiceById(task.serviceId)?.name ?? visual.label);

  const hasDetails =
    task.tips.length > 0 ||
    Boolean(task.instructions) ||
    Boolean(task.officialUrl);

  return (
    <>
      <article
        className={`overflow-hidden rounded-2xl border border-l-4 transition ${
          visual.accentClass
        } ${
          task.completed
            ? "border-slate-200 bg-slate-100/90 shadow-none"
            : "border-slate-200 bg-white shadow-sm"
        }`}
      >
        <div className="flex items-stretch gap-0">
          <button
            type="button"
            onClick={() => onToggle(task.id)}
            aria-pressed={task.completed}
            aria-label={task.completed ? "未完了にする" : "完了にする"}
            className={`flex w-14 shrink-0 items-center justify-center border-r border-slate-100 transition active:bg-slate-50 ${
              task.completed ? "bg-slate-100/80" : "bg-white"
            }`}
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-xl border-2 text-base font-bold ${
                task.completed
                  ? "border-teal-600 bg-teal-600 text-white"
                  : "border-slate-300 bg-white text-transparent"
              }`}
            >
              ✓
            </span>
          </button>

          <div className="min-w-0 flex-1 px-3.5 py-3.5">
            <div className="flex items-start gap-3">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl ${
                  task.completed
                    ? "bg-slate-200/80 grayscale"
                    : visual.badgeClass
                }`}
                aria-hidden
              >
                {visual.icon}
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={`text-[15px] font-semibold leading-snug ${
                    task.completed
                      ? "text-slate-500 line-through decoration-slate-400"
                      : "text-slate-900"
                  }`}
                >
                  {task.title}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      task.completed
                        ? "bg-slate-200 text-slate-500"
                        : visual.badgeClass
                    }`}
                  >
                    <span aria-hidden>{visual.icon}</span>
                    {serviceName}
                  </span>
                  {task.isCustom && (
                    <span className="rounded-full bg-teal-50 px-2 py-1 text-[11px] font-medium text-teal-800">
                      カスタム
                    </span>
                  )}
                  {task.completed && (
                    <span className="rounded-full bg-slate-200 px-2 py-1 text-[11px] font-medium text-slate-600">
                      完了
                    </span>
                  )}
                </div>
                {task.dueDate && (
                  <p
                    className={`mt-2 text-xs ${
                      task.completed ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    期限 {formatDisplayDate(task.dueDate)}
                    {transferDate && (
                      <>（{relativeLabel(task.dueDate, transferDate)}）</>
                    )}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {hasDetails && (
                <button
                  type="button"
                  onClick={() => setDetailOpen(true)}
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-teal-50 px-3 py-2.5 text-sm font-semibold text-teal-800 active:bg-teal-100"
                >
                  手順・注意点を見る
                </button>
              )}
              {task.isCustom && onDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(task.id)}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-rose-200 bg-white px-3 py-2.5 text-sm font-medium text-rose-600 active:bg-rose-50"
                >
                  削除
                </button>
              )}
            </div>
          </div>
        </div>
      </article>

      <TaskDetailModal
        task={task}
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
      />
    </>
  );
}
