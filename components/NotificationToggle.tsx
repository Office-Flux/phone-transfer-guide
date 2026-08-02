"use client";

import { useAppState } from "@/hooks/useAppState";

/**
 * Optional browser Notification permission for transfer-day reminders.
 * Server push is out of scope for MVP.
 */
export function NotificationToggle() {
  const { state, setNotificationsEnabled } = useAppState();

  const enable = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      alert("このブラウザは通知に対応していません。");
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      setNotificationsEnabled(true);
      new Notification("乗り換えガイド", {
        body: "リマインダーをオンにしました。機種変更日が近づいたら確認しましょう。",
      });
    } else {
      setNotificationsEnabled(false);
      alert("通知が許可されませんでした。設定から変更できます。");
    }
  };

  const disable = () => setNotificationsEnabled(false);

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
      <div>
        <p className="text-sm font-medium text-slate-900">ブラウザ通知</p>
        <p className="text-xs text-slate-500">
          端末の通知許可を使った簡易リマインダー
        </p>
      </div>
      <button
        type="button"
        onClick={state.notificationsEnabled ? disable : enable}
        className={`rounded-xl px-3 py-2 text-xs font-medium ${
          state.notificationsEnabled
            ? "bg-slate-100 text-slate-700"
            : "bg-teal-700 text-white"
        }`}
      >
        {state.notificationsEnabled ? "オフ" : "オンにする"}
      </button>
    </div>
  );
}
