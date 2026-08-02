"use client";

import { getOffer, getOffers } from "@/data/affiliates";
import type { AffiliatePlacement } from "@/types";
import { AffiliateCta } from "./AffiliateCta";

type Props = {
  placement: AffiliatePlacement;
  compact?: boolean;
  /** Show all active offers for the placement (default: first only). */
  all?: boolean;
  className?: string;
};

/**
 * Place anywhere with a placement id. Swap URLs in data/affiliates.ts.
 */
export function AffiliateSlot({
  placement,
  compact = false,
  all = false,
  className = "",
}: Props) {
  const offers = all ? getOffers(placement) : [];
  const offer = all ? undefined : getOffer(placement);
  const list = all ? offers : offer ? [offer] : [];

  if (list.length === 0) return null;

  return (
    <div className={`space-y-3 ${className}`}>
      {list.map((item) => (
        <AffiliateCta key={item.id} offer={item} compact={compact} />
      ))}
    </div>
  );
}
