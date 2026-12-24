import type { ContactData } from '@/types/portfolio';

/**
 * Editable Contact Directory.
 * Update email, LinkedIn, GitHub, and any other professional profiles below.
 */
export const CONTACT_DATA: ContactData = {
  headline: 'Direct Line to Kokila Mishra',
  subheadline:
    'Whether you are a recruiter, engineering manager, founder, or fellow developer, I would love to connect about software engineering opportunities and technical collaborations.',
  responseNote:
    'Replace the placeholder email and profile URLs in src/data/contact.ts with your active contact details before deploying.',
  channels: [
    {
      id: 'email',
      label: 'Email',
      value: 'hello@kokilamishra.dev',
      href: 'mailto:hello@kokilamishra.dev',
      description: 'Best channel for recruiting inquiries, interviews, and collaborations.',
      isPlaceholder: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/kokila-mishra',
      href: 'https://www.linkedin.com',
      description: 'Professional updates, career transition journey, and networking.',
      isPlaceholder: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/kokila-mishra',
      href: 'https://github.com',
      description: 'Source code, repositories, and ongoing engineering builds.',
      isPlaceholder: true,
    },
  ],
};
