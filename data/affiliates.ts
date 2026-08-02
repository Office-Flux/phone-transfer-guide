import type { AffiliateOffer, AffiliatePlacement } from "@/types";

/**
 * ASPリンクは `href` だけ差し替えれば反映されます。
 * 審査前はプレースホルダURLのまま運用し、active で出し分けできます。
 */
export const AFFILIATE_OFFERS: AffiliateOffer[] = [
  {
    id: "carrier-compare",
    placement: "setup_carrier",
    title: "乗り換え先の料金を比較する",
    description:
      "大手キャリア・格安SIMのプランを比較して、月額を抑えつつ回線品質もチェック。",
    ctaLabel: "料金プランを見る",
    href: "https://example.com/aff/carrier-compare?tag=REPLACE_ME",
    active: true,
  },
  {
    id: "home-trade-in",
    placement: "home_hero",
    title: "旧スマホの買取相場をチェック",
    description: "初期化前に査定額の目安を確認。下取りより高く売れることも。",
    ctaLabel: "買取相場を見る",
    href: "https://example.com/aff/trade-in?tag=REPLACE_ME",
    active: true,
  },
  {
    id: "checklist-case",
    placement: "checklist_before_done",
    title: "新端末用のケースを先に用意",
    description: "到着日にすぐ装着できるよう、機種名で合うケースを選んでおきましょう。",
    ctaLabel: "ケースを探す",
    href: "https://example.com/aff/case?tag=REPLACE_ME",
    active: true,
  },
  {
    id: "acc-case",
    placement: "accessories_case",
    title: "おすすめスマホケース",
    description: "落下対策・ワイヤレス充電対応など、用途別の人気ケース。",
    ctaLabel: "ケース一覧へ",
    href: "https://example.com/aff/case?tag=REPLACE_ME",
    active: true,
  },
  {
    id: "acc-film",
    placement: "accessories_film",
    title: "ガラスフィルム",
    description: "指紋防止・ブルーライトカットなど、貼りやすいフィルムを比較。",
    ctaLabel: "フィルムを見る",
    href: "https://example.com/aff/film?tag=REPLACE_ME",
    active: true,
  },
  {
    id: "trade-in",
    placement: "trade_in",
    title: "スマホ買取・下取り",
    description: "データ移行完了後の旧端末を、高く・安全に手放す方法を比較。",
    ctaLabel: "買取サービスを見る",
    href: "https://example.com/aff/trade-in?tag=REPLACE_ME",
    active: true,
  },
  {
    id: "insurance",
    placement: "insurance",
    title: "スマホ保険・補償",
    description: "画面割れ・水没に備える月額補償。キャリア補償以外の選択肢も。",
    ctaLabel: "保険・補償を見る",
    href: "https://example.com/aff/insurance?tag=REPLACE_ME",
    active: true,
  },
];

export function getOffer(
  placement: AffiliatePlacement,
): AffiliateOffer | undefined {
  return AFFILIATE_OFFERS.find((o) => o.placement === placement && o.active);
}

export function getOffers(
  placement: AffiliatePlacement,
): AffiliateOffer[] {
  return AFFILIATE_OFFERS.filter((o) => o.placement === placement && o.active);
}
