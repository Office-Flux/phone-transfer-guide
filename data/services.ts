import type { ServiceDefinition, ServiceId } from "@/types";
import { DEFAULT_PRESET_SERVICE_IDS } from "@/types";

export const SERVICES: ServiceDefinition[] = [
  {
    id: "line",
    name: "LINE",
    category: "messenger",
    description: "トークバックアップとアカウント引き継ぎ",
    instructions:
      "機種変更前にメールアドレス／パスワード登録と「アカウント引き継ぎ」をONにし、トーク履歴をiCloudまたはGoogleドライブへバックアップしてください。引き継ぎ設定には有効期限があるため、当日〜直前に操作するのが安全です。新端末では電話番号認証後にバックアップからトークを復元します。スタンプや購入済みコンテンツも復元後に確認しましょう。",
    officialUrl: "https://help.line.me/line/?contentId=20007388",
    preset: true,
  },
  {
    id: "mobile_suica",
    name: "モバイルSuica / 交通系IC",
    category: "transit",
    description: "サーバーへの残高預け入れ・機種変更手続き",
    instructions:
      "モバイルSuicaは端末内の残高をサーバーへ預け入れてから機種変更します。旧端末のアプリで「機種変更」または残高預け入れを完了し、新端末で同じ会員情報から受け取ります。Apple Pay / Googleウォレット利用時も、ウォレット側の削除・再設定手順を確認してください。預け入れ前に端末を初期化すると残高が消える恐れがあります。PASMO等ほかの交通系ICも同様に各社手順を確認してください。",
    officialUrl:
      "https://www.jreast.co.jp/mobilesuica/support/howto/change/",
    preset: true,
  },
  {
    id: "paypay",
    name: "PayPay / キャッシュレス",
    category: "payment",
    description: "ログイン情報・残高・ポイントの確認",
    instructions:
      "電話番号・パスワード・支払い用PINを確認し、残高やPayPayポイントをメモしておくと安心です。新端末ではSMS認証や機種変更検知の案内に従いログインし、銀行口座・カードの紐付けとバーコード決済が使えるか確認します。ほかのキャッシュレス決済も同様にログイン手段を控えておきましょう。",
    officialUrl: "https://paypay.ne.jp/help/c0021/",
    preset: true,
  },
  {
    id: "rakuten_pay",
    name: "楽天ペイ",
    category: "payment",
    description: "楽天IDログインと残高確認",
    instructions:
      "楽天IDとパスワード、二段階認証の設定を確認し、楽天キャッシュ残高を把握しておきましょう。新端末では楽天ペイアプリを入れ直し、楽天IDでログイン後にバーコード決済・ポイント利用ができるか確認します。",
    officialUrl: "https://checkout.rakuten.co.jp/rpay/guide/",
  },
  {
    id: "au_pay",
    name: "au PAY",
    category: "payment",
    description: "au ID・残高・プリペイドカード",
    instructions:
      "au IDのログイン情報と残高・ポイントを確認します。プリペイドカード機能を使っている場合は、機種変更時の再設定手順をauの案内で確認してください。新端末ではau PAYアプリにau IDでログインし、決済ができるかテストします。",
    officialUrl: "https://www.au.com/support/service/mobile/procedure/change/",
  },
  {
    id: "bank",
    name: "銀行・証券アプリ",
    category: "finance",
    description: "セキュリティ再設定・ワンタイムパスワードの確認",
    instructions:
      "銀行・証券アプリは機種変更時にワンタイムパスワードや端末証明書の再発行が必要なことが多いです。旧端末を初期化する前に、各社の「機種変更」「トークン移行」手順を確認し、必要なら解除手続きを行ってください。キャッシュカードや口座番号、取引暗証番号を手元に用意し、新端末で本人確認・再登録後に残高照会や振込が使えるか確認します。",
    officialUrl: "https://www.zenginkyo.or.jp/article/tag-c/transfer/",
    preset: true,
  },
  {
    id: "authenticator",
    name: "二段階認証アプリ",
    category: "security",
    description: "Google Authenticator等のアカウント移行",
    instructions:
      "Google Authenticatorはメニューからアカウントをエクスポート（QR）し、新端末で読み込みます。Microsoft AuthenticatorやAuthyなどクラウド同期対応アプリは公式の移行手順に従ってください。あわせて各サービスのバックアップコードを控えておき、旧端末の初期化前に新端末でワンタイムコードが発行できることを確認します。",
    officialUrl:
      "https://support.google.com/accounts/answer/1066447?hl=ja",
    preset: true,
  },
  {
    id: "instagram",
    name: "Instagram",
    category: "sns",
    description: "ログイン情報と二段階認証",
    instructions:
      "メール・電話番号・パスワードを確認し、認証アプリ利用時は移行またはバックアップコードを用意します。新端末でログイン後、不審なログイン通知がないか確認してください。",
    officialUrl: "https://help.instagram.com/374546259294234",
  },
  {
    id: "x",
    name: "X（旧Twitter）",
    category: "sns",
    description: "ログイン・認証アプリの確認",
    instructions:
      "ユーザー名・メール・パスワードと二要素認証のバックアップコードを控えます。新端末でログイン後、連携アプリや通知設定を確認してください。",
    officialUrl: "https://help.x.com/ja/managing-your-account",
  },
  {
    id: "game",
    name: "ゲームアプリ",
    category: "game",
    description: "アカウント連携・引き継ぎコードの発行",
    instructions:
      "各ゲームの「引き継ぎ」「データ連携」から引き継ぎコードを発行し、紙やパスワードマネージャーにも保存します。Google / Apple / メーカーアカウント連携済みかも確認してください。コード発行後に旧端末を初期化すると復元できなくなることがあります。新端末ではコードまたはアカウント連携で復元し、課金アイテムや進行状況を確認します。",
    officialUrl: "https://www.apple.com/jp/support/",
    preset: true,
  },
];

export const PRESET_SERVICE_IDS: ServiceId[] = DEFAULT_PRESET_SERVICE_IDS;

/** Shared guidance for common (non-service-specific) tasks. */
export const COMMON_GUIDE = {
  instructions:
    "機種変更では、バックアップ・SIM/eSIM移行・主要アプリのログイン確認・旧端末の初期化の順が安全です。おサイフケータイや認証アプリなど端末依存のデータは、初期化の前に必ず移行を完了してください。",
  officialUrl: "https://support.apple.com/ja-jp/118284",
} as const;

export function getServiceById(id: string): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.id === id);
}

export function getPresetServices(): ServiceDefinition[] {
  return SERVICES.filter((s) => s.preset);
}

export function resolveGuide(serviceId: ServiceId | "common" | "custom"): {
  instructions?: string;
  officialUrl?: string;
} {
  if (serviceId === "common") return { ...COMMON_GUIDE };
  if (serviceId === "custom") return {};
  const service = getServiceById(serviceId);
  if (!service) return {};
  return {
    instructions: service.instructions,
    officialUrl: service.officialUrl,
  };
}
