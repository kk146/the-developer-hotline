# Technical Architecture & Engineering Guide — The Developer Hotline

This document explains how **The Developer Hotline** is architected and the reasoning behind every major technical decision, so you can maintain the codebase confidently and discuss it clearly in software engineering interviews.

---

## 1. High-Level Architecture

The portfolio uses a **frontend-first, data-driven Single Page Application (SPA)** architecture built with **React 19, TypeScript (Strict Mode), Vite 8, Tailwind CSS v4, Framer Motion, and React Router v7**.

### Why Frontend-First (No Backend Yet)?
- **Right-sized complexity:** A portfolio is read-heavy, public content authored by one person. Introducing a backend server and database right now would add hosting overhead, cold starts, and maintenance burden without improving visitor experience.
- **Upgradeable seam:** All project queries go through `src/utils/projectService.ts`. If an admin dashboard or database is ever needed later, replacing static imports with async API calls is isolated to one module.

---

## 2. Folder Structure & Separation of Concerns

```text
src/
├── architecture/       # Interactive system blueprint canvas & node detail inspector
├── components/
│   ├── layout/         # AppShell, SwitchboardNav, SectionHeader, PageTransition
│   └── ui/             # Reusable retro-luxury design primitives (EditorialCard, Badge, Button)
├── context/            # React Context for global hotline Web Audio state
├── data/               # Central editable TypeScript content modules (projects, about, skills, etc.)
├── hooks/              # Custom hooks (useRotaryDial, useProjectFilters, useHotlineAudio, useDocumentTitle)
├── pages/              # Thin route-level page wrappers mapped in App.tsx
├── project-archive/    # Expandable Project Investigation Room & Case Study components
├── sections/           # Dedicated presentation components for extensions 1, 2, 4–9
├── styles/             # Tailwind v4 @theme tokens, typography, and archival surfaces
├── telephone/          # Interactive rotary dial, mechanical number display & directory card
├── test/               # Vitest + React Testing Library automated test suites
├── types/              # Strict TypeScript domain contracts (project, architecture, portfolio, telephone)
└── utils/              # Pure logic helpers (projectService, dialGeometry, cn)
```

**Interview talking point:** Separating `data/` (content), `types/` (contracts), `utils/` (pure business logic), `hooks/` (stateful behavior), and feature UI folders (`telephone/`, `project-archive/`, `architecture/`) keeps components small, testable, and easy to evolve.

---

## 3. Routing Architecture (`src/App.tsx`)

- Uses `BrowserRouter` + `Routes` from `react-router-dom`.
- **Static extension routes** map directly to digits `1`–`9` defined in `src/data/directory.ts`:
  - `/` — Interactive Rotary Telephone Homepage
  - `/about` (Ext. 1), `/skills` (Ext. 2), `/projects` (Ext. 3), `/experience` (Ext. 4), `/education` (Ext. 5), `/certifications` (Ext. 6), `/resume` (Ext. 7), `/github` (Ext. 8), `/contact` (Ext. 9)
- **Dynamic case study route:** `/projects/:slug` resolves any project dynamically via `getProjectBySlug(slug)` and falls back gracefully if an unknown slug is entered.
- **Route-level code splitting:** All secondary pages are lazy-loaded via `React.lazy()` + `<Suspense>` so the initial homepage bundle stays lean while secondary sections load on demand.
- **Fallback 404 route:** `*` renders `NotFoundPage` ("That Extension Is Disconnected").
- **Production SPA routing:** `vercel.json` rewrites all paths to `/index.html` so direct links or browser refreshes on `/projects/dsa-visualizer` never return a 404 from static hosting.

---

## 4. State Management Strategy

Instead of pulling in heavy global state libraries like Redux, state is scoped intentionally to where it belongs:

| State | Mechanism | Why |
| :--- | :--- | :--- |
| **Rotary Dial Mechanics** | `useRotaryDial` custom hook (`useState` + `useRef` timers/drag state) | Encapsulates pointer drag math, tap-to-dial timers, and keyboard listeners cleanly inside the homepage feature. |
| **Project Search & Filters** | `useProjectFilters` custom hook + `useMemo` | Pure derived filtering over `getAllProjects()` with zero redundant state. |
| **Active Case Study** | URL parameter (`:slug` via `useParams`) | Makes every case study bookmarkable, shareable, and browser-history friendly. |
| **Audio Mute Preference** | React Context (`HotlineAudioProvider`) + `localStorage` | Shared across both the top `SwitchboardNav` and the telephone `NumberDisplay` without prop drilling. |
| **Selected Blueprint Node** | Local `useState` in `ProjectArchitecture` | Only relevant inside the active architecture diagram. |

