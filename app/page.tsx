"use client";

import Link from "next/link";
import { AffiliateSlot } from "@/components/affiliate/AffiliateSlot";
import { NotificationToggle } from "@/components/NotificationToggle";
import { ReminderTimeline } from "@/components/ReminderTimeline";
import { getPresetServices } from "@/data/services";
import { useAppState } from "@/hooks/useAppState";
import {
  daysUntil,
  formatDisplayDate,
  todayLocal,
} from "@/lib/schedule";

export default function HomePage() {
  const {
    state,
    progress,
    schedule,
    hasChecklist,
    hasTransferDate,
  } = useAppState();
  const today = todayLocal();
  const daysLeft =
    state.transferDate != null
      ? daysUntil(today, state.transferDate)
      : null;
  const presets = getPresetServices();

  return (
    <main className="px-4 pt-8">
      <header className="mb-8">
        <p className="text-sm font-medium tracking-wide text-teal-800">
          機種変更の失敗をゼロに
        </p>
        <h1 className="font-display mt-2 text-4xl leading-tight text-slate-900">
          乗り換えガイド
        </h1>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-slate-600">
          おサイフケータイ・電子マネー・ゲームなどの引き継ぎを、変更前・当日・後のステップでチェック。
        </p>
      </header>

      <section className="mb-6">
        <h2 className="mb-2 text-sm font-semibold text-slate-700">
          最初から入っている重要項目
        </h2>
        <ul className="flex flex-wrap gap-2">
          {presets.map((service) => (
            <li
              key={service.id}
              className="rounded-full border border-teal-800/15 bg-white/80 px-3 py-1.5 text-xs font-medium text-teal-900"
            >
              {service.name}
            </li>
          ))}
        </ul>
      </section>

      {hasChecklist ? (
        <section className="space-y-6">
          <div className="rounded-3xl border border-teal-800/10 bg-white/90 p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-wide text-teal-800 uppercase">
                  機種変更まで
                </p>
                <p className="font-display mt-1 text-3xl text-slate-900">
                  {!hasTransferDate
                    ? "日付未設定"
                    : daysLeft === null
                      ? "—"
                      : daysLeft > 0
                        ? `あと${daysLeft}日`
                        : daysLeft === 0
                          ? "本日"
                          : `${Math.abs(daysLeft)}日経過`}
                </p>
                {state.transferDate ? (
                  <p className="mt-1 text-sm text-slate-500">
                    予定日 {formatDisplayDate(state.transferDate)}
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-slate-500">
                    日付を入れると逆算リマインダーが有効になります
                  </p>
                )}
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">進捗</p>
                <p className="font-display text-3xl text-teal-800">
                  {progress.percent}%
                </p>
                <p className="text-xs text-slate-500">
                  {progress.completed}/{progress.total}
                </p>
              </div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-teal-600 transition-all"
                style={{ width: `${progress.percent}%` }}
              />
            </div>
            <div className="mt-4 flex gap-2">
              <Link
                href="/checklist"
                className="flex-1 rounded-xl bg-teal-700 px-3 py-2.5 text-center text-sm font-semibold text-white"
              >
                リストを開く
              </Link>
              <Link
                href="/setup"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700"
              >
                {hasTransferDate ? "設定" : "日付を設定"}
              </Link>
            </div>
          </div>

          {hasTransferDate ? (
            <div>
              <h2 className="font-display mb-3 text-xl text-slate-900">
                リマインダー
              </h2>
              <ReminderTimeline
                overdue={schedule.overdue}
                today={schedule.today}
                upcoming={schedule.upcoming}
                transferDate={state.transferDate}
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-4 py-5 text-sm text-slate-600">
              主要タスクはすでにリストに入っています。機種変更日を設定すると「何日前に何をするか」が表示されます。
            </div>
          )}

          <NotificationToggle />
          <AffiliateSlot placement="home_hero" compact />
        </section>
      ) : (
        <section className="space-y-4">
          <div className="rounded-3xl border border-teal-800/10 bg-white/80 p-5 shadow-sm">
            <h2 className="font-display text-2xl text-slate-900">
              まずは準備から
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              使っているサービスと機種変更日を選ぶと、あなた専用のタスクリストができます。
            </p>
            <Link
              href="/setup"
              className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-teal-700 px-4 py-3.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              チェックリストを作る
            </Link>
          </div>
          <AffiliateSlot placement="home_hero" />
        </section>
      )}
    </main>
  );
}
