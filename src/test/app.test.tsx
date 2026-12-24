import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HotlineAudioProvider } from '@/context/HotlineAudioProvider';
import App from '@/App';
import { ProjectCaseStudy } from '@/project-archive/ProjectCaseStudy';
import type { ResolvedProject } from '@/types/project';

function renderAtRoute(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <HotlineAudioProvider>
        <App />
      </HotlineAudioProvider>
    </MemoryRouter>,
  );
}

describe('The Developer Hotline — Routes & Interactive Flows', () => {
  it('renders homepage welcome copy, rotary dial buttons 1-9, and directory', () => {
    renderAtRoute('/');
    expect(
      screen.getByRole('heading', { name: /Welcome to The Developer Hotline\./i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Dial a number to explore my professional journey\./i),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('button', { name: /Dial 3 for Projects/i }).length,
    ).toBeGreaterThanOrEqual(1);
  });

  it('shows polite operator invalid-number feedback when pressing an invalid key on homepage', () => {
    renderAtRoute('/');
    fireEvent.keyDown(window, { key: '#' });
    expect(screen.getByRole('alert')).toHaveTextContent(/unassigned/i);
  });

  it('renders the Project Investigation Room and filters projects interactively', async () => {
    renderAtRoute('/projects');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /The Project Investigation Room/i },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/KDM: Kokila Digital Muse/i)).toBeInTheDocument();
    expect(screen.getByText(/AI Creator OS/i)).toBeInTheDocument();
    expect(screen.getByText(/DSA Visualizer/i)).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/Search case files/i);
    fireEvent.change(searchInput, { target: { value: 'Affiliate' } });

    expect(screen.getByText(/AI Creator OS/i)).toBeInTheDocument();
    expect(screen.queryByText(/DSA Visualizer/i)).not.toBeInTheDocument();
  });

  it('renders DSA Visualizer case study with interactive blueprint omitting unused backend/db nodes', async () => {
    renderAtRoute('/projects/dsa-visualizer');

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /DSA Visualizer/i },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();

    // Only configured nodes appear (Frontend, Testing, Deployment)
    expect(
      screen.getByRole('button', { name: /Interactive Visualizer UI/i }),
    ).toBeInTheDocument();
    const testingNodeBtns = screen.getAllByRole('button', {
      name: /Algorithm Verification Suite/i,
    });
    expect(testingNodeBtns.length).toBeGreaterThanOrEqual(1);

    // Unused layers are omitted cleanly
    expect(screen.queryByText(/Backend Architecture/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Database Design/i)).not.toBeInTheDocument();

    // Clicking a blueprint node updates the detail panel
    fireEvent.click(testingNodeBtns[0]);
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /Algorithm Verification Suite/i,
      }),
    ).toBeInTheDocument();
  });

  it('handles a minimal project object gracefully without crashing or rendering absent sections', () => {
    const minimalProject: ResolvedProject = {
      id: 'minimal-test',
      slug: 'minimal-test',
      projectNumber: 'CASE #099',
      title: 'Minimal Utility CLI',
      shortDescription: 'A tiny CLI demonstrating graceful missing-field handling.',
      category: 'Developer Tool',
      technologies: ['TypeScript'],
      projectStatus: 'concept',
      featured: false,
    };

    render(
      <MemoryRouter>
        <ProjectCaseStudy project={minimalProject} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /Minimal Utility CLI/i }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Problem Statement/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Architecture Diagram/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Backend Architecture/i)).not.toBeInTheDocument();
  });

  it.each([
    ['/about', /About Kokila Mishra/i],
    ['/skills', /Technical Skills/i],
    ['/experience', /Professional Experience/i],
    ['/education', /Education & Study/i],
    ['/certifications', /Certifications/i],
    ['/resume', /Resume/i],
    ['/github', /GitHub & Repositories/i],
    ['/contact', /Contact/i],
  ])('renders extension route %s correctly', async (route, expectedHeading) => {
    renderAtRoute(route);
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: expectedHeading },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();
  });

  it('renders graceful 404 page on unknown routes', async () => {
    renderAtRoute('/non-existent-extension');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /That Extension Is Disconnected/i },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();
  });
});
