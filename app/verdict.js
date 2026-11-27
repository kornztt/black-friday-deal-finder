// Deal Scout — the "is it really a deal" signal.
// One rule, applied the same way to every deal, so the verdict is honest
// and checkable: a reported all-time low beats a big cut, a big cut beats a
// middling one, and a small cut is called routine even when the store
// shouts about it.

import { discountPct } from './deals.js';

export const VERDICTS = {
  low: { label: 'NEW LOW', tone: 'low', blurb: 'Lowest price ever tracked' },
  strong: { label: 'STRONG PRICE', tone: 'strong', blurb: 'A cut worth acting on' },
  decent: { label: 'DECENT DEAL', tone: 'decent', blurb: 'A real saving, not a record' },
  routine: { label: 'ROUTINE SALE', tone: 'routine', blurb: 'A small cut — check before you buy' },
};

export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (deal.low) return { ...VERDICTS.low, pct };
  if (pct >= 40) return { ...VERDICTS.strong, pct };
  if (pct >= 20) return { ...VERDICTS.decent, pct };
  return { ...VERDICTS.routine, pct };
}

export function verdictCounts(deals) {
  const counts = { low: 0, strong: 0, decent: 0, routine: 0 };
  for (const d of deals) {
    const v = verdictFor(d);
    counts[v.tone] += 1;
  }
  return counts;
}
