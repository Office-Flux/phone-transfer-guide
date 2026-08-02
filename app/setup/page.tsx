"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AffiliateSlot } from "@/components/affiliate/AffiliateSlot";
import { ServicePicker } from "@/components/ServicePicker";
import { TransferDatePicker } from "@/components/TransferDatePicker";
import { useAppState } from "@/hooks/useAppState";
import type { ServiceId } from "@/types";

export default function SetupPage() {
  const router = useRouter();
  const { state, saveSetup } = useAppState();
  const [selected, setSelected] = useState<ServiceId[] | null>(null);
  const [transferDate, setTransferDate] = useState<string | null | undefined>(
    undefined,
  );

  const selectedIds = selected ?? state.selectedServiceIds;
  const dateValue =
    transferDate === undefined ? state.transferDate : transferDate;

  const canSave = selectedIds.length > 0 && Boolean(dateValue);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave || !dateValue) return;
    saveSetup(selectedIds, dateValue);
    router.push("/checklist");
  };

  return (
    <main className="px-4 pt-8">
      <header className="mb-6">
        <p className="text-sm font-medium text-teal-800">セットアップ</p>
        <h1 className="font-display mt-1 text-3xl text-slate-900">
          使うサービスを選ぶ
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          選択した内容から、機種変更前・当日・後のタスクを自動生成します。
        </p>
      </header>

      <form onSubmit={onSubmit} className="space-y-8 pb-8">
        <TransferDatePicker value={dateValue} onChange={setTransferDate} />

        <div>
          <h2 className="mb-3 text-sm font-medium text-slate-700">
            利用中のアプリ・サービス
          </h2>
          <ServicePicker selected={selectedIds} onChange={setSelected} />
        </div>

        <AffiliateSlot placement="setup_carrier" />

        <button
          type="submit"
          disabled={!canSave}
          className="w-full rounded-2xl bg-teal-700 px-4 py-3.5 text-sm font-semibold text-white enabled:hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          チェックリストを生成する
        </button>
      </form>
    </main>
  );
}
