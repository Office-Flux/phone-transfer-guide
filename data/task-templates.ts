import type { TaskTemplate } from "@/types";

export const TASK_TEMPLATES: TaskTemplate[] = [
  // ---- Common ----
  {
    id: "common-backup",
    serviceId: "common",
    phase: "before",
    title: "写真・連絡先・アプリデータのバックアップ",
    tips: [
      "iPhone: iCloudまたはパソコンへバックアップ",
      "Android: Googleアカウント同期とメーカーバックアップを確認",
      "WhatsApp等、個別バックアップが必要なアプリも忘れずに",
    ],
    daysBefore: 7,
  },
  {
    id: "common-2fa",
    serviceId: "common",
    phase: "before",
    title: "二段階認証・認証アプリの確認",
    tips: [
      "Google Authenticator等の移行方法を確認（QRエクスポートなど）",
      "SMS認証が使える端末・番号を控えておく",
      "バックアップコードを安全な場所に保存",
    ],
    daysBefore: 5,
  },
  {
    id: "common-accounts-list",
    serviceId: "common",
    phase: "before",
    title: "重要なアプリとログイン情報のリスト化",
    tips: [
      "メール・パスワードマネージャーが使えるか確認",
      "端末にしかないメモがないかチェック",
    ],
    daysBefore: 7,
  },
  {
    id: "common-sim-esim",
    serviceId: "common",
    phase: "day",
    title: "SIM / eSIM の移行",
    tips: [
      "物理SIMはトレイを開けて入れ替え",
      "eSIMはキャリアの手順でQRまたはアプリから再発行",
      "回線が通るまでWi-Fiでログイン作業を進めても可",
    ],
    daysBefore: 0,
  },
  {
    id: "common-restore",
    serviceId: "common",
    phase: "day",
    title: "新端末の初期設定とバックアップ復元",
    tips: [
      "旧端末の近くでクイックスタート / ケーブル転送を利用",
      "復元後、主要アプリが起動するか確認",
    ],
    daysBefore: 0,
  },
  {
    id: "common-verify-apps",
    serviceId: "common",
    phase: "after",
    title: "主要アプリのログインと通知設定を確認",
    tips: [
      "メール・メッセンジャー・決済アプリの動作確認",
      "通知許可を必要なものだけオンに",
    ],
    daysBefore: -1,
  },
  {
    id: "common-wipe-old",
    serviceId: "common",
    phase: "after",
    title: "旧端末の初期化（すべての手続き完了後）",
    tips: [
      "おサイフケータイ・Suica・電子マネーの移行完了を必ず確認",
      "「すべてのコンテンツと設定を消去」を実行",
      "買取・下取りに出す場合は付属品も揃える",
    ],
    daysBefore: -3,
  },

  // ---- LINE ----
  {
    id: "line-prepare",
    serviceId: "line",
    phase: "before",
    title: "LINEアカウント引き継ぎの準備",
    tips: [
      "メールアドレスとパスワードを登録・確認",
      "「アカウント引き継ぎ」をON（36時間有効など期限に注意）",
      "トーク履歴のバックアップ（iCloud / Googleドライブ）を実行",
    ],
    daysBefore: 3,
  },
  {
    id: "line-restore",
    serviceId: "line",
    phase: "day",
    title: "新端末でLINEにログイン・トーク復元",
    tips: [
      "電話番号でログインし、認証コードを入力",
      "トーク履歴をバックアップから復元",
      "スタンプ・購入済みコンテンツが揃っているか確認",
    ],
    daysBefore: 0,
  },

  // ---- Mobile Suica ----
  {
    id: "suica-deposit",
    serviceId: "mobile_suica",
    phase: "before",
    title: "交通系ICの残高をサーバーへ預け入れ",
    tips: [
      "旧端末でモバイルSuica等のアプリを開き「機種変更」または「残高の預け入れ」",
      "サーバーへの預け入れ完了まで初期化しない",
      "Apple Pay / Googleウォレットからも削除・移行手順を確認",
      "未完了のまま初期化すると残高が消える恐れあり",
    ],
    daysBefore: 2,
  },
  {
    id: "suica-restore",
    serviceId: "mobile_suica",
    phase: "day",
    title: "新端末でモバイルSuicaを再設定",
    tips: [
      "同じ会員情報でログインし、預け入れ残高を受け取る",
      "エクスプレス設定・オートチャージを再設定",
    ],
    daysBefore: 0,
  },

  // ---- PayPay ----
  {
    id: "paypay-check",
    serviceId: "paypay",
    phase: "before",
    title: "キャッシュレス決済のログイン情報を確認",
    tips: [
      "電話番号・パスワード・PINを確認",
      "残高・ポイント残高をメモしておくと安心",
      "本人確認済みかアプリ内で確認",
      "他のPay系アプリも同様にログイン手段を確認",
    ],
    daysBefore: 3,
  },
  {
    id: "paypay-login",
    serviceId: "paypay",
    phase: "day",
    title: "新端末でPayPayにログイン",
    tips: [
      "SMS認証や機種変更検知がある場合は案内に従う",
      "支払い用カード・銀行口座の紐付けを確認",
    ],
    daysBefore: 0,
  },

  // ---- Rakuten Pay ----
  {
    id: "rakuten-pay-check",
    serviceId: "rakuten_pay",
    phase: "before",
    title: "楽天ペイ・楽天IDの確認",
    tips: [
      "楽天IDとパスワードを確認",
      "楽天キャッシュ残高を確認",
      "二段階認証の設定状況をチェック",
    ],
    daysBefore: 3,
  },
  {
    id: "rakuten-pay-login",
    serviceId: "rakuten_pay",
    phase: "day",
    title: "新端末で楽天ペイにログイン",
    tips: ["楽天IDでログインし、バーコード決済が使えるか確認"],
    daysBefore: 0,
  },

  // ---- au PAY ----
  {
    id: "aupay-check",
    serviceId: "au_pay",
    phase: "before",
    title: "au PAY / au ID の確認",
    tips: [
      "au IDログイン情報を確認",
      "残高・ポイントを確認",
      "プリペイドカード機能を使っている場合は移行手順を確認",
    ],
    daysBefore: 3,
  },
  {
    id: "aupay-login",
    serviceId: "au_pay",
    phase: "day",
    title: "新端末でau PAYにログイン",
    tips: ["au IDでログインし、決済ができるか確認"],
    daysBefore: 0,
  },

  // ---- Bank / Securities ----
  {
    id: "bank-prepare",
    serviceId: "bank",
    phase: "before",
    title: "銀行・証券アプリのセキュリティ再設定を確認",
    tips: [
      "機種変更前に「トークン移行」「証明書のバックアップ」手順を各社で確認",
      "アプリによっては旧端末の初期化前に解除が必要",
      "キャッシュカード・口座番号・取引暗証を手元に用意",
    ],
    daysBefore: 5,
  },
  {
    id: "bank-setup",
    serviceId: "bank",
    phase: "after",
    title: "新端末で銀行・証券アプリを再登録",
    tips: [
      "アプリを再インストールし、本人確認・ワンタイムパスワードを再設定",
      "残高照会・振込・取引が問題なく使えるか確認",
    ],
    daysBefore: -1,
  },

  // ---- Authenticator / 2FA apps ----
  {
    id: "auth-export",
    serviceId: "authenticator",
    phase: "before",
    title: "認証アプリのアカウントをエクスポート・移行準備",
    tips: [
      "Google Authenticator: メニューからアカウントをエクスポート（QR）",
      "Microsoft Authenticator / Authy など利用中アプリの公式移行手順を確認",
      "各サービスのバックアップコードを必ず控える",
      "旧端末を初期化する前に新端末へ移行完了させる",
    ],
    daysBefore: 5,
  },
  {
    id: "auth-import",
    serviceId: "authenticator",
    phase: "day",
    title: "新端末で認証アプリを復元",
    tips: [
      "新端末に認証アプリをインストールし、エクスポートQRやクラウド同期で復元",
      "主要サービスのログインでワンタイムコードが使えるか確認",
    ],
    daysBefore: 0,
  },

  // ---- Instagram ----
  {
    id: "ig-prepare",
    serviceId: "instagram",
    phase: "before",
    title: "Instagramのログイン・二段階認証を確認",
    tips: [
      "メール・電話番号・パスワードを確認",
      "認証アプリ利用時は移行またはバックアップコードを用意",
    ],
    daysBefore: 3,
  },
  {
    id: "ig-login",
    serviceId: "instagram",
    phase: "day",
    title: "新端末でInstagramにログイン",
    tips: ["ログイン後、不審な端末通知がないか確認"],
    daysBefore: 0,
  },

  // ---- X ----
  {
    id: "x-prepare",
    serviceId: "x",
    phase: "before",
    title: "Xアカウントのログイン・認証を確認",
    tips: [
      "ユーザー名・メール・パスワードを確認",
      "二要素認証のバックアップコードを控える",
    ],
    daysBefore: 3,
  },
  {
    id: "x-login",
    serviceId: "x",
    phase: "day",
    title: "新端末でXにログイン",
    tips: ["ログイン後、連携アプリや通知設定を確認"],
    daysBefore: 0,
  },

  // ---- Game ----
  {
    id: "game-transfer-code",
    serviceId: "game",
    phase: "before",
    title: "ゲームの引き継ぎコード発行・アカウント連携",
    tips: [
      "各ゲームの「引き継ぎ」「データ連携」メニューからコードを発行",
      "Google / Apple / メーカーアカウント連携済みか確認",
      "スクショだけでなく紙やパスワードマネージャーにも保存",
      "発行後に旧端末を初期化しないこと",
    ],
    daysBefore: 5,
  },
  {
    id: "game-restore",
    serviceId: "game",
    phase: "day",
    title: "新端末でゲームデータを引き継ぎ",
    tips: [
      "引き継ぎコードまたはアカウント連携で復元",
      "課金アイテム・ランクが戻っているか確認",
    ],
    daysBefore: 0,
  },
];
