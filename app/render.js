// Deal Scout — HTML for deal cards and the deal detail page.
// Every card shows the same seven facts the shopper needs: product, store,
// sale price, usual price, discount, store link and check time, plus the
// verdict signal and its evidence. Text is escaped before it reaches the DOM.

import { CHECKED_ON, STORES, discountPct, dollarsSaved, money } from './deals.js';
import { verdictFor } from './verdict.js';

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function cardHtml(deal) {
  const v = verdictFor(deal);
  const store = STORES[deal.store];
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<div class="card-top"><span class="store" style="--store:' + store.color + '">' + esc(store.name) + '</span>' +
    '<span class="cat">' + esc(deal.category) + '</span></div>' +
    '<div class="thumb"><img src="thumbs/' + deal.id + '.svg" alt="" width="480" height="300" loading="lazy"></div>' +
    '<h3><a href="#/deal/' + deal.id + '">' + esc(deal.name) + '</a></h3>' +
    '<div class="price-row"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="was">' + money(deal.was) + '</span>' +
    '<span class="off">-' + discountPct(deal) + '%</span></div>' +
    '<p class="save">You save ' + money(dollarsSaved(deal)) + '</p>' +
    '<p class="verdict verdict-' + v.tone + '"><strong>' + v.label + '</strong> — ' + esc(v.blurb) + '</p>' +
    '<p class="evidence">' + esc(deal.note) + '</p>' +
    '<div class="card-foot"><a class="go" href="' + deal.link + '" target="_blank" rel="noopener">View at ' + esc(store.name) + ' &nearr;</a>' +
    '<span class="checked">Checked ' + CHECKED_ON + '</span></div>' +
    '</article>'
  );
}

export function gridHtml(deals) {
  if (!deals.length) {
    return '<p class="empty">No deals match those filters. Clear the search or lower the discount bar.</p>';
  }
  return deals.map(cardHtml).join('');
}

export function detailHtml(deal, allDeals) {
  const v = verdictFor(deal);
  const store = STORES[deal.store];
  const others = allDeals.filter((d) => d.id !== deal.id && d.name === deal.name);
  const compareBlock = deal.compare
    ? '<section class="compare"><h3>Same product, other stores</h3><p>' + esc(deal.compare) + '</p></section>'
    : (others.length
      ? '<section class="compare"><h3>Same product, other stores</h3><p>Also listed at ' + others.map((o) => esc(STORES[o.store].name) + ' for ' + money(o.sale)).join(', ') + '.</p></section>'
      : '');
  return (
    '<p class="back"><a href="#/">&larr; All deals</a></p>' +
    '<article class="detail">' +
    '<div class="card-top"><span class="store" style="--store:' + store.color + '">' + esc(store.name) + '</span>' +
    '<span class="cat">' + esc(deal.category) + '</span></div>' +
    '<h2>' + esc(deal.name) + '</h2>' +
    '<div class="thumb big"><img src="thumbs/' + deal.id + '.svg" alt="" width="480" height="300"></div>' +
    '<div class="price-row big"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="was">' + money(deal.was) + '</span>' +
    '<span class="off">-' + discountPct(deal) + '%</span></div>' +
    '<p class="save">You save ' + money(dollarsSaved(deal)) + ' off the usual price.</p>' +
    '<p class="verdict verdict-' + v.tone + '"><strong>' + v.label + '</strong> — ' + esc(v.blurb) + '</p>' +
    '<p class="evidence">' + esc(deal.note) + '</p>' +
    '<dl class="facts">' +
    '<div><dt>Store</dt><dd>' + esc(store.name) + '</dd></div>' +
    '<div><dt>Sale price</dt><dd>' + money(deal.sale) + '</dd></div>' +
    '<div><dt>Usual price</dt><dd>' + money(deal.was) + '</dd></div>' +
    '<div><dt>Discount</dt><dd>' + discountPct(deal) + '% off (' + money(dollarsSaved(deal)) + ' saved)</dd></div>' +
    '<div><dt>Price checked</dt><dd>' + CHECKED_ON + '</dd></div>' +
    '<div><dt>Source</dt><dd>' + esc(deal.source) + ', ' + esc(deal.sourceDate) + '</dd></div>' +
    '</dl>' +
    '<p><a class="go big" href="' + deal.link + '" target="_blank" rel="noopener">View at ' + esc(store.name) + ' &nearr;</a></p>' +
    '<p class="fine">Prices move during Black Friday week — the store page is the final word. ' +
    'This finder lists only prices a named source showed on the date above.</p>' +
    compareBlock +
    '</article>'
  );
}

export function statsHtml(deals) {
  const best = Math.max(...deals.map(discountPct));
  const saved = deals.reduce((t, d) => t + dollarsSaved(d), 0);
  return (
    '<strong>' + deals.length + ' deals</strong> from <strong>4 stores</strong> · ' +
    'best cut <strong>-' + best + '%</strong> · ' +
    'total savings if you bought one of each: <strong>' + money(saved) + '</strong>'
  );
}
