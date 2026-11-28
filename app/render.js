// StealBoard rendering helpers: money math, badges and deal cards.
const VERDICTS = ["REAL DEAL", "STRONG", "ROUTINE"];
const STORE_LINKS = [
  "https://www.amazon.com/s?k=",
  "https://www.bestbuy.com/site/searchpage.jsp?st=",
  "https://www.walmart.com/search?q=",
  "https://www.target.com/s?searchTerm=",
  "https://www.costco.com/CatalogSearch?dept=All&keyword=",
  "https://www.samsung.com/us/search/searchMain/?listType=g&searchTerm="
];
function pctOff(deal) { return Math.round(100 * (1 - deal[4] / deal[5])); }
function saved(deal) { return deal[5] - deal[4]; }
function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function storeLink(deal) { return STORE_LINKS[deal[2]] + encodeURIComponent(deal[1]); }
function groupCount(group) { return DEALS.filter(function (d) { return d[0] === group; }).length; }
function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function cardHTML(deal) {
  const multi = groupCount(deal[0]) > 1;
  return '<article class="card v' + deal[6] + '">' +
    '<div class="card-top"><span class="store">' + esc(STORES[deal[2]]) + '</span>' +
    '<span class="cat">' + esc(deal[3]) + '</span>' +
    '<span class="badge b' + deal[6] + '">' + VERDICTS[deal[6]] + '</span></div>' +
    '<h3><a href="#/deal/' + deal[0] + '">' + esc(deal[1]) + '</a></h3>' +
    '<p class="prices"><span class="sale">' + money(deal[4]) + '</span> ' +
    '<s>' + money(deal[5]) + '</s> <span class="off">' + pctOff(deal) + '% OFF</span> ' +
    '<span class="save">SAVE ' + money(saved(deal)) + '</span></p>' +
    '<p class="evidence">' + esc(deal[7]) + '</p>' +
    '<p class="meta">' + esc(SOURCES[deal[8]]) + ' · Checked ' + esc(CHECKED[deal[9]]) + '</p>' +
    '<p class="actions"><a class="buy" href="' + storeLink(deal) + '" target="_blank" rel="noopener">View at ' + esc(STORES[deal[2]]) + ' →</a>' +
    (multi ? ' <a class="compare" href="#/deal/' + deal[0] + '">Compare ' + groupCount(deal[0]) + ' stores</a>' : '') +
    '</p></article>';
}
