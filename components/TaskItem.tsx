"use client";

import { useState } from "react";
import { getServiceById } from "@/data/services";
import {
  formatDisplayDate,
  relativeLabel,
} from "@/lib/schedule";
import type { ChecklistTask } from "@/types";

type Props = {
  task: ChecklistTask;
  transferDate: string | null;
  onToggle: (taskId: string) => void;
};

export function TaskItem({ task, transferDate, onToggle }: Props) {
  const [open, setOpen] = useState(false);
  const serviceName =
    task.serviceId === "common"
      ? "共通"
      : (getServiceById(task.serviceId)?.name ?? task.serviceId);

  return (
    <article
      className={`rounded-2xl border bg-white transition ${
        task.completed
          ? "border-slate-200 opacity-70"
          : "border-slate-200 shadow-sm"
      }`}
    >
      <div className="flex items-start gap-3 p-4">
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          aria-pressed={task.completed}
          aria-label={task.completed ? "未完了にする" : "完了にする"}
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-sm ${
            task.completed
              ? "border-teal-700 bg-teal-700 text-white"
              : "border-slate-300 bg-white hover:border-teal-600"
          }`}
        >
          {task.completed ? "✓" : ""}
        </button>
        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="w-full text-left"
          >
            <p
              className={`font-medium text-slate-900 ${
                task.completed ? "line-through" : ""
              }`}
            >
              {task.title}
            </p>
            <p className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-xs text-slate-500">
              <span className="rounded-md bg-slate-100 px-1.5 py-0.5">
                {serviceName}
              </span>
              {task.dueDate && (
                <span>
                  期限 {formatDisplayDate(task.dueDate)}
                  {transferDate && (
                    <>（{relativeLabel(task.dueDate, transferDate)}）</>
                  )}
                </span>
              )}
            </p>
          </button>
          {open && (
            <ul className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-sm text-slate-700">
              {task.tips.map((tip) => (
                <li key={tip} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="mt-2 text-xs font-medium text-teal-700"
          >
            {open ? "手順を閉じる" : "手順・注意点を見る"}
          </button>
        </div>
      </div>
    </article>
  );
}
