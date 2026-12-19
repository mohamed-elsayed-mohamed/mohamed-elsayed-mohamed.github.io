/* ============================================================
   Architecture diagrams. Card view = compact map. Modal view = full architecture.
   Shapes: c client · s service · g gateway · d database · q broker/queue · x external · a AI
   ============================================================ */
(function () {
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var f = function (n) { return Math.round(n * 10) / 10; };

  /* ---------- shapes (centre x,y; width w; height h) ---------- */
  function shape(t, cx, cy, w, h) {
    var x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, k;
    function poly(p, c) { var s = []; for (var i = 0; i < p.length; i += 2) s.push(f(p[i]) + ',' + f(p[i + 1])); return '<polygon class="sh' + (c ? ' ' + c : '') + '" points="' + s.join(' ') + '"/>'; }
    if (t === 'd') {
      var rx = w / 2, ry = Math.min(6, h / 4);
      return '<path class="sh" d="M' + f(x0) + ',' + f(y0 + ry) + ' a' + f(rx) + ',' + ry + ' 0 0 1 ' + f(w) + ',0 v' + f(h - 2 * ry) + ' a' + f(rx) + ',' + ry + ' 0 0 1 ' + f(-w) + ',0z"/>' +
             '<path class="sh rim" d="M' + f(x0) + ',' + f(y0 + ry) + ' a' + f(rx) + ',' + ry + ' 0 0 0 ' + f(w) + ',0"/>';
    }
    if (t === 'g') { k = Math.min(11, h / 2); return poly([x0 + k, y0, x1 - k, y0, x1, cy, x1 - k, y1, x0 + k, y1, x0, cy]); }
    if (t === 'q') { k = 9; return poly([x0 + k, y0, x1, y0, x1 - k, y1, x0, y1]); }
    if (t === 'a') { k = 8; return poly([x0 + k, y0, x1 - k, y0, x1, y0 + k, x1, y1 - k, x1 - k, y1, x0 + k, y1, x0, y1 - k, x0, y0 + k]); }
    if (t === 'c') return '<rect class="sh" x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + f(h / 2.4) + '"/>';
    if (t === 'x') return '<rect class="sh ext" x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(w) + '" height="' + f(h) + '" rx="7"/>';
    return '<rect class="sh" x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(w) + '" height="' + f(h) + '" rx="7"/>';
  }

  var uid = 0;

  /* ---------- compact card diagram ---------- */
  // n: [id, label, x, y, hub?, type]   e: [from, to]   viewBox 340 x 130
  var SMALL = {
    pulse: { n: [['w', 'WPF', 30, 65, 0, 'c'], ['a', 'API', 88, 65, 1], ['m', 'MediatR', 160, 30], ['s', 'SignalR', 160, 100], ['e', 'EF Core', 240, 30], ['d', 'MSSQL', 312, 65, 0, 'd']], e: [['w', 'a'], ['a', 'm'], ['a', 's'], ['m', 'e'], ['e', 'd']] },
    wolven: { n: [['c', 'clients', 32, 66, 0, 'c'], ['g', 'YARP', 96, 66, 1, 'g'], ['id', 'identity', 190, 14], ['k', 'knowledge', 190, 40], ['dc', 'documents', 190, 66], ['ca', 'career', 190, 92], ['ai', 'AI', 190, 118], ['pg', 'Postgres', 298, 40, 0, 'd'], ['mg', 'MongoDB', 298, 98, 0, 'd']], e: [['c', 'g'], ['g', 'id'], ['g', 'k'], ['g', 'dc'], ['g', 'ca'], ['g', 'ai'], ['id', 'pg'], ['k', 'pg'], ['ai', 'pg'], ['dc', 'mg'], ['ca', 'mg']] },
    shoplex: { n: [['c', 'customer app', 52, 24, 0, 'c'], ['s', 'seller app', 46, 65, 0, 'c'], ['ad', 'admin web', 43, 106, 0, 'c'], ['f', 'Firebase', 160, 65, 1], ['fn', 'Functions', 240, 30], ['fc', 'FCM', 310, 30, 0, 'q']], e: [['c', 'f'], ['s', 'f'], ['ad', 'f'], ['f', 'fn'], ['fn', 'fc']] },
    imaint: { n: [['w', 'React web', 52, 40, 0, 'c'], ['i', 'Insights', 52, 90, 0, 'c'], ['a', 'Web API', 160, 65, 1], ['s', 'System DB', 275, 30, 0, 'd'], ['t', 'Tenant DBs', 270, 100, 0, 'd']], e: [['w', 'a'], ['i', 'a'], ['a', 's'], ['a', 't']] },
    recruit: { n: [['u', 'Angular', 34, 65, 0, 'c'], ['a', 'Minimal API', 108, 65, 1], ['ag', 'SK agents', 205, 30, 0, 'a'], ['q', 'SQL Server', 205, 100, 0, 'd'], ['f', 'Azure AI', 300, 30, 0, 'x']], e: [['u', 'a'], ['a', 'ag'], ['a', 'q'], ['ag', 'f']] },
    telco: { n: [['m', 'ArcGIS Pro', 46, 65, 0, 'c'], ['ad', 'WPF add-in', 135, 65, 1], ['u', 'Utility Net', 230, 30, 0, 'd'], ['b', 'BOM API', 230, 100, 0, 'x'], ['x', 'Excel', 303, 65, 0, 'x']], e: [['m', 'ad'], ['ad', 'u'], ['ad', 'b'], ['u', 'x'], ['b', 'x']] }
  };

  function small(id) {
    var g = SMALL[id]; if (!g) return '';
    var k = ++uid, pos = {}, nodes = '', edges = '';
    g.n.forEach(function (n) { pos[n[0]] = { x: n[2], y: n[3], w: Math.max(n[1].length * 6.2 + 16, 46), h: n[5] === 'd' ? 32 : 24 }; });
    g.e.forEach(function (e, i) {
      var a = pos[e[0]], b = pos[e[1]], x1 = a.x + a.w / 2, x2 = b.x - b.w / 2, mx = (x1 + x2) / 2;
      edges += '<path id="p' + k + '_' + i + '" class="dg-edge" d="M' + x1 + ',' + a.y + ' C' + mx + ',' + a.y + ' ' + mx + ',' + b.y + ' ' + x2 + ',' + b.y + '"/>';
    });
    g.n.forEach(function (n) {
      var p = pos[n[0]], t = n[5] || 's';
      nodes += '<g class="dg-node' + (n[4] ? ' hub' : '') + '">' + shape(t, p.x, p.y, p.w, p.h) + '<text x="' + p.x + '" y="' + (p.y + (t === 'd' ? 4 : 0)) + '">' + esc(n[1]) + '</text></g>';
    });
    return '<div class="diagram"><svg viewBox="0 0 340 130" role="img" aria-label="Architecture diagram">' + edges + nodes + '</svg></div>';
  }

  /* ---------- full architecture diagrams ---------- */
  // node: [id, label, sub, x, y, type, hub?]   edge: [from, to, label?, flags?]  flags: 'v' vertical anchors, 'b' arrow both ways
  var NH = 44;
  var FULL = {
    telco: [{
      W: 900, H: 320,
      zones: [['ArcGIS Pro desktop · add-in process', 20, 20, 600, 290], ['Data & services', 665, 20, 215, 290]],
      n: [
        ['mt', 'Map tools', 'sketch · select · overlays', 110, 95, 's'],
        ['vw', 'Dock panes & views', 'WPF · XAML', 110, 235, 'c'],
        ['vm', 'View models', 'MVVM · ICommand · validation', 285, 165, 's', 1],
        ['dg', 'Diagram algorithms', 'cross-section · schematic · loss', 470, 68, 's'],
        ['tr', 'Tracing & associations', 'upstream · downstream · named', 470, 134, 's'],
        ['dl', 'GIS data layer', 'QueuedTask · queries · mappings', 470, 200, 's'],
        ['rp', 'Reports & BOM', 'quantities · costs · export', 470, 266, 's'],
        ['un', 'Utility Network', 'Esri geodatabase', 775, 90, 'd'],
        ['pr', 'BOM pricing API', 'HTTP · JSON', 775, 180, 'x'],
        ['xl', 'Excel · PDF', 'Interop · export', 775, 268, 'x']
      ],
      e: [['mt', 'vm', 'sketch geometry'], ['vw', 'vm', 'binding', 'b'], ['vm', 'dg'], ['vm', 'tr'], ['vm', 'dl'], ['vm', 'rp'], ['tr', 'un', 'trace · associate'], ['dl', 'un', 'queries'], ['rp', 'pr', 'HTTP/JSON'], ['rp', 'xl', 'export']]
    }],
    imaint: [{
      W: 900, H: 320,
      zones: [['Clients', 20, 20, 235, 280], ['Web API', 300, 20, 300, 280], ['MSSQL · database per tenant', 645, 20, 240, 280]],
      n: [
        ['web', 'iMaint Web', 'React · TypeScript', 135, 100, 'c'],
        ['ins', 'iMaint Insights', 'React · ActiveReports', 135, 220, 'c'],
        ['api', 'Web API', 'ASP.NET Core · REST · Entity Framework', 450, 160, 's', 1],
        ['sys', 'iMaint System DB', 'shared · MSSQL', 765, 95, 'd'],
        ['t1', 'Tenant DB A', 'one per client · MSSQL', 765, 185, 'd'],
        ['t2', 'Tenant DB B', 'one per client · MSSQL', 765, 255, 'd']
      ],
      e: [['web', 'api', 'REST · JSON'], ['ins', 'api', 'REST · JSON'], ['api', 'sys', 'system DB'], ['api', 't1', 'tenant DB'], ['api', 't2', 'tenant DB']]
    }],
    recruit: [{
      W: 900, H: 335,
      zones: [['Azure Static Web Apps', 20, 105, 200, 130], ['Azure App Service', 250, 20, 400, 295], ['Data', 685, 110, 195, 205]],
      n: [
        ['spa', 'Angular SPA', 'Angular 19 · TypeScript · Material', 120, 170, 'c'],
        ['ag', 'Semantic Kernel agents', 'parse · match · evaluate', 350, 70, 'a'],
        ['api', 'Minimal API', '.NET 8 · ASP.NET Core', 360, 175, 's', 1],
        ['ops', 'Operation registry', '202 Accepted · status · cancel', 540, 285, 's'],
        ['ai', 'Azure AI Foundry', 'DeepSeek-V3.2 · AI Inference', 775, 55, 'a'],
        ['sql', 'Azure SQL', 'EF Core · migrations', 780, 165, 'd'],
        ['fs', 'Azure Files', 'JSON store · CVs · transcripts', 780, 255, 'd']
      ],
      e: [['spa', 'api', 'REST · SSE'], ['api', 'ag', 'orchestrates', 'v'], ['ag', 'ai', 'Azure AI Inference'], ['api', 'ops', 'background run'], ['api', 'sql', 'EF Core'], ['api', 'fs', 'file I/O']]
    }],
    shoplex: [{
      W: 920, H: 340,
      zones: [['Firebase backend', 20, 120, 520, 205], ['Third-party', 560, 120, 345, 205]],
      n: [
        ['adm', 'Admin dashboard', 'Firebase Hosting · JS · Bootstrap', 130, 50, 'c'],
        ['sel', 'Seller app', 'Kotlin · MVVM · Room', 330, 50, 'c'],
        ['cus', 'Customer app', 'Kotlin · MVVM · Room', 530, 50, 'c'],
        ['fs', 'Cloud Firestore', 'data · chat · orders · Storage', 190, 170, 'd'],
        ['au', 'Authentication', 'email · Google · Facebook', 410, 170, 's'],
        ['fn', 'Cloud Functions', 'TypeScript · Node.js', 190, 275, 's'],
        ['fc', 'Cloud Messaging', 'FCM push', 410, 275, 'q'],
        ['mp', 'Google Maps', 'Maps SDK · location', 830, 50, 'x'],
        ['pay', 'Payment backend', 'Node.js', 640, 230, 's'],
        ['st', 'Stripe', 'test mode', 840, 230, 'x']
      ],
      e: [['adm', 'fs', 'SDK', 'v'], ['sel', 'fs', 'SDK', 'v'], ['cus', 'fs', 'SDK', 'v'], ['cus', 'au', 'sign-in', 'v'], ['fs', 'fn', 'triggers', 'v'], ['fn', 'fc', 'push'], ['cus', 'mp', 'Maps SDK'], ['cus', 'pay', 'payment intent', 'v'], ['pay', 'st', 'Stripe API']]
    }],
    pulse: [{
      title: { en: 'Archived implementation (source-supported)' },
      W: 900, H: 320,
      zones: [],
      n: [
        ['wpf', 'WPF desktop', '.NET 8 Windows', 75, 165, 'c'],
        ['api', 'ASP.NET Core 8 API', 'controllers · JWT Bearer', 235, 165, 's', 1],
        ['med', 'MediatR pipeline', 'validation · filter grants', 405, 165, 's'],
        ['svc', 'Business services', 'sales · reservations · credit', 590, 85, 's'],
        ['qry', 'Query projections', 'batches · FEFO · lists', 590, 245, 's'],
        ['ef', 'EF Core', 'repositories · unit of work', 775, 85, 's'],
        ['sql', 'SQL Server', 'PulseContext', 775, 245, 'd'],
        ['hub', 'SignalR hubs', 'pending-bill notifications', 235, 275, 's']
      ],
      e: [['wpf', 'api'], ['api', 'med'], ['med', 'svc'], ['med', 'qry'], ['svc', 'ef'], ['qry', 'ef'], ['ef', 'sql', 'SQL', 'v'], ['api', 'hub', 'hosts', 'v'], ['hub', 'wpf', 'push']]
    }, {
      title: { en: 'Replacement design (documented, not built)' },
      design: true, W: 900, H: 350,
      zones: [['Clients', 8, 10, 172, 325], ['Edge · BFFs', 235, 10, 175, 325], ['Cloud', 450, 10, 440, 325]],
      n: [
        ['term', 'POS terminal', 'WPF · SQLCipher journal', 90, 70, 'c'],
        ['mob', 'Mobile apps', 'staff & customer · native', 90, 180, 'c'],
        ['ctl', 'Control web', 'Angular · DevExtreme', 90, 290, 'c'],
        ['bff', 'Tenant BFF', 'REST · GraphQL · SignalR', 322, 62, 'g'],
        ['syn', 'Sync gateway', 'ordered durable exchange', 322, 125, 'g'],
        ['abf', 'Audience BFFs', 'mobile channels', 322, 205, 'g'],
        ['cs', 'Control services', 'vendor admin · isolated', 322, 290, 's'],
        ['idp', 'Keycloak', 'identity · OIDC', 540, 62, 's'],
        ['svc', 'Cloud services', 'sales · inventory · finance', 560, 150, 's', 1],
        ['pg', 'PostgreSQL', 'service-owned · row-level security', 780, 95, 'd'],
        ['bus', 'CAP / Kafka', 'outbox · inbox · Event Hubs', 780, 190, 'q'],
        ['rd', 'Redis · OpenSearch', 'read projections', 780, 285, 'd']
      ],
      e: [['term', 'bff', 'REST'], ['term', 'syn', 'journal sync'], ['mob', 'abf'], ['ctl', 'cs'], ['bff', 'svc', 'REST'], ['syn', 'svc'], ['abf', 'svc'], ['bff', 'idp', 'OIDC'], ['svc', 'pg'], ['svc', 'bus', 'outbox'], ['bus', 'rd', 'projections', 'v']]
    }],
    wolven: [{
      W: 900, H: 540,
      zones: [['Clients & sessions', 10, 10, 185, 520], ['Services', 395, 10, 150, 505]],
      n: [
        ['wpf', 'WPF desktop', 'MVVM · Alpha panel', 100, 150, 'c'],
        ['bff', 'Workspace / Admin BFF', 'server-side sessions', 100, 290, 's'],
        ['rds', 'Redis', 'BFF sessions', 100, 400, 'd'],
        ['gw', 'YARP gateway', 'routes · limits · retry', 285, 270, 'g', 1],
        ['id', 'IdentityTenancy', 'OpenIddict · EF Core', 470, 60, 's'],
        ['au', 'AuditLifecycle', 'audit intents · outcomes', 470, 130, 's'],
        ['doc', 'Documents', 'scan pipeline · workers', 470, 200, 's'],
        ['kn', 'Knowledge', 'Marten · event streams', 470, 270, 's'],
        ['ai', 'AiAssistant', 'Alpha · usage limits', 470, 340, 's'],
        ['ca', 'Career', 'CV · boards · interviews', 470, 410, 's'],
        ['nt', 'Notifications', 'notices · events', 470, 480, 's'],
        ['kf', 'Kafka', 'outbox topic', 670, 165, 'q'],
        ['os', 'OpenSearch', 'published-content search', 670, 305, 'd'],
        ['prv', 'AI provider', 'bounded execution', 670, 375, 'x'],
        ['idb', 'Identity PostgreSQL', 'EF Core', 820, 60, 'd'],
        ['adb', 'Audit PostgreSQL', 'EF Core', 820, 130, 'd'],
        ['ddb', 'Documents MongoDB', 'metadata · outbox · Blob', 820, 200, 'd'],
        ['kdb', 'Knowledge PostgreSQL', 'global + tenant stores', 820, 270, 'd'],
        ['aidb', 'AI PostgreSQL', 'usage accounting', 820, 340, 'd'],
        ['mdb', 'Career MongoDB', 'encrypted contact fields', 820, 410, 'd'],
        ['ndb', 'Notifications DB', 'PostgreSQL', 820, 480, 'd']
      ],
      e: [['wpf', 'gw', 'OIDC + PKCE · REST'], ['bff', 'gw', 'REST'], ['bff', 'rds', 'tickets', 'v'], ['gw', 'id'], ['gw', 'au'], ['gw', 'doc'], ['gw', 'kn'], ['gw', 'ai'], ['gw', 'ca'], ['gw', 'nt'], ['id', 'idb'], ['au', 'adb'], ['doc', 'ddb'], ['kn', 'kdb'], ['ai', 'aidb'], ['ca', 'mdb'], ['nt', 'ndb'], ['id', 'kf', 'tenant event'], ['kf', 'kn', 'tenant setup'], ['kn', 'os', 'projection'], ['doc', 'kn', 'gRPC · file access', 'v'], ['ai', 'kn', 'gRPC · search, open', 'v'], ['ai', 'ca', 'gRPC · CV, search', 'v'], ['ai', 'prv']]
    }]
  };

  /* ---------- layout (shared by the renderer and the self-check) ---------- */
  function nodeBox(n) {
    var w = Math.max(n[1].length * 6.6, n[2].length * 4.9) + 24;
    return { id: n[0], label: n[1], sub: n[2], x: n[3], y: n[4], type: n[5] || 's', hub: !!n[6], w: Math.max(w, 120), h: (n[5] === 'd' ? 52 : NH) };
  }
  function layout(spec) {
    var pos = {}, nodes = spec.n.map(function (n) { var b = nodeBox(n); pos[b.id] = b; return b; });
    var edges = spec.e.map(function (e) {
      var a = pos[e[0]], b = pos[e[1]], fl = e[3] || '', dx = b.x - a.x, dy = b.y - a.y, p1, p2, c1, c2, mx, my, vert;
      vert = fl.indexOf('v') >= 0 || Math.abs(dx) < (a.w + b.w) / 2 - 10;
      if (!vert) {
        p1 = { x: a.x + (dx > 0 ? a.w / 2 : -a.w / 2), y: a.y }; p2 = { x: b.x + (dx > 0 ? -b.w / 2 : b.w / 2), y: b.y };
        mx = (p1.x + p2.x) / 2; c1 = { x: mx, y: p1.y }; c2 = { x: mx, y: p2.y };
      } else {
        p1 = { x: a.x, y: a.y + (dy > 0 ? a.h / 2 : -a.h / 2) }; p2 = { x: b.x, y: b.y + (dy > 0 ? -b.h / 2 : b.h / 2) };
        my = (p1.y + p2.y) / 2; c1 = { x: p1.x, y: my }; c2 = { x: p2.x, y: my };
      }
      var mid = { x: (p1.x + 3 * c1.x + 3 * c2.x + p2.x) / 8, y: (p1.y + 3 * c1.y + 3 * c2.y + p2.y) / 8 };
      return { from: e[0], to: e[1], label: e[2] || '', both: fl.indexOf('b') >= 0, p1: p1, p2: p2, c1: c1, c2: c2, mid: mid };
    });
    return { pos: pos, nodes: nodes, edges: edges };
  }

  window.PFDiagrams = { small: small, shape: shape, layout: layout, FULL: FULL };
})();
