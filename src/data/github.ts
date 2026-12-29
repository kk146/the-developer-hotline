import type { GitHubData } from '@/types/portfolio';

/**
 * Connected GitHub Profile & Repository Links (kk146).
 * Zero contribution metrics, stars, or commit statistics are fabricated.
 */
export const GITHUB_DATA: GitHubData = {
  username: 'kk146',
  profileUrl: 'https://github.com/kk146',
  bioNote:
    'Public repositories on github.com/kk146 covering 3D frontend engineering, backend APIs, cloud reliability patterns, and developer tooling.',
  isPlaceholder: false,
  repositories: [
    {
      name: 'the-developer-hotline',
      description:
        'Live 3D software engineering portfolio built with React 19, TypeScript, Three.js / React Three Fiber, Tailwind CSS v4, and Vitest.',
      url: 'https://github.com/kk146/the-developer-hotline',
      status: 'active',
      topics: ['react', 'typescript', 'threejs', 'tailwindcss'],
    },
    {
      name: 'ai-creator-os',
      description:
        'Creator OS foundation: AI tools registry, affiliate earnings aggregator, content planner, and brand sponsorship CRM.',
      url: 'https://github.com/kk146/ai-creator-os',
      status: 'active',
      topics: ['nodejs', 'creator-tools', 'saas'],
    },
    {
      name: 'dsa-visualizer',
      description:
        'Step-by-step data structures & algorithms engine with immutable execution frames and an interactive HTML visualizer.',
      url: 'https://github.com/kk146/dsa-visualizer',
      status: 'active',
      topics: ['algorithms', 'data-structures', 'javascript'],
    },
    {
      name: 'authguard-rbac-api',
      description:
        'Node.js RBAC & session API with salted scrypt password hashing, token rotation, rate limiting, and SQL schema.',
      url: 'https://github.com/kk146/authguard-rbac-api',
      status: 'active',
      topics: ['backend', 'security', 'rbac', 'nodejs'],
    },
    {
      name: 'hookrelay-webhook-engine',
      description:
        'Webhook delivery engine with HMAC-SHA256 signing, idempotency keys, exponential backoff retries, and dead-letter replay.',
      url: 'https://github.com/kk146/hookrelay-webhook-engine',
      status: 'active',
      topics: ['backend', 'webhooks', 'cloud', 'reliability'],
    },
    {
      name: 'cloudpulse-health-monitor',
      description:
        'Cloud deployment reliability monitor with probe runner, alert thresholds, and environment key-parity diff checker.',
      url: 'https://github.com/kk146/cloudpulse-health-monitor',
      status: 'active',
      topics: ['cloud', 'monitoring', 'devops'],
    },
    {
      name: 'flowdeck-serverless-pipeline',
      description:
        'Event-driven serverless task pipeline with signed upload URLs, step runner, and structured JSON correlation logs.',
      url: 'https://github.com/kk146/flowdeck-serverless-pipeline',
      status: 'active',
      topics: ['cloud', 'serverless', 'pipelines'],
    },
    {
      name: 'designvault-ui-kit',
      description:
        'Accessible semantic CSS design tokens and keyboard/ARIA helper primitives with automated unit tests.',
      url: 'https://github.com/kk146/designvault-ui-kit',
      status: 'active',
      topics: ['frontend', 'accessibility', 'design-tokens'],
    },
  ],
};
