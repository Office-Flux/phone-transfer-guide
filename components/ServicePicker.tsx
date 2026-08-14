"use client";

import { SERVICES } from "@/data/services";
import type { ServiceId } from "@/types";

type Props = {
  selected: ServiceId[];
  onChange: (ids: ServiceId[]) => void;
};

const CATEGORY_LABEL: Record<string, string> = {
  messenger: "メッセージ",
  payment: "電子マネー・Pay",
  transit: "交通系",
  finance: "金融",
  security: "セキュリティ",
  sns: "SNS",
  game: "ゲーム",
};

export function ServicePicker({ selected, onChange }: Props) {
  const toggle = (id: ServiceId) => {
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  const categories = [...new Set(SERVICES.map((s) => s.category))];

  return (
    <div className="space-y-5">
      {categories.map((category) => (
        <section key={category}>
          <h3 className="mb-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            {CATEGORY_LABEL[category] ?? category}
          </h3>
          <ul className="space-y-2">
            {SERVICES.filter((s) => s.category === category).map((service) => {
              const checked = selected.includes(service.id);
              return (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => toggle(service.id)}
                    aria-pressed={checked}
                    className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                      checked
                        ? "border-teal-600 bg-teal-50/80"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs ${
                        checked
                          ? "border-teal-700 bg-teal-700 text-white"
                          : "border-slate-300 bg-white text-transparent"
                      }`}
                      aria-hidden
                    >
                      ✓
                    </span>
                    <span>
                      <span className="block font-medium text-slate-900">
                        {service.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-slate-600">
                        {service.description}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
