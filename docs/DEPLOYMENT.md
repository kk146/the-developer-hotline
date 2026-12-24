# Git, GitHub & Vercel Deployment Guide

Follow this guide to version-control **The Developer Hotline** cleanly on GitHub and deploy it live to **Vercel** in under 10 minutes.

---

## 1. Local Pre-Deployment Verification

Before pushing code, always confirm all quality checks pass locally:

```bash
npm run build
npm run lint
npm test
```

You can preview the exact production bundle locally with:

```bash
npm run preview
```

---

## 2. Initialize Git & Push to GitHub

1. Initialize a Git repository in your project root (if not already initialized):
   ```bash
   git init
   git branch -M main
   ```
2. Stage and commit your initial portfolio build:
   ```bash
   git add .
   git commit -m "feat: build The Developer Hotline interactive portfolio"
   ```
3. Create a new public (or private) repository on GitHub (for example, `the-developer-hotline`), without adding a default README or `.gitignore`.
4. Link and push your local repository:
   ```bash
   git remote add origin https://github.com/<your-username>/the-developer-hotline.git
   git push -u origin main
   ```

### Recommended Ongoing GitHub Workflow
Whenever you add a new project or update your resume:
```bash
git checkout -b feat/add-case-004
# Edit src/data/projects.ts and add assets in public/projects/<slug>/
npm run build && npm run lint && npm test
git add .
git commit -m "feat(projects): add CASE #004 to Project Investigation Room"
git push -u origin feat/add-case-004
```
Open a Pull Request on GitHub to get an automatic Vercel Preview URL, verify it on desktop and mobile, then merge to `main`.

---

## 3. Deploy to Vercel

1. Sign in to [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New... -> Project** and import your `the-developer-hotline` repository.
3. Verify the auto-detected settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**.

### Why `vercel.json` Is Included
This project uses client-side routing (`react-router-dom`) for paths like `/projects/kdm-kokila-digital-muse` and `/about`. The included `vercel.json` rewrites every incoming route to `/index.html`, ensuring direct URLs and page refreshes work cleanly without 404 errors.

---

## 4. Pre-Launch Personalization Checklist

Before sharing your live portfolio link with recruiters, update these editable data files:

- [ ] `src/data/about.ts` — Add your personal background narrative
- [ ] `src/data/skills.ts` — Confirm every listed skill matches your honest toolkit
- [ ] `src/data/experience.ts` — Replace the editable template slot with your real history (or remove it)
- [ ] `src/data/education.ts` — Add your real academic program/institution
- [ ] `src/data/certifications.ts` — Add verified certifications and links
- [ ] `public/resume/` & `src/data/resume.ts` — Replace the placeholder PDF with your real resume
- [ ] `src/data/github.ts` — Update your real GitHub username and repository URLs
- [ ] `src/data/contact.ts` — Update your real email address and LinkedIn URL
- [ ] `src/data/projects.ts` — Update statuses, GitHub URLs, live demos, and screenshots as projects progress
