import { lazy, Suspense, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { HomePage } from '@/pages/HomePage';
import { RoomRoute } from '@/world/RoomRoute';

const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const SkillsPage = lazy(() =>
  import('@/pages/SkillsPage').then((m) => ({ default: m.SkillsPage })),
);
const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
);
const ProjectDetailPage = lazy(() =>
  import('@/pages/ProjectDetailPage').then((m) => ({
    default: m.ProjectDetailPage,
  })),
);
const ExperiencePage = lazy(() =>
  import('@/pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage })),
);
const EducationPage = lazy(() =>
  import('@/pages/EducationPage').then((m) => ({ default: m.EducationPage })),
);
const CertificationsPage = lazy(() =>
  import('@/pages/CertificationsPage').then((m) => ({
    default: m.CertificationsPage,
  })),
);
const ResumePage = lazy(() =>
  import('@/pages/ResumePage').then((m) => ({ default: m.ResumePage })),
);
const GitHubPage = lazy(() =>
  import('@/pages/GitHubPage').then((m) => ({ default: m.GitHubPage })),
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const IS_DASHBOARD_APP = import.meta.env.VITE_DASHBOARD_APP === 'true';
const ENABLE_DASHBOARD = import.meta.env.DEV || IS_DASHBOARD_APP;

const DashboardPage = ENABLE_DASHBOARD
  ? lazy(() =>
      import('@/pages/DashboardPage').then((m) => ({ default: m.DashboardPage })),
    )
  : null;
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-center"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-burgundy" />
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-subtle">
        Connecting Extension...
      </p>
    </div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <AppShell>
      <ScrollToTopOnRouteChange />
      <Suspense fallback={<RouteFallback />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={IS_DASHBOARD_APP && DashboardPage ? <DashboardPage /> : <HomePage />}
            />
            <Route path="/about" element={<RoomRoute roomId="about"><AboutPage /></RoomRoute>} />
            <Route path="/skills" element={<RoomRoute roomId="skills"><SkillsPage /></RoomRoute>} />
            <Route path="/projects" element={<RoomRoute roomId="projects"><ProjectsPage /></RoomRoute>} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/experience" element={<RoomRoute roomId="experience"><ExperiencePage /></RoomRoute>} />
            <Route path="/education" element={<RoomRoute roomId="education"><EducationPage /></RoomRoute>} />
            <Route path="/certifications" element={<RoomRoute roomId="certifications"><CertificationsPage /></RoomRoute>} />
            <Route path="/resume" element={<RoomRoute roomId="resume"><ResumePage /></RoomRoute>} />
            <Route path="/github" element={<RoomRoute roomId="github"><GitHubPage /></RoomRoute>} />
            <Route path="/contact" element={<RoomRoute roomId="contact"><ContactPage /></RoomRoute>} />
            {ENABLE_DASHBOARD && DashboardPage && (
              <Route path="/dashboard" element={<DashboardPage />} />
            )}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </AppShell>
  );
}
