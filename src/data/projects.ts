import type { Project } from '@/types/project';

/**
 * CENTRAL EXPANDABLE PROJECT REGISTRY
 * -----------------------------------
 * To add a new project to The Developer Hotline, append a single Project object
 * to this array (and optionally place screenshots in public/projects/<slug>/).
 *
 * The Project Investigation Room, case numbers (CASE #001, #002, ...), search,
 * category/technology filters, and individual /projects/:slug case study pages
 * are generated automatically—no UI or routing files need to be modified.
 *
 * See docs/ADDING_A_PROJECT.md for a full copy-paste template.
 */
export const PROJECTS: Project[] = [
  {
    id: 'kdm-kokila-digital-muse',
    slug: 'kdm-kokila-digital-muse',
    projectNumber: 'CASE #001',
    title: 'KDM: Kokila Digital Muse',
    subtitle: 'Marketing Management SaaS for Small & Medium Marketing Businesses',
    shortDescription:
      'A centralized marketing operations SaaS platform designed for boutique agencies and SMB marketing teams to coordinate clients, content calendars, reusable templates, approval workflows, and reporting.',
    fullDescription:
      'KDM (Kokila Digital Muse) is a planned full-stack SaaS platform aimed at consolidating fragmented agency workflows—spreadsheets, scattered chat threads, and disconnected approval emails—into a single calm, structured workspace built for small and medium-sized marketing businesses. Currently in the architecture and product design phase; all planned modules are transparently documented below.',
    category: 'Marketing SaaS',
    roleTags: ['Software Engineer', 'Frontend', 'Backend', 'Cloud'],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'PostgreSQL',
      'REST API',
    ],
    projectStatus: 'in-design',
    featured: true,
    problemStatement:
      'Small and medium-sized marketing teams frequently juggle client deliverables across disconnected documents, chat messages, and spreadsheets. This leads to missed publishing dates, unclear feedback loops during client approvals, and repetitive manual status reporting.',
    targetUsers: [
      'Boutique digital marketing agencies managing multiple client accounts',
      'Freelance social media & content strategists scaling their operations',
      'In-house SMB marketing coordinators collaborating with external stakeholders',
    ],
    proposedSolution:
      'Design a multi-workspace SaaS application where each client has a dedicated hub containing brand assets, a visual content calendar, customizable brief/caption templates, a structured client approval queue, and exportable campaign summaries.',
    keyFeatures: [
      {
        title: 'Client Management Workspace',
        description:
          'Dedicated profiles per client storing brand guidelines, target audience notes, active retainers, and key contacts.',
        status: 'planned',
      },
      {
        title: 'Content Management Library',
        description:
          'Centralized repository for drafting, versioning, and organizing campaign copy and creative briefs by channel.',
        status: 'planned',
      },
      {
        title: 'Editorial Content Calendar',
        description:
          'Monthly and weekly scheduling views to visualize publishing cadence across channels and spot gaps early.',
        status: 'planned',
      },
      {
        title: 'Reusable Campaign Templates',
        description:
          'Standardized briefs, launch checklists, and recurring content structures to reduce repetitive setup time.',
        status: 'planned',
      },
      {
        title: 'Structured Client Approvals',
        description:
          'Clear draft -> review -> changes requested -> approved state workflow with timestamped feedback notes.',
        status: 'planned',
      },
      {
        title: 'Campaign & Deliverables Reporting',
        description:
          'Clean monthly summaries tracking completed deliverables and campaign milestones for client transparency.',
        status: 'planned',
      },
    ],
    frontend:
      'Planned React + TypeScript single-page workspace using Tailwind CSS for a calm editorial dashboard UI, reusable table/calendar views, and strict form validation.',
    backend:
      'Planned modular Node.js / Express (or equivalent TypeScript server) structured around domain services for workspaces, content items, templates, and approval state transitions.',
    apiArchitecture:
      'Planned RESTful JSON API with resource-oriented endpoints (e.g., /clients, /clients/:id/content, /approvals) and consistent validation error envelopes.',
    databaseDesign:
      'Planned relational PostgreSQL schema modeling Organizations, Users, Clients, ContentItems, Templates, ApprovalEvents, and Reports with tenant-scoped foreign keys.',
    authentication:
      'Planned role-based access control distinguishing agency admins, team contributors, and external client reviewers with scoped read/approve permissions.',
    stateManagement:
      'Planned separation between server-state caching (fetched client and calendar records) and lightweight local UI state (active filters, draft modal editors).',
    testing:
      'Planned unit tests for approval state-machine transitions and integration tests verifying tenant isolation so one client can never access another client’s records.',
    deployment:
      'Planned frontend deployment on Vercel paired with managed PostgreSQL and containerized or serverless backend hosting.',
    engineeringChallenges: [
      {
        challenge:
          'Designing multi-tenant data isolation cleanly from day one so agency teams and invited clients only see authorized workspaces.',
        solution:
          'Enforce workspace-scoped queries at the service/repository layer and pair with role-based middleware checks.',
        status: 'planned',
      },
      {
        challenge:
          'Modeling flexible content approval workflows without turning the UI into an overwhelming enterprise tool.',
        solution:
          'Keep the core workflow finite (Draft -> In Review -> Revision Requested -> Approved -> Scheduled) with explicit audit history.',
        status: 'planned',
      },
    ],
    security:
      'Planned focus on tenant-level authorization checks on every endpoint, parameterized SQL queries, secure HTTP-only session handling, and strict input validation.',
    performance:
      'Planned pagination for content libraries, date-range windowing for calendar queries, and lazy-loaded route bundles for reporting views.',
    lessonsLearned: [
      'Scoping an MVP around the core approval loop before adding complex third-party social publishing integrations keeps initial engineering realistic and maintainable.',
    ],
    futureImprovements: [
      'Direct scheduling integrations with social media APIs once core workspace workflows are proven',
      'Automated PDF client report exports',
      'Email / webhook notifications for pending client approvals',
    ],
    architecture: {
      overview:
        'Planned multi-tenant web architecture separating the React client workspace, REST API layer, domain services, authentication guard, and relational PostgreSQL database.',
      nodes: [
        {
          id: 'kdm-frontend',
          type: 'frontend',
          label: 'Agency & Client Web App',
          layer: 'client',
          technology: ['React', 'TypeScript', 'Tailwind CSS'],
          summary: 'Interactive workspace for calendars, content drafts, and approvals.',
          purpose:
            'Gives marketing teams and clients a responsive interface to plan deliverables and submit structured feedback.',
          howItWorks:
            'Renders workspace-scoped views with optimistic UI updates for quick status filtering and form-validated draft creation.',
          communicatesWith: ['kdm-api', 'kdm-auth'],
          engineeringDecisions: [
            'Use strict TypeScript domain models shared in concept with API payloads to prevent contract drift.',
            'Separate server cache state from local UI filter/modal state.',
          ],
          status: 'planned',
        },
        {
          id: 'kdm-auth',
          type: 'authentication',
          label: 'Auth & Role Guard',
          layer: 'edge',
          technology: ['RBAC', 'Session / JWT Auth'],
          summary: 'Authenticates agency staff and invited client reviewers.',
          purpose:
            'Ensures strict workspace isolation and enforces role boundaries (Agency Admin, Editor, Client Reviewer).',
          howItWorks:
            'Validates caller identity on every API request and attaches tenant + role context before business logic runs.',
          communicatesWith: ['kdm-api', 'kdm-db'],
          engineeringDecisions: [
            'Model permissions around workspace membership rather than global user flags to support multi-client access.',
          ],
          status: 'planned',
        },
        {
          id: 'kdm-api',
          type: 'api-layer',
          label: 'REST API Layer',
          layer: 'edge',
          technology: ['REST / JSON', 'Schema Validation'],
          summary: 'Validates incoming requests and routes to domain services.',
          purpose:
            'Acts as the predictable contract between the frontend workspace and backend business rules.',
          howItWorks:
            'Parses and validates payloads, enforces auth middleware, and returns consistent JSON responses and error codes.',
          communicatesWith: ['kdm-backend', 'kdm-auth'],
          engineeringDecisions: [
            'Validate all request payloads at the boundary before hitting service logic.',
          ],
          status: 'planned',
        },
        {
          id: 'kdm-backend',
          type: 'backend',
          label: 'Core Domain Services',
          layer: 'application',
          technology: ['Node.js', 'TypeScript'],
          summary: 'Orchestrates clients, content items, templates, and approval states.',
          purpose:
            'Keeps business rules (such as valid approval state transitions) centralized, testable, and independent of HTTP transport.',
          howItWorks:
            'Executes domain workflows, records approval audit entries, and aggregates deliverables for reporting summaries.',
          communicatesWith: ['kdm-db'],
          engineeringDecisions: [
            'Encapsulate approval transitions in a pure state-transition module for straightforward unit testing.',
          ],
          status: 'planned',
        },
        {
          id: 'kdm-db',
          type: 'database',
          label: 'Relational Database',
          layer: 'data',
          technology: ['PostgreSQL'],
          summary: 'Stores workspaces, clients, calendars, templates, and audit logs.',
          purpose:
            'Provides ACID guarantees and relational integrity across deeply linked agency entities.',
          howItWorks:
            'Uses normalized tables indexed by workspace_id and scheduled_date for fast calendar window queries.',
          communicatesWith: [],
          engineeringDecisions: [
            'Choose PostgreSQL over a document store because client/content/approval relationships are inherently relational.',
          ],
          status: 'planned',
        },
        {
          id: 'kdm-deploy',
          type: 'deployment',
          label: 'Cloud Hosting & CI',
          layer: 'ops',
          technology: ['Vercel', 'GitHub Actions'],
          summary: 'Automated preview builds, linting, and production deploys.',
          purpose:
            'Enables safe iterative delivery with automated type-checking and tests on every pull request.',
          howItWorks:
            'Runs lint, TypeScript checks, and test suites before promoting builds to staging/production.',
          communicatesWith: ['kdm-frontend', 'kdm-backend'],
          engineeringDecisions: [
            'Keep frontend static builds decoupled on Vercel for fast CDN delivery.',
          ],
          status: 'planned',
        },
      ],
      connections: [
        { from: 'kdm-frontend', to: 'kdm-api', label: 'Workspace requests', protocol: 'HTTPS / JSON' },
        { from: 'kdm-frontend', to: 'kdm-auth', label: 'Sign-in & session', protocol: 'HTTPS' },
        { from: 'kdm-api', to: 'kdm-auth', label: 'Verify tenant & role', protocol: 'Middleware' },
        { from: 'kdm-api', to: 'kdm-backend', label: 'Validated commands', protocol: 'Service call' },
        { from: 'kdm-backend', to: 'kdm-db', label: 'Scoped queries', protocol: 'SQL' },
        { from: 'kdm-deploy', to: 'kdm-frontend', label: 'CI/CD deploy', protocol: 'Pipeline' },
      ],
    },
    startDate: 'Planned / In Design',
  },
  {
    id: 'ai-creator-os',
    slug: 'ai-creator-os',
    githubUrl: 'https://github.com/kk146/ai-creator-os',
    liveDemoUrl: 'https://ai-creator-os-three.vercel.app',
    projectNumber: 'CASE #002',
    title: 'AI Creator OS',
    subtitle: 'Operating System SaaS for Tech UGC Creators, AI Reviewers & Affiliates',
    shortDescription:
      'An all-in-one workspace conceived for tech UGC creators, AI tool reviewers, and affiliate marketers to track AI tools, affiliate earnings, sponsorship pipelines, content schedules, and performance analytics.',
    fullDescription:
      'AI Creator OS is a SaaS product concept tailored to the modern solo tech creator business. Creators reviewing AI products typically split their business across Notion tables, affiliate dashboards, brand email threads, and platform analytics. This project is currently in the concept and technical specification phase, with five modular pillars designed to unify those workflows.',
    category: 'Creator Economy SaaS',
    roleTags: ['Software Engineer', 'Frontend', 'Backend'],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'PostgreSQL',
      'Data Visualization',
    ],
    projectStatus: 'concept',
    featured: true,
    problemStatement:
      'Tech UGC creators and AI tool reviewers manage dozens of affiliate programs, sponsorship deliverables, tool testing notes, and multi-platform video ideas simultaneously. Without a unified operating system, it is hard to see which tools and content formats actually drive sustainable revenue.',
    targetUsers: [
      'Tech & AI UGC creators producing short-form demos and tutorials',
      'AI tool reviewers comparing software workflows across YouTube, X, and newsletters',
      'Solo affiliate marketers managing recurring SaaS referral programs',
    ],
    proposedSolution:
      'Build a modular creator operating system connecting five tightly linked modules—an AI tools database, affiliate earnings ledger, content planner, brand sponsorship CRM, and performance analytics—so every piece of content can link back to the tools featured and deals fulfilled.',
    keyFeatures: [
      {
        title: 'AI Tools Database',
        description:
          'Searchable catalog of AI products with testing notes, pricing tiers, affiliate program links, and review status.',
        status: 'planned',
      },
      {
        title: 'Affiliate Earnings Tracker',
        description:
          'Manual and CSV-importable ledger tracking recurring commissions, payout schedules, and top-earning partner programs.',
        status: 'planned',
      },
      {
        title: 'Multi-Channel Content Planner',
        description:
          'Idea-to-publish kanban and calendar linking scripts, hooks, featured AI tools, and platform publishing targets.',
        status: 'planned',
      },
      {
        title: 'Brand Sponsorship CRM',
        description:
          'Deal pipeline tracking brand outreach, rate quotes, deliverable deadlines, usage rights, and invoice status.',
        status: 'planned',
      },
      {
        title: 'Content Performance Analytics',
        description:
          'Structured view comparing content formats and topics against engagement and attributed affiliate/sponsorship outcomes.',
        status: 'planned',
      },
    ],
    frontend:
      'Planned React + TypeScript modular dashboard with relational cross-linking (e.g., opening an AI tool shows every video and affiliate payout linked to it).',
    backend:
      'Planned TypeScript API service providing CRUD endpoints, CSV import parsing for affiliate payouts, and aggregated analytics queries.',
    databaseDesign:
      'Planned relational schema linking AITools, AffiliatePrograms, EarningsEntries, ContentItems, BrandDeals, and PerformanceSnapshots through join tables.',
    authentication:
      'Planned single-creator account authentication initially, with clean data ownership scoping to allow future assistant/editor seats.',
    engineeringChallenges: [
      {
        challenge:
          'Affiliate networks vary wildly in reporting formats and rarely offer uniform public APIs for solo creators.',
        solution:
          'Start with fast manual entry + flexible CSV column-mapping imports before introducing platform-specific API connectors.',
        status: 'planned',
      },
    ],
    futureImprovements: [
      'Automated social platform analytics sync via official OAuth APIs',
      'Creator media-kit page generator powered directly by live workspace data',
      'Invoice PDF export for completed brand sponsorships',
    ],
    architecture: {
      overview:
        'Planned creator workspace combining a modular React UI, API & aggregation layer, relational storage for cross-linked entities, and optional external CSV/API ingestion.',
      nodes: [
        {
          id: 'acos-frontend',
          type: 'frontend',
          label: 'Creator OS Dashboard',
          layer: 'client',
          technology: ['React', 'TypeScript', 'Tailwind CSS'],
          summary: 'Unified workspace for tools DB, CRM pipeline, planner, and charts.',
          purpose:
            'Lets creators navigate seamlessly between tool notes, sponsorship deals, and content schedules without losing context.',
          howItWorks:
            'Uses modular feature routes and shared filter/table primitives so all five modules feel cohesive.',
          communicatesWith: ['acos-api'],
          engineeringDecisions: [
            'Model shared filter/table patterns once to avoid duplicating CRM and database list logic.',
          ],
          status: 'planned',
        },
        {
          id: 'acos-api',
          type: 'api-layer',
          label: 'API & CSV Ingestion',
          layer: 'edge',
          technology: ['REST API', 'CSV Parser'],
          summary: 'Handles CRUD operations and validates imported affiliate earnings CSVs.',
          purpose:
            'Normalizes messy affiliate payout exports into clean, typed earnings records.',
          howItWorks:
            'Validates uploaded rows against schema rules and previews parsed records before committing to storage.',
          communicatesWith: ['acos-backend', 'acos-auth'],
          engineeringDecisions: [
            'Support preview-before-commit CSV imports to protect earnings data integrity.',
          ],
          status: 'planned',
        },
        {
          id: 'acos-auth',
          type: 'authentication',
          label: 'Creator Auth',
          layer: 'edge',
          technology: ['Secure Sessions'],
          summary: 'Protects private sponsorship rates, contracts, and earnings ledgers.',
          purpose:
            'Secures sensitive financial and brand deal records per creator account.',
          howItWorks:
            'Scopes every query by authenticated user ID and enforces authorization at the API boundary.',
          communicatesWith: ['acos-db'],
          engineeringDecisions: [
            'Treat earnings and brand rates as sensitive private data with strict per-user scoping.',
          ],
          status: 'planned',
        },
        {
          id: 'acos-backend',
          type: 'backend',
          label: 'Analytics & CRM Engine',
          layer: 'application',
          technology: ['Node.js', 'TypeScript'],
          summary: 'Aggregates earnings trends, sponsorship stages, and content metrics.',
          purpose:
            'Computes creator KPIs across linked modules without pushing heavy aggregation onto the browser.',
          howItWorks:
            'Runs parameterized SQL aggregations grouped by month, channel, and affiliate partner.',
          communicatesWith: ['acos-db', 'acos-ext'],
          engineeringDecisions: [
            'Keep analytics aggregations computed from normalized source records to avoid sync bugs.',
          ],
          status: 'planned',
        },
        {
          id: 'acos-db',
          type: 'database',
          label: 'Relational Workspace DB',
          layer: 'data',
          technology: ['PostgreSQL'],
          summary: 'Stores cross-linked tools, deals, content items, and earnings entries.',
          purpose:
            'Preserves many-to-many relationships between AI tools, videos, and revenue streams.',
          howItWorks:
            'Uses join tables (e.g., content_tools) so creators can trace revenue back to featured products.',
          communicatesWith: [],
          engineeringDecisions: [
            'Store monetary values as integer minor units (cents) to avoid floating-point rounding errors.',
          ],
          status: 'planned',
        },
        {
          id: 'acos-ext',
          type: 'external-services',
          label: 'Future Platform Connectors',
          layer: 'ops',
          technology: ['Platform APIs (Planned)'],
          summary: 'Optional future hooks for YouTube/social metrics and payout exports.',
          purpose:
            'Allows progressive automation once core manual and CSV workflows are validated.',
          howItWorks:
            'Designed behind an adapter interface so external integrations remain optional and replaceable.',
          communicatesWith: ['acos-backend'],
          engineeringDecisions: [
            'Isolate external API adapters so third-party rate limits or changes never break core workflows.',
          ],
          status: 'planned',
        },
      ],
      connections: [
        { from: 'acos-frontend', to: 'acos-api', label: 'Module queries & CSV upload', protocol: 'HTTPS / JSON' },
        { from: 'acos-api', to: 'acos-auth', label: 'Session check', protocol: 'Auth guard' },
        { from: 'acos-api', to: 'acos-backend', label: 'Domain commands', protocol: 'Service call' },
        { from: 'acos-backend', to: 'acos-db', label: 'Cross-linked queries', protocol: 'SQL' },
        { from: 'acos-backend', to: 'acos-ext', label: 'Optional future sync', protocol: 'Adapter API' },
      ],
    },
    startDate: 'Concept & Planning',
  },
  {
    id: 'dsa-visualizer',
    slug: 'dsa-visualizer',
    githubUrl: 'https://github.com/kk146/dsa-visualizer',
    liveDemoUrl: 'https://dsa-visualizer-six-lac.vercel.app',
    projectNumber: 'CASE #003',
    title: 'DSA Visualizer',
    subtitle: 'Interactive Computer Science Data Structures & Algorithms Explorer',
    shortDescription:
      'A computer science learning application focused on visual, step-by-step execution of sorting, searching, tree traversals, and graph algorithms.',
    fullDescription:
      'DSA Visualizer is a frontend-first computer science engineering project built to turn abstract textbook algorithms into transparent, step-by-step visual mental models. Instead of rushing through opaque animations, the design emphasizes deterministic step snapshots—allowing learners to play, pause, step forward, step backward, and inspect comparisons and swaps at every state transition.',
    category: 'CS & Developer Education',
    roleTags: ['Frontend', 'Software Engineer'],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Algorithms',
      'Data Structures',
      'Vitest',
    ],
    projectStatus: 'in-development',
    featured: true,
    problemStatement:
      'Many learners struggle to connect recursive or pointer-heavy algorithm code with what actually changes in memory at each step. Static textbook diagrams freeze a single moment, while fast animations often move too quickly to inspect edge cases.',
    targetUsers: [
      'Computer science students building intuition for foundational algorithms',
      'Self-taught developers and career switchers preparing for technical interviews',
      'Educators demonstrating sorting, searching, tree, and graph traversals interactively',
    ],
    proposedSolution:
      'Decouple pure algorithm generators from the React renderer: each algorithm emits an immutable sequence of execution frames (comparing indices, swaps, visited nodes, active call-stack/queue state), enabling deterministic play, pause, speed control, and single-step scrubbing.',
    keyFeatures: [
      {
        title: 'Step-by-Step Frame Playback Engine',
        description:
          'Architecture planned around pure step-trace generators supporting play, pause, step forward, step backward, and speed adjustment.',
        status: 'in-progress',
      },
      {
        title: 'Sorting Algorithms Module',
        description:
          'Visualizations planned for Bubble Sort, Insertion Sort, Selection Sort, Merge Sort, and Quick Sort with comparison/swap highlights.',
        status: 'planned',
      },
      {
        title: 'Searching Algorithms Module',
        description:
          'Linear Search and Binary Search with low/mid/high pointer markers and eliminated search-space shading.',
        status: 'planned',
      },
      {
        title: 'Tree Traversal Visualizer',
        description:
          'Binary tree & BST visualizations covering In-Order, Pre-Order, Post-Order, and Level-Order (BFS) traversals.',
        status: 'planned',
      },
      {
        title: 'Graph Algorithms Playground',
        description:
          'Interactive node/edge graphs illustrating Breadth-First Search (BFS), Depth-First Search (DFS), and shortest-path exploration.',
        status: 'planned',
      },
    ],
    frontend:
      'Pure client-side React + TypeScript architecture using deterministic SVG/DOM visualizations and accessible playback controls—no backend required.',
    stateManagement:
      'Playback controller manages current frame index, playback speed, and input dataset cleanly via React reducer/hook state derived from immutable step arrays.',
    testing:
      'Because algorithm engines are pure TypeScript functions returning step arrays, Vitest unit tests can verify sorted output, edge cases (empty/single-element/duplicate arrays), and step invariants independently of the UI.',
    deployment:
      'Static frontend build deployed on Vercel with fast global edge caching and zero server maintenance.',
    engineeringChallenges: [
      {
        challenge:
          'Avoiding brittle setTimeout loops inside algorithm code, which make pause, reset, and stepping backward bug-prone.',
        solution:
          'Compute an immutable array of typed execution frames up front (pure function: input -> StepFrame[]), letting the UI act as a deterministic media player over those frames.',
        status: 'resolved',
      },
      {
        challenge:
          'Rendering tree and graph visualizations legibly on smaller mobile screens.',
        solution:
          'Use responsive SVG viewBox scaling alongside a compact state inspector showing the active queue, stack, or pointer indices.',
        status: 'investigating',
      },
    ],
    performance:
      'Pre-computed frame arrays keep animations smooth at 60fps; input sizes are intentionally bounded to pedagogically readable limits so every bar or node stays legible.',
    lessonsLearned: [
      'Separating pure algorithmic logic from React rendering makes algorithms dramatically easier to test, debug, and explain in technical interviews.',
    ],
    futureImprovements: [
      'Side-by-side comparison mode running two sorting algorithms on the exact same input array',
      'Synchronized pseudocode line highlighting linked to each execution frame',
      'Custom user dataset input and preset edge-case generators (already sorted, reversed, duplicates)',
    ],
    // Notice: DSA Visualizer is purely client-side, so its Architecture Blueprint
    // intentionally omits Backend, API Layer, Database, and Authentication nodes!
    architecture: {
      overview:
        'Pure frontend-first architecture. No backend, database, or authentication layer is needed—keeping the app fast, deterministic, and independently testable.',
      nodes: [
        {
          id: 'dsa-frontend',
          type: 'frontend',
          label: 'Interactive Visualizer UI',
          layer: 'client',
          technology: ['React', 'TypeScript', 'Tailwind CSS', 'SVG'],
          summary: 'Renders algorithm frames, playback scrubber, and dataset controls.',
          purpose:
            'Turns typed execution frames into clear, accessible visual states with play, pause, step-back, and speed controls.',
          howItWorks:
            'Consumes an immutable StepFrame[] produced by the selected pure algorithm engine and renders the active frame index deterministically.',
          communicatesWith: ['dsa-testing', 'dsa-deploy'],
          engineeringDecisions: [
            'Pre-generate immutable step frames rather than mutating React state inside async loops, enabling instant step-back and reset without race conditions.',
            'Omit backend/database entirely because all computation belongs safely in the browser.',
          ],
          status: 'in-progress',
        },
        {
          id: 'dsa-testing',
          type: 'testing',
          label: 'Algorithm Verification Suite',
          layer: 'ops',
          technology: ['Vitest', 'TypeScript'],
          summary: 'Verifies algorithm correctness and step-frame invariants.',
          purpose:
            'Guarantees that every visualization faithfully reflects the real algorithm on empty, duplicate, reverse-sorted, and graph edge cases.',
          howItWorks:
            'Imports the pure algorithm step generators directly in Node/Vitest without needing DOM mocks.',
          communicatesWith: ['dsa-frontend'],
          engineeringDecisions: [
            'Keep algorithm engines framework-agnostic so unit tests run in milliseconds.',
          ],
          status: 'planned',
        },
        {
          id: 'dsa-deploy',
          type: 'deployment',
          label: 'Static Edge Hosting',
          layer: 'ops',
          technology: ['Vite', 'Vercel'],
          summary: 'Serves the compiled static bundle globally with zero server overhead.',
          purpose:
            'Delivers instant page loads for learners on desktop and mobile devices.',
          howItWorks:
            'Builds optimized static assets with Vite and deploys automatically on Git push.',
          communicatesWith: ['dsa-frontend'],
          engineeringDecisions: [
            'Zero-backend static architecture minimizes latency and hosting complexity.',
          ],
          status: 'planned',
        },
      ],
      connections: [
        { from: 'dsa-testing', to: 'dsa-frontend', label: 'Verifies pure step engines', protocol: 'Vitest' },
        { from: 'dsa-deploy', to: 'dsa-frontend', label: 'Static bundle delivery', protocol: 'CDN / HTTPS' },
      ],
    },
    startDate: 'In Active Learning & Build',
  },
  {
    id: 'authguard-rbac-api',
    slug: 'authguard-rbac-api',
    githubUrl: 'https://github.com/kk146/authguard-rbac-api',
    liveDemoUrl: 'https://authguard-rbac-api.vercel.app',
    projectNumber: 'CASE #004',
    title: 'AuthGuard: RBAC & Session API',
    subtitle: 'Backend Authentication, Role-Based Access Control & Audit Logging Service',
    shortDescription:
      'Planned backend API service modeling secure session management, role-based access control (RBAC), rate limiting, and audit logs for multi-tenant web applications.',
    fullDescription:
      'AuthGuard is a planned backend-focused architecture case study designed to demonstrate secure server-side patterns—scoped permissions, HTTP-only session cookies, request validation, and relational audit trails—without relying on opaque magic. Clearly marked as a concept blueprint until implemented.',
    category: 'Backend Architecture',
    roleTags: ['Backend', 'Software Engineer'],
    technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'REST API', 'Auth & RBAC', 'Backend'],
    projectStatus: 'concept',
    featured: true,
    problemStatement:
      'Many beginner web apps bolt authorization checks onto the frontend or mix auth logic into every route handler, creating security gaps and hard-to-maintain endpoints.',
    proposedSolution:
      'Centralize identity verification, role-permission middleware, token rotation, and immutable audit events in a clean, testable backend service layer backed by PostgreSQL.',
    keyFeatures: [
      { title: 'Session & Token Lifecycle', description: 'HTTP-only cookie sessions with refresh-token rotation and revocation.', status: 'planned' },
      { title: 'Role-Based Access Control (RBAC)', description: 'Workspace-scoped Admin, Member, and Viewer permission policies.', status: 'planned' },
      { title: 'Rate Limiting & Validation', description: 'Schema validation on incoming payloads and endpoint throttling.', status: 'planned' },
      { title: 'Security Audit Log', description: 'Append-only log of sign-ins, role changes, and denied access attempts.', status: 'planned' },
    ],
    backend: 'Planned modular Node.js + TypeScript service separating controllers, auth middleware, and repository queries.',
    apiArchitecture: 'Planned REST API (/auth/login, /auth/refresh, /roles, /audit-logs) with consistent HTTP status codes and error envelopes.',
    databaseDesign: 'Planned PostgreSQL schema for Users, Sessions, Roles, Workspaces, and AuditEvents with indexed foreign keys.',
    authentication: 'Planned salted password hashing, HTTP-only Secure SameSite cookies, and server-side RBAC policy guards.',
    architecture: {
      overview: 'Backend-first architecture focusing on security boundaries, database integrity, and testable middleware.',
      nodes: [
        {
          id: 'ag-api',
          type: 'api-layer',
          label: 'REST Auth & RBAC Middleware',
          layer: 'edge',
          technology: ['Node.js', 'TypeScript', 'REST API'],
          summary: 'Validates requests, rate limits, and enforces workspace permissions.',
          purpose: 'Prevents unauthorized requests before they reach business logic or the database.',
          howItWorks: 'Extracts session credentials, validates role claims, and logs denied attempts.',
          communicatesWith: ['ag-service', 'ag-db'],
          engineeringDecisions: ['Fail-closed default authorization on every protected route.'],
          status: 'planned',
        },
        {
          id: 'ag-service',
          type: 'backend',
          label: 'Identity & Session Service',
          layer: 'application',
          technology: ['Node.js', 'TypeScript'],
          summary: 'Manages login, session rotation, revocation, and audit event writes.',
          purpose: 'Keeps security-sensitive rules decoupled from HTTP routing.',
          howItWorks: 'Executes pure domain checks and persists hashed tokens inside transactions.',
          communicatesWith: ['ag-api', 'ag-db'],
          engineeringDecisions: ['Store hashed refresh tokens so database reads never expose active credentials.'],
          status: 'planned',
        },
        {
          id: 'ag-db',
          type: 'database',
          label: 'PostgreSQL Auth Store',
          layer: 'data',
          technology: ['PostgreSQL', 'SQL'],
          summary: 'Relational storage for users, sessions, roles, and audit events.',
          purpose: 'Provides ACID guarantees for role updates and session revocation.',
          howItWorks: 'Uses parameterized queries and indexed lookup columns for low-latency verification.',
          communicatesWith: ['ag-service'],
          engineeringDecisions: ['Append-only audit table for traceability.'],
          status: 'planned',
        },
      ],
      connections: [
        { from: 'ag-api', to: 'ag-service', label: 'Verified command dispatch', protocol: 'TypeScript' },
        { from: 'ag-service', to: 'ag-db', label: 'Transactional reads & writes', protocol: 'SQL / TLS' },
      ],
    },
  },
  {
    id: 'hookrelay-webhook-engine',
    slug: 'hookrelay-webhook-engine',
    githubUrl: 'https://github.com/kk146/hookrelay-webhook-engine',
    liveDemoUrl: 'https://hookrelay-webhook-engine.vercel.app',
    projectNumber: 'CASE #005',
    title: 'HookRelay: Webhook Delivery Engine',
    subtitle: 'Resilient Event Ingestion, HMAC Signing, Retries & Dead-Letter Queue',
    shortDescription:
      'Planned backend and cloud event-delivery service designed for reliable webhook fan-out with HMAC signatures, exponential backoff retries, idempotency keys, and dead-letter inspection.',
    fullDescription:
      'HookRelay explores distributed-systems fundamentals—how reliable SaaS platforms deliver events to flaky external endpoints without losing messages or triggering duplicates. Currently documented as a planned architecture blueprint.',
    category: 'Backend & Distributed Systems',
    roleTags: ['Backend', 'Cloud', 'Software Engineer'],
    technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'Queues', 'Cloud', 'Backend'],
    projectStatus: 'concept',
    featured: false,
    problemStatement:
      'Synchronous HTTP webhook calls fail whenever a customer endpoint times out or goes offline, dropping critical events or slowing down user requests.',
    proposedSolution:
      'Decouple ingestion from delivery using an async queue, signed payloads, idempotency keys, exponential backoff retries, and a dead-letter store for manual replay.',
    keyFeatures: [
      { title: 'HMAC Payload Signing', description: 'Cryptographic headers so receivers verify event authenticity.', status: 'planned' },
      { title: 'Retry Queue with Backoff', description: 'Automatic exponential backoff with jitter on 5xx and timeouts.', status: 'planned' },
      { title: 'Idempotency Keys', description: 'Prevent duplicate processing on retried events.', status: 'planned' },
      { title: 'Dead-Letter Replay', description: 'Inspect permanently failed deliveries and replay once fixed.', status: 'planned' },
    ],
    architecture: {
      overview: 'Asynchronous queue-backed architecture designed for reliability under external failures.',
      nodes: [
        {
          id: 'hr-ingest',
          type: 'api-layer',
          label: 'Event Ingestion API',
          layer: 'edge',
          technology: ['Node.js', 'REST API'],
          summary: 'Accepts producer events, validates schema, and returns 202 quickly.',
          purpose: 'Keeps producer latency independent of downstream subscriber speed.',
          howItWorks: 'Stores event record and enqueues delivery jobs using an idempotency key.',
          communicatesWith: ['hr-worker', 'hr-db'],
          engineeringDecisions: ['Respond 202 Accepted after durable enqueue rather than awaiting delivery.'],
          status: 'planned',
        },
        {
          id: 'hr-worker',
          type: 'backend',
          label: 'Delivery Worker & Retry Engine',
          layer: 'application',
          technology: ['Node.js', 'TypeScript', 'Queues'],
          summary: 'Signs payloads, sends HTTP POSTs, and schedules backoff retries.',
          purpose: 'Handles transient network errors gracefully without dropping events.',
          howItWorks: 'Pulls jobs from queue, verifies timeout budget, and routes exhausted jobs to dead-letter storage.',
          communicatesWith: ['hr-db', 'hr-ext'],
          engineeringDecisions: ['Exponential backoff with jitter avoids thundering-herd retries.'],
          status: 'planned',
        },
        {
          id: 'hr-db',
          type: 'database',
          label: 'Delivery Attempts Store',
          layer: 'data',
          technology: ['PostgreSQL'],
          summary: 'Tracks events, attempt logs, status codes, and dead-letter entries.',
          purpose: 'Provides visibility and safe manual replay for failed webhooks.',
          howItWorks: 'Records immutable attempt rows linked to each event ID.',
          communicatesWith: ['hr-ingest', 'hr-worker'],
          engineeringDecisions: ['Keep full response status metadata for debugging without storing secrets.'],
          status: 'planned',
        },
        {
          id: 'hr-ext',
          type: 'external-services',
          label: 'Subscriber Endpoints',
          layer: 'ops',
          technology: ['HTTPS / Webhooks'],
          summary: 'External consumer URLs receiving signed webhook events.',
          purpose: 'Delivers real-time notifications to integrated services.',
          howItWorks: 'Receives JSON payload + HMAC signature header with strict timeout.',
          communicatesWith: ['hr-worker'],
          engineeringDecisions: ['Strict outbound timeout prevents slow receivers from blocking workers.'],
          status: 'planned',
        },
      ],
      connections: [
        { from: 'hr-ingest', to: 'hr-db', label: 'Persist event & idempotency key', protocol: 'SQL' },
        { from: 'hr-ingest', to: 'hr-worker', label: 'Enqueue delivery job', protocol: 'Queue' },
        { from: 'hr-worker', to: 'hr-ext', label: 'Signed webhook POST', protocol: 'HTTPS' },
      ],
    },
  },
  {
    id: 'cloudpulse-deployment-monitor',
    slug: 'cloudpulse-deployment-monitor',
    githubUrl: 'https://github.com/kk146/cloudpulse-health-monitor',
    liveDemoUrl: 'https://cloudpulse-health-monitor.vercel.app',
    projectNumber: 'CASE #006',
    title: 'CloudPulse: Deployment & Health Monitor',
    subtitle: 'Cloud Readiness, Uptime Probes, Env Drift Checks & Alert Thresholds',
    shortDescription:
      'Planned cloud operations dashboard concept for tracking deployment status, endpoint health checks, environment variable drift, and alert thresholds across environments.',
    fullDescription:
      'CloudPulse focuses on practical cloud engineering and reliability—making sure teams catch broken deployments, missing environment configs, and latency spikes before users do. Currently a planned architecture concept.',
    category: 'Cloud & DevOps',
    roleTags: ['Cloud', 'Backend', 'Software Engineer'],
    technologies: ['Cloud', 'Vercel', 'Node.js', 'TypeScript', 'PostgreSQL', 'CI/CD'],
    projectStatus: 'concept',
    featured: true,
    problemStatement:
      'Small teams shipping across preview, staging, and production often discover missing environment variables or silently failing endpoints only after a user reports them.',
    proposedSolution:
      'Run scheduled HTTP health checks, validate expected environment key parity (names only, never secret values), and surface concise incident alerts in one cloud console.',
    keyFeatures: [
      { title: 'Scheduled Health Probes', description: 'Check status codes and response latency across key routes.', status: 'planned' },
      { title: 'Environment Key Parity Check', description: 'Detect missing variable names between preview and production without exposing secrets.', status: 'planned' },
      { title: 'Deployment History Timeline', description: 'Correlate health regressions with recent deployments.', status: 'planned' },
      { title: 'Threshold Alerts', description: 'Notify on consecutive failures or elevated response times.', status: 'planned' },
    ],
    architecture: {
      overview: 'Cloud-native scheduled monitoring concept separating probes, storage, and alerting.',
      nodes: [
        {
          id: 'cp-scheduler',
          type: 'deployment',
          label: 'Scheduled Probe Runner',
          layer: 'ops',
          technology: ['Cloud Schedules', 'Node.js'],
          summary: 'Executes periodic HTTP checks across registered service URLs.',
          purpose: 'Automates uptime and latency verification with zero manual checks.',
          howItWorks: 'Runs on a cron cadence, records response status/latency, and emits failure events.',
          communicatesWith: ['cp-api', 'cp-db'],
          engineeringDecisions: ['Require consecutive failures before alerting to reduce false-positive noise.'],
          status: 'planned',
        },
        {
          id: 'cp-api',
          type: 'api-layer',
          label: 'Status & Config API',
          layer: 'application',
          technology: ['TypeScript', 'REST API'],
          summary: 'Exposes current service health and environment key-parity summaries.',
          purpose: 'Powers the monitoring UI and optional CI/CD release gates.',
          howItWorks: 'Aggregates recent probe results from PostgreSQL.',
          communicatesWith: ['cp-db'],
          engineeringDecisions: ['Never read or transmit secret values—only compare variable key names.'],
          status: 'planned',
        },
        {
          id: 'cp-db',
          type: 'database',
          label: 'Metrics & Incident Store',
          layer: 'data',
          technology: ['PostgreSQL'],
          summary: 'Stores probe snapshots, incidents, and environment manifests.',
          purpose: 'Supports historical trend checks and post-deploy comparisons.',
          howItWorks: 'Indexed time-series style tables with retention pruning.',
          communicatesWith: ['cp-scheduler', 'cp-api'],
          engineeringDecisions: ['Automatic retention keeps cloud storage costs predictable.'],
          status: 'planned',
        },
      ],
      connections: [
        { from: 'cp-scheduler', to: 'cp-db', label: 'Write probe metrics', protocol: 'SQL' },
        { from: 'cp-api', to: 'cp-db', label: 'Query health history', protocol: 'SQL' },
      ],
    },
  },
  {
    id: 'flowdeck-serverless-pipeline',
    slug: 'flowdeck-serverless-pipeline',
    githubUrl: 'https://github.com/kk146/flowdeck-serverless-pipeline',
    liveDemoUrl: 'https://flowdeck-serverless-pipeline.vercel.app',
    projectNumber: 'CASE #007',
    title: 'FlowDeck: Serverless Task Pipeline',
    subtitle: 'Event-Driven Cloud Jobs, Object Storage Uploads & Observability Logs',
    shortDescription:
      'Planned cloud architecture for offloading long-running tasks (media processing, report generation, batch imports) into serverless background jobs with object storage and structured logs.',
    fullDescription:
      'FlowDeck explores how modern cloud applications keep web requests fast by moving heavy work to durable background pipelines, cloud object storage, and observable worker logs. Transparently labeled as a concept blueprint.',
    category: 'Cloud Architecture',
    roleTags: ['Cloud', 'Backend'],
    technologies: ['Cloud', 'Serverless', 'Queues', 'Object Storage', 'TypeScript', 'Node.js'],
    projectStatus: 'concept',
    featured: false,
    problemStatement:
      'Running report exports, file processing, or bulk imports directly inside web request handlers causes timeouts and poor user experience.',
    proposedSolution:
      'Accept uploads directly into cloud object storage via signed URLs, emit background job messages, process asynchronously, and stream structured job status updates.',
    keyFeatures: [
      { title: 'Signed Direct Uploads', description: 'Upload files straight to cloud storage without bottlenecking the API.', status: 'planned' },
      { title: 'Durable Background Jobs', description: 'Step-based processing with retries and clear failure states.', status: 'planned' },
      { title: 'Structured Observability', description: 'Correlated job IDs across logs, latency metrics, and errors.', status: 'planned' },
    ],
    architecture: {
      overview: 'Cloud-first decoupled pipeline minimizing request timeouts and server load.',
      nodes: [
        {
          id: 'fd-storage',
          type: 'external-services',
          label: 'Cloud Object Storage',
          layer: 'data',
          technology: ['Object Storage', 'Signed URLs'],
          summary: 'Stores raw uploads and generated output artifacts securely.',
          purpose: 'Keeps large binary payloads off application servers.',
          howItWorks: 'Issues short-lived pre-signed URLs for client upload and artifact download.',
          communicatesWith: ['fd-worker'],
          engineeringDecisions: ['Short-lived signed URLs protect private user files.'],
          status: 'planned',
        },
        {
          id: 'fd-worker',
          type: 'backend',
          label: 'Serverless Job Worker',
          layer: 'application',
          technology: ['Node.js', 'TypeScript', 'Serverless'],
          summary: 'Processes queued tasks, transforms files, and writes results.',
          purpose: 'Scales independently from frontend traffic.',
          howItWorks: 'Consumes event message, checks idempotency, processes file, updates status.',
          communicatesWith: ['fd-storage', 'fd-obs'],
          engineeringDecisions: ['Split large workflows into resumable steps.'],
          status: 'planned',
        },
        {
          id: 'fd-obs',
          type: 'deployment',
          label: 'Structured Logs & Tracing',
          layer: 'ops',
          technology: ['Cloud Logging', 'Metrics'],
          summary: 'Tracks job duration, error rates, and correlation IDs.',
          purpose: 'Makes background failures fast to diagnose.',
          howItWorks: 'Emits JSON logs with jobId, step, durationMs, and outcome status.',
          communicatesWith: ['fd-worker'],
          engineeringDecisions: ['Include correlation IDs across every async hop.'],
          status: 'planned',
        },
      ],
      connections: [
        { from: 'fd-worker', to: 'fd-storage', label: 'Read input & write artifact', protocol: 'HTTPS' },
        { from: 'fd-worker', to: 'fd-obs', label: 'Emit structured logs', protocol: 'JSON' },
      ],
    },
  },
  {
    id: 'designvault-ui-kit',
    slug: 'designvault-ui-kit',
    githubUrl: 'https://github.com/kk146/designvault-ui-kit',
    liveDemoUrl: 'https://designvault-ui-kit.vercel.app',
    projectNumber: 'CASE #008',
    title: 'DesignVault: Accessible UI Component Kit',
    subtitle: 'Reusable React + TypeScript Primitives, Design Tokens & A11y Testing',
    shortDescription:
      'Planned frontend engineering library focused on accessible React + TypeScript components (dialogs, tabs, comboboxes, forms), semantic design tokens, and automated keyboard/ARIA tests.',
    fullDescription:
      'DesignVault documents a frontend systems mindset—building composable, keyboard-accessible UI primitives once and reusing them cleanly across multiple web products with strict TypeScript props and Vitest + Testing Library coverage.',
    category: 'Frontend Engineering',
    roleTags: ['Frontend', 'Software Engineer'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Accessibility (a11y)', 'Vitest', 'Frontend'],
    projectStatus: 'concept',
    featured: false,
    problemStatement:
      'Rewriting buttons, modals, tabs, and form controls per project introduces inconsistent visual polish, broken keyboard navigation, and accessibility regressions.',
    proposedSolution:
      'Design a small, zero-bloat component library powered by CSS custom properties, strict TypeScript prop contracts, focus management, and automated interaction tests.',
    keyFeatures: [
      { title: 'Semantic Design Tokens', description: 'Consistent color, typography, spacing, and elevation tokens.', status: 'planned' },
      { title: 'Keyboard & Focus Management', description: 'Escape handling, roving tabindex, and visible focus rings.', status: 'planned' },
      { title: 'Automated A11y & Unit Tests', description: 'Verify interactive states and ARIA attributes with Testing Library.', status: 'planned' },
    ],
    architecture: {
      overview: 'Pure frontend package architecture focused on composability, accessibility, and bundle efficiency.',
      nodes: [
        {
          id: 'dv-ui',
          type: 'frontend',
          label: 'Composable React Primitives',
          layer: 'client',
          technology: ['React', 'TypeScript', 'Tailwind CSS'],
          summary: 'Typed accessible components sharing one CSS token layer.',
          purpose: 'Accelerates UI development while preserving quality and accessibility.',
          howItWorks: 'Combines semantic HTML elements with controlled/uncontrolled React state hooks.',
          communicatesWith: ['dv-test'],
          engineeringDecisions: ['Prefer native HTML semantics before adding custom ARIA logic.'],
          status: 'planned',
        },
        {
          id: 'dv-test',
          type: 'testing',
          label: 'Interaction & A11y Test Suite',
          layer: 'ops',
          technology: ['Vitest', 'React Testing Library'],
          summary: 'Validates keyboard shortcuts, focus traps, and screen-reader labels.',
          purpose: 'Prevents regressions when refactoring component styles or props.',
          howItWorks: 'Simulates real user clicks, tabbing, and key presses in jsdom.',
          communicatesWith: ['dv-ui'],
          engineeringDecisions: ['Test behavior and accessible roles rather than internal implementation details.'],
          status: 'planned',
        },
      ],
      connections: [
        { from: 'dv-test', to: 'dv-ui', label: 'Verifies keyboard & ARIA behavior', protocol: 'Vitest' },
      ],
    },
  },
  {
    id: 'the-developer-hotline-3d',
    slug: 'the-developer-hotline-3d',
    githubUrl: 'https://github.com/kk146/the-developer-hotline',
    projectNumber: 'CASE #009',
    title: 'The Developer Hotline (3D Portfolio)',
    subtitle: 'Interactive 3D Virtual World Built with React, TypeScript, Three.js & R3F',
    shortDescription:
      'This live, deployed 3D software engineering portfolio—featuring a procedural vintage rotary telephone, interactive 3D investigation rooms, architecture blueprints on drafting tables, opt-in Web Audio synthesis, and accessible 2D fallback views.',
    fullDescription:
      'The Developer Hotline is a live production web application built to demonstrate frontend engineering, 3D graphics, modular TypeScript architecture, and web accessibility together. Every 3D environment is generated procedurally in code (no heavy external 3D scene files), paired with React Router, Framer Motion, Tailwind CSS v4, and Vercel edge deployment.',
    category: '3D Web & Software Engineering',
    roleTags: ['Frontend', 'Software Engineer', 'Cloud'],
    technologies: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Tailwind CSS', 'Vite', 'Vercel', 'Vitest'],
    projectStatus: 'live',
    featured: true,
    liveDemoUrl: 'https://the-developer-hotline.vercel.app',
    problemStatement:
      'Standard template portfolios blend together and rarely show real engineering architecture, state management, or creative problem solving.',
    proposedSolution:
      'Build a fast, accessible 3D virtual world where visitors dial a procedural rotary telephone to explore modular 3D investigation rooms backed by a single typed data layer.',
    keyFeatures: [
      { title: 'Procedural 3D Rotary Telephone', description: 'Custom beveled body, curved handset, helical cord, and interactive drag/click/keyboard dial.', status: 'implemented' },
      { title: 'Dynamic 3D Investigation Rooms', description: 'All 9 portfolio extensions render as interactive 3D evidence boards and desk dossiers from src/data/*.ts.', status: 'implemented' },
      { title: '3D Architecture Blueprint Table', description: 'Projects render their real architecture nodes and links on a 3D drafting table.', status: 'implemented' },
      { title: 'Opt-In Web Audio Foley', description: 'Synthesized dial ticks, clicks, and ringback tones gated behind user opt-in.', status: 'implemented' },
      { title: 'Accessible 2D Fallback & Text Views', description: 'Graceful non-WebGL fallback, keyboard navigation, and reduced-motion support.', status: 'implemented' },
      { title: 'Vercel Production Deployment', description: 'Live SPA hosted on Vercel edge network with clean routing rewrites.', status: 'implemented' },
    ],
    frontend: 'React 19, TypeScript (strict), Tailwind CSS v4, Three.js / React Three Fiber / Drei, Framer Motion, and React Router v7.',
    testing: '18 automated tests passing via Vitest + React Testing Library covering routing, filters, minimal project edge cases, and architecture node inspection.',
    deployment: 'Live in production on Vercel (https://the-developer-hotline.vercel.app) with SPA rewrites and lazy-loaded route/room chunks.',
    architecture: {
      overview: 'Client-side modular 3D SPA with a single typed data layer feeding both procedural 3D rooms and accessible 2D views.',
      nodes: [
        {
          id: 'hl-ui',
          type: 'frontend',
          label: 'React 19 + R3F 3D Engine',
          layer: 'client',
          technology: ['React', 'TypeScript', 'Three.js', 'React Three Fiber'],
          summary: 'Renders the procedural 3D Telephone Room, Investigation Rooms, and accessible 2D fallback.',
          purpose: 'Delivers an unforgettable interactive experience while remaining usable on standard laptops.',
          howItWorks: 'Generates procedural PBR textures and custom geometries on mount, synced with React Router URLs.',
          communicatesWith: ['hl-data', 'hl-test', 'hl-deploy'],
          engineeringDecisions: ['Lazy-load the 3D investigation room chunk and detect WebGL before mounting Canvas.'],
          status: 'implemented',
        },
        {
          id: 'hl-data',
          type: 'backend',
          label: 'Typed Data & Project Registry',
          layer: 'application',
          technology: ['TypeScript', 'src/data/*.ts', 'projectService.ts'],
          summary: 'Single source of truth for projects, skills, communities, hackathons, and certificates.',
          purpose: 'Separates content from 3D visuals so adding a new project takes one object.',
          howItWorks: 'Pure selector helpers format case numbers, filter by role/tech/status, and populate 3D boards.',
          communicatesWith: ['hl-ui'],
          engineeringDecisions: ['Avoided an unnecessary backend to keep the portfolio fast, reliable, and free to host.'],
          status: 'implemented',
        },
        {
          id: 'hl-test',
          type: 'testing',
          label: 'Vitest + RTL Test Suite',
          layer: 'ops',
          technology: ['Vitest', 'React Testing Library'],
          summary: 'Automated verification across routes, project search, and edge-case rendering.',
          purpose: 'Catches broken navigation or rendering crashes before production deploys.',
          howItWorks: 'Stubs WebGL canvas in jsdom to verify graceful fallback behavior.',
          communicatesWith: ['hl-ui'],
          engineeringDecisions: ['Tests verify real accessible roles and headings.'],
          status: 'implemented',
        },
        {
          id: 'hl-deploy',
          type: 'deployment',
          label: 'Vercel Edge Deployment',
          layer: 'ops',
          technology: ['Vite', 'Vercel'],
          summary: 'Builds and serves the live production portfolio globally over HTTPS.',
          purpose: 'Provides a fast, public, LinkedIn-ready URL with zero cold starts.',
          howItWorks: 'TypeScript type-checks (`tsc -b`), Vite bundles code-split assets, and Vercel applies SPA rewrites.',
          communicatesWith: ['hl-ui'],
          engineeringDecisions: ['Local-only /dashboard is stripped from production via import.meta.env.DEV.'],
          status: 'implemented',
        },
      ],
      connections: [
        { from: 'hl-data', to: 'hl-ui', label: 'Typed room & case-file configs', protocol: 'TypeScript' },
        { from: 'hl-test', to: 'hl-ui', label: 'Verifies routes & fallbacks', protocol: 'Vitest' },
        { from: 'hl-deploy', to: 'hl-ui', label: 'Global edge delivery', protocol: 'HTTPS / CDN' },
      ],
    },
    startDate: 'Live in Production',
  },
];
