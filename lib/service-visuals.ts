import type { ServiceId } from "@/types";

export type ServiceVisual = {
  icon: string;
  /** Tailwind classes for icon badge background + text */
  badgeClass: string;
  /** Soft accent for card left border / chip */
  accentClass: string;
  label: string;
};

const VISUALS: Record<ServiceId | "common" | "custom", ServiceVisual> = {
  common: {
    icon: "📱",
    badgeClass: "bg-slate-100 text-slate-700",
    accentClass: "border-l-slate-400",
    label: "共通",
  },
  line: {
    icon: "💬",
    badgeClass: "bg-emerald-100 text-emerald-800",
    accentClass: "border-l-emerald-500",
    label: "LINE",
  },
  mobile_suica: {
    icon: "🚆",
    badgeClass: "bg-sky-100 text-sky-800",
    accentClass: "border-l-sky-500",
    label: "Suica",
  },
  paypay: {
    icon: "💳",
    badgeClass: "bg-red-100 text-red-800",
    accentClass: "border-l-red-500",
    label: "PayPay",
  },
  rakuten_pay: {
    icon: "🧧",
    badgeClass: "bg-rose-100 text-rose-800",
    accentClass: "border-l-rose-500",
    label: "楽天ペイ",
  },
  au_pay: {
    icon: "🟠",
    badgeClass: "bg-orange-100 text-orange-800",
    accentClass: "border-l-orange-500",
    label: "au PAY",
  },
  bank: {
    icon: "🏦",
    badgeClass: "bg-indigo-100 text-indigo-800",
    accentClass: "border-l-indigo-500",
    label: "銀行・証券",
  },
  authenticator: {
    icon: "🔐",
    badgeClass: "bg-violet-100 text-violet-800",
    accentClass: "border-l-violet-500",
    label: "認証アプリ",
  },
  instagram: {
    icon: "📷",
    badgeClass: "bg-fuchsia-100 text-fuchsia-800",
    accentClass: "border-l-fuchsia-500",
    label: "Instagram",
  },
  x: {
    icon: "𝕏",
    badgeClass: "bg-zinc-100 text-zinc-800",
    accentClass: "border-l-zinc-500",
    label: "X",
  },
  game: {
    icon: "🎮",
    badgeClass: "bg-cyan-100 text-cyan-800",
    accentClass: "border-l-cyan-500",
    label: "ゲーム",
  },
  custom: {
    icon: "✏️",
    badgeClass: "bg-teal-100 text-teal-800",
    accentClass: "border-l-teal-500",
    label: "カスタム",
  },
};

export function getServiceVisual(
  serviceId: ServiceId | "common" | "custom",
): ServiceVisual {
  return VISUALS[serviceId] ?? VISUALS.common;
}
