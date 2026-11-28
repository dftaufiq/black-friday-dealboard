// StealBoard home view and boot: hero, top-savings strip, controls, grid.
function heroDeal() {
  return DEALS.slice().sort(function (a, b) { return saved(b) - saved(a); })[0];
}
function homeHTML(state) {
  const hero = heroDeal();
  const top = DEALS.slice().sort(function (a, b) { return saved(b) - saved(a); }).slice(1, 6);
  const results = applyFilters(state);
  let html = '<section class="hero">' +
    '<div class="hero-main"><p class="hero-kicker">BIGGEST SAVING · ' + esc(STORES[hero[2]]) + '</p>' +
    '<p class="hero-save">SAVE ' + money(saved(hero)) + '</p>' +
    '<h1 class="hero-name">' + esc(hero[1]) + '</h1>' +
    '<p class="hero-prices"><span>' + money(hero[4]) + '</span> <s>' + money(hero[5]) + '</s> ' +
    '<span class="off">' + pctOff(hero) + '% OFF</span> <span class="badge b' + hero[6] + '">' + VERDICTS[hero[6]] + '</span></p>' +
    '<p class="hero-evidence">' + esc(hero[7]) + ' · Source: ' + esc(SOURCES[hero[8]]) + ' · Checked ' + esc(CHECKED[hero[9]]) + '</p>' +
    '<p><a class="buy big" href="' + storeLink(hero) + '" target="_blank" rel="noopener">View at ' + esc(STORES[hero[2]]) + ' →</a> ' +
    '<a class="compare" href="#/deal/' + hero[0] + '">Details</a></p></div>' +
    '<div class="hero-top"><h2>TOP SAVINGS</h2><ol>';
  top.forEach(function (d) {
    html += '<li><a href="#/deal/' + d[0] + '"><span class="t-name">' + esc(d[1]) + '</span>' +
      '<span class="t-save">SAVE ' + money(saved(d)) + '</span>' +
      '<span class="t-price">' + money(d[4]) + ' · ' + esc(STORES[d[2]]) + '</span></a></li>';
  });
  html += '</ol></div></section>';
  html += '<section class="controls">' +
    '<input id="q" type="search" placeholder="Search deals — try “dyson”" value="' + esc(state.q) + '">' +
    '<select id="cat"><option>All</option>' + categories().map(function (c) {
      return '<option' + (c === state.cat ? ' selected' : '') + '>' + esc(c) + '</option>';
    }).join("") + '</select>' +
    '<select id="store"><option>All</option>' + STORES.map(function (s) {
      return '<option' + (s === state.store ? ' selected' : '') + '>' + esc(s) + '</option>';
    }).join("") + '</select>' +
    '<select id="min"><option value="0">Any discount</option>' +
    [25, 40, 50].map(function (m) {
      return '<option value="' + m + '"' + (state.min === m ? ' selected' : '') + '>≥ ' + m + '% off</option>';
    }).join("") + '</select>' +
    '<select id="sort">' +
    '<option value="saved"' + (state.sort === "saved" ? ' selected' : '') + '>Most $ saved</option>' +
    '<option value="pct"' + (state.sort === "pct" ? ' selected' : '') + '>Highest % off</option>' +
    '<option value="price"' + (state.sort === "price" ? ' selected' : '') + '>Lowest price</option></select>' +
    '<span class="count" id="count">' + results.length + ' of ' + DEALS.length + ' deals</span></section>';
  html += '<section class="grid" id="grid">' +
    (results.length ? results.map(cardHTML).join("") : '<p class="empty">No deals match those filters. Loosen a filter and try again.</p>') +
    '</section>';
  return html;
}
function render() {
  const app = document.getElementById("app");
  const hash = location.hash.replace(/^#\/?/, "");
  const detail = hash.match(/^deal\/([a-z0-9-]+)/);
  if (detail) { app.innerHTML = detailHTML(detail[1]); window.scrollTo(0, 0); return; }
  const state = readHashState();
  app.innerHTML = homeHTML(state);
  bindControls(state);
}
function bindControls(state) {
  const rerender = function () { writeHashState(state); render(); };
  const q = document.getElementById("q");
  q.addEventListener("input", function () { state.q = q.value; writeHashState(state); refreshGrid(state); });
  document.getElementById("cat").addEventListener("change", function (e) { state.cat = e.target.value; rerender(); });
  document.getElementById("store").addEventListener("change", function (e) { state.store = e.target.value; rerender(); });
  document.getElementById("min").addEventListener("change", function (e) { state.min = Number(e.target.value); rerender(); });
  document.getElementById("sort").addEventListener("change", function (e) { state.sort = e.target.value; rerender(); });
}
function refreshGrid(state) {
  const results = applyFilters(state);
  document.getElementById("grid").innerHTML =
    results.length ? results.map(cardHTML).join("") : '<p class="empty">No deals match those filters. Loosen a filter and try again.</p>';
  document.getElementById("count").textContent = results.length + " of " + DEALS.length + " deals";
}
function boot() {
  const total = DEALS.reduce(function (sum, d) { return sum + saved(d); }, 0);
  const multi = new Set(DEALS.map(function (d) { return d[0]; })).size;
  document.getElementById("stats").textContent =
    DEALS.length + " deals · " + STORES.length + " stores · " + money(total) + " total savings · prices checked 28 Nov 2026";
  render();
}
window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", boot);
