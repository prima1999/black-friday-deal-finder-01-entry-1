// Wiring for Bargain Beacon: reads the controls, filters and sorts the deals,
// and re-renders the grid and the cross-store comparison on every change.

import { DEALS, CHECKED_DAY } from './deals.js';
import { filterDeals, distinctValues } from './filters.js';
import { sortDeals } from './sort.js';
import { renderDeals, renderCompare, renderCount } from './render.js';

const grid = document.getElementById('deal-grid');
const compareBox = document.getElementById('compare-list');
const countLine = document.getElementById('result-count');
const searchBox = document.getElementById('search');
const categorySelect = document.getElementById('category');
const storeSelect = document.getElementById('store');
const discountSelect = document.getElementById('min-discount');
const verdictSelect = document.getElementById('verdict');
const sortSelect = document.getElementById('sort');
const clearButton = document.getElementById('clear-filters');

function fillSelect(select, values, allLabel) {
  for (const value of values) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
  select.firstElementChild.textContent = allLabel;
}

function readFilters() {
  return {
    query: searchBox.value,
    category: categorySelect.value,
    store: storeSelect.value,
    minDiscount: Number(discountSelect.value),
    verdict: verdictSelect.value,
  };
}

function refresh() {
  const filtered = filterDeals(DEALS, readFilters());
  const sorted = sortDeals(filtered, sortSelect.value);
  renderDeals(grid, sorted);
  renderCompare(compareBox, filtered);
  renderCount(countLine, sorted.length, DEALS.length);
}

function clearFilters() {
  searchBox.value = '';
  categorySelect.value = 'all';
  storeSelect.value = 'all';
  discountSelect.value = '0';
  verdictSelect.value = 'all';
  sortSelect.value = 'discount';
  refresh();
}

fillSelect(categorySelect, distinctValues(DEALS, 'category'), 'All categories');
fillSelect(storeSelect, distinctValues(DEALS, 'store'), 'All stores');
document.getElementById('checked-day').textContent = 'All prices checked ' + CHECKED_DAY + ' (WIB).';
document.getElementById('deal-total').textContent = DEALS.length + ' verified deals';

for (const control of [searchBox, categorySelect, storeSelect, discountSelect, verdictSelect, sortSelect]) {
  control.addEventListener('input', refresh);
  control.addEventListener('change', refresh);
}
clearButton.addEventListener('click', clearFilters);

refresh();
