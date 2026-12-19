/* Featured projects as a split showcase: project list on one side, the selected project on the other. */
(function () {
  'use strict';
  
  var EXTRA = {
    imaint: {
      stats: [['60%+', 'faster APIs & reports'], ['20+', 'year-old system modernized']]
    },
    recruit: {
      stats: [['500+', 'CVs processed'], ['AI', 'multi-agent matching']]
    },
    telco: {
      stats: [['~3x', 'faster after refactoring'], ['10+', 'features added']]
    },
    wolven: {
      stats: [['7', 'microservices'], ['AI', 'desktop assistant']]
    },
    pulse: {
      stats: [['FEFO', 'batch & expiry tracking'], ['Live', 'cashier updates']]
    },
    shoplex: {
      stats: [['3', 'apps: customer, seller, admin'], ['2', 'languages: AR / EN']]
    }
  };
  var T = {
    en: { overview: 'Overview', built: 'What I built', arch: 'Architecture', stack: 'Stack', company: 'Company', personal: 'Personal' }
  };
  var selected = null, ctx = null;

  var t = function (k) { return T[window.PFi18n.lang][k]; };
  var tr = function (x) { return window.PFi18n.tr(x); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var $ = function (s) { return document.querySelector(s); };
  var each = function (list, f) { [].forEach.call(list, f); };
  function ordered() {
    var by = function (g) { return window.PF.featured.filter(function (p) { return p.group === g; }).sort(function (a, b) { return b.sort - a.sort; }); };
    return by('personal').concat(by('company'));
  }
  function ul(items) { return '<ul>' + items.map(function (x) { return '<li>' + esc(tr(x)) + '</li>'; }).join('') + '</ul>'; }
  function panes(p) {
    var ds = window.PFDiagrams.full(p.id);
    var dg = ds.length ? ds.map(function (d) { return (d.title ? '<h4 class="mh">' + esc(tr(d.title)) + '</h4>' : '') + d.html; }).join('') + window.PFDiagrams.legend(window.PFi18n.ui('lg'), p.id) : window.PFDiagrams.small(p.id);
    var arch = (p.arch || []).map(function (b) { return '<div class="ab"><h4>' + esc(tr(b.h)) + '</h4><ul>' + b.items.map(function (x) { return '<li>' + esc(tr(x)) + '</li>'; }).join('') + '</ul></div>'; }).join('');
    var stack = (p.stack || []).map(function (g) { return '<div class="sk"><b>' + esc(tr(g[0])) + '</b><div class="tags">' + g[1].map(function (x) { return '<span class="tag">' + esc(x) + '</span>'; }).join('') + '</div></div>'; }).join('');
    return { diagram: dg, arch: dg + (arch ? '<div class="arch-grid">' + arch + '</div>' : ''), stack: stack + (p.note ? '<p class="note">' + esc(tr(p.note)) + '</p>' : '') };
  }
  function tabsHtml(defs) {
    return '<div class="pv-tabs" role="tablist">' + defs.map(function (d, i) { return '<button type="button" role="tab" data-k="' + i + '" aria-selected="' + (i === 0) + '">' + esc(d[0]) + '</button>'; }).join('') + '</div><div class="pv-pane" role="tabpanel"></div>';
  }
  function wireTabs(root, defs) {
    var pane = root.querySelector('.pv-pane'), btns = root.querySelectorAll('.pv-tabs button');
    var show = function (k) { each(btns, function (b, i) { b.setAttribute('aria-selected', String(i === k)); }); pane.innerHTML = defs[k][1]; };
    each(btns, function (b, i) { b.addEventListener('click', function () { show(i); }); });
    show(0);
  }
  function statsHtml(x) {
    return '<div class="pv-stats">' + x.stats.map(function (s) { return '<div><b dir="ltr">' + esc(s[0]) + '</b><span>' + esc(tr(s[1])) + '</span></div>'; }).join('') + '</div>';
  }

  /* ---------- C: split showcase ---------- */
  function buildSplit(host) {
    var list = ordered();
    if (!selected) selected = list[0].id;
    var html = '', group = null, order = 0;
    list.forEach(function (p) {
      if (p.group !== group) { group = p.group; html += '<h4 class="pv-gl" style="--o:' + (order++) + '">' + esc(t(group)) + '</h4>'; }
      html += '<button type="button" class="pv-item" data-id="' + p.id + '" style="--o:' + order + ';--c:' + p.accent + '"><b>' + esc(p.title) + '</b><small>' + esc(tr(p.tag)) + '</small></button>';
      order += 2;
    });
    host.innerHTML = '<div class="pv-list">' + html + '</div><div class="pv-panel"></div>';
    each(host.querySelectorAll('.pv-item'), function (b) { b.addEventListener('click', function () { selected = b.dataset.id; paintSplit(); }); });
    paintSplit();
  }
  function paintSplit() {
    var host = $('#pvSplit'), panel = host.querySelector('.pv-panel');
    var p = ordered().filter(function (x) { return x.id === selected; })[0];
    each(host.querySelectorAll('.pv-item'), function (b) {
      var on = b.dataset.id === selected; b.setAttribute('aria-pressed', String(on));
      if (on) panel.style.setProperty('--o', +b.style.getPropertyValue('--o') + 1);
    });
    var x = EXTRA[p.id], pn = panes(p);
    var defs = [
      [t('overview'), '<p class="lead-p">' + esc(tr(p.summary)) + '</p>' + statsHtml(x) + pn.diagram],
      [t('built'), ul(p.points)], [t('arch'), pn.arch], [t('stack'), pn.stack]
    ];
    panel.style.setProperty('--c', p.accent);
    panel.innerHTML = '<div class="pv-head"><h3>' + esc(p.title) + '</h3><p class="tagline">' + esc(tr(p.tag)) + ' · ' + esc(tr(p.period)) + '</p></div>' + tabsHtml(defs);
    wireTabs(panel, defs);
  }

  // dim what the skill filter excludes; if the open project is excluded, move to the first one that matches
  function applyFilter() {
    var first = null, selectedOut = false;
    each(document.querySelectorAll('#pvSplit .pv-item'), function (b) {
      var p = window.PF.featured.filter(function (x) { return x.id === b.dataset.id; })[0], out = ctx.matches(p) === false;
      b.classList.toggle('dim', out);
      if (!out && !first) first = p.id;
      if (out && p.id === selected) selectedOut = true;
    });
    if (selectedOut && first) { selected = first; paintSplit(); }
  }
  function ensure(id, cls, place) {
    var n = document.getElementById(id);
    if (!n) { n = document.createElement('div'); n.id = id; n.className = cls; place(n); }
    return n;
  }
  window.PFViews = {
    mount: function (c, listeners) {
      ctx = c;
      buildSplit(ensure('pvSplit', 'pv-split', function (n) {
        var before = document.querySelector('#moreBox');
        before.parentNode.insertBefore(n, before);
      }));
      listeners.push(applyFilter);
    },
    // where a filter change should land: the first matching featured project, else the first highlighted card, else the top
    result: function () {
      var list = ordered(), hit = list.filter(function (p) { return ctx.matches(p) !== false; })[0];
      var none = window.PFState.skills.length === 0, mini = null;
      selected = (hit || list[0]).id; paintSplit();
      if (hit && !none) return { node: $('#pvSplit'), block: 'start' };
      if (!none) mini = [].filter.call(document.querySelectorAll('#projects .mini'), function (n) { return !n.classList.contains('dim') && n.getClientRects().length; })[0];
      return mini ? { node: mini, block: 'center' } : { node: $('#projects'), block: 'start' };
    },
    // called before the Experience section scrolls to a project: a featured one opens in the split view
    reveal: function (id) {
      selected = id; paintSplit(); return $('#pvSplit');
    }
  };
})();
