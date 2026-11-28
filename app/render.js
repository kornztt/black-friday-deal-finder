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
    '<span class="checked">Checked ' + (deal.checked || CHECKED_ON) + '</span></div>' +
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
  const rows = [];
  rows.push(
    '<tr class="here"><td>' + esc(store.name) + '</td><td>' + money(deal.sale) + '</td><td>This deal</td></tr>',
  );
  const cmp = Array.isArray(deal.compare) ? deal.compare : [];
  for (const c of cmp) {
    const diff = c.price - deal.sale;
    const tag = diff === 0 ? 'Same price'
      : diff < 0 ? money(-diff) + ' less' : money(diff) + ' more';
    rows.push(
      '<tr><td>' + esc(STORES[c.store].name) + '</td><td>' + money(c.price) +
      (c.note ? ' <span class="cmp-note">(' + esc(c.note) + ')</span>' : '') + '</td><td>' + tag + '</td></tr>',
    );
  }
  for (const o of others) {
    const diff = o.sale - deal.sale;
    const tag = diff === 0 ? 'Same price'
      : diff < 0 ? money(-diff) + ' less' : money(diff) + ' more';
    rows.push(
      '<tr><td>' + esc(STORES[o.store].name) + '</td><td>' + money(o.sale) + '</td><td>' + tag + '</td></tr>',
    );
  }
  const compareBlock = rows.length > 1
    ? '<section class="compare"><h3>Same product, other stores</h3>' +
      '<table><thead><tr><th>Store</th><th>Price</th><th>Compared with this deal</th></tr></thead>' +
      '<tbody>' + rows.join('') + '</tbody></table>' +
      '<p class="cmp-foot">Other-store prices as reported Nov 23–28, 2026; the store page is the final word.</p></section>'
    : '';
  return (
    '<p class="back"><a href="#/">&larr; All deals</a></p>' +
    '<article class="detail">' +
    '<div class="card-top"><span class="store" style="--store:' + store.color + '">' + esc(store.name) + '</span>' +
    '<span class="cat">' + esc(deal.category) + '</span></div>' +
    '<h2>' + esc(deal.name) + '</h2>' +
    '<div class="detail-cols">' +
    '<div class="detail-media">' +
    '<div class="thumb big"><img src="thumbs/' + deal.id + '.svg" alt="" width="480" height="300"></div>' +
    '<div class="price-row big"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="was">' + money(deal.was) + '</span>' +
    '<span class="off">-' + discountPct(deal) + '%</span></div>' +
    '<p class="save">You save ' + money(dollarsSaved(deal)) + ' off the usual price.</p>' +
    '</div>' +
    '<div class="detail-info">' +
    '<p class="verdict verdict-' + v.tone + '"><strong>' + v.label + '</strong> — ' + esc(v.blurb) + '</p>' +
    '<p class="evidence">' + esc(deal.note) + '</p>' +
    '<dl class="facts">' +
    '<div><dt>Store</dt><dd>' + esc(store.name) + '</dd></div>' +
    '<div><dt>Sale price</dt><dd>' + money(deal.sale) + '</dd></div>' +
    '<div><dt>Usual price</dt><dd>' + money(deal.was) + '</dd></div>' +
    '<div><dt>Discount</dt><dd>' + discountPct(deal) + '% off (' + money(dollarsSaved(deal)) + ' saved)</dd></div>' +
    '<div><dt>Price checked</dt><dd>' + (deal.checked || CHECKED_ON) + '</dd></div>' +
    '<div><dt>Source</dt><dd>' + esc(deal.source) + ', ' + esc(deal.sourceDate) + '</dd></div>' +
    '</dl>' +
    '<p><a class="go big" href="' + deal.link + '" target="_blank" rel="noopener">View at ' + esc(store.name) + ' &nearr;</a></p>' +
    '<p class="fine">Prices move during Black Friday week — the store page is the final word. ' +
    'This finder lists only prices a named source showed on the date above.</p>' +
    '</div>' +
    '</div>' +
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
