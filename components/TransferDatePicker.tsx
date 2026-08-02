"use client";

type Props = {
  value: string | null;
  onChange: (value: string | null) => void;
};

export function TransferDatePicker({ value, onChange }: Props) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        機種変更予定日
      </span>
      <input
        type="date"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value || null)}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
      />
      <span className="mt-2 block text-xs text-slate-500">
        日付を入れると、何日前に何をすべきか逆算して表示します。
      </span>
    </label>
  );
}
