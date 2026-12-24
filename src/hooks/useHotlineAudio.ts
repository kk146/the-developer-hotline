import { useContext } from 'react';
import {
  HotlineAudioContext,
  type HotlineAudioContextValue,
} from '@/context/hotlineAudioContext';

export function useHotlineAudio(): HotlineAudioContextValue {
  const ctx = useContext(HotlineAudioContext);
  if (!ctx) {
    return {
      isMuted: true,
      toggleMute: () => {},
      setMuted: () => {},
      playClick: () => {},
      playRotaryTicks: () => {},
      playRingback: () => {},
      playInvalidTone: () => {},
    };
  }
  return ctx;
}
