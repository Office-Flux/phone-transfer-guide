"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChecklistByPhase } from "@/components/ChecklistByPhase";
import { CustomTaskForm } from "@/components/CustomTaskForm";
import { useAppState } from "@/hooks/useAppState";
import type { Phase } from "@/types";
import { PHASE_LABELS } from "@/types";

const PHASES: Phase[] = ["before", "day", "after"];

export default function ChecklistPage() {
  const {
    state,
    tasks,
    progress,
    hasChecklist,
    hasTransferDate,
    toggleTask,
    addCustomTask,
    removeCustomTask,
  } = useAppState();
  const [phase, setPhase] = useState<Phase>("before");
  const [formOpen, setFormOpen] = useState(false);

  const counts = useMemo(() => {
    const map: Record<Phase, { done: number; total: number }> = {
      before: { done: 0, total: 0 },
      day: { done: 0, total: 0 },
      after: { done: 0, total: 0 },
    };
    for (const task of tasks) {
      map[task.phase].total += 1;
      if (task.completed) map[task.phase].done += 1;
    }
    return map;
  }, [tasks]);

  if (!hasChecklist) {
    return (
      <main className="px-4 pt-10">
        <h1 className="font-display text-3xl text-slate-900">チェックリスト</h1>
        <p className="mt-3 text-sm text-slate-600">
          サービスが選択されていません。セットアップで主要サービスを選んでください。
        </p>
        <Link
          href="/setup"
          className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white"
        >
          セットアップへ
        </Link>
      </main>
    );
  }

  return (
    <main className="px-4 pt-8 pb-6">
      <header className="mb-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl text-slate-900">
              チェックリスト
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              全体 {progress.completed}/{progress.total}（{progress.percent}%）
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="inline-flex min-h-11 items-center rounded-xl bg-teal-700 px-3.5 py-2.5 text-sm font-semibold text-white active:bg-teal-800"
            >
              追加
            </button>
            <Link
              href="/setup"
              className="inline-flex min-h-11 items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 active:bg-slate-50"
            >
              編集
            </Link>
          </div>
        </div>
        {!hasTransferDate && (
          <p className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900">
            主要サービスのタスクは最初から表示されています。
            <Link href="/setup" className="ml-1 font-semibold underline">
              機種変更日を設定
            </Link>
            すると期限リマインダーが使えます。
          </p>
        )}
      </header>

      <div
        role="tablist"
        aria-label="ステップ"
        className="mb-5 grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-200/70 p-1.5"
      >
        {PHASES.map((p) => {
          const active = phase === p;
          return (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setPhase(p)}
              className={`min-h-14 rounded-xl px-2 py-2.5 text-center transition ${
                active
                  ? "bg-white text-teal-900 shadow-sm"
                  : "text-slate-600 active:bg-white/50"
              }`}
            >
              <span className="block text-sm font-semibold">
                {PHASE_LABELS[p]}
              </span>
              <span className="mt-0.5 block text-xs font-normal opacity-70">
                {counts[p].done}/{counts[p].total}
              </span>
            </button>
          );
        })}
      </div>

      <ChecklistByPhase
        tasks={tasks}
        phase={phase}
        transferDate={state.transferDate}
        onToggle={toggleTask}
        onDeleteCustom={removeCustomTask}
      />

      <button
        type="button"
        onClick={() => setFormOpen(true)}
        className="mt-6 flex min-h-14 w-full items-center justify-center rounded-2xl border border-dashed border-teal-700/40 bg-teal-50/60 px-4 py-3.5 text-sm font-semibold text-teal-800 active:bg-teal-50"
      >
        ＋ カスタムアプリ・タスクを追加
      </button>

      <CustomTaskForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={addCustomTask}
      />
    </main>
  );
}
