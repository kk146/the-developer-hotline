import type { CertificationEntry } from '@/types/portfolio';

/**
 * Editable Certifications Registry.
 * Add as many verified certificates as you earn across Digital Marketing,
 * Salesforce / Trailblazer, Virtual Events, and Software Engineering.
 *
 * Optional fields:
 * - category: e.g. 'Digital Marketing', 'Salesforce / Trailblazer', 'Virtual Events', 'Software Engineering'
 * - imageUrl: e.g. '/certificates/my-cert.jpg' (place files in public/certificates/)
 * - videoUrl: e.g. '/certificates/event-clip.mp4'
 * - verificationUrl: direct link to verify the credential online
 */
export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'cert-digital-marketing-slot',
    name: '[Editable] Digital Marketing Certifications',
    issuer: '[Add Issuing Organization — e.g., Google, HubSpot, Meta, Coursera]',
    issueDate: '[Month Year]',
    category: 'Digital Marketing',
    credentialId: '[Optional Credential ID]',
    summary:
      'Replace or duplicate this entry in src/data/certifications.ts for each of your Digital Marketing certificates. You can also attach an imageUrl for the certificate scan.',
    isEditablePlaceholder: true,
  },
  {
    id: 'cert-salesforce-trailblazer-slot',
    name: '[Editable] Salesforce / Trailblazer Certificates & Badges',
    issuer: 'Salesforce Trailblazer / Trailhead',
    issueDate: '[Month Year]',
    category: 'Salesforce / Trailblazer',
    credentialId: '[Optional Credential / Superbadge ID]',
    summary:
      'Add your earned Trailblazer certificates, event completion credentials, and Trailhead milestones here.',
    isEditablePlaceholder: true,
  },
  {
    id: 'cert-events-communities-slot',
    name: '[Editable] Virtual Events & Community Participation Certificates',
    issuer: '[e.g., GDG, Virtual Tech Summits, Community Workshops]',
    issueDate: '[Month Year]',
    category: 'Events & Communities',
    summary:
      'Duplicate this entry for every virtual event, bootcamp, workshop, or community certificate you want displayed on the 3D Credential Wall.',
    isEditablePlaceholder: true,
  },
];
