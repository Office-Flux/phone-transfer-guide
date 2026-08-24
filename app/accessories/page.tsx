import { AffiliateSlot } from "@/components/affiliate/AffiliateSlot";
import { getOffers } from "@/data/affiliates";

export default function OffersPage() {
  const showUnlimited = getOffers("offers_unlimited").length > 0;
  const showEasyPhone = getOffers("offers_easy_phone").length > 0;

  return (
    <main className="px-4 pt-8 pb-4">
      <header className="mb-6">
        <p className="text-sm font-medium text-teal-800">お得情報</p>
        <h1 className="font-display mt-1 text-3xl text-slate-900">
          機種変更と一緒にチェック
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          旧端末の買取や、カバー・フィルム、かけ放題プラン、契約しやすい回線など、機種変更と一緒にチェックしたいものをまとめました。
        </p>
      </header>

      <div className="space-y-4">
        <section>
          <h2 className="mb-2 text-sm font-semibold text-slate-700">
            スマホ買取
          </h2>
          <AffiliateSlot placement="offers_buyback" all />
        </section>
        <section>
          <h2 className="mb-2 text-sm font-semibold text-slate-700">
            カバー・フィルム
          </h2>
          <AffiliateSlot placement="offers_accessories" />
        </section>
        {showUnlimited ? (
          <section>
            <h2 className="mb-2 text-sm font-semibold text-slate-700">
              お得なかけ放題プラン
            </h2>
            <AffiliateSlot placement="offers_unlimited" />
          </section>
        ) : null}
        {showEasyPhone ? (
          <section>
            <h2 className="mb-2 text-sm font-semibold text-slate-700">
              誰でも契約できるスマホ
            </h2>
            <AffiliateSlot placement="offers_easy_phone" />
          </section>
        ) : null}
      </div>
    </main>
  );
}
