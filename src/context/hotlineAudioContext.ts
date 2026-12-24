import { createContext } from 'react';

export interface HotlineAudioContextValue {
  isMuted: boolean;
  toggleMute: () => void;
  setMuted: (muted: boolean) => void;
  playClick: () => void;
  playRotaryTicks: (count: number) => void;
  playRingback: () => void;
  playInvalidTone: () => void;
}

export const HotlineAudioContext =
  createContext<HotlineAudioContextValue | null>(null);
