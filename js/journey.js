/* The Journey section: a vertical career line. Each role is a card with its projects nested inside.
   Loaded before main.js; main.js calls PFJourney.mount() when it builds the section. */
(function () {
  'use strict';
  var D = window.PF, C = D.config;
  // main.js creates PFi18n after this file loads, so look it up on every use
  var I = {
    get lang() { return window.PFi18n.lang; },
    tr: function (x) { return window.PFi18n.tr(x); },
    ui: function (k) { return window.PFi18n.ui(k); }
  };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var MON = {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };
  var tr = function (x) { return I.tr(x); }, ui = function (k) { return I.ui(k); };
  var mi = function (d) { return d[0] * 12 + (d[1] - 1); };
  var fmt = function (d) { return MON[I.lang][d[1] - 1] + ' ' + d[0]; };
  var isNow = function (d) { return d[0] === C.now[0] && d[1] === C.now[1]; };
  var T = D.timeline, LANES = ['work', 'edu', 'vol'];
  
  var byFrom = function (a, b) { return mi(a.from) - mi(b.from); };
  var dates = function (it) {
    var end = isNow(it.to) && it.lane !== 'proj' ? ui('now') : fmt(it.to);
    return mi(it.from) === mi(it.to) && it.lane === 'proj' ? fmt(it.from) : fmt(it.from) + ' → ' + end;
  };
  
  var LABEL = { en: 'Projects' };

  var cat2 = function (it) { return it.kind === 'break' || it.id === 'break' ? 'break' : it.lane; };
  var tag2 = function (it) { return cat2(it) === 'break' ? ui('cat_break') : ui('lanes')[it.lane]; };
  var orgKey = function (it) { return typeof it.org === 'string' ? it.org : it.org.en; };
  var txt = function (n) { return tr(n && n.t ? n.t : n); };
  // bullet points for a role: its own points, else the hero-card notes of the matching journey entry or role
  function pointsOf(it) {
    if (it.points) return it.points.map(txt);
    var je = D.journey.filter(function (e) { return (e.role && e.role === it.id) || (!e.role && e.from && mi(e.from) === mi(it.from)); })[0];
    var ro = D.roles.filter(function (r) { return r.id === it.id; })[0];
    var notes = (je && je.notes) || (ro && ro.notes) || null;
    return notes ? notes.map(txt) : (it.about ? [tr(it.about)] : []);
  }

  function mount(host) {
    var box = document.getElementById('jvStage'); if (!box) return;
    box.innerHTML = '';
    var items = T.filter(function (x) { return x.lane !== 'proj'; }), byId = {};
    items.forEach(function (it) { byId[it.id] = it; });
    // each project sits under the role it names, else the role it started in (the most recent start wins)
    var own = {};
    T.filter(function (x) { return x.lane === 'proj'; }).forEach(function (p) {
      var ps = mi(p.from), best = p.role ? byId[p.role] : null;
      if (!best) items.forEach(function (it) {
        if (ps < mi(it.from) || ps > mi(it.to)) return;
        if (!best || mi(it.from) > mi(best.from) || (mi(it.from) === mi(best.from) && LANES.indexOf(it.lane) < LANES.indexOf(best.lane))) best = it;
      });
      if (best) (own[best.id] = own[best.id] || []).push(p);
    });
    var entries = items.slice().sort(function (a, b) { return mi(b.from) - mi(a.from) || mi(b.to) - mi(a.to); });
    // roles at the same organisation share one card (Khatib & Alami: two positions)
    var groups = [];
    entries.forEach(function (it) {
      var g = groups[groups.length - 1];
      if (g && g.key === orgKey(it) && g.items[0].lane === it.lane) g.items.push(it); else groups.push({ key: orgKey(it), items: [it] });
    });
    // everything newer than the Air Defense Officer role shows first; that role's neighbours before it sit behind one button
    var SHOW = -1;
    groups.forEach(function (g, i) { if (SHOW < 0 && g.items.some(function (x) { return x.id === 'army'; })) SHOW = i + 1; });
    if (SHOW < 0) SHOW = groups.length;

    var ol = el('ol', 'jv-v'), cards = [], prevY = null;
    groups.forEach(function (g, gi) {
      var first = g.items[0], last = g.items[g.items.length - 1], multi = g.items.length > 1;
      var li = el('li', 'jv-vi k-' + cat2(first) + (multi ? ' multi' : '')), yr = last.from[0];
      var label = multi ? '<span class="jv-vy two">' + first.to[0] + (first.to[0] !== yr ? '<i>' + yr + '</i>' : '') + '</span>' : (yr !== prevY ? '<span class="jv-vy">' + yr + '</span>' : '');
      prevY = yr;
      var span = { from: last.from, to: first.to, lane: first.lane };
      var projects = [];
      g.items.forEach(function (it) { (own[it.id] || []).slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0) || byFrom(a, b); }).forEach(function (p) { if (projects.indexOf(p) < 0) projects.push(p); }); });
      var pos = g.items.map(function (it) {
        var pts = pointsOf(it);
        return '<div class="jv-pos k-' + cat2(it) + '"><div class="jv-ph"><span class="jv-vtag">' + esc(tag2(it)) + '</span><b>' + esc(tr(it.title)) + '</b><small>' + (multi ? '' : esc(tr(it.org)) + ' · ') + esc(dates(it)) + '</small></div>' +
          (pts.length ? '<ul class="jv-pts">' + pts.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
      }).join('');
      var pills = projects.length ? '<div class="jv-pl"><span class="jv-vl">' + esc(LABEL[I.lang]) + '</span>' + projects.map(function (p) { return '<button type="button" class="jv-pj"><b>' + esc(tr(p.title)) + '</b>' + (p.nodate ? '' : '<small>' + esc(dates(p)) + '</small>') + '</button>'; }).join('') + '</div>' : '';
      li.innerHTML = label + '<article class="jv-vc">' +
        (multi ? '<div class="jv-og"><b>' + esc(tr(first.org)) + '</b><small>' + esc(dates(span)) + '</small></div>' : '') +
        '<div class="jv-poss">' + pos + '</div>' + pills + '</article>';
      var pl = [].slice.call(li.querySelectorAll('.jv-pj'));
      pl.forEach(function (n, i) { n._it = projects[i]; n.addEventListener('click', function () { host.focusProject(projects[i].title); }); });
      var card = { li: li, items: g.items, pos: [].slice.call(li.querySelectorAll('.jv-pos')), pl: pl, old: gi >= SHOW };
      if (card.old) li.classList.add('jv-old');
      ol.appendChild(li); cards.push(card);
    });

    var older = cards.filter(function (c) { return c.old; }).length, showOld = false;
    var moreLi = el('li', 'jv-vi jv-showold'), moreBtn = el('button', 'jv-oldbtn'); moreBtn.type = 'button';
    var paintOld = function () { ol.classList.toggle('show-old', showOld); moreBtn.textContent = showOld ? ui('j_less') : ui('j_more') + ' (' + older + ')'; moreBtn.setAttribute('aria-expanded', String(showOld)); };
    moreBtn.addEventListener('click', function () { showOld = !showOld; paintOld(); });
    if (older) { moreLi.appendChild(moreBtn); ol.appendChild(moreLi); paintOld(); }
    box.appendChild(ol);

    // the skill filter lights up every role and project that used the selected skills
    host.onFilter(function () {
      cards.forEach(function (c) {
        var any = false, pm = false;
        c.items.forEach(function (it, i) { var x = host.matches(it.skills); c.pos[i].classList.toggle('hit', x === true); if (x === true) any = true; });
        c.pl.forEach(function (p) { var x = host.matches(p._it.skills); p.classList.toggle('hit', x === true); if (x === true) pm = true; });
        var active = host.matches([]) !== null;
        c.li.classList.toggle('dim', active && !any && !pm); c.li.classList.toggle('hit', any);
        if (any && c.old && !showOld) { showOld = true; paintOld(); }
      });
    });
  }
  window.PFJourney = { mount: mount };
})();
