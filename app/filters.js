// StealBoard filtering, searching and sorting for the deal grid.
function applyFilters(state) {
  let out = DEALS.filter(function (d) {
    if (state.q && d[1].toLowerCase().indexOf(state.q.toLowerCase()) === -1) return false;
    if (state.cat !== "All" && d[3] !== state.cat) return false;
    if (state.store !== "All" && STORES[d[2]] !== state.store) return false;
    if (state.min > 0 && pctOff(d) < state.min) return false;
    return true;
  });
  if (state.sort === "saved") out.sort(function (a, b) { return saved(b) - saved(a); });
  if (state.sort === "pct") out.sort(function (a, b) { return pctOff(b) - pctOff(a); });
  if (state.sort === "price") out.sort(function (a, b) { return a[4] - b[4]; });
  return out;
}
function categories() {
  const seen = [];
  DEALS.forEach(function (d) { if (seen.indexOf(d[3]) === -1) seen.push(d[3]); });
  return seen.sort();
}
function readHashState() {
  const state = { q: "", cat: "All", store: "All", min: 0, sort: "saved" };
  const hash = location.hash.replace(/^#\/?/, "");
  if (hash.indexOf("?") === -1) return state;
  const params = new URLSearchParams(hash.slice(hash.indexOf("?") + 1));
  if (params.get("q")) state.q = params.get("q");
  if (params.get("cat")) state.cat = params.get("cat");
  if (params.get("store")) state.store = params.get("store");
  if (params.get("min")) state.min = Number(params.get("min")) || 0;
  if (params.get("sort")) state.sort = params.get("sort");
  return state;
}
function writeHashState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat !== "All") params.set("cat", state.cat);
  if (state.store !== "All") params.set("store", state.store);
  if (state.min > 0) params.set("min", String(state.min));
  if (state.sort !== "saved") params.set("sort", state.sort);
  const qs = params.toString();
  history.replaceState(null, "", "#/" + (qs ? "?" + qs : ""));
}
