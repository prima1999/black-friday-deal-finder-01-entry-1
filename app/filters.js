// Filtering for Bargain Beacon: search text plus category, store, discount
// and verdict filters. Every filter is a pure function over the deal list so
// the page can re-run it on each keystroke or click with no reload.

import { discountPercent } from './sort.js';

export function matchQuery(deal, query) {
  const needle = query.trim().toLowerCase();
  if (needle === '') return true;
  const haystack = [deal.name, deal.store, deal.category, deal.verdict]
    .join(' ')
    .toLowerCase();
  return needle.split(/\s+/).every((word) => haystack.includes(word));
}

export function matchCategory(deal, category) {
  return category === 'all' || deal.category === category;
}

export function matchStore(deal, store) {
  return store === 'all' || deal.store === store;
}

export function matchDiscount(deal, minimum) {
  return discountPercent(deal) >= minimum;
}

export function matchVerdict(deal, verdict) {
  return verdict === 'all' || deal.verdict === verdict;
}

export function filterDeals(deals, filters) {
  return deals.filter(
    (deal) =>
      matchQuery(deal, filters.query) &&
      matchCategory(deal, filters.category) &&
      matchStore(deal, filters.store) &&
      matchDiscount(deal, filters.minDiscount) &&
      matchVerdict(deal, filters.verdict),
  );
}

export function distinctValues(deals, field) {
  return [...new Set(deals.map((deal) => deal[field]))].sort();
}
