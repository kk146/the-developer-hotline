export interface DirectoryEntry {
  digit: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  label: string;
  shortLabel: string;
  route: string;
  department: string;
  tagline: string;
}

export type DialStatus = 'idle' | 'dialing' | 'connecting' | 'invalid';
