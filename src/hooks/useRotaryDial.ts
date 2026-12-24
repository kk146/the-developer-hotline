import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDirectoryEntryByDigit } from '@/data/directory';
import { useHotlineAudio } from '@/hooks/useHotlineAudio';
import type { DialStatus, DirectoryEntry } from '@/types/telephone';
import {
  clockwiseDelta,
  getHoleSpec,
  pointerAngleFromCenter,
} from '@/utils/dialGeometry';

interface UseRotaryDialResult {
  rotation: number;
  isDragging: boolean;
  dialStatus: DialStatus;
  activeDigit: number | null;
  connectingEntry: DirectoryEntry | null;
  invalidMessage: string | null;
  dialDigit: (digit: number) => void;
  triggerInvalidKey: (key: string) => void;
  clearInvalid: () => void;
  startDrag: (digit: number, clientX: number, clientY: number, rect: DOMRect) => void;
  moveDrag: (clientX: number, clientY: number, rect: DOMRect) => void;
  endDrag: () => void;
  jumpNow: () => void;
}

export function useRotaryDial(): UseRotaryDialResult {
  const navigate = useNavigate();
  const { playClick, playRotaryTicks, playRingback, playInvalidTone } =
    useHotlineAudio();

  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dialStatus, setDialStatus] = useState<DialStatus>('idle');
  const [activeDigit, setActiveDigit] = useState<number | null>(null);
  const [connectingEntry, setConnectingEntry] = useState<DirectoryEntry | null>(
    null,
  );
  const [invalidMessage, setInvalidMessage] = useState<string | null>(null);

  const timersRef = useRef<number[]>([]);
  const dragRef = useRef<{
    digit: number;
    startAngle: number;
    maxTravel: number;
    currentRotation: number;
    moved: boolean;
  } | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  const clearInvalid = useCallback(() => {
    setInvalidMessage(null);
    setDialStatus((prev) => (prev === 'invalid' ? 'idle' : prev));
  }, []);

  const triggerInvalid = useCallback(
    (label: string) => {
      clearTimers();
      playInvalidTone();
      setActiveDigit(null);
      setConnectingEntry(null);
      setRotation(0);
      setDialStatus('invalid');
      setInvalidMessage(
        `Operator: Extension "${label}" is unassigned. Please dial any number from 1 to 9.`,
      );
      schedule(() => {
        setDialStatus((prev) => (prev === 'invalid' ? 'idle' : prev));
      }, 3600);
    },
    [clearTimers, playInvalidTone, schedule],
  );

  const completeDialForDigit = useCallback(
    (digit: number) => {
      const entry = getDirectoryEntryByDigit(digit);
      const tickCount = digit === 0 ? 10 : digit;
      playRotaryTicks(tickCount);
      setRotation(0);

      if (!entry) {
        schedule(() => {
          triggerInvalid(String(digit));
        }, 320);
        return;
      }

      setConnectingEntry(entry);
      setDialStatus('connecting');
      schedule(() => {
        playRingback();
      }, 180);

      schedule(() => {
        navigate(entry.route);
      }, 900);
    },
    [navigate, playRingback, playRotaryTicks, schedule, triggerInvalid],
  );

  const dialDigit = useCallback(
    (digit: number) => {
      if (dialStatus === 'connecting') return;
      const hole = getHoleSpec(digit);
      if (!hole) {
        triggerInvalid(String(digit));
        return;
      }

      clearTimers();
      setInvalidMessage(null);
      setActiveDigit(digit);
      setDialStatus('dialing');
      playClick();
      setRotation(hole.travelDeg);

      const windDuration = Math.min(460, 220 + hole.travelDeg * 0.7);
      schedule(() => {
        completeDialForDigit(digit);
      }, windDuration);
    },
    [clearTimers, completeDialForDigit, dialStatus, playClick, schedule, triggerInvalid],
  );

  const startDrag = useCallback(
    (digit: number, clientX: number, clientY: number, rect: DOMRect) => {
      if (dialStatus === 'connecting') return;
      const hole = getHoleSpec(digit);
      if (!hole) return;

      clearTimers();
      setInvalidMessage(null);
      setActiveDigit(digit);
      setDialStatus('dialing');
      setIsDragging(true);
      playClick();

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const startAngle = pointerAngleFromCenter(cx, cy, clientX, clientY);

      dragRef.current = {
        digit,
        startAngle,
        maxTravel: hole.travelDeg,
        currentRotation: 0,
        moved: false,
      };
    },
    [clearTimers, dialStatus, playClick],
  );

  const moveDrag = useCallback(
    (clientX: number, clientY: number, rect: DOMRect) => {
      const state = dragRef.current;
      if (!state) return;

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const currentAngle = pointerAngleFromCenter(cx, cy, clientX, clientY);
      const rawDelta = clockwiseDelta(state.startAngle, currentAngle);

      // Ignore slight counter-clockwise jitter (> 300 deg wrap)
      const clamped =
        rawDelta > 300 ? 0 : Math.min(rawDelta, state.maxTravel);

      if (clamped > 6) {
        state.moved = true;
      }
      state.currentRotation = clamped;
      setRotation(clamped);
    },
    [],
  );

  const endDrag = useCallback(() => {
    const state = dragRef.current;
    if (!state) return;
    dragRef.current = null;
    setIsDragging(false);

    // If user simply tapped/clicked a finger hole without dragging far, auto-dial smoothly!
    if (!state.moved || state.currentRotation < 14) {
      dialDigit(state.digit);
      return;
    }

    // If dragged at least 48% of the way to the brass finger stop, complete the call
    if (state.currentRotation >= state.maxTravel * 0.48) {
      completeDialForDigit(state.digit);
    } else {
      // Released too early: spring back to rest cleanly
      playClick();
      setRotation(0);
      setActiveDigit(null);
      setDialStatus('idle');
    }
  }, [completeDialForDigit, dialDigit, playClick]);

  const jumpNow = useCallback(() => {
    if (!connectingEntry) return;
    clearTimers();
    navigate(connectingEntry.route);
  }, [clearTimers, connectingEntry, navigate]);

  // Keyboard support on the homepage: keys 1–9 dial, 0 or invalid digits show operator feedback
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (/^[1-9]$/.test(event.key)) {
        event.preventDefault();
        dialDigit(Number(event.key));
      } else if (event.key === '0' || event.key === '*' || event.key === '#') {
        event.preventDefault();
        if (event.key === '0') {
          dialDigit(0);
        } else {
          triggerInvalid(event.key);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dialDigit, triggerInvalid]);

  return {
    rotation,
    isDragging,
    dialStatus,
    activeDigit,
    connectingEntry,
    invalidMessage,
    dialDigit,
    triggerInvalidKey: triggerInvalid,
    clearInvalid,
    startDrag,
    moveDrag,
    endDrag,
    jumpNow,
  };
}
