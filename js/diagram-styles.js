/* ============================================================
   Draws the full architecture diagrams as "live" diagrams: a shape per
   component type, with data packets moving along the connections.
   Hover or tap a component to trace its connections, click a legend item
   to highlight that type, or open the diagram full screen.
   Wraps PFDiagrams.full / legend, so load it right after diagrams.js.
   ============================================================ */
(function () {
  var D = window.PFDiagrams;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var r = function (n) { return Math.round(n * 10) / 10; };
  var ORDER = ['c', 'g', 's', 'a', 'q', 'd', 'x'];
  

  function curve(e) { return 'M' + r(e.p1.x) + ',' + r(e.p1.y) + ' C' + r(e.c1.x) + ',' + r(e.c1.y) + ' ' + r(e.c2.x) + ',' + r(e.c2.y) + ' ' + r(e.p2.x) + ',' + r(e.p2.y); }
  function zones(sp) {
    return sp.zones.map(function (z) { return '<g class="z"><rect x="' + z[1] + '" y="' + z[2] + '" width="' + z[3] + '" height="' + z[4] + '" rx="12"/><text x="' + (z[1] + 12) + '" y="' + (z[2] + 13) + '">' + esc(z[0]) + '</text></g>'; }).join('');
  }
  function label(e, i) {
    if (!e.label) return '';
    var w = e.label.length * 4.9 + 10;
    return '<g class="lb" data-e="' + i + '"><rect x="' + r(e.mid.x - w / 2) + '" y="' + r(e.mid.y - 7) + '" width="' + r(w) + '" height="14" rx="4"/><text x="' + r(e.mid.x) + '" y="' + r(e.mid.y) + '">' + esc(e.label) + '</text></g>';
  }
  function node(n, sp) {
    var d = n.type === 'd';
    return '<g class="n k-' + n.type + (n.hub ? ' hub' : '') + '" data-node="' + esc(n.id) + '" data-type="' + n.type + '" style="--in:' + Math.round(n.x / sp.W * 550) + 'ms">' + D.shape(n.type, n.x, n.y, n.w, n.h) +
      '<text class="l1" x="' + n.x + '" y="' + (n.y - (d ? 3 : 6)) + '">' + esc(n.label) + '</text><text class="l2" x="' + n.x + '" y="' + (n.y + (d ? 12 : 9)) + '">' + esc(n.sub) + '</text></g>';
  }
  function edge(e, i, L) {
    var d = curve(e), dur = (1.8 + (i % 4) * .45) + 's';
    var pkt = function (extra) { return '<circle class="pkt" r="3"><animateMotion dur="' + dur + '" repeatCount="indefinite"' + extra + ' path="' + d + '"/></circle>'; };
    return '<g class="ed k-' + L.pos[e.to].type + '" data-e="' + i + '">' +
      '<path class="e" d="' + d + '"/>' + pkt('') + (e.both ? pkt(' keyPoints="1;0" keyTimes="0;1" calcMode="linear"') : '') + '</g>';
  }
  function keys(L) {
    var u = {}, names = window.PFi18n.ui('lg'); L.nodes.forEach(function (n) { u[n.type] = 1; });
    return '<div class="keys">' + ORDER.filter(function (k) { return u[k]; }).map(function (k) {
      return '<button type="button" class="k-' + k + '" data-key="' + k + '" aria-pressed="false"><svg viewBox="0 0 36 22" aria-hidden="true"><g class="n k-' + k + '">' + D.shape(k, 18, 11, 32, k === 'd' ? 20 : 16) + '</g></svg>' + esc(names[k]) + '</button>';
    }).join('') + '</div>';
  }
  function draw(sp) {
    var L = D.layout(sp);
    var body = zones(sp) + L.edges.map(function (e, i) { return edge(e, i, L); }).join('') +
      L.nodes.map(function (n) { return node(n, sp); }).join('') + L.edges.map(label).join('');
    var full = 'Full screen';
    return '<div class="dia s-neon' + (sp.design ? ' design' : '') + '"><svg viewBox="0 0 ' + sp.W + ' ' + sp.H + '" role="img" aria-label="' + 'Architecture diagram' + '">' + body + '</svg></div>' +
      '<div class="dgx-foot">' + keys(L) + '<button type="button" class="dgx-full">⛶ ' + full + '</button></div>' +
      '<p class="dgx-hint">' + 'Hover or tap a component to trace its connections.' + '</p>';
  }

  // Both the project panel and the modal build their diagrams through these two calls.
  D.full = function (id) {
    return (D.FULL[id] || []).map(function (sp, i) {
      return { title: sp.title || null, html: '<div class="dgx" data-id="' + id + '" data-i="' + i + '">' + draw(sp) + '</div>' };
    });
  };
  D.legend = function () { return ''; }; // the legend is drawn with each diagram

  /* ---------- interaction ---------- */
  function each(root, s, f) { [].forEach.call(root.querySelectorAll(s), f); }
  // what = { node: id } | { type: letter } | null
  function focus(host, what) {
    var L = D.layout(D.FULL[host.dataset.id][+host.dataset.i]), ns = {}, es = {};
    if (what) L.edges.forEach(function (e, i) {
      var hit = what.node ? (e.from === what.node || e.to === what.node) : (L.pos[e.from].type === what.type || L.pos[e.to].type === what.type);
      if (hit) { es[i] = 1; if (what.node) ns[e.from] = ns[e.to] = 1; }
    });
    if (what && what.node) ns[what.node] = 1;
    if (what && what.type) L.nodes.forEach(function (n) { if (n.type === what.type) ns[n.id] = 1; });
    host.classList.toggle('focus', !!what);
    each(host, '.dia [data-node]', function (x) { x.classList.toggle('on', !!ns[x.dataset.node]); });
    each(host, '.dia [data-e]', function (x) { x.classList.toggle('on', !!es[x.dataset.e]); });
    each(host, '[data-key]', function (x) { x.setAttribute('aria-pressed', String(!!what && what.type === x.dataset.key)); });
  }
  function pin(host, what) {
    var same = what && host._pin && host._pin.node === what.node && host._pin.type === what.type;
    host._pin = same ? null : what; focus(host, host._pin);
  }

  var dlg = null;
  function openFull(host) {
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.className = 'dgx-dlg';
      document.body.appendChild(dlg);
      dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('.dgx-close')) dlg.close(); });
      dlg.addEventListener('close', function () { dlg.innerHTML = ''; });
      // Escape should close only the full-screen view, not the project modal behind it
      dlg.addEventListener('keydown', function (e) { if (e.key === 'Escape') e.stopPropagation(); });
    }
    var id = host.dataset.id, i = host.dataset.i;
    dlg.style.setProperty('--c', getComputedStyle(host).getPropertyValue('--c'));
    dlg.innerHTML = '<div class="dgx-box"><button type="button" class="dgx-close" aria-label="' + 'Close' + '">✕</button><div class="dgx" data-id="' + id + '" data-i="' + i + '">' + draw(D.FULL[id][+i]) + '</div></div>';
    dlg.showModal();
  }

  var near = function (ev, s) { return ev.target.closest ? ev.target.closest(s) : null; };
  document.addEventListener('pointerover', function (ev) {
    if (ev.pointerType === 'touch') return;
    var n = near(ev, '.dgx .dia [data-node]'); if (n) focus(n.closest('.dgx'), { node: n.dataset.node });
  });
  document.addEventListener('pointerout', function (ev) {
    if (ev.pointerType === 'touch') return;
    var n = near(ev, '.dgx .dia [data-node]');
    if (n && !n.contains(ev.relatedTarget)) { var h = n.closest('.dgx'); focus(h, h._pin || null); }
  });
  document.addEventListener('click', function (ev) {
    var host = near(ev, '.dgx'); if (!host) return;
    var n = near(ev, '.dia [data-node]'), k = near(ev, '[data-key]');
    if (near(ev, '.dgx-full')) openFull(host);
    else if (k) pin(host, { type: k.dataset.key });
    else if (n) pin(host, { node: n.dataset.node });
    else if (near(ev, '.dia')) pin(host, null);
  });
})();
