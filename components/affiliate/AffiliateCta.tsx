"use client";

import type { AffiliateOffer } from "@/types";

type Props = {
  offer: AffiliateOffer;
  compact?: boolean;
};

export function AffiliateCta({ offer, compact = false }: Props) {
  return (
    <a
      href={offer.href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className={`group block rounded-2xl border border-teal-800/15 bg-gradient-to-br from-teal-50 to-slate-50 transition hover:border-teal-600/40 hover:shadow-md ${
        compact ? "p-3" : "p-4"
      }`}
    >
      <p className="text-[11px] font-medium tracking-wide text-teal-700 uppercase">
        おすすめ
      </p>
      <p
        className={`mt-1 font-semibold text-slate-900 ${
          compact ? "text-sm" : "text-base"
        }`}
      >
        {offer.title}
      </p>
      <p className={`mt-1 text-slate-600 ${compact ? "text-xs" : "text-sm"}`}>
        {offer.description}
      </p>
      <span
        className={`mt-3 inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3 py-2 font-medium text-white transition group-hover:bg-teal-800 ${
          compact ? "text-xs" : "text-sm"
        }`}
      >
        {offer.ctaLabel}
        <span aria-hidden>→</span>
      </span>
    </a>
  );
}
