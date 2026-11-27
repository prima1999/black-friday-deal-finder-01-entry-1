// Sorting and deal arithmetic for Bargain Beacon. Discounts are always
// computed from the two prices, so the percentage on a card can never drift
// away from the prices beside it.

export function discountPercent(deal) {
  if (deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savingAmount(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function formatPrice(value) {
  return '$' + value.toFixed(2).replace(/\.00$/, '');
}

const SORTS = {
  discount: (a, b) => discountPercent(b) - discountPercent(a),
  saving: (a, b) => savingAmount(b) - savingAmount(a),
  priceLow: (a, b) => a.sale - b.sale,
  priceHigh: (a, b) => b.sale - a.sale,
  newest: (a, b) => b.checked.localeCompare(a.checked),
};

export function sortDeals(deals, sortKey) {
  const compare = SORTS[sortKey] ?? SORTS.discount;
  return [...deals].sort(compare);
}

export function verdictLabel(verdict) {
  const labels = {
    'new-low': 'New low',
    strong: 'Strong price',
    routine: 'Routine sale',
    inflated: 'Inflated sale',
  };
  return labels[verdict] ?? verdict;
}

export function bestDealOfGroup(deals) {
  if (deals.length === 0) return null;
  return deals.reduce((best, deal) => (deal.sale < best.sale ? deal : best));
}
