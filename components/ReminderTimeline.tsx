"use client";

import Link from "next/link";
import {
  formatDisplayDate,
  relativeLabel,
} from "@/lib/schedule";
import type { ScheduledTask } from "@/types";

type Props = {
  overdue: ScheduledTask[];
  today: ScheduledTask[];
  upcoming: ScheduledTask[];
  transferDate: string | null;
};

function Group({
  title,
  items,
  transferDate,
  tone,
}: {
  title: string;
  items: ScheduledTask[];
  transferDate: string | null;
  tone: "danger" | "focus" | "muted";
}) {
  if (items.length === 0) return null;
  const toneClass =
    tone === "danger"
      ? "text-rose-700"
      : tone === "focus"
        ? "text-teal-800"
        : "text-slate-600";

  return (
    <section className="space-y-2">
      <h3 className={`text-sm font-semibold ${toneClass}`}>{title}</h3>
      <ul className="space-y-2">
        {items.slice(0, 5).map((task) => (
          <li
            key={task.id}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5"
          >
            <p className="text-sm font-medium text-slate-900">{task.title}</p>
            <p className="mt-0.5 text-xs text-slate-500">
              {formatDisplayDate(task.dueDate)}
              {transferDate && (
                <> · {relativeLabel(task.dueDate, transferDate)}</>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ReminderTimeline({
  overdue,
  today,
  upcoming,
  transferDate,
}: Props) {
  const empty =
    overdue.length === 0 && today.length === 0 && upcoming.length === 0;

  if (empty) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
        期限付きの未完了タスクはありません。
        <Link href="/checklist" className="mt-2 block text-teal-700">
          チェックリストを見る
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Group
        title="期限超過"
        items={overdue}
        transferDate={transferDate}
        tone="danger"
      />
      <Group
        title="今日やること"
        items={today}
        transferDate={transferDate}
        tone="focus"
      />
      <Group
        title="今後の予定"
        items={upcoming}
        transferDate={transferDate}
        tone="muted"
      />
      <Link
        href="/checklist"
        className="inline-flex text-sm font-medium text-teal-700"
      >
        すべてのタスクを見る →
      </Link>
    </div>
  );
}
