/* ============================================================
   All portfolio content lives here. Edit this file only.
   Content is English-only. Dates are [year, month].
   ============================================================ */
(function () {
  

  window.PF = {
    config: {
      name: 'Mohamed Elsayed',
      headline: 'Senior .NET Engineer',
      linkedin: 'https://eg.linkedin.com/in/mohamed-elsayed-mohamed',
      // contact icons in the hero. An empty value hides that icon.
      email: 'dev.moelsayed@gmail.com',
      phone: '+201033313310',
      phoneDisplay: '+20 10 3331 3310',
      location: 'Kafr El-Shaikh, Egypt',
      whatsapp: '201033313310',        // digits only, with country code
      github: 'https://github.com/mohamed-elsayed-mohamed',
      leetcode: 'https://leetcode.com/u/MoElsayed/',
      available: true,
      now: [2026, 12]
    },

    /* ---------- Timeline ---------- */
    // lane: work | edu | vol | proj
    timeline: [
      { id: 'iti', lane: 'edu', title: 'Diploma, Mobile Applications Development', org: 'Information Technology Institute (ITI)', note: 'Grade: Excellent',
        from: [2020, 10], to: [2021, 6], skills: ['Android', 'Kotlin', 'Java', 'iOS', 'Swift'],
        about: 'Nine intensive months of Android and iOS, finished with the ShopLex graduation project.' },

      { id: 'msp-m', lane: 'vol', title: 'Technical Team Member', org: 'Microsoft Student Partners', note: 'Volunteering',
        from: [2015, 9], to: [2016, 9], skills: ['C#', 'WPF', 'Microsoft Technologies'],
        about: 'Took part in technical workshops and events for students on Microsoft platforms.' },
      { id: 'msp-l', lane: 'vol', title: 'Technical Team Lead', org: 'Microsoft Student Partners', note: 'Volunteering',
        from: [2016, 9], to: [2017, 9], skills: ['C#', 'WPF', 'Leadership'],
        about: 'Led the technical team and helped fellow students with content and projects.' },

      { id: 'tiec', lane: 'work', title: 'TIEC Capacity Building Program', org: 'TIEC · Mansoura', note: 'Internship',
        from: [2015, 8], to: [2015, 8], skills: ['Entrepreneurship'],
        about: 'Innovation and entrepreneurship program (ITIDA), plus the Intel Ideation workshop the same month.' },
      { id: 'army', lane: 'work', title: 'Air Defense Officer / .NET Developer', org: 'Egyptian Armed Forces · Matruh', note: 'Military service',
        from: [2018, 5], to: [2020, 10], skills: ['C#', '.NET', 'WPF', 'SQL Server'],
        points: ['Built the Battalion Information System as sole developer (WPF, .NET Framework, MSSQL): a desktop application centralizing personnel records, leave, assignments, and medical and training histories, with role-based access.',
          'Recognized as one of the top-performing officers in the military district.'],
        about: 'Served as an officer and, alongside, built the battalion information system in WPF.' },
      { id: 'ka-app', lane: 'work', title: 'Application Developer', org: 'Khatib & Alami · Cairo', note: 'Full-time',
        from: [2021, 10], to: [2022, 9], skills: ['C#', '.NET', 'WPF', 'GIS', 'ArcGIS Pro SDK'],
        points: ['Developed and refactored 10+ features of Telco+ across WPF, Web API, ArcGIS Pro and Android (Kotlin, ArcGIS Runtime SDK), including the Cable Cross Section tool and Fiber Manager.',
          'Added client-side data caching to improve responsiveness.',
          'Resolved critical issues in MOT, a product for Lebanon\'s Ministry of Telecommunications, within about two weeks.'],
        about: 'Joined the GIS team and built Telco+ tools inside ArcGIS Pro.' },
      { id: 'ka-lead', lane: 'work', title: 'Lead Application Developer', org: 'Khatib & Alami · Cairo', note: 'Full-time',
        from: [2022, 10], to: [2023, 4], skills: ['C#', '.NET', 'WPF', 'GIS', 'ArcGIS Pro SDK', 'Leadership'],
        points: ['Promoted to lead after one year on technical contribution and delivery; led a three-engineer team delivering Telco+, an ArcGIS Pro add-in linking geographic assets (cables, manholes) to their inner network components.',
          'Owned technical planning, architecture, estimation, sprint planning, code reviews and end-to-end delivery, and coached team members.',
          'Designed an extensible architecture supporting 15+ core and 5+ supporting features across different datasets, themes, languages and customized UIs.',
          'Delivered Utility Network tooling: cable association editing with automatic strand-to-connector assignment, upstream, downstream and service tracing with map overlays, and schematic diagrams.',
          'Presented the product in client demos and captured requirements and feedback from clients in Malta, Portugal, Spain, Kuwait and Lebanon.'],
        about: 'Promoted to lead developer and led the delivery of Telco+.' },
      { id: 'isec', lane: 'work', title: 'GIS Developer', org: 'ISEC · Remote', note: 'Contract',
        from: [2023, 5], to: [2023, 7], skills: ['GIS', '.NET', 'C#'],
        points: ['Built user-facing GIS functionality with ArcGIS Experience Builder, the Calcite Design System and the ArcGIS API for a GIS initiative serving the Royal Commission for Riyadh.'],
        about: 'A short remote contract in GIS development.' },
      { id: 'break', lane: 'work', title: 'Professional development', org: 'Deep-dive learning', note: 'Self-directed learning',
        from: [2023, 8], to: [2024, 1], skills: ['Angular', 'TypeScript', 'JavaScript', 'Design Patterns', 'Algorithms', 'ASP.NET Core', 'React'],
        points: ['Studied system design, clean architecture, Docker, Angular and SQL/NoSQL databases.',
          'Solved 450+ LeetCode problems to sharpen algorithms and data structures.',
          'Began building Pulse, a pharmacy sales and inventory platform.'],
        about: 'Focused on strengthening fundamentals: Angular, TypeScript, design patterns and algorithms, and built the Dating App project.' },
      { id: 'flairs', lane: 'work', title: 'Senior .NET Developer', org: 'FlairsTech · Egypt (hybrid)', note: 'Full-time',
        from: [2024, 2], to: [2026, 4], skills: ['C#', '.NET', 'ASP.NET Core', 'REST', 'SQL Server', 'EF Core', 'React', 'TypeScript', 'Angular', 'Semantic Kernel', 'Azure AI Foundry', 'Vector Search', 'Azure'],
        points: [
          'Modernized a 20+ year-old multi-tenant maintenance platform (CMMS) for Valsoft (Canada): legacy functionality moved to ASP.NET Core REST APIs on Clean Architecture, serving web, mobile and reporting products.',
          'Designed multi-tenant APIs that combine a shared system database with per-client databases, keeping each client\'s data isolated.',
          'Cut API, data-retrieval and report times by 60%+ through query optimization, dynamic filtering, server-side pagination and reduced data transfer.',
          'Built iMaint Insights, a reusable analytics module (API, React, ActiveReports) with dashboards on asset health, work orders and technician performance.',
          'Migrated the codebase from SVN to GitHub and built GitHub Actions build-and-deploy pipelines, cutting build time from about 1.5 hours to about 10 minutes.',
          'Rebuilt legacy screens in React, redesigned a legacy mobile app and delivered customer-specific features across UI, API, database and reporting.',
          'Architected a multi-agent AI recruitment pipeline (Semantic Kernel, Azure AI Foundry) that scores CVs against job requirements with vector search and confidence scoring. The MVP processed 500+ CVs.',
          'Made the AI matching reliable with retries, concurrency limiting and a deterministic fallback; long jobs run in the background with progress tracking and cancellation.',
          'Interviewed technical candidates and helped strengthen the engineering team.',
          'Received the FlairsTech Excellence Award (Dec 2024); ranked top 15 of 700+ developers in a Valsoft AI tools competition (May 2025).'],
        about: 'Senior .NET developer: iMaint and the Agentic AI Recruitment Suite hiring platform.' },

      { id: 'dive', kind: 'break', lane: 'work', title: 'Deep dive and personal projects', org: 'Self-directed', note: 'Self-directed learning',
        from: [2026, 5], to: [2026, 12], skills: ['Microservices', 'Kafka', 'gRPC', 'Docker', 'OAuth 2.0', 'OpenTelemetry', 'OWASP API Top 10', 'AI Agents', 'Microsoft Agent Framework'],
        points: ['Designed and built Wolven Peak, an event-driven .NET microservices platform: seven services (identity, knowledge, audit, career, documents, AI, notifications) behind a YARP gateway, per-service data ownership enforced by architecture checks, and OpenTelemetry, Grafana, Prometheus, Tempo and Loki observability.',
          'Implemented transactional outbox/inbox messaging on PostgreSQL and Kafka with duplicate detection, worker leases, bounded retries and crash-recovery checks, so events are neither lost nor processed twice.',
          'Integrated OpenID Connect with PKCE, server-side BFF sessions and Windows Credential Manager refresh-token storage.'],
        about: 'Deep dive into distributed systems and security through personal projects.' },

      // projects on the timeline
      { id: 'p-space', lane: 'proj', title: 'Space Station', org: 'WPF game', from: [2015, 12], to: [2016, 4], skills: ['C#', 'WPF'], about: 'A WPF game, one of my first projects.' },
      { id: 'p-smart', lane: 'proj', title: 'Smart Home & Car', org: 'Graduation project', from: [2017, 1], to: [2017, 7], skills: ['Python', 'Deep Learning', 'Android', 'Java'], about: 'A smart system controlling a home and a car through face recognition and eye-blink detection.' },
      { id: 'p-maze', lane: 'proj', title: 'Maze Hero', org: 'WPF game', from: [2017, 5], to: [2017, 5], skills: ['C#', 'WPF'], about: 'A maze game built for a Microsoft Student Partners event.' },
      { id: 'p-batt', lane: 'proj', title: 'Battalion Information', org: 'WPF system', from: [2019, 10], to: [2020, 3], skills: ['C#', 'WPF', 'SQL Server'], about: 'A battalion information management system.' },
      { id: 'p-remon', lane: 'proj', title: 'Remontada', org: 'iOS', from: [2021, 2], to: [2021, 3], skills: ['iOS', 'Swift'], about: 'An iOS app in Swift.' },
      { id: 'p-trip', lane: 'proj', title: 'Trip Tracker', org: 'Android', from: [2021, 3], to: [2021, 4], skills: ['Android', 'Java'], about: 'An Android trip-tracking app.' },
      { id: 'p-shop', lane: 'proj', title: 'ShopLex', org: 'ITI', from: [2021, 4], to: [2021, 6], skills: ['Android', 'Kotlin', 'Firebase'], about: 'ITI graduation project: a shopping app.' },
      { id: 'p-telco', lane: 'proj', title: 'Telco+', org: 'Khatib & Alami', featured: true, from: [2021, 10], to: [2023, 4], skills: ['C#', 'WPF', 'ASP.NET Core', 'SQL Server', 'GIS', 'ArcGIS Pro SDK'], about: 'An ArcGIS Pro add-in for telecom network management.' },
      { id: 'p-dating', lane: 'proj', role: 'break', title: 'Dating App', org: 'Angular + .NET', from: [2023, 9], to: [2023, 10], skills: ['Angular', 'ASP.NET Core', 'C#', 'TypeScript'], about: 'A hands-on project built during the learning period.' },
      { id: 'p-imaint', lane: 'proj', title: 'iMaint', org: 'FlairsTech', featured: true, from: [2024, 2], to: [2026, 2], skills: ['ASP.NET Core', 'REST', 'SQL Server', 'React', 'TypeScript', 'C#'], about: 'A cross-platform maintenance system.' },
      { id: 'p-pulse', lane: 'proj', role: 'break', nodate: true, order: 1, title: 'Pulse', org: 'Personal project', featured: true, from: [2023, 6], to: [2026, 12], skills: ['C#', '.NET', 'ASP.NET Core', 'WPF', 'SQL Server', 'SignalR', 'MediatR'], about: 'A pharmacy management platform.' },
      { id: 'p-wolven', lane: 'proj', role: 'dive', nodate: true, title: 'Wolven Peak', org: 'Personal project', featured: true, from: [2026, 11], to: [2026, 12], skills: ['C#', '.NET', 'ASP.NET Core', 'WPF', 'Kafka', 'gRPC', 'Docker', 'MongoDB', 'PostgreSQL', 'OpenTelemetry'], about: 'A multi-tenant knowledge platform.' },
      { id: 'p-recruit', lane: 'proj', role: 'flairs', title: 'Agentic AI Recruitment Suite', org: 'FlairsTech', featured: true, from: [2026, 4], to: [2026, 4], skills: ['Angular', '.NET', 'ASP.NET Core', 'Semantic Kernel', 'Azure AI Foundry', 'Vector Search', 'Azure'], about: 'An AI recruitment platform (work from April 2026).' }
    ],
    /* ---------- Career roles (the journey). Each role = one stage on the line ---------- */
    // notes: short highlights shown on the hero card. about/projects/skills: shown in the Experience section.
    roles: [
      { id: 'army', title: 'Air Defense Officer / .NET Developer', org: 'Egyptian Armed Forces · Matruh', note: 'Military service',
        from: [2018, 5], to: [2020, 10], color: 0xd98f99, skills: ['C#', '.NET', 'WPF', 'SQL Server'], projects: ['Battalion Information'],
        about: 'Served as an officer and, alongside, built the battalion information system in WPF.',
        notes: [{ i: 'code', t: 'Sole developer of the Battalion Information System' }, { i: 'layers', t: 'Personnel, leave and medical records with role-based access' }, { i: 'grade', t: 'One of the top-performing officers in the military district' }] },
      { id: 'ka-app', title: 'Application Developer', org: 'Khatib & Alami · Cairo', note: 'Full-time',
        from: [2021, 10], to: [2022, 9], color: 0xd99a75, skills: ['C#', '.NET', 'WPF', 'GIS', 'ArcGIS Pro SDK'], projects: ['Telco+'],
        about: 'Joined the GIS team and built Telco+ tools inside ArcGIS Pro.',
        notes: [{ i: 'code', t: '10+ features across WPF, Web API, ArcGIS Pro and Android' }, { i: 'map', t: 'Cable Cross Section tool and Fiber Manager' }, { i: 'bolt', t: 'Critical MOT issues (Lebanon\'s Ministry of Telecommunications) resolved in about two weeks' }] },
      { id: 'ka-lead', title: 'Lead Application Developer', org: 'Khatib & Alami · Cairo', note: 'Full-time',
        from: [2022, 10], to: [2023, 4], color: 0xd98e6a, skills: ['C#', '.NET', 'WPF', 'GIS', 'ArcGIS Pro SDK', 'Leadership'], projects: ['Telco+'],
        about: 'Promoted to lead developer and led the delivery of Telco+.',
        notes: [{ i: 'rocket', t: 'Promoted to lead after one year' }, { i: 'team', t: 'Led a three-engineer team delivering Telco+' }, { i: 'layers', t: 'Architecture supporting 15+ core and 5+ supporting features' }, { i: 'globe', t: 'Clients in Malta, Portugal, Spain, Kuwait and Lebanon' }] },
      { id: 'isec', title: 'GIS Developer', org: 'ISEC · Remote', note: 'Contract',
        from: [2023, 5], to: [2023, 7], color: 0xd9c79a, skills: ['GIS', '.NET', 'C#'],
        about: 'A short remote contract in GIS development.',
        notes: [{ i: 'map', t: 'ArcGIS Experience Builder, Calcite and ArcGIS API' }, { i: 'globe', t: 'GIS initiative for the Royal Commission for Riyadh' }] },
      { id: 'flairs', title: 'Senior .NET Developer', org: 'FlairsTech · Egypt (hybrid)', note: 'Full-time',
        from: [2024, 2], to: [2026, 4], color: 0xe0b070, skills: ['C#', '.NET', 'ASP.NET Core', 'SQL Server', 'EF Core', 'TypeScript', 'Angular', 'Semantic Kernel', 'Azure'], projects: ['iMaint', 'Agentic AI Recruitment Suite'],
        about: 'Senior .NET developer: iMaint and the Agentic AI Recruitment Suite hiring platform.',
        notes: [{ i: 'rocket', t: '20+ year-old platform modernized for Valsoft (Canada)' }, { i: 'bolt', t: '60%+ faster APIs and reports' }, { i: 'spark', t: 'Multi-agent AI recruitment MVP, 500+ CVs processed' }, { i: 'grade', t: 'Excellence Award 2024; top 15 of 700+ in an AI tools competition' }] }
    ],

    /* ---------- Journey path: everything, in order. role: reuse a role from "roles" above ---------- */
    journey: [
      { cat: 'edu', short: "Bachelor's, Computer Science", title: "Bachelor's in Computer Science", org: 'Mansoura University', from: [2013, 9], to: [2017, 7],
        notes: [{ i: 'grade', t: 'Overall grade: Very Good' }, { i: 'grad', t: 'Project: Smart Home & Car' }, { i: 'heart', t: 'Where my passion became a career.' }] },
      { cat: 'vol', short: 'MSP Team Member', title: 'Technical Team Member', org: 'Microsoft Student Partners', from: [2015, 9], to: [2016, 9],
        notes: [{ i: 'event', t: 'Attended technical sessions and events' }, { i: 'code', t: 'C# basics, data structures, Azure and Windows Phone' }] },
      { cat: 'vol', short: 'MSP Team Lead', title: 'Technical Team Lead', org: 'Microsoft Student Partners', from: [2016, 9], to: [2017, 9],
        notes: [{ i: 'team', t: 'Led the technical team' }, { i: 'code', t: 'Prepared sessions on C#, MVC, SQL Server' }, { i: 'event', t: 'Organized team events like "MSP in Schools" and "Maze Hero"' }] },
      { cat: 'work', role: 'army', short: 'Air Defense Officer / .NET Dev' },
      { cat: 'edu', short: 'ITI Mobile Diploma', title: 'Diploma, Mobile Applications Development', org: 'Information Technology Institute', from: [2020, 10], to: [2021, 6],
        notes: [{ i: 'grade', t: 'Grade: Excellent' }, { i: 'phone', t: '9-month intensive Android and iOS program' }, { i: 'grad', t: 'Projects: ShopLex (graduation), Remontada, Trip Tracker' }] },
      { cat: 'work', role: 'ka-app', short: 'Application Developer' },
      { cat: 'work', role: 'ka-lead', short: 'Lead Application Developer' },
      { cat: 'work', role: 'isec', short: 'GIS Developer',
        notes: [{ i: 'map', t: 'ArcGIS Experience Builder, Calcite and ArcGIS API' }, { i: 'globe', t: 'GIS initiative for the Royal Commission for Riyadh' }] },
      { cat: 'break', short: 'Deep-Dive Learning', title: 'Deep-dive learning (professional development)', org: 'Self-directed', from: [2023, 8], to: [2024, 1],
        notes: [{ i: 'book', t: 'System design, Clean Architecture, Docker and Angular' }, { i: 'layers', t: '450+ LeetCode problems' }, { i: 'app', t: 'Started building Pulse, a pharmacy platform' }] },
      { cat: 'work', role: 'flairs', short: 'Senior .NET Developer' },
      { cat: 'break', now: true, short: 'Deep Dive & Projects', title: 'Deep dive and personal projects', org: 'Self-directed', from: [2026, 5], to: [2026, 12],
        notes: [{ i: 'book', t: 'Deep dive into distributed systems, security and observability' }, { i: 'cube', t: 'Wolven Peak: seven services behind a YARP gateway' }, { i: 'layers', t: 'Transactional outbox/inbox on Kafka and PostgreSQL' }, { i: 'shield', t: 'OIDC with PKCE and BFF sessions' }] }
    ],

    /* ---------- Featured projects ---------- */
    featured: [
      {
        id: 'pulse', sort: 202611, period: 'Jun 2023 – Present', title:  'Pulse', tag: 'Pharmacy management platform', group: 'personal', status: 'Personal · in progress',
        accent: '#6fa8d6', glyph: 'Rx',
        summary: 'Pharmacy sales and inventory system: an archived desktop/API implementation and a multi-tenant replacement design that keeps working when connectivity drops.',
        points: [
          'Archived architecture: WPF desktop, ASP.NET Core 8 API with JWT, MediatR handlers with validation, business services, EF Core and SQL Server, plus SignalR for pending-bill notifications.',
          'Sales, reservations, inventory links and customer credit through MediatR handlers.',
          'First-expiry-first-out batches: expiry, remaining stock and supplier tracking.',
          'Dynamic filtering with expression trees and field-level grants.',
          'Replacement design (documented, not yet built): PostgreSQL row-level security, outbox/inbox, and an operation journal for offline terminals.'
        ],
        tech: ['C#', '.NET 8', 'ASP.NET Core', 'EF Core', 'SQL Server', 'WPF', 'MediatR', 'FluentValidation', 'SignalR', 'xUnit'],
        stack: [
          ["Archived · backend", ["C#",".NET 8","ASP.NET Core","MediatR","FluentValidation","AutoMapper","EF Core","JWT Bearer","SignalR","Swagger","Serilog","Seq"]],
          ["Archived · desktop & data", ["WPF","SQL Server","xUnit","Moq","GitHub Actions","Inno Setup"]],
          ["Replacement · design only", ["PostgreSQL (RLS)","SQLite/SQLCipher","CAP","Kafka","Event Hubs","Keycloak","Redis","OpenSearch","GraphQL","gRPC","Azure","Docker","Terraform"]]
        ],
        arch: [
          { h: "Communication", items: [
            "Archived: WPF reaches the API through HTTP data-provider adapters; controllers send MediatR requests.",
            "SignalR pushes pending bills to cashier screens after the sale is saved.",
            "Replacement design: REST commands, GraphQL reads, SignalR hints, a sync gateway for ordered device exchange, and CAP outbox/inbox events over Kafka on Event Hubs."
          ] },
          { h: "Security", items: [
            "Archived: JWT Bearer validation on the API; a MediatR behavior checks field grants for filtering, sorting, grouping and selection before the handler runs.",
            "Replacement design: tenant-scoped policies, PostgreSQL row-level security, Keycloak for identity, and a vendor Control system isolated from tenant business data."
          ] },
          { h: "Data & consistency", items: [
            "Archived: EF Core 8 repositories and unit of work over SQL Server; FEFO validation and batch projections.",
            "Replacement design: service-owned PostgreSQL databases, sagas and idempotent effects instead of cross-service transactions; read projections are never the authority for stock."
          ] },
          { h: "Offline operation (design)", items: [
            "Devices hold bounded stock rights and keep a durable operation journal (SQLite/SQLCipher).",
            "An uncertain checkout is resolved with the same operation identity; conflicts that cannot be reconciled go to manager review."
          ] }
        ]
      },
      {
        id: 'wolven', sort: 202612, period: 'Nov 2026 – Present', title:  'Wolven Peak', tag: 'Multi-tenant knowledge platform', group: 'personal', status: 'Personal · in progress',
        accent: '#a597d6', glyph: 'WP',
        summary: 'Independently deployed .NET services for revisioned knowledge with controlled publishing, private career records, document processing, search and an AI assistant, with a WPF desktop client. Web and Android clients are planned.',
        points: [
          'Seven services behind a YARP gateway (identity and tenancy, knowledge, audit, career, documents, AI, notifications), each owning its data.',
          'Documents service: files are quarantined, malware-scanned and processed through a staged pipeline before anyone can read them.',
          'Search over published content with OpenSearch, kept in sync by a projection worker; optional multilingual vector search.',
          'Alpha, a desktop AI assistant: streaming runs with stop and continue, memory, citations, tool policy and guardrails; it reads Knowledge and Career over gRPC.',
          'Career: CV, companies, interview boards, gaps, offers and adaptive mock interviews with AI review and voice.',
          'Event sourcing with Marten, optimistic concurrency and transactional publishing.',
          'Outbox/inbox over Kafka with duplicate detection, bounded retries and crash recovery.',
          'OpenID Connect with PKCE, OpenIddict and BFF sessions.',
          'Local observability stack configured with OpenTelemetry, Prometheus, Grafana, Tempo and Loki.'
        ],
        tech: ['C#', '.NET 10', 'ASP.NET Core', 'MediatR', 'PostgreSQL', 'Marten', 'MongoDB', 'OpenSearch', 'Kafka', 'YARP', 'Redis', 'gRPC', 'OpenIddict', 'WPF', 'OpenTelemetry', 'Docker'],
        stack: [
          ["Runtime", ["C#",".NET 10","ASP.NET Core Minimal APIs","MediatR","FluentValidation"]],
          ["Data", ["PostgreSQL","EF Core / Npgsql","Marten","MongoDB","OpenSearch","Redis","Azure Blob (Azurite)"]],
          ["Messaging & edge", ["Kafka","gRPC","YARP","BFF","SSE streaming"]],
          ["Identity", ["OpenIddict","OpenID Connect","PKCE","Data Protection"]],
          ["Desktop", ["WPF","CommunityToolkit.Mvvm","DevExpress"]],
          ["AI", ["Microsoft.Extensions.AI","Provider and CLI bridges","Multilingual embeddings (e5)","Speech to text / text to speech"]],
          ["Documents", ["ClamAV","Staged processing pipeline","Background workers"]],
          ["Observability", ["OpenTelemetry","Prometheus","Grafana","Tempo","Loki"]],
          ["Delivery & tests", ["Docker Compose","Aspire","xUnit"]]
        ],
        arch: [
          { h: "Communication", items: [
            "A YARP gateway exposes the service prefixes with route limits and idempotent retries; services still authorize every call themselves.",
            "Kafka carries the tenant-created event from IdentityTenancy to Knowledge, plus the outbox events that feed search and notifications.",
            "Internal gRPC with deadlines: Alpha searches and opens items in Knowledge and Career, Career asks Knowledge about pack questions, and Knowledge checks file access with Documents.",
            "Alpha run progress streams to the desktop over a server-sent event endpoint that the gateway routes without buffering."
          ] },
          { h: "Security", items: [
            "OpenIddict with authorization code + PKCE for the desktop client; BFFs keep browser tokens server-side in Redis; the WPF refresh token lives in Windows Credential Manager.",
            "Knowledge asks Identity for the current membership and Career checks account status; if that check is unavailable, the protected operation stops.",
            "Career contact fields are encrypted with owner-specific Data Protection purposes; text sent to AI providers is scrubbed on a best-effort basis.",
            "Uploaded files stay in quarantine until scanned; URL fetching is disabled by default and rejects private destinations, and callbacks are signed.",
            "Alpha runs under a tool policy and guardrails; search results are re-authorized against the owning service, so the index never grants access."
          ] },
          { h: "Data & consistency", items: [
            "Knowledge stores content and reviews in Marten event streams with expected versions, so concurrent decisions end in explicit conflicts; storage is database-per-tenant.",
            "Career keeps owner-scoped MongoDB documents (CV, companies, boards, mock interviews) guarded by expected revisions; AI usage is reserved in PostgreSQL before any provider call.",
            "Documents keeps metadata and its outbox in MongoDB and file bytes in private Blob containers (quarantine, then clean).",
            "Knowledge stays authoritative in PostgreSQL; OpenSearch is a read model rebuilt from it by a projection worker, with an optional flag-gated vector index."
          ] },
          { h: "Reliability & delivery", items: [
            "Outbox records commit with the local effect; workers publish with fenced leases; consumer receipts reject duplicate deliveries; retries are bounded and crash recovery is tested.",
            "OpenTelemetry feeds Prometheus, Tempo, Loki and Grafana locally, with service telemetry and privacy safeguards on what is logged; Docker Compose profiles and an Aspire AppHost run the system; xUnit, database integration tests and architecture scripts verify it."
          ] }
        ]
      },
      {
        id: 'shoplex', sort: 202100, period: '2021', title:  'ShopLex', tag: 'Multi-vendor e-commerce marketplace', group: 'personal', status: 'ITI graduation project · 2021',
        accent: '#d6c06f', glyph: 'SL',
        summary: 'A local shopping marketplace for Alexandria: two native Kotlin Android apps (customer and seller) and a web admin dashboard, on a Firebase backend.',
        points: [
          'Customer app: search, filters, favorites, cart, coupon checkout with a Stripe test-mode payment flow, and nearby-store discovery with Google Maps.',
          'Seller app: product and stock management, store locations, order status updates, and real-time chat with customers.',
          'Web admin dashboard: approves sellers, products and stores, and monitors orders, reports and activity.',
          'Published on Google Play; I led the team of five.',
          'MVVM with ViewModel, LiveData, Room and Coroutines; Firebase Auth, Firestore and Storage, with TypeScript Cloud Functions and FCM for push notifications.'
        ],
        tech: ['Kotlin', 'Android', 'MVVM', 'Room', 'Coroutines', 'Firebase', 'Cloud Functions', 'Google Maps', 'Stripe', 'Node.js', 'TypeScript', 'Bootstrap'],
        stack: [
          ["Android", ["Kotlin","Android SDK","XML layouts","Material Components","Google Maps SDK"]],
          ["Architecture", ["MVVM","ViewModel","LiveData","Room","Coroutines"]],
          ["Firebase", ["Authentication","Cloud Firestore","Storage","Hosting","Cloud Functions","FCM"]],
          ["Backend", ["TypeScript","Node.js","Stripe"]],
          ["Admin web", ["JavaScript","HTML","CSS","Bootstrap","jQuery"]]
        ],
        arch: [
          { h: "Communication", items: [
            "All three apps talk to Firebase through its SDKs; Firestore keeps chat, orders and products in sync.",
            "Cloud Functions react to message, order and approval events and send push notifications through FCM.",
            "Payment: the customer app calls a Node.js backend that talks to Stripe, in test mode. Maps and location come from the Google Maps SDK."
          ] },
          { h: "Security & moderation", items: [
            "Firebase Authentication: email/password, plus Google and Facebook sign-in for customers.",
            "Sellers, products and new store locations are approved in the admin dashboard before they go live."
          ] },
          { h: "App architecture", items: [
            "MVVM: ViewModel + LiveData for UI state, repositories for data access, Room for local persistence, Coroutines for async work.",
            "Arabic and English interfaces; Storage holds product images; the admin site is hosted on Firebase Hosting."
          ] }
        ]
      },
      {
        id: 'imaint', sort: 202402, period: 'Feb 2024 – Feb 2026', title:  'iMaint', tag: 'Multi-tenant maintenance platform (CMMS)', group: 'company', status: 'FlairsTech',
        accent: '#6fbf9f', glyph: 'iM',
        summary: 'Modernization of a 20+ year-old maintenance management system: new Web APIs behind iMaint Web and iMaint Insights, with a separate MSSQL database for each client (tenant) next to a shared system database.',
        points: [
          'Multi-tenant: every client (tenant) has its own MSSQL database.',
          'Designed and built the new Web APIs. Each request uses two databases: the iMaint System DB and the current tenant\'s database.',
          'iMaint Web and iMaint Insights are React apps on this API.',
          'iMaint Insights: a reusable analytics and reporting module (Web API, React, ActiveReports) with cross-project dashboards for asset health, work orders and technician performance.',
          '60%+ faster APIs, queries and reports through server-side pagination and less data transfer.',
          'Migrated the codebase from SVN to GitHub and built GitHub Actions build-and-deploy pipelines, cutting build time from about 1.5 hours to about 10 minutes.'
        ],
        tech: ['ASP.NET Core', 'MSSQL', 'Entity Framework', 'React', 'TypeScript', 'ActiveReports', 'C#'],
        stack: [
          ["API", ["ASP.NET Core","C#","REST","Entity Framework"]],
          ["Data", ["MSSQL · iMaint System DB","MSSQL · tenant databases"]],
          ["Web", ["React","TypeScript"]],
          ["Reporting", ["iMaint Insights","ActiveReports"]],
          ["Other", ["Git","Jira","Scrum"]]
        ],
        arch: [
          { h: "Multi-tenancy", items: [
            "Each client (tenant) has its own MSSQL database, next to one shared iMaint System DB.",
            "The Web API works with two databases: the iMaint System DB and the database of the current tenant.",
            "Data stays isolated per client, and multi-client configuration is handled in the API."
          ] },
          { h: "Communication", items: [
            "iMaint Web (React) and iMaint Insights (React) call the same REST Web API with JSON.",
            "Insights adds ActiveReports dashboards with dynamic filtering and automated refresh."
          ] },
          { h: "Performance", items: [
            "Server-side pagination and reduced data transfer made APIs, queries and reports 60%+ faster."
          ] }
        ]
      },
      {
        id: 'recruit', sort: 202604, period: 'Apr 2026', title:  'Agentic AI Recruitment Suite', tag: 'AI-assisted recruitment platform', group: 'company', status: 'FlairsTech · 2026',
        accent: '#d9a06a', glyph: 'AI',
        summary: 'Turns job descriptions and CVs into structured data, compares candidates with requirements, and prepares and evaluates technical interviews.',
        points: [
          'Angular frontend, ASP.NET Core Minimal APIs and Semantic Kernel agents, with SQL Server and a JSON store for parsed documents.',
          'JD/CV parsing and multi-agent candidate matching with Semantic Kernel.',
          'Candidate and client profiles, a Kanban pipeline and technical interview evaluation.',
          'Background matching with progress tracking and cancellation over SSE/polling.',
          'Azure deployment configuration and EF Core migrations.'
        ],
        tech: ['Angular', 'TypeScript', 'ASP.NET Core', '.NET 8', 'Semantic Kernel', 'Azure AI Foundry', 'EF Core', 'SQL Server', 'Azure', 'xUnit'],
        stack: [
          ["Frontend", ["Angular 19","TypeScript","RxJS","Angular Material","Tailwind"]],
          ["Backend", [".NET 8","ASP.NET Core Minimal APIs","Swagger"]],
          ["AI", ["Semantic Kernel","Agents","Azure AI Inference","Azure AI Foundry","DeepSeek-V3.2","PdfPig"]],
          ["Data", ["EF Core","SQL Server / Azure SQL","JSON store"]],
          ["Cloud", ["Azure App Service","Static Web Apps","Azure SQL","Azure Files"]],
          ["Testing", ["xUnit"]]
        ],
        arch: [
          { h: "Communication", items: [
            "Angular calls the ASP.NET Core Minimal API over REST/JSON.",
            "Matching returns 202 Accepted with an operation id; the UI polls the status, can cancel, then fetches the saved comparison.",
            "Single-candidate evaluation streams its events to the UI over SSE."
          ] },
          { h: "AI orchestration", items: [
            "C# controls the order: skill alignment, then a candidate summary for each candidate. The model does not choose the next agent.",
            "A limiter, retries and per-call timeouts protect the model calls; every call starts with a fresh chat history, so candidates never leak into each other."
          ] },
          { h: "Data & deployment", items: [
            "EF Core on SQL Server for profiles, jobs, interviews and assignments; JSON collections on mounted Azure Files for parsed CVs/JDs and search results.",
            "Angular on Static Web Apps with an SPA fallback, the API on App Service, Azure SQL, and the model on Azure AI Foundry. Settings come from environment variables and exact CORS origins."
          ] },
          { h: "Responsible AI", items: [
            "Model output is kept apart from the recruiter-controlled workflow state, and the source evidence is shown with each result."
          ] }
        ],
        note: 'A team project; my contribution is the parts listed here.'
      },
      {
        id: 'telco', sort: 202110, period: 'Oct 2021 – Apr 2023', title:  'Telco+', tag: 'ArcGIS Pro add-in for telecom networks', group: 'company', status: 'Khatib & Alami',
        accent: '#d68fb0', glyph: 'T+',
        summary: 'Tools inside ArcGIS Pro that connect geographic assets (cables, manholes) with the inner components of the network (fiber, connectors, equipment).',
        points: [
          "Hierarchical views of cables, buffers and strands, with cross-sections of cables and duct banks and equipment-rack layouts.",
          "Utility Network association editing for cable containment and fiber-to-device connectivity, with automatic strand-to-connector assignment.",
          "Upstream, downstream and named-configuration tracing, with hierarchical results, directional map overlays and Excel export.",
          "Connectivity schematics, butterfly and cable-offset diagrams, attenuation estimates, and reusable diagram printing with PDF export.",
          "Bill of materials: selected GIS assets priced from a vendor HTTP API, quantity calculations and Excel cost summaries.",
          "Configurable for different datasets, themes and languages, with custom UI; refactored 5+ existing features (about 3x faster), added 10+ features and 5+ sub-features, and covered them with unit tests.",
          "WPF/MVVM UI on the ArcGIS Pro SDK: SDK work runs on QueuedTask and UI updates go through the dispatcher."
        ],
        tech: ['C#', '.NET Framework 4.8', 'WPF', 'MVVM', 'ArcGIS Pro SDK', 'Utility Network', 'Newtonsoft.Json', 'log4net', 'Excel Interop'],
        stack: [
          ["Platform", ["C#",".NET Framework 4.8","ArcGIS Pro SDK","Utility Network"]],
          ["UI", ["WPF","XAML","MVVM"]],
          ["Integration", ["HTTP/JSON","Newtonsoft.Json","Excel Interop","PDF export"]],
          ["Data", ["Esri geodatabase","MSSQL"]],
          ["Quality & process", ["MS Test","log4net","Azure DevOps","Scrum"]]
        ],
        arch: [
          { h: "Communication & threading", items: [
            "ArcGIS Pro SDK work runs on QueuedTask; UI updates go through the WPF dispatcher; views bind to view models with MVVM.",
            "Utility Network queries, association traversal and traces go through the SDK against the geodatabase.",
            "The BOM calls a pricing API over HTTP/JSON; results leave through Excel Interop and PDF export."
          ] },
          { h: "Network model", items: [
            "Cables, buffers, strands, ducts, devices and connectors are GIS features plus nonspatial junction/edge objects, tied together by Utility Network associations.",
            "Selection starts from a sketched area on the map; related assets are fetched in grouped queries to cut round trips."
          ] },
          { h: "Configurability", items: [
            "Layer, table, field and asset mappings let one build run on different datasets, themes and languages, with custom UI."
          ] },
          { h: "Quality & delivery", items: [
            "MS Test unit tests, log4net logging, Azure DevOps and Scrum; refactoring made the product about 3x faster.",
            "I led a 3-engineer team through architecture decisions, code reviews and client demos."
          ] }
        ]
      }
    ],

    earlier: [
      { title: 'Dating App', sort: 202309, meta: 'Sep – Oct 2023', kind: 'Practice project · Web',
        about: 'A full-stack practice app built from scratch with an ASP.NET Core API and an Angular client.',
        skills: ['Angular', 'TypeScript', 'C#', '.NET Web API', 'Postgres', 'Entity Framework', 'LINQ', 'SignalR', 'Docker', 'Bootstrap', 'Git'] },
      { title: 'Weather Forecast', sort: 202107, meta: 'Jul 2021', kind: 'ITI · Android',
        about: 'Android app showing current, daily and weekly weather, with favourite locations and alerts when the weather changes.',
        skills: ['Kotlin', 'Android', 'MVVM', 'SOLID', 'JUnit4', 'Coroutines', 'REST APIs', 'Room', 'LiveData', 'Navigation', 'Alarm Manager', 'Picasso'] },
      { title: 'Trip Tracker', sort: 202103, meta: 'Mar – Apr 2021', kind: 'ITI · Android',
        about: 'Android app that stores your upcoming trips and reminds you before they start.',
        skills: ['Java', 'Android', 'MVC', 'Broadcast Receiver', 'Alarm Manager', 'Google Maps', 'Room', 'Firebase Auth', 'Firebase Realtime DB'] },
      { title: 'Remontada', sort: 202102, meta: 'Feb – Mar 2021', kind: 'ITI · iOS',
        about: 'iOS app that lists sports and their leagues, with upcoming events, past results and teams for each league.',
        skills: ['Swift', 'iOS', 'MVP', 'SOLID', 'Core Data', 'Alamofire', 'SDWebImage', 'REST API'] },
      { title: 'Battalion Information', sort: 201910, meta: 'Oct 2019 – Mar 2020', kind: 'Egyptian Armed Forces · Desktop',
        about: 'Arabic WPF desktop system for personnel records: profiles and search, leave and assignments, medical and training records, and administrator approval of changes through three permission levels.',
        skills: ['C#', 'WPF', 'XAML', '.NET Framework', 'MSSQL', 'ADO.NET', 'Stored procedures', 'SDLC'] },
      { title: 'Smart Home & Car', sort: 201701, meta: 'Graduation project · Jan – Jul 2017', kind: 'Mansoura University · IoT + AI',
        about: 'Solo graduation project (94%): an Android-controlled home with room lights, fans and sensor readings, face recognition that opens the front door, garage control by phone location, and a deep-learning model that detects a drowsy driver.',
        skills: ['Java', 'Android', 'Python', 'Deep Learning', 'Raspberry Pi', 'Arduino', 'UML', 'SDLC'] }
    ],

    /* ---------- Skills ---------- */
    // Groups follow the CV. Skills that are only on this site (Marten, Kubernetes, Secure Coding, ...) are kept inside the matching group.
    skills: [
      { group: 'Backend', items: ['C#', '.NET', 'ASP.NET Core', 'EF Core', 'LINQ', 'MediatR', 'FluentValidation', 'Hangfire'] },
      { group: 'Architecture', items: ['Microservices', 'Clean Architecture', 'Vertical Slice Architecture', 'DDD', 'CQRS', 'Event-Driven Architecture', 'Event Sourcing', 'Outbox/Inbox', 'Saga Pattern', 'SOLID', 'Design Patterns'] },
      { group: 'APIs & Messaging', items: ['REST', 'gRPC', 'GraphQL', 'SignalR', 'Kafka', 'YARP', 'BFF'] },
      { group: 'Data', items: ['SQL Server', 'PostgreSQL', 'MongoDB', 'Redis', 'OpenSearch', 'Marten', 'Firebase'] },
      { group: 'Security', items: ['OAuth 2.0', 'OpenID Connect', 'Client Credentials', 'PKCE', 'JWT', 'ASP.NET Core Identity', 'OpenIddict', 'Role & Policy-Based Authorization', 'OWASP API Top 10', 'Secure Coding'] },
      { group: 'Cloud & DevOps', items: ['Azure', 'Docker', 'Docker Compose', 'Kubernetes', 'GitHub Actions', 'Azure DevOps', 'CI/CD', 'Aspire', 'Git'] },
      { group: 'Testing & Observability', items: ['xUnit', 'Integration & E2E Testing', 'OpenTelemetry', 'Prometheus', 'Grafana', 'Loki', 'Tempo'] },
      { group: 'AI Engineering', items: ['Semantic Kernel', 'Microsoft Agent Framework', 'Azure AI Foundry', 'RAG', 'Vector Search', 'Agent Workflows', 'AI Agents'] },
      { group: 'AI-Assisted Development', items: ['Claude Code', 'Codex', 'Cursor', 'MCP', 'Spec-Driven Development (SDD)', 'Custom Skills & Agents'] },
      { group: 'Client', items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'WPF', 'Android', 'Kotlin', 'iOS', 'Swift'] },
      { group: 'GIS', items: ['GIS', 'ArcGIS Pro SDK'] }
    ],

    /* ---------- Certificates item = [title, [year, month], certificate link]. ---------- */
    featuredCerts: [
      { title: 'ITI · Diploma, Mobile Applications Development', issuer: 'Information Technology Institute', date: [2021, 6], url: 'assets/certs/iti.jpg', note: 'Excellent' },
      { title: 'Technology Innovation and Entrepreneurship Center', issuer: 'ITIDA', date: [2015, 8], url: 'assets/certs/tiec.jpg' },
      { title: 'Intel Ideation Workshop', issuer: 'Intel', date: [2015, 8], url: 'assets/certs/intel-ideation.jpg' }
    ],
    certs: [
      { group: 'Architecture & Microservices', items: [
        ['Software Architecture & Design of Modern Large Scale Systems', [2026, 10], 'https://www.udemy.com/certificate/UC-d54fb10d-ae2a-4939-96f4-9632d2118eb4/'],
        ['Design Microservices Architecture with Patterns & Principles', [2026, 8], 'https://www.udemy.com/certificate/UC-172bbfdb-520c-4409-ad1a-926ba2185c72/'],
        ['The Complete Microservices & Event-Driven Architecture', [2026, 5], 'https://www.udemy.com/certificate/UC-593906ca-d991-4506-ba9e-6b3ad2b4de5d/'],
        ['gRPC [C#] Master Class: Build Modern API & Microservices', [2026, 9], 'https://www.udemy.com/certificate/UC-017ccde5-d4c5-457e-8891-bc2c090ad9d7/'],
        ['Design Patterns in C# and .NET', [2023, 11], 'https://www.udemy.com/certificate/UC-f1e57f30-341f-4f8f-aeff-339b8934a495/'],
        ['Clean Code', [2023, 1], 'https://www.udemy.com/certificate/UC-ecc6da49-dabd-42df-bd63-4d1ee9223089/']] },
      { group: 'Security', items: [
        ['OWASP API Security TOP 10: A comprehensive guide', [2026, 10], 'https://www.udemy.com/certificate/UC-948ff02a-10a8-4ba9-b4f6-5db8599f48ab/'],
        ['Secure Coding in C# and .NET', [2026, 10], 'https://www.udemy.com/certificate/UC-dad66a78-09f8-40dd-80a8-deada7d98e87/'],
        ['Enterprise OAuth 2.0 and OpenID Connect', [2026, 10], 'https://www.udemy.com/certificate/UC-6bc9170d-b4f5-4539-8336-aa26a4ce6142/']] },
      { group: 'Data & Messaging', items: [
        ['Apache Kafka Series - Learn Apache Kafka', [2026, 9], 'https://www.udemy.com/certificate/UC-500f6135-146c-4636-8077-36d1aea727ae/'],
        ['Redis: The Complete Developer\'s Guide', [2026, 9], 'https://www.udemy.com/certificate/UC-d2ed5a01-a6f1-4a52-ad7c-2b3a7e580639/'],
        ['SQL and PostgreSQL: The Complete Developer\'s Guide', [2026, 9], 'https://www.udemy.com/certificate/UC-51a6405e-9883-4042-a379-e7e0c5dbd7b2/']] },
      { group: 'DevOps & Observability', items: [
        ['OpenTelemetry for Observability: The Complete Course', [2026, 9], 'https://www.udemy.com/certificate/UC-c3a1bf00-dafc-4cb1-816f-887fe71b8568/'],
        ['Docker & Kubernetes: The Practical Guide', [2026, 9], 'https://www.udemy.com/certificate/UC-052effae-52d0-4fe1-ae6a-e494bdcd8af9/'],
        ['Docker Mastery with Kubernetes', [2024, 2], 'https://www.udemy.com/certificate/UC-29c03ae5-45d9-4262-bfcd-fa2477862853/']] },
      { group: 'AI', items: [
        ['AI Agents & Workflows - The Practical Guide', [2026, 4], 'https://www.udemy.com/certificate/UC-97e03d10-2241-4340-b719-025f5d940446/'],
        ['Claude Code Masterclass', [2026, 4], 'https://www.udemy.com/certificate/UC-2ee90004-862d-43ac-b079-ef3096a065b1/']] },
      { group: 'Frontend & .NET Web', items: [
        ['React - The Complete Guide', [2024, 5], 'https://www.udemy.com/certificate/UC-02c18e99-37d6-4296-ba26-7837312c5058/'],
        ['Build an app with ASPNET Core and Angular from scratch', [2023, 10], 'https://www.udemy.com/certificate/UC-1886d37a-72a9-4c2f-b2ea-94d69e47d69b/'],
        ['Angular - The Complete Guide', [2023, 4], 'https://www.udemy.com/certificate/UC-fe169db5-36ee-455d-bd44-f744b8988383/'],
        ['Understanding TypeScript', [2023, 4], 'https://www.udemy.com/certificate/UC-70a28bc8-9b81-4663-a9f9-c932d8f8b6e0/'],
        ['The Complete JavaScript Course: From Zero to Expert!', [2023, 4], 'https://www.udemy.com/certificate/UC-af6f7939-b369-4dfc-a32d-b3179b582ac8/'],
        ['Windows Presentation Foundation Masterclass', [2021, 12], 'https://www.udemy.com/certificate/UC-a5c44043-c5ac-4b89-8c69-67cd1ad92661/']] },
      { group: 'Mobile', items: [
        ['iOS & Swift - The Complete iOS App Development Bootcamp', [2021, 9], 'https://www.udemy.com/certificate/UC-73fd3d31-9e94-4e3b-b4a2-7d622186e70e/'],
        ['Android Unit Testing and Test Driven Development', [2021, 10], 'https://www.udemy.com/certificate/UC-deb7dcc1-aea0-4ccd-b8a3-c51bf21ce779/']] },
      { group: 'Algorithms, Testing & Process', items: [
        ['Graph Theory Algorithms for Competitive Programming', [2023, 9], 'https://www.udemy.com/certificate/UC-57961d71-ce4b-4974-839d-06a29a5df676/'],
        ['Dynamic Programming Algorithms Master Course', [2023, 8], 'https://www.udemy.com/certificate/UC-8763d4cc-386e-40c6-af6f-40f608e79187/'],
        ['Competitive Programming Essentials, Master Algorithms', [2023, 7], 'https://www.udemy.com/certificate/UC-2d3be889-c201-4343-b29d-35de85df6e72/'],
        ['Mastering critical SKILLS in Data Structures using C++', [2023, 1], 'https://www.udemy.com/certificate/UC-ed3117a8-faaf-48f7-bb19-b8594166c436/'],
        ['Unit Testing for C# Developers', [2023, 1], 'https://www.udemy.com/certificate/UC-ef02a250-7605-4e49-868c-852a67cd4766/'],
        ['Agile Project Management: Agile, Scrum, Kanban & XP', [2023, 1], 'https://www.udemy.com/certificate/UC-3636f687-74c9-40ae-ae84-e0d99bfb282f/']] }
    ],

    /* ---------- Manager evaluations ----------
       top: the three quotes on the page. groups: every comment, as written, shown in the dialog (company, then date).
       Only confidential words are replaced, inside [brackets]: no product names, and no screenshots. Managers are shown by first name only.
       Quotes are the managers' own words. An empty top list hides the section.
       item = [heading, comment or list, rating] */
    evaluations: (function () {
      var client = 'Deedee', reviewer = 'Patrick', direct = 'Tarek';
      var viaFt = 'DPSI, Valsoft · via FlairsTech', ka = 'Khatib & Alami';
      var EX = 'Exceeds', EXR = 'Exceeds: Surpasses the role requirements', S3 = '★★★☆ Satisfactory', S4 = '★★★★ More than Satisfactory';
      return {
        top: [
          { quote: 'Mohamed is quick to jump on a problem and is always eager to take on the new tasks that I\'ve assigned him.', who: reviewer, org: viaFt, year: 2026 },
          { quote: 'Mohamed is an excellent senior programmer and certainly guides our programming team effectively.', who: client, org: viaFt, year: 2025 },
          { quote: 'He is highly skilled, honest, fast learner, good leader and dedicated. I highly recommend his permanent appointment.', who: direct, org: ka, year: 2022 }
        ],
        groups: [
          { org: viaFt, reviews: [
            { date: [2026, 1], source: 'assets/reviews/dpsi-2026-01.png', who: reviewer, items: [
              ['Task Delivery', 'Mohamed is quick to jump on a problem and is always eager to take on the new tasks that I\'ve assigned him. I generally find that he does a great job of doing it and he delivers on time. I have even noticed that if he understands that something is pressing, he will work a lot of overtime and doesn\'t mention it.', '9/10'],
              ['Task Quality', 'I have high confidence in the work that Mohamed delivers but there are some programming techniques that he needs to learn and we all suffer from this. We rely on the AI a little too much.', '8/10'],
              ['Task Ownership', 'As I mentioned before, Mohamed is very dedicated and he will put in the extra effort. He doesn\'t seem to ever sleep when he is given a task.', '9/10'],
              ['Communication', 'As well as any other software developer I\'ve ever worked with. I did ask him to give a presentation on a piece that he\'s been working on for a long time and he did a great job and he was well prepared.', '8/10'],
              ['Collaboration', 'I find that Mohamed is always willing to work with others and is very good at making efforts to stay communicative and understand what other people are working on.', '9/10'],
              ['Learning and Self Development', 'He\'s been quick to adopt new processes. It\'s still early days but I have a high confidence that he\'s going to behave very well and be on the forefront of our learning.', '8/10'],
              ['AI Adoption', 'Yeah he\'s jumped right in.', '10/10'],
              ['Customer Impact', 'Yeah so far Mohamed has been great at being understanding about the necessity to serve the clients and serve the customer.', '9/10'],
              ['Overall Contribution', 'Mohamed great job. I enjoy working with him.']
            ] },
            { date: [2025, 7], source: 'assets/reviews/dpsi-2025-07.png', who: client, items: [
              ['What Mohamed does well', 'Mohamed is an incredible employee. He does everything with precision, he keeps his priorities always, he professionally adjusts when the direction changes, he helps everyone who needs help, he puts in extra effort EVERY time it is needed (whether or not he is asked to), and he communicates often which is a huge help keeping the team in sync.'],
              ['How Mohamed could improve', 'Continue to grow in his usage and knowledge of AI to product fast, clean code.'],
              ['Goals and results', 'Mohamed delivers on time. In the case of the [latest] release, Mohamed was able to add [two new features] at the end of the life cycle and still deliver on time. Mohamed successfully, deployed the new React product in the standard [product] build process. Mohamed picked up, learned and modified the [internal] tool as well.', EXR],
              ['Competencies and leadership', 'Mohamed is able to go from escalations to .net work, to React code, to GitHub auto builds to deploying our application with no downtime during the switches. Mohamed is an excellent senior programmer and certainly guides our programming team effectively. Mohamed is very passionate about his work. Mohamed eagerly adopted the AI challenge and released a project that was a high end deliverable even as compared to [hundreds of] programmers. Mohamed has fast, precise debugging skills. Mohamed is a revered member of our team and a highly respected member of our company.', EX],
              ['Career development', 'Mohamed can grow his knowledge and use of AI not only in producing fast, clean code, but more in implementing [new AI features] in [our product].'],
              ['Additional comments', 'DPSI is very fortunate to have such an incredibly talented young man leading our programming team. I absolutely love working with Mohamed.']
            ] },
            { date: [2025, 1], source: 'assets/reviews/dpsi-2025-01.png', who: client, items: [
              ['What Mohamed does well', 'Mohamed is very intelligent and he has very strong problem solving skills. He knows how to get to the root of the problem and always has ideas of how to make it better. He is very organized and follows up everytime. His clear communication is one thing that helps him be such a great team player.'],
              ['How Mohamed could improve', 'While I am so pleased with how much Mohamed has learned about [our product] since he has been with DPSI, he should continue to understand all the business rules especially how one field affects many areas.'],
              ['Goals and results', 'Mohamed has kept up with escalations in a very timely manner, estimates and codes custom modifications as needed, problem solves AND enhances the legacy product (never complaining) and mostly has unbelievably progressed with a new language in developing our [new] product. His user interface ideas are solid, his code is clean and his productivity is incredible.', EXR],
              ['Competencies and leadership', 'Mohamed is always willing to do whatever it takes to get the job done, he understands how to prioritize the job at hand and never gets bogged down in politics nor attitudes. I am amazed how quickly he can pick up in one area as our priorities frequently change.', EX],
              ['Career development', 'Mohamed is going to get more involved in managing our development applications, deployment and installs. He will continue to meet the needs of our on-premise environments as well as our on-line environments. I would also like to see Mohamed take a leadership role in developing our new programmer.'],
              ['Additional comments', 'It is a pleasure to work with Mohamed and I am grateful you are on our team when we hit our inevitable challenges!']
            ] }
          ] },
          { org: ka, reviews: [
            { date: [2022, 2], source: 'assets/reviews/ka-2022-02.png', who: direct, items: [
              ['Skill / Knowledge', 'He showed special skills in more than one technology. his main role is the Android development, however, he is coding with other technologies like iOS and Desktop.', S3],
              ['Quantity of Work', 'Very productive and works for extra long hours without assistance or micro management', S4],
              ['Quality of Work', 'He is very accurate and always do his best to improve the quality of code in the applications by following standards and best practices.', S4],
              ['Interpersonal Skill', 'He showed strong communication, collaboration, active listening, and problem-solving skills.', S4],
              ['Problem Solving / Decision Making', 'Always seeks for the best results and works hard to identify and solve issues', S4],
              ['Health and Safety', 'Complies with KA policy', S3],
              ['General Approach to the Position', 'More than Accepted. Always seeks to learn new technologies and improve the working environment', S4],
              ['Management of Work of Others', 'What is surprising about Mohammad is his special leadership skills in guiding others knowing that is not senior', S4],
              ['Work Management Skills', 'Very good', S3],
              ['Strengths', ['Leadership Skills', 'Experience with multiple technologies (Android, Desktop, iOS)', 'Fast Learner', 'Hard Worker']],
              ['Development Area', ['GIS Skills', 'English Skills', 'Backend .NET Core Skills']],
              ['Section Comments', 'Mohammed is an excellent resource for the [...] department. He is highly skilled, honest, fast learner, good leader and dedicated. I highly recommend his permanent appointment.']
            ] }
          ] }
        ]
      };
    })(),

  };
})();
