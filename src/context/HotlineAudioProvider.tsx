import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  HotlineAudioContext,
  type HotlineAudioContextValue,
} from './hotlineAudioContext';

const STORAGE_KEY = 'hotline-audio-muted-v2';

/** Sound is opt-in: muted unless the visitor has explicitly turned it on. */
function getInitialMuted(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'false';
  } catch {
    return true;
  }
}

export function HotlineAudioProvider({ children }: { children: ReactNode }) {
  const [isMuted, setIsMutedState] = useState<boolean>(getInitialMuted);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(isMuted));
    } catch {
      // Ignore storage write errors in restricted browsing modes
    }
  }, [isMuted]);

  const getAudioContext = useCallback((): AudioContext | null => {
    if (isMuted || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!audioCtxRef.current) {
      try {
        audioCtxRef.current = new AudioCtx();
      } catch {
        return null;
      }
    }

    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, [isMuted]);

  const playClick = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.032);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }, [getAudioContext]);

  const playRotaryTicks = useCallback(
    (count: number) => {
      const ctx = getAudioContext();
      if (!ctx) return;

      const ticks = Math.max(1, Math.min(count, 10));
      const baseTime = ctx.currentTime;

      for (let i = 0; i < ticks; i += 1) {
        const t = baseTime + i * 0.058;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(640 + (i % 2) * 80, t);
        osc.frequency.exponentialRampToValueAtTime(180, t + 0.025);

        gain.gain.setValueAtTime(0.045, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.03);
      }
    },
    [getAudioContext],
  );

  const playRingback = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [440, 480];
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.04, now + 0.04);
    masterGain.gain.setValueAtTime(0.04, now + 0.42);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
    masterGain.connect(ctx.destination);

    freqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.55);
    });
  }, [getAudioContext]);

  const playInvalidTone = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const tones = [913.8, 1370.6, 1776.7];
    tones.forEach((freq, idx) => {
      const t = now + idx * 0.13;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.04, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    });
  }, [getAudioContext]);

  const toggleMute = useCallback(() => {
    setIsMutedState((prev) => !prev);
  }, []);

  const setMuted = useCallback((muted: boolean) => {
    setIsMutedState(muted);
  }, []);

  const value = useMemo<HotlineAudioContextValue>(
    () => ({
      isMuted,
      toggleMute,
      setMuted,
      playClick,
      playRotaryTicks,
      playRingback,
      playInvalidTone,
    }),
    [
      isMuted,
      toggleMute,
      setMuted,
      playClick,
      playRotaryTicks,
      playRingback,
      playInvalidTone,
    ],
  );

  return (
    <HotlineAudioContext.Provider value={value}>
      {children}
    </HotlineAudioContext.Provider>
  );
}
