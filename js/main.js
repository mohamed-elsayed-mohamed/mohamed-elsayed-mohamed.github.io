(function () {
  'use strict';
  // a reload always starts at the top: no restored scroll position, no leftover #section in the URL
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo(0, 0);
  window.addEventListener('load', function () { window.scrollTo(0, 0); });
  var D = window.PF, C = D.config;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- language ---------- */
  var lang = 'en';
  var tr = function (x) { return x && typeof x === 'object' && !Array.isArray(x) && 'en' in x ? x[lang] : x; };
  var MONTHS = {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };
  var fmt = function (d) { return MONTHS[lang][d[1] - 1] + ' ' + d[0]; };
  var mi = function (d) { return d[0] * 12 + (d[1] - 1); };
  

  var UI = {
    en: {
      skip: 'Skip to content', nav_home: 'Home', nav_career: 'Experience', nav_projects: 'Projects', nav_skills: 'Skills', nav_certs: 'Courses', nav_gallery: 'Gallery', k_gallery: 'In pictures', h_gallery: 'Gallery', sub_gallery: 'Pick a project to see its screens and videos.',
      t_theme: 'Dark / light theme', dark: 'Dark', light: 'Light',
      available: 'Open to work', cv: 'Download CV', email: 'Email', flight: 'Career journey',
      lead: 'Senior <bdi dir="ltr">.NET</bdi> backend engineer who modernized a 20+ year-old <bdi dir="ltr">multi-tenant</bdi> platform to <bdi dir="ltr">ASP.NET Core</bdi> APIs, cutting API and report times by 60%+. Led a three-engineer team delivering a telecom product used by clients across five countries, and built a multi-agent AI recruitment MVP that processed 500+ CVs. Building <bdi dir="ltr">Wolven Peak</bdi>: event-driven <bdi dir="ltr">.NET</bdi> microservices with <bdi dir="ltr">Kafka</bdi>, <bdi dir="ltr">OpenID Connect</bdi> and <bdi dir="ltr">OpenTelemetry</bdi>.',
      k_career: 'Career', h_career: 'Experience', h_career_small: '2015 → now',
      sub_career: 'Newest first. Each role lists what I did there and the projects it produced. Pick skills in the filter above the projects to light up every role that used them.',
      m_years: 'Years of experience', ct_li: 'Senior .NET Engineer. Distributed systems, security and AI.', ct_gh: 'Repositories and hands-on projects, from mobile apps to .NET architecture.', ct_hint: 'Business enquiries only.', ct_wa: 'WhatsApp', ct_mail: 'Email', ct_profile: 'Profile', ct_loc: 'Location', ct_sendw: 'Send', ct_send: 'Send email', ct_cc: 'Country code', ct_eg: 'Egypt', m_award: 'FlairsTech Excellence Award', cat_break: 'Deep dive', clear: 'Clear filter', now: 'now',
      cat_edu: 'Education', cat_vol: 'Volunteering', cat_work: 'Work',
      lanes: { work: 'Work', edu: 'Education', vol: 'Volunteering', proj: 'Projects' }, during: 'Projects in this period: ',
      k_projects: "Systems I've shipped", h_projects: 'Projects', sub_projects: 'A mix of systems I built at work and projects I build on my own. Click any project to see its architecture and tech stack, or filter them by skill.', details: 'Details', lg: { c: 'Client', s: 'Service', g: 'Gateway / BFF', d: 'Database', q: 'Broker', x: 'External', a: 'AI' }, h_earlier: 'Earlier work', j_more: 'Show early career', j_less: 'Show fewer', f_match: 'Match', f_or: 'Any (OR)', f_and: 'All (AND)', f_open: 'Filter by skill', more: 'More projects', more_hide: 'Show less',
      k_skills: 'Toolbox', h_skills: 'Skills', sub_skills: 'The languages, tools and technologies I work with, grouped by area.',
      h_evals: 'What managers said', ev_all: 'Read all feedback', ev_src: 'See the original', ev_note: 'Comments as written. Confidential details are replaced with [brackets].',
      k_certs: 'Always learning', h_certs: 'Courses & Certifications', sub_certs: 'Udemy is my go-to for going deep on a topic, so most of these are hands-on courses from there. Click any card to open the certificate.', certs_n: 'courses & certificates', cert_open: 'Open certificate', all: 'All',
     
      foot_top: 'Back to top',
      close: 'Close', of: 'to',
      title: 'Mohamed Elsayed — Senior .NET Engineer'
    }
  };
  var u = function (k) { return UI[lang][k]; };
  window.PFi18n = { get lang() { return lang; }, tr: tr, ui: u };

  /* The project filter groups related tools under shared skill chips. */
  var FILTERS = [
    { name: '.NET & Desktop', chips: [
      ['.NET', ['C#', '.NET', 'ASP.NET Core', '.NET Web API', 'ASP.NET Web API', 'EF Core', 'Entity Framework', 'LINQ', 'ADO.NET', 'FluentValidation', 'Newtonsoft.Json']],
      ['WPF', ['WPF', 'XAML', 'MVVM']]
    ] },
    { name: 'Architecture', chips: [
      ['Microservices', ['Microservices', 'YARP', 'BFF', 'Aspire']],
      ['CQRS & DDD', ['CQRS', 'MediatR', 'DDD', 'Clean Architecture', 'Vertical Slice Architecture']],
      ['Event-driven', ['Kafka', 'Event-Driven Architecture', 'Outbox/Inbox', 'Saga Pattern', 'Event Sourcing', 'CAP', 'Event Hubs']],
      ['Design patterns', ['Design Patterns', 'SOLID', 'MVC', 'MVP']]
    ] },
    { name: 'APIs', chips: [
      ['REST', ['REST', 'REST API', 'REST APIs', 'HTTP/JSON', 'Swagger']],
      ['GraphQL', ['GraphQL']], ['gRPC', ['gRPC']], ['SignalR', ['SignalR']]
    ] },
    { name: 'Data', chips: [
      ['SQL Server', ['SQL Server', 'MSSQL', 'Azure SQL', 'Stored procedures']],
      ['PostgreSQL', ['PostgreSQL', 'Postgres', 'Marten']],
      ['NoSQL & cache', ['MongoDB', 'Redis', 'OpenSearch', 'Firebase', 'Cloud Firestore']]
    ] },
    { name: 'Security', chips: [
      ['Identity & auth', ['OAuth 2.0', 'OpenID Connect', 'OpenIddict', 'Keycloak', 'JWT', 'JWT Bearer', 'PKCE', 'Authentication', 'ASP.NET Core Identity', 'Firebase Auth']],
      ['Secure coding', ['Secure Coding', 'OWASP API Top 10', 'Data Protection', 'Role & Policy-Based Authorization']]
    ] },
    { name: 'Cloud & DevOps', chips: [
      ['Azure', ['Azure']],
      ['Docker & Kubernetes', ['Docker', 'Docker Compose', 'Kubernetes']],
      ['CI/CD', ['CI/CD', 'GitHub Actions', 'Azure DevOps', 'Terraform']],
      ['Observability', ['OpenTelemetry', 'Prometheus', 'Grafana', 'Loki', 'Tempo', 'Serilog', 'Seq']],
      ['Testing', ['xUnit', 'MS Test', 'JUnit4', 'Moq', 'Integration & E2E Testing']]
    ] },
    { name: 'Clients, AI & GIS', chips: [
      ['Angular', ['Angular']], ['React', ['React']],
      ['TypeScript / JS', ['TypeScript', 'JavaScript']],
      ['Android', ['Android', 'Kotlin', 'Java']], ['iOS', ['iOS', 'Swift']],
      ['AI', ['Semantic Kernel', 'Azure AI Foundry', 'RAG', 'Vector Search', 'AI Agents', 'Agents', 'Microsoft.Extensions.AI', 'Claude Code', 'Codex', 'Cursor', 'MCP']],
      ['ArcGIS Pro', ['ArcGIS Pro SDK', 'GIS', 'Utility Network']]
    ] }
  ];
  var CHIPS = {}; FILTERS.forEach(function (g) { g.chips.forEach(function (c) { CHIPS[c[0]] = c[1]; }); });
  // a raw skill (from the Toolbox or a role) selects the chip that owns it
  function canon(s) {
    var k = String(s).toLowerCase(), hit = null;
    Object.keys(CHIPS).some(function (c) { if (c.toLowerCase() === k || CHIPS[c].some(function (t) { return t.toLowerCase() === k; })) { hit = c; return true; } });
    return hit || s;
  }

  window.PFState = { skills: [], mode: 'and' };
  var state = window.PFState;
  var filterListeners = [];
  var fire = function () { filterListeners.forEach(function (f) { f(); }); if (!$('#skillFilter').hidden) goToResult(); };
  // after the user filters: open and scroll to the first match; with no match, back to the first project
  function goToResult() {
    var t = window.PFViews.result();
    t.node.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: t.block });
  }
  var isSel = function (s) { return state.skills.indexOf(canon(s)) > -1; };
  function setSkill(s) { s = canon(s); if (state.skills.indexOf(s) > -1) state.skills.splice(state.skills.indexOf(s), 1); else state.skills.push(s); fire(); }
  function clearSkills() { state.skills = []; fire(); }
  // the CV and the project cards name some things differently
  var ALIAS = { 'mssql': 'sql server', 'asp.net web api': 'asp.net core', 'yarp api gateway': 'yarp', 'entity framework core': 'ef core', 'openid connect': 'oidc' };
  var norm = function (x) { x = String(x).toLowerCase(); return ALIAS[x] || x; };
  function usedBy(skill, list) {
    var k = norm(skill);
    return list.some(function (x) { var y = norm(x), i = y.indexOf(k); return y === k || (k.length > 3 && i > -1 && !/[a-z0-9]/.test(y.charAt(i + k.length))); }); // 'Java' must not match 'JavaScript'
  }
  var projSkills = function (p) { return p.skills || (p._all = p._all || p.tech.concat((p.stack || []).reduce(function (a, s) { return a.concat(s[1]); }, []))); };
  function matches(list) {
    if (!state.skills.length) return null;
    var hit = function (s) { return (CHIPS[s] || [s]).some(function (t) { return usedBy(t, list); }); };
    return state.mode === 'and' ? state.skills.every(hit) : state.skills.some(hit);
  }

  var btnTheme = $('#btnTheme');
  var modal = el('div', 'modal'); modal.hidden = true; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true');
  document.body.appendChild(modal);
  var lastFocus;

  /* ---------- project architecture diagrams (no screenshots needed) ---------- */
  

  /* ---------- hero metrics (figures from the CV) ---------- */
  function buildMetrics() {
    var rows = [
      ['6+', 'm_years', '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12.5h18M12 11.5v2"/>'],
      ['2024', 'm_award', '<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4v1a4 4 0 0 0 3.2 3.9M17 6h3v1a4 4 0 0 1-3.2 3.9M12 15v3M8 21h8M9.5 21v-3h5v3"/>']
    ];
    $('#metrics').innerHTML = rows.map(function (r) {
      return '<div class="m-card"><i class="m-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + r[2] + '</svg></i><div><b>' + esc(r[0]) + '</b><span>' + esc(u(r[1])) + '</span></div></div>';
    }).join('');
  }

  /* ---------- hero contact icons ---------- */
  var ICONS = {
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    location: '<path d="M12 21s-7-6.200-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11z"/><circle cx="12" cy="10" r="2.500"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    whatsapp: '<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.2-1.8-1-.9.7a3.6 3.6 0 0 1-1.7-1.7l.7-.9-1-1.8z"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    leetcode: '<path d="m16 3-9 9a5 5 0 0 0 0 7l1 1a5 5 0 0 0 7 0l2-2M10 9l3-3M10 14h11"/>',
    cv: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 12v6m-2.5-2.5L12 18l2.5-2.5"/>',
    send: '<path d="M3 9.5 12 4l9 5.5V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="m3 10 9 6 9-6"/>'
  };
  var svg = function (k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[k] + '</svg>'; };
  // Contact icons; hovering or focusing one opens a card with the details.
  var NI = {
    grade: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="m9 13-1.5 8L12 18.5 16.5 21 15 13"/></svg>',
    grad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v6"/></svg>',
    event: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/></svg>',
    team: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.500-6s6.500 2.400 6.500 6"/><path d="M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.300c2 .8 3.500 2.700 3.500 5.700"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 6v6c0 4.500 3.400 8 8 9 4.600-1 8-4.500 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    app: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    cube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 8 4.500v9L12 21l-8-4.500v-9z"/><path d="m4 7.500 8 4.500 8-4.500M12 12v9"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 15c-1.500 1-2 4-2 6 2 0 5-.5 6-2M14 10l-4 4"/><path d="M12 15c-3-3-3-7 1-11 3 0 7 1 7 1s1 4 0 7c-3 3-6 4-8 3z"/><circle cx="15.500" cy="8.500" r="1.200"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a4.500 4.500 0 0 1-.5-9A6 6 0 0 1 18 9.500 4 4 0 0 1 17.500 18z"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-9-9.2C1.8 7.2 4 4 7.2 4c2 0 3.6 1 4.8 2.8C13.2 5 14.8 4 16.8 4 20 4 22.2 7.200 21 10.800 19 15.600 12 20 12 20z"/></svg>'
  };
  function buildContacts() {
    var nm = tr(C.name), ghUser = String(C.github || '').replace(/\/+$/, '').split('/').pop();
    var shot = function (src, alt, fb) { return '<img class="cc-img" src="' + esc(src) + '" alt="' + esc(alt) + '" width="56" height="56" loading="lazy"' + (fb ? ' onerror="this.onerror=null;this.src=\'' + fb + '\'"' : '') + '>'; };
    var cards = [], card = function (body, act) { return '<div class="cc-body">' + body + '</div>'; };
    if (C.linkedin) cards.push(['linkedin', C.linkedin, 'LinkedIn', card(
      '<div class="cc-head">' + shot('assets/linkedin.jpg', nm) + '<div><b>' + esc(nm) + '</b><small>LinkedIn</small></div></div><p>' + esc(u('ct_li')) + '</p>',
      '<a class="cc-btn li" href="' + esc(C.linkedin) + '" target="_blank" rel="noopener">' + svg('linkedin') + ' ' + esc(u('ct_profile')) + '</a>')]);
    if (C.email) cards.push(['email', 'mailto:' + C.email, u('ct_send'), card(
      '<div class="cc-head"><div><b>' + esc(u('ct_mail')) + '</b><small class="cc-val">' + esc(C.email) + '</small></div></div><p class="cc-hint">' + esc(u('ct_hint')) + '</p>',
      '<a class="cc-btn em" href="mailto:' + esc(C.email) + '" aria-label="' + esc(u('ct_send')) + '">' + svg('send') + ' ' + esc(u('ct_sendw')) + '</a>')]);
    if (C.phone) cards.push(['phone', 'tel:' + C.phone, C.phoneDisplay || C.phone, card(
      '<div class="cc-head"><div><b dir="ltr" class="cc-val">' + esc(C.phoneDisplay || C.phone) + '</b><small>' + esc(u('ct_cc')) + ' <bdi dir="ltr">+20</bdi> · ' + esc(u('ct_eg')) + '</small></div></div>' + (C.whatsapp ? '<div class="cc-acts"><a class="cc-btn wa" href="https://wa.me/' + esc(C.whatsapp) + '" target="_blank" rel="noopener">' + svg('whatsapp') + ' ' + esc(u('ct_wa')) + '</a></div>' : ''),
      '')]);
    if (C.github) cards.push(['github', C.github, 'GitHub', card(
      '<div class="cc-head">' + shot(C.github + '.png?size=112', 'GitHub', 'assets/linkedin.jpg') + '<div><b>' + esc(ghUser) + '</b><small>GitHub</small></div></div><p>' + esc(u('ct_gh')) + '</p>',
      '<a class="cc-btn gh" href="' + esc(C.github) + '" target="_blank" rel="noopener">' + svg('github') + ' ' + esc(u('ct_profile')) + '</a>')]);
    if (C.leetcode) cards.push(['leetcode', C.leetcode, 'LeetCode', card(
      '<div class="cc-head"><div><b>LeetCode</b><small>' + esc(String(C.leetcode).replace(/\/+$/, '').split('/').pop()) + '</small></div></div>')]);
    if (C.location) cards.push(['location', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(tr(C.location)), u('ct_loc'), card('<div class="cc-head"><div><b>' + esc(tr(C.location)) + '</b><small>' + esc(u('ct_loc')) + '</small></div></div>', '')]);
    cards.push(['cv', 'assets/Mohamed-Elsayed-CV.pdf', u('cv'), card('<div class="cc-head"><div><b>' + esc(u('cv')) + '</b></div></div>')]);
    $('#contacts').innerHTML = cards.map(function (x) {
      var ext = x[0] === 'cv' ? ' download' : /^https?:/.test(x[1]) ? ' target="_blank" rel="noopener"' : '';
      return '<div class="cw"><a class="ci" href="' + esc(x[1]) + '"' + ext + ' aria-label="' + esc(x[2]) + '">' + svg(x[0]) + '</a>' + (x[3] ? '<div class="cc"><div class="cc-in">' + x[3] + '</div></div>' : '') + '</div>';
    }).join('');
  }

  /* ---------- static text ---------- */
  function applyStatic() {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    document.title = u('title');
    [].forEach.call(document.querySelectorAll('[data-i18n]'), function (n) { n.textContent = u(n.dataset.i18n); });
    [].forEach.call(document.querySelectorAll('[data-i18n-html]'), function (n) { n.innerHTML = u(n.dataset.i18nHtml); });
    [].forEach.call(document.querySelectorAll('[data-i18n-title]'), function (n) { n.title = u(n.dataset.i18nTitle); });
    [].forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (n) { n.setAttribute('aria-label', u(n.dataset.i18nAria)); });
    var nm = tr(C.name), nameEl = $('#heroName');
    nameEl.setAttribute('aria-label', nm);
    nameEl.innerHTML = nm.split(' ').map(function (w, i) { return '<span class="m" aria-hidden="true"><span class="w" style="--i:' + i + '">' + esc(w) + '</span></span>'; }).join('');
    $('#footName').textContent = nm;
    $('#role').textContent = C.headline;
    buildContacts(); buildMetrics();
    if (!C.available) $('#availability').hidden = true;
    $('#yr').textContent = new Date().getFullYear();
    $('#jl').setAttribute('aria-label', u('flight'));
  }
  /* ---------- hero journey: a curved path, the ship stops at each role for as long as its card takes to read, then moves on ---------- */
  var jlRaf = 0, jlTimer = 0, jlResize = null, jlIO = null;
  var roleYears = function (r) { return r.now ? r.from[0] + ' – ' + ('Now') : r.from[0] === r.to[0] ? String(r.from[0]) : r.from[0] + ' – ' + r.to[0]; };
  var orgShort = function (r) { return String(tr(r.org)).split(' · ')[0]; };
  var JL_PATH = 'M0,140 C150,148 230,96 380,94 S540,130 660,92 S830,38 980,50 S1130,18 1200,12', JL_H = 160;

  function buildJourney() {
    cancelAnimationFrame(jlRaf); clearTimeout(jlTimer);
    if (jlResize) window.removeEventListener('resize', jlResize);
    if (jlIO) jlIO.disconnect();
    var R = D.journey.map(function (j) { var b = j.role ? D.roles.filter(function (r) { return r.id === j.role; })[0] : {}; return Object.assign({}, b, j); });
    var n = R.length, box = $('#jl'), TRAVEL = 1800, H = JL_H;
    box.innerHTML = '<div class="jl-curve"><div class="jl-legend">' + ['edu', 'vol', 'work', 'break'].map(function (c) { return '<span class="cat-' + c + '"><i></i>' + esc(u('cat_' + c)) + '</span>'; }).join('') + '</div>' +
      '<div class="jl-plot"><svg viewBox="0 0 1200 ' + H + '" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="jlg" x1="0" x2="1"><stop offset="0" stop-color="var(--accent2)" stop-opacity=".7"/><stop offset="1" stop-color="var(--accent)"/></linearGradient></defs>' +
      '<path class="base" d="' + JL_PATH + '"/><path class="trail" d="' + JL_PATH + '"/></svg><i class="jl-ship"></i><ol class="jl-stops"></ol><i class="jl-link"></i><div class="jl-card" id="jlCard"></div></div></div>';
    var card = $('#jlCard'), link = box.querySelector('.jl-link'), svg = box.querySelector('svg'), trail = svg.querySelector('.trail'),  ship = box.querySelector('.jl-ship'), stops = box.querySelector('.jl-stops'), plot = box.querySelector('.jl-plot');
    var len = trail.getTotalLength(), Ls = [], xs = [], ys = [], pts = [];
    for (var l = 0; l <= len; l += 3) pts.push(trail.getPointAtLength(l));
    R.forEach(function (_, k) {
      var x = 60 + k * 1080 / (n - 1), bd = 1e9, best = 0;
      for (var l = 0; l <= len; l += 1) { var d = Math.abs(trail.getPointAtLength(l).x - x); if (d < bd) { bd = d; best = l; } }
      var p = trail.getPointAtLength(best); Ls.push(best); xs.push(p.x); ys.push(p.y);
    });
    var dots = [], lis = [];
    R.forEach(function (r, k) {
      var li = el('li', 'jl-stop cat-' + r.cat); li.style.left = xs[k] / 12 + '%'; li.style.top = ys[k] / H * 100 + '%';
      li.innerHTML = '<button class="jl-dot" type="button" aria-label="' + esc(tr(r.title) + ', ' + orgShort(r) + ', ' + roleYears(r)) + '"></button>' +
        '<div class="jl-lab"><em>' + esc(roleYears(r)) + '</em><b>' + esc(tr(r.short)) + '</b></div>';
      li.addEventListener('click', function () { jump(k); });
      stops.appendChild(li); lis.push(li); dots.push(li.firstChild);
    });

    var from0 = 0;
    var hold = false;
    var holdTimer = 0;
    card.addEventListener('mouseenter', function () { hold = true; clearTimeout(holdTimer); holdTimer = setTimeout(function () { hold = false; }, 15000); });
    card.addEventListener('mouseleave', function () { hold = false; clearTimeout(holdTimer); });
    // how long to stay on a card: time to notice it plus ~220 words/min, kept between MIN and MAX
    var BASE = 1500, WORD = 270, MIN = 3000, MAX = 8000, readEnd = 0;
    function readTime() {
      var count = [].reduce.call(card.querySelectorAll('li'), function (s, x) { return s + (x.textContent.trim().match(/\S+/g) || []).length; }, 0);
      return Math.min(MAX, Math.max(MIN, BASE + count * WORD));
    }
    var cur = 0, nxt = 0, phase = 'start', t = 0, L = 0, visible = true, last = performance.now();
    var ease = function (x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };

    // the card sits below the whole curve under it, joined to its circle by a dotted line
    var pw = 0, psh = 0;
    function measure() { pw = plot.offsetWidth; psh = svg.clientHeight; }
    function place(k) {
      measure();
      var W = plot.offsetWidth, cw = card.offsetWidth, sh = svg.clientHeight, cx = W * xs[k] / 1200;
      var left = Math.max(0, Math.min(cx - cw / 2, W - cw)), x0 = left / W * 1200, x1 = (left + cw) / W * 1200, maxY = ys[k];
      pts.forEach(function (p) { if (p.x >= x0 && p.x <= x1 && p.y > maxY) maxY = p.y; });
      var top = maxY / H * sh + 20, dotY = ys[k] / H * sh;
      card.style.left = left + 'px'; card.style.top = top + 'px';
      link.style.left = cx + 'px'; link.style.top = dotY + 'px'; link.style.height = Math.max(0, top - dotY) + 'px';
    }
    function paint() {
      if (!pw) measure();
      var pt = trail.getPointAtLength(L); ship.style.transform = 'translate(' + pt.x / 1200 * pw + 'px,' + pt.y / H * psh + 'px)';
      trail.style.clipPath = 'inset(-20px ' + Math.max(0, 100 - pt.x / 12) + '% -20px 0)';
      lis.forEach(function (li, k) {
        var act = phase === 'dwell' && k === cur;
        dots[k].classList.toggle('done', L >= Ls[k] - .5); dots[k].classList.toggle('active', act); li.classList.toggle('active', act);
      });
    }
    function show(k) {
      var r = R[k];
      card.classList.remove('on'); link.classList.remove('on'); card.dataset.cat = r.cat; link.dataset.cat = r.cat;
      card.innerHTML = '<div class="jl-head"><p class="meta">' + esc(tr(r.org)) + ' · ' + esc(fmt(r.from)) + ' → ' + (r.now ? esc('Now') : esc(fmt(r.to))) + '</p></div>' +
        '<ul>' + r.notes.map(function (x) { return x && x.i ? '<li class="ic">' + NI[x.i] + esc(tr(x.t)) + '</li>' : '<li>' + esc(tr(x)) + '</li>'; }).join('') + '</ul>';
      readEnd = readTime();
      place(k); void card.offsetWidth; card.classList.add('on'); link.classList.add('on'); paint();
    }
    // a click continues the same flow from that stop, with a fresh wait
    function jump(k) { from0 = null; cur = k; L = Ls[k]; phase = 'dwell'; t = 0; show(k); }

    function frame(now) {
      var dt = Math.min(now - last, 250); last = now;
      if (visible && !hold) {
        t += dt;
        if (phase === 'start') {
          if (t >= 1200) { phase = 'travel'; t = 0; }
        } else if (phase === 'dwell') {
          if (t >= readEnd) { phase = 'travel'; t = 0; nxt = (cur + 1) % n; card.classList.remove('on'); link.classList.remove('on'); }
        } else {
          var e = ease(Math.min(t / TRAVEL, 1));
          if (nxt === 0 && from0 == null) { var a = len - Ls[cur], dd = (a + Ls[0]) * e; L = dd < a ? Ls[cur] + dd : dd - a; } // run off the end, re-enter at the start
          else { var b0 = from0 != null ? from0 : Ls[cur]; L = b0 + (Ls[nxt] - b0) * e; }
          if (t >= TRAVEL) { from0 = null; cur = nxt; L = Ls[cur]; phase = 'dwell'; t = 0; show(cur); }
          else paint();
        }
      }
      if (visible && phase === 'travel' && !hold) jlRaf = requestAnimationFrame(frame);
      else jlTimer = setTimeout(function () { jlRaf = requestAnimationFrame(frame); }, visible ? 120 : 400);
    }

    if ('IntersectionObserver' in window) { jlIO = new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: .25 }); jlIO.observe(box); }

    jlResize = function () { place(cur); paint(); }; window.addEventListener('resize', jlResize);
    if (reduce) show(0); else paint();
    if (!reduce) jlRaf = requestAnimationFrame(frame);
  }

  /* ---------- dynamic sections ---------- */
  function renderAll() {
    filterListeners = [];
    ['#jvStage', '#skillFilter', '#filterHead', '#earlier', '#archiveBox', '#skillGroups', '#evalGrid', '#certList'].forEach(function (s) { $(s).innerHTML = ''; });
    buildJourney();
    buildTimeline(); buildProjects(); buildSkills(); buildEvals(); buildCerts();
    observe();
    filterListeners.forEach(function (f) { f(); });
  }

  function buildTimeline() {
    // Project skill filters and the vertical journey.
    // a skill gets a chip if a role, a project or a featured project uses it
    var T = D.timeline, lists = T.map(function (t) { return t.skills; }).concat(D.featured.map(projSkills), D.earlier.map(function (p) { return p.skills; }), (D.archive || []).map(function (p) { return p.skills; }));
    // a button in the section title opens a side drawer: selected skills, then every group with its skills and project counts
    var box = $('#skillFilter'), bar = $('#filterHead');
    var W = { remove: 'Remove', of: 'of', projects: 'projects' };
    var projLists = D.featured.map(projSkills).concat(D.earlier.concat(D.archive || []).map(function (p) { return p.skills; }));
    var has = function (l, s) { return CHIPS[s].some(function (t) { return usedBy(t, l); }); };
    var groups = FILTERS.map(function (g) {
      return { name: g.name, items: g.chips.map(function (c) { return c[0]; }).filter(function (s) { return lists.some(function (l) { return has(l, s); }); }) };
    }).filter(function (g) { return g.items.length; });
    var btn = function (cls, html, click) { var b = el('button', cls, html); b.type = 'button'; if (click) b.addEventListener('click', click); return b; };
    var setOpen = function (v) { filterOpen = v; box.hidden = !v; tog.setAttribute('aria-expanded', String(v)); if (v) x.focus({ preventScroll: true }); };

    var tog = btn('fx-open', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M7 12h10M10 18h4"/></svg>' + esc(u('f_open')) + '<b></b><i aria-hidden="true"></i>', function () { setOpen(!filterOpen); });
    tog.setAttribute('aria-controls', 'skillFilter');
    var pills = el('div', 'fx-pills'), count = el('span', 'fx-count');
    count.setAttribute('aria-live', 'polite');
    var clr = btn('fx-clear', esc(u('clear')), clearSkills);
    bar.appendChild(tog);
    var drawer = el('div', 'fx-drawer');
    drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-modal', 'true'); drawer.setAttribute('aria-label', u('f_open'));
    var dhead = el('div', 'fx-head', '<h3>' + esc(u('f_open')) + '</h3>');
    var x = btn('fx-x', '✕', function () { setOpen(false); tog.focus(); });
    x.setAttribute('aria-label', u('close')); dhead.appendChild(x);

    var top = el('div', 'fx-top');
    var seg = el('div', 'fx-mode'); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', u('f_match'));
    var modeBtns = [['or', 'f_or'], ['and', 'f_and']].map(function (x) {
      var b = btn('', esc(u(x[1])), function () { if (state.mode !== x[0]) { state.mode = x[0]; fire(); } });
      b._m = x[0]; seg.appendChild(b); return b;
    });
    top.appendChild(seg);
    var body = el('div', 'fx-body'), main = el('div', 'fx-main');
    body.appendChild(main);
    var foot = el('div', 'fx-foot'); [count, clr].forEach(function (n) { foot.appendChild(n); });
    [dhead, top, pills, body, foot].forEach(function (n) { drawer.appendChild(n); });
    box.appendChild(drawer);

    var chipEls = [];
    groups.forEach(function (g) {
      var sec = el('div', 'fx-sec'), head = el('div', 'fx-sechead', '<h4>' + esc(g.name) + '</h4>'), list = el('div', 'fx-chips');
      sec.appendChild(head); sec.appendChild(list);
      g.items.forEach(function (s) {
        var n = projLists.filter(function (l) { return has(l, s); }).length;
        var b = btn('fx-chip', esc(s) + '<span>' + n + '</span>', function () { setSkill(s); });
        b._s = s; list.appendChild(b); chipEls.push(b);
      });
      main.appendChild(sec);
    });
    box.onclick = function (e) { if (e.target === box) { setOpen(false); tog.focus(); } };
    box.onkeydown = function (e) { if (e.key === 'Escape') { setOpen(false); tog.focus(); } };
    setOpen(filterOpen);

    filterListeners.push(function () {
      var n = state.skills.length;
      chipEls.forEach(function (b) { b.setAttribute('aria-pressed', String(isSel(b._s))); });
      modeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(state.mode === b._m)); });
      tog.querySelector('b').textContent = n || '';
      pills.innerHTML = '';
      // selected chips are already highlighted; a pill is only needed for a skill that has no chip here
      state.skills.filter(function (s) { return !chipEls.some(function (b) { return b._s === s; }); }).forEach(function (s) {
        var p = btn('fx-pill', esc(s) + '<i aria-hidden="true">✕</i>', function () { setSkill(s); });
        p.setAttribute('aria-label', W.remove + ' ' + s); pills.appendChild(p);
      });
      clr.hidden = !n; count.hidden = !n; foot.hidden = !n;
      if (n) count.textContent = projLists.filter(function (l) { return matches(l) === true; }).length + ' ' + W.of + ' ' + projLists.length + ' ' + W.projects;
    });
    window.PFJourney.mount({ onFilter: function (f) { filterListeners.push(f); }, matches: matches, setSkill: setSkill, focusProject: focusProject });
  }
  var filterOpen = false, moreShown = 0, showAllMore = function () {}, cardsByTitle = {};
  // a role in the Journey points at the project card: open "More projects" if needed, scroll to it and flash it
  function focusProject(title) {
    var project = D.featured.filter(function (p) { return p.title === title; })[0];
    var n = project ? window.PFViews.reveal(project.id) : cardsByTitle[title]; if (!n) return false;
    if (n.closest('#moreBox')) showAllMore();
    n.scrollIntoView({ behavior: 'smooth', block: 'center' }); n.classList.remove('flash'); void n.offsetWidth; n.classList.add('flash');
    return true;
  }
  function buildProjects() {
    var minis = [];
    function miniCard(p, i, host) {
      var m = el('div', 'mini', '<div class="mini-top"><b>' + esc(p.title) + '</b><small>' + esc(tr(p.meta)) + '</small></div><div class="kind">' + esc(tr(p.kind)) + '</div><p>' + esc(tr(p.about)) + '</p><div class="tags">' + p.skills.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>'); m.style.setProperty('--d', (i % 3) * 0.06 + 's'); m._p = p; m.dataset.title = p.title; minis.push(m);
      host.appendChild(m);
    }
    function byDate(l) { return l.slice().sort(function (a, b) { return b.sort - a.sort; }); }
    byDate(D.earlier).forEach(function (p, i) { miniCard(p, i, $('#earlier')); });
    // earlier work sits under "More projects" and animates in 3 by 3
    var total = minis.length, more = $('#moreBox');
    if (total) {
      var btn = el('button', 'btn arch-btn'); btn.type = 'button'; btn.setAttribute('aria-controls', 'moreBox');
      var show = function (n) {
        var opening = n && !moreShown;
        moreShown = n;
        more.hidden = !moreShown;
        if (opening) minis.forEach(function (m, i) {
          m.style.setProperty('--pop', (Math.floor(i / 3) * 550 + (i % 3) * 110) + 'ms');
          m.classList.add('pop');
          m.addEventListener('animationend', function () { m.classList.remove('pop'); }, { once: true });
        });
        btn.setAttribute('aria-expanded', String(moreShown > 0));
        btn.innerHTML = '<span>' + esc(moreShown ? u('more_hide') : u('more') + ' (' + total + ')') + '</span><i class="chev" aria-hidden="true"></i>';
      };
      btn.addEventListener('click', function () { show(moreShown ? 0 : total); });
      show(moreShown); $('#archiveBox').appendChild(btn);
      showAllMore = function () { if (moreShown < total) show(total); };
    }
    cardsByTitle = {}; minis.forEach(function (n) { cardsByTitle[n._p.title] = n; });
    // the skill filter dims every project that does not use a selected skill; a match under "More projects" opens it
    filterListeners.push(function () {
      minis.forEach(function (c) { c.classList.toggle('dim', matches(c._p.skills) === false); });
      if (state.skills.length && minis.some(function (c) { return matches(c._p.skills) === true; })) showAllMore();
    });
    window.PFViews.mount({ matches: function (p) { return matches(projSkills(p)); } }, filterListeners);
  }

  function closeModal() { modal.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });

  function buildSkills() {
    D.skills.forEach(function (g, i) {
      var box = el('div', 'sg rv', '<h3>' + esc(g.group) + '<span>' + g.items.length + '</span></h3>'), row = el('div', 'chips');
      box.style.setProperty('--d', (i % 3) * 0.08 + 's');
      g.items.forEach(function (s) {
        row.appendChild(el('span', 'skill-label', esc(s)));
      });
      box.appendChild(row); $('#skillGroups').appendChild(box);
    });
  }

  function buildEvals() {
    var top = D.evaluations.top.slice().reverse(), box = $('#evalGrid');
    $('#evals').hidden = !top.length;
    // one line per manager: name first, then the quote; a click opens the full feedback
    top.forEach(function (e) {
      var line = el('button', 'eval-line', '<b dir="ltr">' + esc(e.who) + '</b><q dir="ltr">' + esc(e.quote) + '</q><small>' + esc(tr(e.org)) + ' · ' + esc(e.year) + '</small>');
      line.type = 'button'; line.title = e.quote; line.setAttribute('aria-haspopup', 'dialog');
      line.addEventListener('click', function () { openEvals(e.who); }); box.appendChild(line);
    });
    var b = el('button', 'btn eval-more', '<span>' + esc(u('ev_all')) + '</span><i class="chev" aria-hidden="true"></i>'); b.type = 'button'; b.setAttribute('aria-haspopup', 'dialog');
    b.addEventListener('click', function () { openEvals(top[0].who); }); box.appendChild(b);
  }
  // one tab per manager; the pane shows their headline, scores, then every comment for the chosen date
  var evTab = null;
  function evRating(v) {
    var n = /^(\d+)\/10$/.exec(v), st = /^([★☆]+) (.*)$/.exec(v);
    if (n) return '<div class="ev-rate"><i class="ev-bar"><i style="width:' + n[1] * 10 + '%"></i></i><strong>' + n[1] + '<em>/10</em></strong></div>';
    if (st) return '<div class="ev-rate"><small>' + esc(st[2]) + '</small><span class="ev-stars" aria-hidden="true">' + st[1] + '</span></div>';
    return '<div class="ev-rate"><strong class="ev-pill">' + esc(v) + '</strong></div>';
  }
  // each topic is one card: its rating sits with the comment it belongs to
  function evReview(r) {
    return (r.source ? '<a class="ev-src" href="' + esc(r.source) + '" target="_blank" rel="noopener">' + esc(u('ev_src')) + ' ↗</a>' : '') +
      '<div class="ev-comments" dir="ltr">' + r.items.map(function (x) {
      var body = Array.isArray(x[1]) ? '<ul>' + x[1].map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '<p>' + esc(x[1]) + '</p>';
      return '<article><header><h6>' + esc(x[0]) + '</h6>' + (x[2] ? evRating(x[2]) : '') + '</header>' + body + '</article>';
    }).join('') + '</div>';
  }
  function openEvals(who) {
    if (modal.hidden) lastFocus = document.activeElement;
    var tabs = [];
    D.evaluations.groups.forEach(function (g) {
      g.reviews.forEach(function (r) {
        var t = tabs.filter(function (x) { return x.who === r.who; })[0];
        if (!t) tabs.push(t = { who: r.who, org: g.org, reviews: [] });
        t.reviews.push(r);
      });
    });
    var order = D.evaluations.top.map(function (x) { return x.who; }).reverse();
    var rank = function (t) { var i = order.indexOf(t.who); return i < 0 ? order.length : i; };
    tabs.sort(function (a, b) { return rank(a) - rank(b); });
    if (typeof who === 'string') evTab = who;
    var cur = Math.max(0, tabs.map(function (t) { return t.who; }).indexOf(evTab));
    var avatar = function (n) { return '<i class="ev-av" aria-hidden="true">' + esc(n.charAt(0)) + '</i>'; };
    modal.innerHTML = '<div class="modal-box wide ev-box"><header class="ev-top"><div><h3>' + esc(u('h_evals')) + '</h3><p>' + esc(u('ev_note')) + '</p></div>' +
      '<button class="btn close" type="button" aria-label="' + esc(u('close')) + '">✕</button></header>' +
      '<div class="ev-main"><div class="ev-tabs" role="tablist">' + tabs.map(function (t, k) {
        return '<button type="button" role="tab" id="evt' + k + '" aria-controls="evp">' + avatar(t.who) + '<span><b dir="ltr">' + esc(t.who) + '</b><small>' + esc(tr(t.org)) + '</small><small class="ev-when">' + t.reviews.map(function (r) { return esc(fmt(r.date)); }).join(' · ') + '</small></span></button>';
      }).join('') + '</div><div class="ev-panel" id="evp" role="tabpanel" tabindex="0"></div></div></div>';
    var btns = [].slice.call(modal.querySelectorAll('[role=tab]')), panel = modal.querySelector('.ev-panel');
    function select(k) {
      var t = tabs[k]; evTab = t.who;
      btns.forEach(function (b, n) { b.setAttribute('aria-selected', String(n === k)); b.tabIndex = n === k ? 0 : -1; });
      panel.setAttribute('aria-labelledby', 'evt' + k);
      var top = D.evaluations.top.filter(function (x) { return x.who === t.who; })[0];
      panel.innerHTML = (top ? '<blockquote class="ev-quote" dir="ltr">' + esc(top.quote) + '</blockquote>' : '') +
        (t.reviews.length > 1 ? '<div class="ev-dates">' + t.reviews.map(function (r) { return '<button type="button">' + esc(fmt(r.date)) + '</button>'; }).join('') + '</div>' : '') +
        '<div class="ev-body"></div>';
      var body = panel.querySelector('.ev-body'), dates = [].slice.call(panel.querySelectorAll('.ev-dates button'));
      var show = function (n) {
        dates.forEach(function (b, m) { b.setAttribute('aria-pressed', String(m === n)); });
        body.innerHTML = evReview(t.reviews[n]);
      };
      dates.forEach(function (b, n) { b.addEventListener('click', function () { show(n); }); });
      show(0);
      panel.scrollTop = 0;
    }
    btns.forEach(function (b, k) {
      b.addEventListener('click', function () { select(k); });
      b.addEventListener('keydown', function (e) {
        var fwd = 'ArrowRight', back = 'ArrowLeft';
        var step = e.key === fwd || e.key === 'ArrowDown' ? 1 : e.key === back || e.key === 'ArrowUp' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        var n = (k + step + btns.length) % btns.length;
        select(n); btns[n].focus();
      });
    });
    select(cur);
    modal.hidden = false; document.body.style.overflow = 'hidden';
    btns[cur].focus();
    modal.querySelector('.close').addEventListener('click', closeModal);
  }

  // certificates by year, newest first; each card opens the certificate itself
  function buildCerts() {
    var items = D.featuredCerts.map(function (c) { return { title: tr(c.title), date: c.date, url: c.url, group: c.issuer + (c.note ? ' · ' + tr(c.note) : ''), hi: true }; });
    D.certs.forEach(function (g) { g.items.forEach(function (i) { items.push({ title: i[0], date: i[1], url: i[2], group: g.group }); }); });
    items.sort(function (a, b) { return mi(b.date) - mi(a.date); });
    $('#certCount').textContent = items.length + ' ' + u('certs_n');
    var years = [];
    items.forEach(function (c) {
      var y = years[years.length - 1];
      if (!y || y.y !== c.date[0]) years.push(y = { y: c.date[0], items: [] });
      y.items.push(c);
    });
    $('#certList').innerHTML = years.map(function (y) {
      return '<section class="ct-year"><header><b>' + y.y + '</b><small>' + y.items.length + '</small></header><ol>' + y.items.map(function (c) {
        var tag = c.url ? 'a' : 'div', img = /\.(jpe?g|png)$/i.test(c.url || ''); // image certificates open in the gallery viewer
        return '<li><' + tag + ' class="ct-card' + (c.hi ? ' hi' : '') + '"' + (c.url ? ' href="' + esc(c.url) + '"' + (img ? ' data-view' : ' target="_blank" rel="noopener"') + ' title="' + esc(u('cert_open')) + '"' : '') + '>' +
          '<time>' + MONTHS[lang][c.date[1] - 1] + '</time><span><b dir="auto">' + esc(c.title) + '</b><small>' + esc(c.group) + '</small></span>' + (c.url ? '<i aria-hidden="true">' + (img ? '⤢' : '↗') + '</i>' : '') + '</' + tag + '></li>';
      }).join('') + '</ol></section>';
    }).join('');
  }

  /* ---------- interactions ---------- */
  var prog = $('#progress');
  window.addEventListener('scroll', function () {
    var h = document.documentElement.scrollHeight - innerHeight; prog.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
  }, { passive: true });

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target);
    });
  }, { threshold: .12 }) : null;
  function observe() {
    [].forEach.call(document.querySelectorAll('.rv:not(.in)'), function (n) { io ? io.observe(n) : n.classList.add('in'); });
  }
  if ('IntersectionObserver' in window) {
    var links = [].slice.call(document.querySelectorAll('#nav a'));
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'projects', 'career', 'gallery', 'skills', 'certs'].forEach(function (id) { secObs.observe($('#' + id)); });
  }

  /* ---------- controls ---------- */
  var THEMES = [
    { id: 'sky', en: 'Sky', mode: 'dark', bg: '#0e1620', ac: '#5bb5e8' },
    { id: 'ember', en: 'Ember', mode: 'dark', bg: '#121315', ac: '#d98e6a' },
    { id: 'forest', en: 'Forest', mode: 'dark', bg: '#111613', ac: '#8fc08f' },
    { id: 'slate', en: 'Slate', mode: 'dark', bg: '#14151a', ac: '#a5a1e8' },
    { id: 'sky-light', en: 'Sky Light', mode: 'light', bg: '#eef5fb', ac: '#1f86c8' },
    { id: 'paper', en: 'Paper', mode: 'light', bg: '#f2eee6', ac: '#bf6a45' }
  ];
  var themeMenu = $('#themeMenu');
  function applyTheme(id) {
    var th = THEMES.filter(function (x) { return x.id === id; })[0] || THEMES[0];
    document.documentElement.dataset.theme = th.id; document.documentElement.dataset.mode = th.mode;
    $('meta[name=theme-color]').content = th.bg;
    try { localStorage.setItem('pf-theme', th.id); } catch (e) {}
    [].forEach.call(themeMenu.children, function (b) { b.setAttribute('aria-checked', String(b.dataset.t === th.id)); });
    window.dispatchEvent(new CustomEvent('pf-theme', { detail: th.id }));
  }
  function buildThemeMenu() {
    themeMenu.innerHTML = THEMES.map(function (x) {
      return '<button type="button" role="menuitemradio" data-t="' + x.id + '" aria-checked="false"><span class="sw" style="background:linear-gradient(135deg,' + x.bg + ' 50%,' + x.ac + ' 50%)"></span>' + esc(x[lang]) + '<span class="md">' + (x.mode === 'dark' ? ('dark') : ('light')) + '</span></button>';
    }).join('');
    [].forEach.call(themeMenu.children, function (b) { b.addEventListener('click', function () { applyTheme(b.dataset.t); closeThemes(); }); });
  }
  function closeThemes() { themeMenu.hidden = true; btnTheme.setAttribute('aria-expanded', 'false'); }
  btnTheme.addEventListener('click', function (e) { e.stopPropagation(); var open = themeMenu.hidden; themeMenu.hidden = !open; btnTheme.setAttribute('aria-expanded', String(open)); });
  document.addEventListener('click', function (e) { if (!themeMenu.hidden && !themeMenu.contains(e.target)) closeThemes(); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!themeMenu.hidden) closeThemes(); else if (!modal.hidden) closeModal(); }
  });

  applyStatic(); renderAll(); buildThemeMenu(); applyTheme(document.documentElement.dataset.theme);
})();
