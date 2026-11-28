// StealBoard detail view: one product, every store compared.
function detailHTML(group) {
  const rows = DEALS.filter(function (d) { return d[0] === group; })
    .sort(function (a, b) { return a[4] - b[4]; });
  if (!rows.length) return '<p class="empty">Deal not found. <a href="#/">Back to all deals</a></p>';
  const name = rows[0][1];
  const best = rows[0];
  let html = '<p class="back"><a href="#/">← All deals</a></p>' +
    '<h2 class="detail-title">' + esc(name) + '</h2>' +
    '<p class="best">Best price: <strong>' + money(best[4]) + '</strong> at ' + esc(STORES[best[2]]) +
    ' — ' + pctOff(best) + '% off, save ' + money(saved(best)) + '</p>';
  if (rows.length > 1) {
    html += '<h3 class="compare-title">Compare ' + rows.length + ' stores</h3>' +
      '<table class="compare"><thead><tr><th>Store</th><th>Sale</th><th>Usual</th><th>Off</th><th>Save</th><th>Verdict</th><th></th></tr></thead><tbody>';
    rows.forEach(function (d) {
      html += '<tr><td>' + esc(STORES[d[2]]) + '</td><td class="num">' + money(d[4]) + '</td><td class="num"><s>' +
        money(d[5]) + '</s></td><td class="num">' + pctOff(d) + '%</td><td class="num">' + money(saved(d)) +
        '</td><td><span class="badge b' + d[6] + '">' + VERDICTS[d[6]] + '</span></td>' +
        '<td><a class="buy" href="' + storeLink(d) + '" target="_blank" rel="noopener">View →</a></td></tr>';
    });
    html += '</tbody></table>';
  }
  html += '<div class="detail-cards">' + rows.map(cardHTML).join("") + '</div>';
  return html;
}