---

## 5. TypeScript Strictness & Data Contracts

`tsconfig.app.json` enforces `"strict": true`, `"verbatimModuleSyntax": true`, `"erasableSyntaxOnly": true`, `"noUnusedLocals": true`, and `"noUnusedParameters": true`.

- **Union types over `enum`:** TypeScript 6's `erasableSyntaxOnly` favors string-literal unions (e.g., `ProjectStatusType`, `ArchitectureNodeType`, `ImplementationStage`) which compile cleanly with zero runtime boilerplate.
- **Optional fields for honest progression:** Most technical fields on `Project` are optional (`?`). `ProjectCaseStudy` renders each section conditionally and generates its Table of Contents dynamically from populated sections only.
- **Explicit feature status (`implemented` | `in-progress` | `planned`):** Prevents misrepresenting planned roadmap features as finished work.

---

## 6. Interactive Rotary Telephone Engineering (`src/telephone/`)

1. **Pure Polar Geometry (`src/utils/dialGeometry.ts`):**
   - Places all 10 finger holes (`1`–`9`, `0`) mathematically along a circular ring using `polarToCartesian`.
   - Computes exact clockwise travel distance (`travelDeg`) from each digit's resting angle to the brass finger stop at `126°`.
2. **Three Input Modalities (`src/hooks/useRotaryDial.ts`):**
   - **Pointer Drag (Mouse & Touch):** Uses Pointer Events + `touch-action: none` on the dial wheel so dragging works on touchscreens without scrolling the page.
   - **Tap / Click-to-Dial:** Tapping any hole winds clockwise smoothly and springs back—ideal on mobile or trackpads.
   - **Keyboard Dialing:** Global `keydown` listener maps keys `1`–`9` to extensions and `0` / `*` / `#` to polite operator invalid-number feedback.
3. **Zero-Dependency Web Audio Synthesizer (`src/context/HotlineAudioProvider.tsx`):**
   - Synthesizes mechanical rotary clicks, spring-return ticks, classic dual-frequency ringback (`440 Hz + 480 Hz`), and tri-tone invalid feedback using the browser's built-in `AudioContext`—zero `.mp3` downloads, lazy-initialized on user gesture to respect browser autoplay policies, and fully muteable.

---

## 7. Interactive Architecture Blueprint (`src/architecture/`)

- **Declarative & per-project:** Each project declares only the nodes it actually uses (e.g., `DSA Visualizer` omits Backend, API Layer, Database, and Authentication).
- **Dynamic SVG Connections:** `ArchitectureCanvas` measures live card positions via refs + `ResizeObserver` and draws curved SVG paths with directional arrowheads, highlighting edges connected to the active node.
- **Mobile Adaptation:** On narrow screens, layers stack vertically with clear directional cues while `NodeDetailPanel` sits cleanly beneath so nothing ever overlaps or shrinks into unreadable text.

---

## 8. Animations, Accessibility & Responsive Design

- **Framer Motion + Reduced Motion:** Spring physics (`stiffness: 140, damping: 18`) give the rotary dial tactile weight, while `useReducedMotion()` respects OS accessibility settings automatically.
- **Accessibility (WCAG-conscious):**
  - Skip-to-main-content link, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`).
  - Conventional `SwitchboardNav` + clickable `DirectoryCard` ensure visitors are never forced to drag the rotary wheel.
  - `aria-live` regions announce dialing, connecting, and invalid extension feedback to screen readers.
  - High-contrast ink (`#261419`) and burgundy (`#4A101E`) on warm ivory (`#FBF7F0`).
- **Responsive Layouts:** Mobile-first Tailwind grid breakpoints (`sm`, `md`, `lg`, `xl`) adapt the homepage telephone + directory, archive cards, case study TOC, and architecture blueprint cleanly across phones, tablets, laptops, and desktops.

---

## 9. Automated Testing (`src/test/`)

Run tests anytime with `npm test`:
- `src/test/projectService.test.ts` — Verifies case-number auto-assignment (`CASE #004`), dynamic category/technology extraction, and multi-criteria filtering.
- `src/test/app.test.tsx` — Verifies homepage rendering, invalid-key feedback, Project Investigation Room search/filtering, DSA Visualizer blueprint node interaction & omitted backend layers, minimal missing-field resilience, all 9 extension routes, and the 404 fallback.
