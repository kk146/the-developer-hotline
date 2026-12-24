# How to Add a New Project to The Developer Hotline

One of the core architectural goals of **The Developer Hotline** is that you **never need to edit UI components, routing, filters, search logic, or existing project pages** when you build a new software project.

Adding a new project requires **only editing one file** (`src/data/projects.ts`) and optionally dropping images into `public/projects/<slug>/`.

---

## Step 1: Add Optional Project Assets

If you have a thumbnail or screenshots:

1. Create a folder matching your new project's slug:
   ```text
   public/projects/my-new-project/
   ├── thumbnail.png
   ├── dashboard.png
   └── mobile-view.png
   ```
2. Reference them in your project object with paths starting with `/` (for example: `/projects/my-new-project/thumbnail.png`).

> If you don't have screenshots yet, simply omit `thumbnail` and `screenshots`. The case-study gallery handles missing visuals gracefully.

---

## Step 2: Add One Object to `src/data/projects.ts`

Open `src/data/projects.ts` and append a new `Project` object to the `PROJECTS` array.

### What Happens Automatically

Once you save `src/data/projects.ts`, the website automatically:
1. Generates a new case-file card in **The Project Investigation Room** (`/projects`).
2. Assigns the next case number (`CASE #004`, `CASE #005`, ...) if you omit `projectNumber`.
3. Creates the dedicated case-study URL at `/projects/<your-slug>`.
4. Adds any new `category` or `technologies` into the filter bar and search index.
5. Renders only the case-study sections and architecture nodes that actually have data.

---

## Copy-Paste Template (Minimal Entry)

Even a small, early-stage project works cleanly—only the 8 required fields are needed:

```ts
{
  id: 'my-new-project',
  slug: 'my-new-project',
  title: 'My New Project',
  shortDescription:
    'One or two clear sentences describing what this project does and who it helps.',
  category: 'Full-Stack Web App',
  technologies: ['React', 'TypeScript', 'Node.js'],
  projectStatus: 'in-development', // 'concept' | 'in-design' | 'in-development' | 'mvp-complete' | 'completed' | 'live'
  featured: false,
}
```

---

## Copy-Paste Template (Full Technical Case Study + Architecture Blueprint)

```ts
{
  id: 'expense-pulse',
  slug: 'expense-pulse',
  // Optional: omit projectNumber to auto-assign CASE #004, CASE #005, etc.
  title: 'Expense Pulse',
  subtitle: 'Personal Budget & Recurring Subscription Tracker',
  shortDescription:
    'A web application for tracking recurring subscriptions, monthly spending categories, and upcoming renewal alerts.',
  fullDescription:
    'Expanded overview explaining the motivation, scope, and current build status honestly.',
  category: 'FinTech Web App',
  technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
  projectStatus: 'in-development',
  featured: true,
  thumbnail: '/projects/expense-pulse/thumbnail.png',
  screenshots: [
    {
      src: '/projects/expense-pulse/dashboard.png',
      alt: 'Expense Pulse monthly overview screen',
      caption: 'Monthly category breakdown and upcoming renewals.',
    },
  ],
  problemStatement: 'Explain the concrete user pain point.',
  targetUsers: ['Students and young professionals tracking monthly subscriptions'],
  proposedSolution: 'Summarize the technical and UX solution.',
  keyFeatures: [
    {
      title: 'Manual Expense Entry & Categorization',
      description: 'Fast form with category tags and validation.',
      status: 'implemented', // 'implemented' | 'in-progress' | 'planned'
    },
    {
      title: 'Renewal Reminder Notifications',
      description: 'Email alerts before annual subscriptions renew.',
      status: 'planned',
    },
  ],
  frontend: 'Describe UI architecture, component patterns, and styling.',
  backend: 'Describe server structure (omit if frontend-only).',
  apiArchitecture: 'Describe REST/GraphQL endpoints (omit if frontend-only).',
  databaseDesign: 'Describe tables/relations (omit if frontend-only).',
  authentication: 'Describe auth/RBAC approach (omit if not applicable).',
  stateManagement: 'Describe local/server state separation.',
  testing: 'Describe Vitest/Playwright/unit test coverage.',
  deployment: 'Describe Vercel/cloud hosting setup.',
  engineeringChallenges: [
    {
      challenge: 'Describe a genuine technical obstacle you faced.',
      solution: 'Explain how you investigated and solved it.',
      status: 'resolved', // 'resolved' | 'investigating' | 'planned'
    },
  ],
  performance: 'Describe concrete performance considerations.',
  security: 'Describe concrete security measures.',
  lessonsLearned: ['Key engineering takeaway from building this project.'],
  futureImprovements: ['Honest next milestone on the roadmap.'],
  architecture: {
    overview: 'One-sentence summary of how the system pieces fit together.',
    nodes: [
      {
        id: 'ep-frontend',
        type: 'frontend', // 'frontend' | 'backend' | 'api-layer' | 'database' | 'authentication' | 'external-services' | 'testing' | 'deployment'
        label: 'Web Dashboard',
        layer: 'client', // 'client' | 'edge' | 'application' | 'data' | 'ops'
        technology: ['React', 'TypeScript'],
        summary: 'Short one-line role description.',
        purpose: 'Why this component exists in the architecture.',
        howItWorks: 'How it processes user interactions and data.',
        communicatesWith: ['ep-api'],
        engineeringDecisions: ['Key trade-off or design choice you made.'],
        status: 'implemented',
      },
    ],
    connections: [
      // { from: 'ep-frontend', to: 'ep-api', label: 'CRUD requests', protocol: 'HTTPS / JSON' }
    ],
  },
  githubUrl: 'https://github.com/your-username/expense-pulse',
  liveDemoUrl: 'https://expense-pulse.vercel.app',
  startDate: 'Jan 2027',
  completionDate: 'In Progress',
}
```

---

## Step 3: Verify Locally Before Deploying

Run these three commands in your terminal:

```bash
npm run build
npm run lint
npm test
```

TypeScript will immediately tell you if a required field is missing or if a status string has a typo.

---

## Future Upgrade Path: Admin Dashboard / Headless CMS

All UI components read projects through `src/utils/projectService.ts` rather than importing raw arrays directly. If you later want to edit projects via a custom admin dashboard or CMS (such as Supabase or Sanity), you only need to swap the data loader in `projectService.ts`—the archive, filters, search, case study renderer, and architecture blueprint stay unchanged.
