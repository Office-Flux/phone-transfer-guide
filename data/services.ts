import type { ServiceDefinition } from "@/types";

export const SERVICES: ServiceDefinition[] = [
  {
    id: "line",
    name: "LINE",
    category: "messenger",
    description: "トーク・スタンプ・アカウント引き継ぎ",
  },
  {
    id: "mobile_suica",
    name: "モバイルSuica",
    category: "transit",
    description: "残高預け入れ・機種変更手続きが必須",
  },
  {
    id: "paypay",
    name: "PayPay",
    category: "payment",
    description: "残高・ポイント・本人確認の確認",
  },
  {
    id: "rakuten_pay",
    name: "楽天ペイ",
    category: "payment",
    description: "楽天IDログインと残高確認",
  },
  {
    id: "au_pay",
    name: "au PAY",
    category: "payment",
    description: "au ID・残高・プリペイドカード",
  },
  {
    id: "bank",
    name: "銀行アプリ",
    category: "finance",
    description: "ワンタイムパスワード・生体認証の再設定",
  },
  {
    id: "instagram",
    name: "Instagram",
    category: "sns",
    description: "ログイン情報と二段階認証",
  },
  {
    id: "x",
    name: "X（旧Twitter）",
    category: "sns",
    description: "ログイン・認証アプリの確認",
  },
  {
    id: "game",
    name: "ゲーム（汎用）",
    category: "game",
    description: "引き継ぎコード発行・アカウント連携",
  },
];

export function getServiceById(id: string): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.id === id);
}
