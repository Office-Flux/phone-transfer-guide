"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AffiliateSlot } from "@/components/affiliate/AffiliateSlot";
import { ServicePicker } from "@/components/ServicePicker";
import { TransferDatePicker } from "@/components/TransferDatePicker";
import { getPresetServices } from "@/data/services";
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
  const presets = getPresetServices();

  const canSave = selectedIds.length > 0;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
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
          引き継ぎで失敗しやすい主要サービスは最初から選択済みです。不要なものは外し、使うものだけ残してください。
        </p>
      </header>

      <div className="mb-6 rounded-2xl border border-teal-800/10 bg-teal-50/60 px-4 py-3">
        <p className="text-xs font-semibold tracking-wide text-teal-800 uppercase">
          プリセット
        </p>
        <ul className="mt-2 space-y-1.5">
          {presets.map((service) => (
            <li key={service.id} className="text-sm text-slate-700">
              <span className="font-medium">{service.name}</span>
              <span className="text-slate-500"> — {service.description}</span>
            </li>
          ))}
        </ul>
      </div>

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
          チェックリストを保存する
        </button>
      </form>
    </main>
  );
}
