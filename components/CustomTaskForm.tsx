"use client";

import { useEffect, useId, useState } from "react";
import type { CustomTaskInput, Phase } from "@/types";
import { PHASE_LABELS } from "@/types";

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: CustomTaskInput) => void;
};

const PHASES: Phase[] = ["before", "day", "after"];

const EMPTY: CustomTaskInput = {
  appName: "",
  title: "",
  phase: "before",
  memo: "",
  referenceUrl: "",
};

export function CustomTaskForm({ open, onClose, onSubmit }: Props) {
  const titleId = useId();
  const [form, setForm] = useState<CustomTaskInput>(EMPTY);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const canSave =
    form.appName.trim().length > 0 && form.title.trim().length > 0;

  const handleClose = () => {
    setForm(EMPTY);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    onSubmit({
      appName: form.appName.trim(),
      title: form.title.trim(),
      phase: form.phase,
      memo: form.memo.trim(),
      referenceUrl: form.referenceUrl.trim(),
    });
    setForm(EMPTY);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-4 sm:items-center"
      role="presentation"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id={titleId} className="font-display text-2xl text-slate-900">
          カスタムタスクを追加
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          リストにないアプリや、自分用の手順・参考URLを自由に追加できます。
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">
              アプリ・サービス名
            </span>
            <input
              type="text"
              value={form.appName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, appName: e.target.value }))
              }
              placeholder="例: メルカリ"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
              autoFocus
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">
              タスク名
            </span>
            <input
              type="text"
              value={form.title}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="例: ログイン方法を確認する"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
            />
          </label>

          <fieldset>
            <legend className="mb-1.5 text-sm font-medium text-slate-700">
              タイミング
            </legend>
            <div className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1">
              {PHASES.map((phase) => {
                const active = form.phase === phase;
                return (
                  <button
                    key={phase}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, phase }))}
                    className={`rounded-xl px-2 py-2.5 text-xs font-semibold ${
                      active
                        ? "bg-white text-teal-900 shadow-sm"
                        : "text-slate-600"
                    }`}
                  >
                    {PHASE_LABELS[phase]}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">
              手順メモ・注意点（任意）
            </span>
            <textarea
              value={form.memo}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, memo: e.target.value }))
              }
              rows={3}
              placeholder="やり方や注意点を書いておくと安心です"
              className="w-full resize-none rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">
              参考URL（任意）
            </span>
            <input
              type="url"
              value={form.referenceUrl}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, referenceUrl: e.target.value }))
              }
              placeholder="https://..."
              inputMode="url"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
            />
            <span className="mt-1.5 block text-xs text-slate-500">
              公式ヘルプや自分用メモのリンクを保存できます
            </span>
          </label>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700"
            >
              キャンセル
            </button>
            <button
              type="submit"
              disabled={!canSave}
              className="flex-1 rounded-2xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white enabled:hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              追加する
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
