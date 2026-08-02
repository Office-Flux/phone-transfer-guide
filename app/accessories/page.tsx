import { AffiliateSlot } from "@/components/affiliate/AffiliateSlot";

export default function AccessoriesPage() {
  return (
    <main className="px-4 pt-8 pb-4">
      <header className="mb-6">
        <p className="text-sm font-medium text-teal-800">周辺機器・サービス</p>
        <h1 className="font-display mt-1 text-3xl text-slate-900">
          新端末の準備
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          ケースやフィルム、買取・保険など、機種変更のついでに揃えたいものをまとめました。リンク先は
          <code className="mx-1 rounded bg-slate-100 px-1 text-xs">
            data/affiliates.ts
          </code>
          で差し替えできます。
        </p>
      </header>

      <div className="space-y-4">
        <section>
          <h2 className="mb-2 text-sm font-semibold text-slate-700">ケース</h2>
          <AffiliateSlot placement="accessories_case" />
        </section>
        <section>
          <h2 className="mb-2 text-sm font-semibold text-slate-700">
            ガラスフィルム
          </h2>
          <AffiliateSlot placement="accessories_film" />
        </section>
        <section>
          <h2 className="mb-2 text-sm font-semibold text-slate-700">
            買取・下取り
          </h2>
          <AffiliateSlot placement="trade_in" />
        </section>
        <section>
          <h2 className="mb-2 text-sm font-semibold text-slate-700">
            保険・補償
          </h2>
          <AffiliateSlot placement="insurance" />
        </section>
      </div>
    </main>
  );
}
