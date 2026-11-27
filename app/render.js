// Rendering for Bargain Beacon: turns a filtered, sorted deal list into
// cards, and builds the cross-store comparison table for products found
// at more than one store.

import { discountPercent, savingAmount, formatPrice, verdictLabel, bestDealOfGroup } from './sort.js';

function verdictClass(verdict) {
  return 'verdict verdict-' + verdict;
}

export function dealCard(deal) {
  const card = document.createElement('article');
  card.className = 'deal-card';
  card.dataset.category = deal.category;
  card.dataset.store = deal.store;

  const pct = discountPercent(deal);
  const saved = savingAmount(deal);

  card.innerHTML =
    '<h3 class="deal-name"></h3>' +
    '<p class="deal-meta"><span class="deal-store"></span> &middot; <span class="deal-category"></span></p>' +
    '<p class="deal-prices"><span class="deal-sale"></span> <s class="deal-usual"></s> <span class="deal-pct"></span></p>' +
    '<p class="deal-saved"></p>' +
    '<p class="' + verdictClass(deal.verdict) + '"></p>' +
    '<p class="deal-why"></p>' +
    '<p class="deal-checked"></p>' +
    '<p class="deal-source"></p>' +
    '<a class="deal-link" target="_blank" rel="noopener">View at store &rarr;</a>';

  card.querySelector('.deal-name').textContent = deal.name;
  card.querySelector('.deal-store').textContent = deal.store;
  card.querySelector('.deal-category').textContent = deal.category;
  card.querySelector('.deal-sale').textContent = formatPrice(deal.sale);
  card.querySelector('.deal-usual').textContent = formatPrice(deal.usual);
  card.querySelector('.deal-pct').textContent = pct + '% off';
  card.querySelector('.deal-saved').textContent = 'You save ' + formatPrice(saved);
  card.querySelector('.verdict').textContent = verdictLabel(deal.verdict);
  card.querySelector('.deal-why').textContent = deal.why;
  card.querySelector('.deal-checked').textContent = 'Price checked: ' + deal.checked;
  card.querySelector('.deal-source').textContent = 'Source: ' + deal.source;
  const link = card.querySelector('.deal-link');
  link.href = deal.url;
  link.textContent = 'View at ' + deal.store + ' \u2192';
  return card;
}

export function renderDeals(container, deals) {
  container.replaceChildren();
  if (deals.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-note';
    empty.textContent = 'No deals match those filters. Try a different word, or lower the minimum discount.';
    container.appendChild(empty);
    return;
  }
  for (const deal of deals) container.appendChild(dealCard(deal));
}

export function renderCompare(container, deals) {
  const groups = new Map();
  for (const deal of deals) {
    if (!groups.has(deal.group)) groups.set(deal.group, []);
    groups.get(deal.group).push(deal);
  }
  const multi = [...groups.values()].filter((list) => list.length > 1);
  container.replaceChildren();
  if (multi.length === 0) {
    container.textContent = 'No product in this view is listed at more than one store yet.';
    return;
  }
  for (const list of multi) {
    const best = bestDealOfGroup(list);
    const block = document.createElement('section');
    block.className = 'compare-block';
    const title = document.createElement('h3');
    title.textContent = list[0].name;
    block.appendChild(title);
    const table = document.createElement('table');
    table.className = 'compare-table';
    table.innerHTML = '<thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Discount</th><th></th></tr></thead>';
    const body = document.createElement('tbody');
    for (const deal of list) {
      const row = document.createElement('tr');
      const bestMark = deal === best ? 'Best price' : '';
      row.innerHTML =
        '<td></td><td></td><td></td><td></td><td class="best-mark"></td>';
      row.children[0].textContent = deal.store;
      row.children[1].textContent = formatPrice(deal.sale);
      row.children[2].textContent = formatPrice(deal.usual);
      row.children[3].textContent = discountPercent(deal) + '% off';
      row.children[4].textContent = bestMark;
      body.appendChild(row);
    }
    table.appendChild(body);
    block.appendChild(table);
    container.appendChild(block);
  }
}

export function renderCount(element, shown, total) {
  element.textContent = shown + ' of ' + total + ' deals';
}
