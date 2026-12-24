# The Developer Hotline — Software Engineering Portfolio

> **One Call. A World of Code.**  
> Interactive retro-luxury software engineering portfolio of **Kokila Mishra**.

## Overview

**The Developer Hotline** reimagines a software engineering portfolio as an interactive vintage rotary telephone switchboard paired with an expandable, data-driven **Project Investigation Room**.

### Highlights

- **Interactive Vintage Rotary Telephone Homepage:** Supports mouse drag, touchscreen drag/tap-to-dial, keyboard shortcuts (`1`–`9` with invalid-number feedback on `0` / unsupported keys), Web Audio API mechanical rotary sound effects with a mute toggle, and a conventional accessible switchboard navigation bar.
- **Expandable Project Investigation Room (Ext. 3):** All project case files (`CASE #001`, `CASE #002`, `CASE #003`, and future additions) are generated dynamically from a single typed registry (`src/data/projects.ts`)—complete with search, category filters, technology tags, status badges, and individual `/projects/:slug` case studies.
- **Interactive System Architecture Blueprints:** Each case study renders a configurable, responsive system diagram showing only the architectural layers that project actually uses, with clickable nodes inspecting purpose, tech stack, communication links, and engineering decisions.
- **Honest Presentation:** Clearly separates `Implemented`, `In Progress`, and `Planned` features without fabricating metrics, qualifications, or GitHub statistics.

## Telephone Directory

| Dial | Section | Route |
| :---: | :--- | :--- |
| **1** | About Me | `/about` |
| **2** | Technical Skills | `/skills` |
| **3** | Projects (The Investigation Room) | `/projects` |
| **4** | Experience | `/experience` |
| **5** | Education | `/education` |
| **6** | Certifications | `/certifications` |
| **7** | Resume | `/resume` |
| **8** | GitHub | `/github` |
| **9** | Contact | `/contact` |

## Tech Stack

- **React 19** + **TypeScript (Strict Mode)** + **Vite 8**
- **Tailwind CSS v4** (tokenized retro-luxury palette: cream, ivory, blush pink, dusty rose, burgundy, champagne gold)
- **Framer Motion** (spring rotary dial physics & reduced-motion-aware page transitions)
- **React Router v7** + **Lucide React**
- **Vitest** + **React Testing Library** + **oxlint**

## Local Development

```bash
npm install
npm run dev
```

### Quality Checks

```bash
npm run build   # Strict TypeScript check (tsc -b) + production Vite build
npm run lint    # oxlint static analysis
npm test        # Vitest + React Testing Library suite
```

## Documentation

- [Technical Architecture & Interview Guide](./docs/ARCHITECTURE.md)
- [How to Add a New Project](./docs/ADDING_A_PROJECT.md)
- [Git, GitHub & Vercel Deployment Guide](./docs/DEPLOYMENT.md)
