import type { AboutData } from '@/types/portfolio';

/**
 * Editable About Me profile data.
 * Reflects both frontend and backend software engineering alongside cloud,
 * digital marketing roots, communities, and hackathons—no fabricated metrics
 * or unverified titles.
 */
export const ABOUT_DATA: AboutData = {
  ownerName: 'Kokila Mishra',
  headline:
    'Full-Stack Software Engineer in Transition — Frontend, Backend, Cloud & Product-Minded SaaS',
  introduction:
    'I am Kokila Mishra, a software engineer in transition building end-to-end web applications across both frontend and backend. With a background in digital marketing and active participation in developer communities, I work with React, TypeScript, and interactive 3D web experiences (Three.js / React Three Fiber) on the frontend while developing backend architecture with Node.js, REST APIs, relational databases (PostgreSQL), authentication, and cloud deployment. The Developer Hotline is my living portfolio—designed to reflect both user-facing craft and system-level thinking.',
  background:
    'My path into software engineering grew out of digital marketing, creator workflows, and community learning. Working with marketing tools and campaigns taught me how teams organize data, manage content at scale, and collaborate across workflows. That product-first perspective now guides how I design both interfaces and the backend data models behind them—across concepts like KDM (Kokila Digital Muse) and AI Creator OS.',
  learningJourney:
    'I am building my full-stack foundation deliberately—moving beyond tutorials to practice modular architectures, strict TypeScript data models, RESTful API design, relational schema modeling, authentication and role-based access concepts, cloud deployment workflows, and computer science fundamentals. Alongside hands-on building, I stay active in Google Developer Groups (GDG), the Salesforce Trailblazer Community, virtual tech events, and build sprints like the IIT Bombay BharatGen Hackathon.',
  technicalInterests: [
    'Full-Stack SaaS Architecture (Frontend & Backend)',
    'Frontend Engineering (React, TypeScript, Tailwind CSS & Interactive 3D Web)',
    'Backend Systems & API Design (Node.js, REST APIs, Auth & RBAC)',
    'Databases & Data Modeling (Relational Schemas & PostgreSQL)',
    'Cloud Computing & Deployment Workflows (Vercel, Managed Services & DevOps)',
    'Data Structures, Algorithms & Practical AI Tooling',
  ],
  careerGoals:
    'Seeking full-stack, frontend, or backend software engineering opportunities, internships, and collaborative builds where I can contribute across the entire stack, learn from strong engineering mentors, deepen my backend systems and cloud expertise, and ship reliable software.',
  problemSolvingApproach: [
    {
      step: '01',
      title: 'Clarify the Real Problem',
      description:
        'Start with who is affected and what friction exists before writing code—separating core requirements from premature complexity.',
    },
    {
      step: '02',
      title: 'Model Data, APIs & Boundaries First',
      description:
        'Design clean TypeScript interfaces, API contracts, and relational data boundaries so frontend and backend features can grow without rewriting the foundation.',
    },
    {
      step: '03',
      title: 'Build Incrementally & Honestly',
      description:
        'Deliver working vertical slices across UI and backend logic, test edge cases, and keep planned roadmap ideas clearly separated from shipped functionality.',
    },
    {
      step: '04',
      title: 'Refine Usability & Explain Decisions',
      description:
        'Prioritize responsive layouts, keyboard accessibility, and clear documentation so every technical decision is easy to maintain and discuss.',
    },
  ],
  availabilityNote:
    'Open to full-stack, frontend, and backend software engineering roles, internships, and collaborative projects.',
};
