"use client";

import { useEffect, useId } from "react";
import { getServiceById } from "@/data/services";
import { getServiceVisual } from "@/lib/service-visuals";
import type { ChecklistTask } from "@/types";

type Props = {
  task: ChecklistTask | null;
  open: boolean;
  onClose: () => void;
};

export function TaskDetailModal({ task, open, onClose }: Props) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open || !task) return null;

  const visual = getServiceVisual(task.serviceId);
  const serviceName = task.isCustom
    ? (task.customAppName ?? "カスタム")
    : task.serviceId === "common"
      ? "共通"
      : (getServiceById(task.serviceId)?.name ?? visual.label);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="presentation"
    >
      <button
        type="button"
        aria-label="閉じる"
        className="absolute inset-0 bg-slate-900/45 transition-opacity"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="task-modal-enter relative z-10 flex max-h-[88vh] w-full max-w-lg flex-col rounded-t-3xl bg-white shadow-2xl sm:mx-4 sm:rounded-3xl"
      >
        <div className="flex justify-center pt-3 sm:hidden">
          <span className="h-1.5 w-10 rounded-full bg-slate-200" aria-hidden />
        </div>

        <div className="flex items-start gap-3 border-b border-slate-100 px-5 pb-4 pt-3">
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl ${visual.badgeClass}`}
            aria-hidden
          >
            {visual.icon}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold tracking-wide text-slate-500">
              {serviceName}
            </p>
            <h2
              id={titleId}
              className="mt-0.5 text-lg font-semibold leading-snug text-slate-900"
            >
              {task.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
            aria-label="モーダルを閉じる"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
          {task.tips.length > 0 && (
            <section>
              <h3 className="mb-2.5 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                注意点
              </h3>
              <ul className="space-y-3">
                {task.tips.map((tip) => (
                  <li
                    key={tip}
                    className="flex gap-3 rounded-2xl bg-slate-50 px-3.5 py-3 text-sm leading-relaxed text-slate-800"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal-600"
                      aria-hidden
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {task.instructions && (
            <section>
              <h3 className="mb-2.5 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                やり方・手順
              </h3>
              <p className="rounded-2xl border border-slate-100 bg-white px-3.5 py-3.5 text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">
                {task.instructions}
              </p>
            </section>
          )}
        </div>

        <div className="space-y-2 border-t border-slate-100 bg-white px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {task.officialUrl && (
            <a
              href={task.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 w-full items-center justify-center rounded-2xl bg-teal-700 px-4 py-3.5 text-base font-semibold text-white active:bg-teal-800"
            >
              {task.isCustom
                ? "参考ページを開く"
                : "公式の引き継ぎ手順を見る"}
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-12 w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base font-medium text-slate-700 active:bg-slate-50"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}
