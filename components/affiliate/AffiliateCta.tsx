"use client";

import type { AffiliateOffer } from "@/types";

type Props = {
  offer: AffiliateOffer;
  compact?: boolean;
};

export function AffiliateCta({ offer, compact = false }: Props) {
  return (
    <div className="relative">
      {offer.pixelSrc ? (
        // A8インプレッション計測
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={offer.pixelSrc}
          width={1}
          height={1}
          alt=""
          className="pointer-events-none absolute h-px w-px opacity-0"
          aria-hidden
        />
      ) : null}
      <a
        href={offer.href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className={`group block overflow-hidden rounded-2xl border border-teal-800/15 bg-gradient-to-br from-teal-50 to-slate-50 transition hover:border-teal-600/40 hover:shadow-md ${
          compact ? "p-3" : "p-4"
        }`}
      >
        {offer.imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={offer.imageSrc}
            alt={offer.title}
            className={`mb-3 w-full rounded-xl object-contain ${
              compact ? "max-h-40" : "max-h-56"
            }`}
          />
        ) : null}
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
    </div>
  );
}
