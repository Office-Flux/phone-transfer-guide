import type { AffiliateOffer, AffiliatePlacement } from "@/types";

/**
 * ASPリンクは `href` だけ差し替えれば反映されます。
 * 審査前はプレースホルダURLのまま運用し、active で出し分けできます。
 *
 * 掲載枠:
 * 1. スマホ買取 … active
 * 2. スマホアクセサリー（カバー・フィルム） … active
 * 3. お得なかけ放題プラン … active
 * 4. 誰でも契約できるスマホ … active
 */
export const AFFILIATE_OFFERS: AffiliateOffer[] = [
  {
    id: "buyback-home",
    placement: "home_hero",
    title: "あなたの携帯・スマホ、実は高く売れるんです！",
    description:
      "初期化前に査定額の目安を確認。下取りより高く売れることも多いです。",
    ctaLabel: "買取相場を見る",
    href: "https://px.a8.net/svt/ejp?a8mat=4BAA9F+1823JM+1SOW+ZQ80I",
    pixelSrc: "https://www10.a8.net/0.gif?a8mat=4BAA9F+1823JM+1SOW+ZQ80I",
    active: true,
  },
  {
    id: "unlimited-setup",
    placement: "setup_plan",
    title: "お得なかけ放題プラン",
    description:
      "今のスマホ回線そのままで、通話料を抑えられるかけ放題。機種変更しなくても始められます。",
    ctaLabel: "かけ放題プランを見る",
    href: "https://px.a8.net/svt/ejp?a8mat=4BAA9F+QSJ02+7JY+44WQ41",
    pixelSrc: "https://www19.a8.net/0.gif?a8mat=4BAA9F+QSJ02+7JY+44WQ41",
    imageSrc:
      "https://www26.a8.net/svt/bgt?aid=260820339045&wid=001&eno=01&mid=s00000000979025011000&mc=1",
    active: true,
  },
  {
    id: "easy-phone-checklist",
    placement: "checklist_before_done",
    title: "だれでもモバイル｜審査なし回線",
    description:
      "身分証と銀行口座があれば申し込みやすい携帯回線。機種変更の乗り換え先として検討できます。",
    ctaLabel: "だれでもモバイルを見る",
    href: "https://px.a8.net/svt/ejp?a8mat=4BADDI+3R5F3M+4G6O+1TK94X",
    pixelSrc: "https://www10.a8.net/0.gif?a8mat=4BADDI+3R5F3M+4G6O+1TK94X",
    imageSrc:
      "https://www26.a8.net/svt/bgt?aid=260824374227&wid=001&eno=01&mid=s00000020760011012000&mc=1",
    active: true,
  },
  {
    id: "buyback-offers-1",
    placement: "offers_buyback",
    title: "あなたの携帯・スマホ、実は高く売れるんです！",
    description:
      "機種変更後の旧端末を、高く・安全に買い取るサービス。付属品が揃っているほど査定が有利です。",
    ctaLabel: "買取サービスを見る",
    href: "https://px.a8.net/svt/ejp?a8mat=4BAA9F+1823JM+1SOW+ZQ80I",
    pixelSrc: "https://www10.a8.net/0.gif?a8mat=4BAA9F+1823JM+1SOW+ZQ80I",
    active: true,
  },
  {
    id: "buyback-offers-2",
    placement: "offers_buyback",
    title: "モバゾ｜スマホ買取",
    description:
      "使わなくなった携帯・スマホの買取査定。機種変更後の旧端末にも対応。",
    ctaLabel: "モバゾで査定する",
    href: "https://px.a8.net/svt/ejp?a8mat=4BA75C+34IY42+5NTS+60H7L",
    pixelSrc: "https://www10.a8.net/0.gif?a8mat=4BA75C+34IY42+5NTS+60H7L",
    imageSrc:
      "https://www22.a8.net/svt/bgt?aid=260816304189&wid=001&eno=01&mid=s00000026416001010000&mat=4BA75C-34IY42-5NTS-60H7L",
    active: true,
  },
  {
    id: "accessories-offers",
    placement: "offers_accessories",
    title: "スマホカバー・フィルム",
    description:
      "新端末の到着日にすぐ装着できるよう、機種に合うカバーと画面保護フィルムを先に揃えておきましょう。",
    ctaLabel: "カバー・フィルムを見る",
    href: "https://rpx.a8.net/svt/ejp?a8mat=4BA75B+2JORXU+2HOM+656YP&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26081645604_4BA75B_2JORXU_2HOM_656YP%3Fpc%3Dhttp%253A%252F%252Fwww.rakuten.co.jp%252F%26m%3Dhttp%253A%252F%252Fm.rakuten.co.jp%252F",
    pixelSrc: "https://www10.a8.net/0.gif?a8mat=4BA75B+2JORXU+2HOM+656YP",
    imageSrc: "https://hbb.afl.rakuten.co.jp/hsb/0ec09ba3.bc2429d5.0eb4bbaa.95151395/",
    active: true,
  },
  {
    id: "unlimited-offers",
    placement: "offers_unlimited",
    title: "BB.exciteでんわ｜かけ放題",
    description:
      "専用アプリから発信するだけで通話料が安くなる。5分・10分かけ放題や無制限プランも選べます。",
    ctaLabel: "かけ放題を見る",
    href: "https://px.a8.net/svt/ejp?a8mat=4BAA9F+QSJ02+7JY+44WQ41",
    pixelSrc: "https://www19.a8.net/0.gif?a8mat=4BAA9F+QSJ02+7JY+44WQ41",
    imageSrc:
      "https://www26.a8.net/svt/bgt?aid=260820339045&wid=001&eno=01&mid=s00000000979025011000&mc=1",
    active: true,
  },
  {
    id: "easy-phone-offers",
    placement: "offers_easy_phone",
    title: "だれでもモバイル｜審査なし回線",
    description:
      "身分証と銀行口座があれば申し込みやすい携帯回線。乗り換え先の候補としてチェックできます。",
    ctaLabel: "だれでもモバイルを見る",
    href: "https://px.a8.net/svt/ejp?a8mat=4BADDI+3R5F3M+4G6O+1TK94X",
    pixelSrc: "https://www10.a8.net/0.gif?a8mat=4BADDI+3R5F3M+4G6O+1TK94X",
    imageSrc:
      "https://www26.a8.net/svt/bgt?aid=260824374227&wid=001&eno=01&mid=s00000020760011012000&mc=1",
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
