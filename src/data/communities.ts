import type { CommunityEntry, GoodieEntry, HackathonEntry } from '@/types/portfolio';

/**
 * Editable Communities & Event Goodies Registry.
 * Add as many communities, virtual events, and event goodies/swag items as you like.
 * Place photos or short videos in public/goodies/ or public/communities/ and reference
 * them via imageUrl / videoUrl (e.g., '/goodies/gdg-swag.jpg').
 */
export const COMMUNITIES: CommunityEntry[] = [
  {
    id: 'gdg-community',
    name: 'GDG — Google Developer Groups',
    role: 'Community Member',
    category: 'Developer Community',
    summary:
      'Active member of the Google Developer Groups (GDG) community—engaging with developer sessions, tech talks, workshops, and peer learning events.',
    highlights: [
      'Developer meetups, community workshops, and technical sessions',
      '[Editable] Add your local GDG chapter name, events attended, or profile link',
    ],
    isEditablePlaceholder: false,
  },
  {
    id: 'salesforce-trailblazer',
    name: 'Salesforce Trailblazer Community',
    role: 'Trailblazer Member',
    category: 'Cloud & CRM Ecosystem',
    summary:
      'Participant in the Salesforce Trailblazer community—learning through Trailhead modules, community challenges, and virtual ecosystem events.',
    highlights: [
      'Trailhead learning paths, badges, and community events',
      '[Editable] Add your Trailblazer.me profile link and favorite tracks',
    ],
    isEditablePlaceholder: false,
  },
  {
    id: 'virtual-events-communities',
    name: 'Virtual Tech & Marketing Communities',
    role: 'Event Participant & Learner',
    category: 'Virtual Events',
    summary:
      'Regular participant across virtual developer events, digital marketing webinars, and online learning communities.',
    highlights: [
      '[Editable] Add specific community names, hackathons, or virtual summits you joined',
    ],
    isEditablePlaceholder: true,
  },
];

export const EVENT_GOODIES: GoodieEntry[] = [
  {
    id: 'goodie-community-swag-1',
    title: 'Community & Event Goodies Collection',
    eventOrCommunity: 'GDG, Salesforce Trailblazer & Virtual Events',
    receivedDate: '[Editable Date / Year]',
    description:
      'Dedicated showcase for stickers, tees, badges, notebooks, and swag earned by participating in developer communities and virtual events. Add a photo in public/goodies/ and set imageUrl here to display it on the 3D wall.',
    isEditablePlaceholder: true,
  },
];

export const HACKATHONS: HackathonEntry[] = [
  {
    id: 'hackathon-iit-bombay-bharatgen',
    name: 'IIT Bombay — BharatGen Hackathon',
    organizer: 'IIT Bombay / BharatGen',
    date: '[Editable Date / Year]',
    role: 'Participant & Builder',
    projectBuilt: '[Editable] Project or Solution Built',
    summary:
      'Participated in the IIT Bombay BharatGen Hackathon—collaborating under hackathon timelines to design and build practical technology solutions. Edit in /dashboard or src/data/communities.ts to add your exact project details, certificate scan, photos, or demo video.',
    highlights: [
      'IIT Bombay / BharatGen Hackathon participation',
      '[Editable] Add your problem statement, tech stack, or key takeaways',
    ],
    isEditablePlaceholder: false,
  },
];
