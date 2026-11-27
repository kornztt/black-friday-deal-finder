// Deal Scout — search, filter and sort.
// Pure functions over the deals list: nothing here touches the DOM, so the
// same rules drive the home grid, the result count and the detail page's
// "same product elsewhere" note.

import { discountPct, dollarsSaved } from './deals.js';

export const SORTS = {
  discount: 'Biggest discount',
  saved: 'Most dollars saved',
  price: 'Lowest sale price',
  verdict: 'Best verdict first',
};

const VERDICT_RANK = { low: 0, strong: 1, decent: 2, routine: 3 };

export function emptyState() {
  return { query: '', category: 'all', store: 'all', minOff: 0, sort: 'discount' };
}

export function applyFilters(deals, state, verdictFor) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (state.category !== 'all' && d.category !== state.category) return false;
    if (state.store !== 'all' && d.store !== state.store) return false;
    if (discountPct(d) < state.minOff) return false;
    if (q) {
      const hay = (d.name + ' ' + d.category + ' ' + d.store).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => sortDeals(a, b, state.sort, verdictFor));
}

export function sortDeals(a, b, sort, verdictFor) {
  if (sort === 'saved') return dollarsSaved(b) - dollarsSaved(a);
  if (sort === 'price') return a.sale - b.sale;
  if (sort === 'verdict') {
    const ra = VERDICT_RANK[verdictFor(a).tone];
    const rb = VERDICT_RANK[verdictFor(b).tone];
    if (ra !== rb) return ra - rb;
    return discountPct(b) - discountPct(a);
  }
  return discountPct(b) - discountPct(a);
}
