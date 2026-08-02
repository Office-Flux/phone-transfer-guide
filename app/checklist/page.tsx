"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChecklistByPhase } from "@/components/ChecklistByPhase";
import { useAppState } from "@/hooks/useAppState";
import type { Phase } from "@/types";
import { PHASE_LABELS } from "@/types";

const PHASES: Phase[] = ["before", "day", "after"];

export default function ChecklistPage() {
  const { state, tasks, progress, isSetupComplete, toggleTask } = useAppState();
  const [phase, setPhase] = useState<Phase>("before");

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

  if (!isSetupComplete) {
    return (
      <main className="px-4 pt-10">
        <h1 className="font-display text-3xl text-slate-900">チェックリスト</h1>
        <p className="mt-3 text-sm text-slate-600">
          まだセットアップが完了していません。サービスと機種変更日を選んでください。
        </p>
        <Link
          href="/setup"
          className="mt-6 inline-flex rounded-2xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white"
        >
          セットアップへ
        </Link>
      </main>
    );
  }

  return (
    <main className="px-4 pt-8 pb-4">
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
          <Link
            href="/setup"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700"
          >
            編集
          </Link>
        </div>
      </header>

      <div
        role="tablist"
        aria-label="ステップ"
        className="mb-5 grid grid-cols-3 gap-1 rounded-2xl bg-slate-200/60 p-1"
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
              className={`rounded-xl px-2 py-2.5 text-center text-xs font-semibold transition ${
                active
                  ? "bg-white text-teal-900 shadow-sm"
                  : "text-slate-600"
              }`}
            >
              <span className="block">{PHASE_LABELS[p]}</span>
              <span className="mt-0.5 block font-normal text-[10px] opacity-70">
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
      />
    </main>
  );
}
