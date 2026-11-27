// Deal Scout — wiring: search box, filter chips, sort and hash routes.
// The page has two views: the deal grid (#/) and one deal's detail page
// (#/deal/<id>). Filters live in one state object; every change re-renders
// the grid and the result count from the same filtered list.

import { CATEGORIES, CHECKED_ON, DEALS, STORES } from './deals.js';
import { verdictFor, verdictCounts } from './verdict.js';
import { SORTS, applyFilters, emptyState } from './filters.js';
import { detailHtml, gridHtml, statsHtml } from './render.js';

const state = emptyState();
const grid = document.getElementById('grid');
const count = document.getElementById('count');
const detail = document.getElementById('detail');
const controls = document.getElementById('controls');
const searchBox = document.getElementById('search');

function renderHome() {
  const shown = applyFilters(DEALS, state, verdictFor);
  grid.innerHTML = gridHtml(shown);
  count.textContent = shown.length + ' of ' + DEALS.length + ' deals';
  detail.hidden = true;
  controls.hidden = false;
  grid.hidden = false;
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    location.hash = '#/';
    return;
  }
  detail.innerHTML = detailHtml(deal, DEALS);
  detail.hidden = false;
  controls.hidden = true;
  grid.hidden = true;
  window.scrollTo(0, 0);
}

function route() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else renderHome();
}

function buildControls() {
  const counts = verdictCounts(DEALS);
  document.getElementById('stats').innerHTML = statsHtml(DEALS) +
    ' · <span class="v-low">NEW LOW ' + counts.low + '</span> · ' +
    '<span class="v-strong">STRONG ' + counts.strong + '</span> · ' +
    '<span class="v-decent">DECENT ' + counts.decent + '</span> · ' +
    '<span class="v-routine">ROUTINE ' + counts.routine + '</span>';

  const catRow = document.getElementById('cats');
  catRow.innerHTML = ['all', ...CATEGORIES].map((c) =>
    '<button type="button" data-cat="' + c + '" aria-pressed="' + (state.category === c) + '">' +
    (c === 'all' ? 'All categories' : c) + '</button>').join('');

  const storeRow = document.getElementById('stores');
  storeRow.innerHTML = ['all', ...Object.keys(STORES)].map((s) =>
    '<button type="button" data-store="' + s + '" aria-pressed="' + (state.store === s) + '">' +
    (s === 'all' ? 'All stores' : STORES[s].name) + '</button>').join('');

  const sortSel = document.getElementById('sort');
  sortSel.innerHTML = Object.entries(SORTS).map(([k, label]) =>
    '<option value="' + k + '"' + (state.sort === k ? ' selected' : '') + '>' + label + '</option>').join('');

  const offSel = document.getElementById('minoff');
  offSel.innerHTML = [0, 20, 30, 40, 50].map((n) =>
    '<option value="' + n + '"' + (state.minOff === n ? ' selected' : '') + '>' +
    (n === 0 ? 'Any discount' : 'At least ' + n + '% off') + '</option>').join('');
}

function refreshChips() {
  document.querySelectorAll('#cats button').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.cat === state.category));
  });
  document.querySelectorAll('#stores button').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.store === state.store));
  });
}

searchBox.addEventListener('input', () => {
  state.query = searchBox.value;
  renderHome();
});

document.getElementById('cats').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-cat]');
  if (!b) return;
  state.category = b.dataset.cat;
  refreshChips();
  renderHome();
});

document.getElementById('stores').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-store]');
  if (!b) return;
  state.store = b.dataset.store;
  refreshChips();
  renderHome();
});

document.getElementById('sort').addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderHome();
});

document.getElementById('minoff').addEventListener('change', (e) => {
  state.minOff = Number(e.target.value);
  renderHome();
});

document.getElementById('clear').addEventListener('click', () => {
  Object.assign(state, emptyState());
  searchBox.value = '';
  document.getElementById('sort').value = state.sort;
  document.getElementById('minoff').value = String(state.minOff);
  refreshChips();
  renderHome();
});

document.getElementById('checked-note').textContent =
  'All prices checked ' + CHECKED_ON + ' against the source named on each deal.';

buildControls();
window.addEventListener('hashchange', route);
route();
