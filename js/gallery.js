/* Gallery section: a menu of projects beside the selected project's media, plus a full-screen viewer. */
(function () {
  'use strict';
  var data = window.PFGalleryData, root = document.getElementById('galleryBrowser');
  if (!data || !root) return;

  var TEXT = {
    en: { items: 'items', item: 'item', present: 'Present', menu: 'Projects', close: 'Close', prev: 'Previous', next: 'Next', video: 'Video', soon: 'Screenshot coming soon', featured: 'Featured', earlier: 'Earlier work: mobile and university projects', soon_screens: 'Screens are on the way. Planned:',
      g_personal: 'Personal', g_iti: 'ITI', g_uni: 'University',
      n_personal: 'Independent work, not related to any company.',
      n_iti: 'Built during the ITI Mobile Applications Development diploma, 2020 to 2021.',
      n_uni: 'Built during Computer Science studies at Mansoura University, 2013 to 2017.' }
  };
  var MONTHS = {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };
  // "Apr – Jun 2021", "Dec 2015 – Apr 2016", "Apr 2026 – Present", or the plain period when the months are not known
  function when(p) {
    if (!p.from) return p.period || '';
    var m = MONTHS[lang()], a = p.from, b = p.to;
    if (p.ongoing) return m[a[1] - 1] + ' ' + a[0] + ' – ' + t('present');
    var end = m[b[1] - 1] + ' ' + b[0];
    if (a[0] === b[0] && a[1] === b[1]) return end;
    return m[a[1] - 1] + (a[0] === b[0] ? '' : ' ' + a[0]) + ' – ' + end;
  }
  var newest = function (p) { return p.from ? p.to[0] * 12 + p.to[1] : 0; };
  var lang = function () { return 'en'; };
  var t = function (k) { return TEXT[lang()][k]; };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  var button = function (cls, text) { var b = el('button', cls, text); b.type = 'button'; return b; };

  var shown = [], at = 0, opener = null;
  var src = function (it) { return it.url || 'assets/gallery/' + it.project.dir + '/' + it.file; };
  var thumb = function (it) { return 'assets/gallery/thumbs/' + it.project.dir.split('/').join('__') + '__' + it.file + '.jpg'; };
  var caption = function (it) { return it.en; };
  var isVideo = function (it) { return /\.mp4$/i.test(it.file); };
  var items = data.reduce(function (all, p) {
    return all.concat(p.items.map(function (x) { return { project: p, file: x[0], en: x[1] }; }));
  }, []);

  /* ---------- project cards ---------- */
  var projects = data.slice().sort(function (a, b) { return !!b.recent - !!a.recent || newest(b) - newest(a); });
  var media = function (p) { return items.filter(function (it) { return it.project === p && it.file; }); };
  function thumbImg(it) {
    var img = el('img'); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    if (!isVideo(it)) img.onerror = function () { img.onerror = null; img.src = src(it); }; // no thumbnail yet: use the picture itself
    img.src = thumb(it); return img;
  }
  function card(p, m) {
    var c = button('gl-card'); c.setAttribute('aria-label', p.title);
    var stack = el('div', 'gl-card-stack');
    var pics = m.filter(function (i) { return !isVideo(i); }); if (!pics.length) pics = m;
    pics.slice(0, 3).forEach(function (i) { var w = el('span', 'gl-card-pic'); w.appendChild(thumbImg(i)); stack.appendChild(w); });
    c.appendChild(stack);
    var meta = el('div', 'gl-card-meta');
    meta.appendChild(el('span', 'gl-group', t('g_' + p.group)));
    meta.appendChild(el('strong', null, p.title));
    var tc = el('span', 'gl-tech', p.tech); tc.dir = 'ltr'; meta.appendChild(tc);
    meta.appendChild(el('span', 'gl-meta', when(p) + ' · ' + m.length + ' ' + t(m.length === 1 ? 'item' : 'items')));
    c.appendChild(meta);
    c.addEventListener('click', function () { shown = m; open(0, c); });
    return c;
  }
  // the featured project: a wide hero with its screens; until they exist, a placeholder listing what is coming
  function featured(p) {
    var m = media(p), box2 = el('div', 'gl-feature' + (m.length ? '' : ' is-empty'));
    var head = el('div', 'gl-feature-head');
    head.appendChild(el('span', 'gl-group', t('g_' + p.group) + ' · ' + t('featured')));
    head.appendChild(el('h3', null, p.title));
    var tc = el('p', 'gl-tech', p.tech); tc.dir = 'ltr'; head.appendChild(tc);
    head.appendChild(el('span', 'gl-meta', when(p)));
    box2.appendChild(head);
    if (!m.length) {
      var soon = el('ul', 'gl-soon-list');
      p.items.forEach(function (x) { soon.appendChild(el('li', null, x[1])); });
      box2.appendChild(el('p', 'gl-soon', t('soon_screens'))); box2.appendChild(soon);
      return box2;
    }
    var shotsEl = el('div', 'gl-feature-shots');
    m.forEach(function (it, i) {
      var b = button('gl-shot' + (isVideo(it) ? ' is-video' : '')); b.setAttribute('aria-label', caption(it));
      b.appendChild(thumbImg(it)); b.appendChild(el('span', 'gl-cap', caption(it)));
      b.addEventListener('click', function () { shown = m; open(i, b); });
      shotsEl.appendChild(b);
    });
    box2.appendChild(shotsEl);
    return box2;
  }
  function paint() {
    root.textContent = '';
    var main = projects.filter(function (p) { return p.recent; })[0];
    if (main) root.appendChild(featured(main));
    var rest = projects.filter(function (p) { return p !== main && media(p).length; });
    if (!rest.length) return;
    root.appendChild(el('h3', 'gl-sub', t('earlier')));
    var grid = el('div', 'gl-cards');
    rest.forEach(function (p) { grid.appendChild(card(p, media(p))); });
    root.appendChild(grid);
  }

  /* ---------- viewer ---------- */
  var box = el('div', 'lb'); box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  var stage = el('div', 'lb-stage'), title = el('p', 'lb-title'), tech = el('p', 'lb-tech'), count = el('span', 'lb-count');
  var bClose = button('lb-btn lb-close', '✕'), bPrev = button('lb-btn lb-prev', '‹'), bNext = button('lb-btn lb-next', '›');
  var info = el('div', 'lb-info'); tech.dir = 'ltr'; count.dir = 'ltr';
  info.appendChild(title); info.appendChild(tech); info.appendChild(count);
  [bClose, bPrev, stage, bNext, info].forEach(function (n) { box.appendChild(n); });
  document.body.appendChild(box);

  function stopVideo() { var v = stage.querySelector('video'); if (v) { v.pause(); v.removeAttribute('src'); v.load(); } }
  function show(i) {
    stopVideo();
    at = (i + shown.length) % shown.length;
    var it = shown[at], media;
    stage.textContent = '';
    if (isVideo(it)) {
      media = el('video'); media.controls = true; media.autoplay = true; media.playsInline = true; media.poster = thumb(it); media.src = src(it);
    } else {
      media = el('img'); media.src = src(it); media.alt = it.project.title + (caption(it) ? ': ' + caption(it) : '');
    }
    stage.appendChild(media);
    title.textContent = it.project.title + (caption(it) ? ' · ' + caption(it) : '');
    tech.textContent = it.project.tech;
    count.textContent = (at + 1) + ' / ' + shown.length;
    bPrev.hidden = bNext.hidden = shown.length < 2;
  }
  function open(i, from) {
    opener = from;
    bClose.setAttribute('aria-label', t('close')); bPrev.setAttribute('aria-label', t('prev')); bNext.setAttribute('aria-label', t('next'));
    box.hidden = false; document.body.style.overflow = 'hidden';
    show(i); bClose.focus();
  }
  function close() {
    stopVideo(); stage.textContent = '';
    box.hidden = true; document.body.style.overflow = '';
    if (opener) opener.focus();
  }
  bClose.addEventListener('click', close);
  bPrev.addEventListener('click', function () { show(at - 1); });
  bNext.addEventListener('click', function () { show(at + 1); });
  box.addEventListener('click', function (e) { if (e.target === box || e.target === stage) close(); });

  // capture phase, so the page's own arrow and Escape handlers stay quiet while the viewer is open
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    var onVideo = e.target.tagName === 'VIDEO';
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft' && !onVideo) show(at - 1);
    else if (e.key === 'ArrowRight' && !onVideo) show(at + 1);
    else if (e.key === 'Tab') {
      var f = [].filter.call(box.querySelectorAll('button, video'), function (n) { return !n.hidden; }), k = f.indexOf(document.activeElement);
      f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    } else return;
    e.preventDefault(); e.stopPropagation();
  }, true);

  var startX = null;
  stage.addEventListener('touchstart', function (e) { startX = e.target.tagName === 'VIDEO' ? null : e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var d = e.changedTouches[0].clientX - startX;
    if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1));
  }, { passive: true });

  // image certificates (a[data-view]) open in the same viewer
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-view]');
    if (!a) return;
    e.preventDefault();
    var all = [].slice.call(document.querySelectorAll('a[data-view]'));
    shown = all.map(function (n) {
      return { url: n.getAttribute('href'), file: n.getAttribute('href'), en: '', project: { title: n.querySelector('b').textContent, tech: n.querySelector('small').textContent } };
    });
    open(all.indexOf(a), a);
  });

  paint();
})();
