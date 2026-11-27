// Bargain Beacon — deal finder logic.
// Renders the deal cards from deals.js and wires up search, category, store,
// minimum-discount and sort controls. Everything runs from the static files;
// no network request is made by this page.

import { DEALS, CATEGORIES, STORES, VERDICT_LABEL, CHECKED_LABEL } from "./deals.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const searchBox = document.getElementById("search");
const categoryRow = document.getElementById("category-chips");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort-order");
const emptyState = document.getElementById("empty-state");

const state = { query: "", category: "All", store: "All", minDiscount: 0, sort: "discount" };

function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function savedOf(deal) {
  return deal.usual - deal.sale;
}

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function matches(deal) {
  if (state.category !== "All" && deal.category !== state.category) return false;
  if (state.store !== "All" && deal.store !== state.store) return false;
  if (discountOf(deal) < state.minDiscount) return false;
  if (state.query) {
    const hay = (deal.name + " " + deal.store + " " + deal.category).toLowerCase();
    if (!hay.includes(state.query)) return false;
  }
  return true;
}

function sortDeals(list) {
  const copy = list.slice();
  if (state.sort === "discount") copy.sort((a, b) => discountOf(b) - discountOf(a));
  if (state.sort === "saving") copy.sort((a, b) => savedOf(b) - savedOf(a));
  if (state.sort === "price-asc") copy.sort((a, b) => a.sale - b.sale);
  if (state.sort === "price-desc") copy.sort((a, b) => b.sale - a.sale);
  return copy;
}

function cardHtml(deal) {
  const pct = discountOf(deal);
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<div class="card-top"><span class="store-chip">' + deal.store + '</span>' +
    '<span class="cat-chip">' + deal.category + '</span></div>' +
    '<h3 class="card-name">' + deal.name + '</h3>' +
    '<div class="price-row"><span class="sale-price">' + money(deal.sale) + '</span>' +
    '<span class="usual-price">was ' + money(deal.usual) + '</span>' +
    '<span class="discount-badge">-' + pct + '%</span></div>' +
    '<div class="save-line">You save ' + money(savedOf(deal)) + '</div>' +
    '<div class="verdict verdict-' + deal.verdict + '">' + VERDICT_LABEL[deal.verdict] + '</div>' +
    '<p class="verdict-note">' + deal.verdictNote + '</p>' +
    '<p class="meta">' + CHECKED_LABEL + ' &middot; Source: ' + deal.source + '</p>' +
    '<p class="meta condition">' + deal.note + '</p>' +
    '<a class="deal-link" href="' + deal.url + '" target="_blank" rel="noopener">View at ' + deal.store + ' &rarr;</a>' +
    '</article>'
  );
}

function render() {
  const visible = sortDeals(DEALS.filter(matches));
  grid.innerHTML = visible.map(cardHtml).join("");
  const total = DEALS.length;
  countLine.textContent = visible.length === total
    ? "Showing all " + total + " deals"
    : "Showing " + visible.length + " of " + total + " deals";
  emptyState.hidden = visible.length !== 0;
  document.querySelectorAll("#category-chips .chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === state.category);
  });
}

function buildCategoryChips() {
  categoryRow.innerHTML = CATEGORIES.map((c) =>
    '<button type="button" class="chip' + (c === "All" ? " active" : "") +
    '" data-category="' + c + '">' + c + '</button>'
  ).join("");
  categoryRow.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    state.category = chip.dataset.category;
    render();
  });
}

function buildStoreOptions() {
  storeSelect.innerHTML = STORES.map((s) =>
    '<option value="' + s + '">' + (s === "All" ? "All stores" : s) + '</option>'
  ).join("");
}

function buildStats() {
  const total = DEALS.length;
  const avg = Math.round(DEALS.reduce((sum, d) => sum + discountOf(d), 0) / total);
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  document.getElementById("stat-deals").textContent = total;
  document.getElementById("stat-avg").textContent = avg + "%";
  document.getElementById("stat-lows").textContent = newLows;
  document.getElementById("stat-stores").textContent = STORES.length - 1;
}

searchBox.addEventListener("input", () => {
  state.query = searchBox.value.trim().toLowerCase();
  render();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  render();
});
discountSelect.addEventListener("change", () => {
  state.minDiscount = Number(discountSelect.value);
  render();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

// Deep-link support: a hash like #category=TVs&sort=saving&q=airpods sets the
// initial controls, so a filtered view can be shared or screenshotted.
function applyHash() {
  if (!location.hash || location.hash.length < 2) return;
  const params = new URLSearchParams(location.hash.slice(1));
  const category = params.get("category");
  if (category && CATEGORIES.includes(category)) state.category = category;
  const store = params.get("store");
  if (store && STORES.includes(store)) state.store = store;
  const min = Number(params.get("min"));
  if (Number.isFinite(min) && min > 0) state.minDiscount = min;
  const sort = params.get("sort");
  if (sort && ["discount", "saving", "price-asc", "price-desc"].includes(sort)) state.sort = sort;
  const q = params.get("q");
  if (q) state.query = q.toLowerCase();
  searchBox.value = state.query;
  storeSelect.value = state.store;
  discountSelect.value = String(state.minDiscount);
  sortSelect.value = state.sort;
}

buildCategoryChips();
buildStoreOptions();
buildStats();
applyHash();
render();
