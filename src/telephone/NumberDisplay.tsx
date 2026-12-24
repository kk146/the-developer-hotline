import { Radio, Volume2, VolumeX } from 'lucide-react';
import { getDirectoryEntryByDigit } from '@/data/directory';
import { useHotlineAudio } from '@/hooks/useHotlineAudio';
import type { DialStatus, DirectoryEntry } from '@/types/telephone';
import { cn } from '@/utils/cn';

interface NumberDisplayProps {
  activeDigit: number | null;
  dialStatus: DialStatus;
  connectingEntry: DirectoryEntry | null;
}

export function NumberDisplay({
  activeDigit,
  dialStatus,
  connectingEntry,
}: NumberDisplayProps) {
  const { isMuted, toggleMute } = useHotlineAudio();
  const previewEntry =
    connectingEntry ??
    (activeDigit !== null ? getDirectoryEntryByDigit(activeDigit) : undefined);

  const statusLabel =
    dialStatus === 'connecting'
      ? 'Connecting Line...'
      : dialStatus === 'dialing'
        ? 'Dialing Extension...'
        : dialStatus === 'invalid'
          ? 'Unassigned Extension'
          : 'Line Ready • Dial 1–9';

  return (
    <div
      className="rounded-3xl border border-pink-gloss/55 bg-white/85 px-4 py-3.5 shadow-[var(--shadow-card)] backdrop-blur-md"
      aria-live="polite"
    >
      <div className="flex items-center justify-between gap-2 border-b border-pink-gloss/30 pb-2">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'h-2 w-2 rounded-full',
              dialStatus === 'connecting' && 'animate-ping bg-rose-accent',
              dialStatus === 'dialing' && 'bg-pink-gloss',
              dialStatus === 'invalid' && 'bg-rose-500',
              dialStatus === 'idle' && 'bg-emerald-500',
            )}
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ink-subtle">
            {statusLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={isMuted}
          aria-label={isMuted ? 'Unmute rotary sound effects' : 'Mute rotary sound effects'}
          className="inline-flex items-center gap-1 rounded-full border border-pink-gloss/50 bg-blush-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-burgundy-deep transition-colors hover:bg-blush/70 cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="h-3 w-3 text-ink-subtle" aria-hidden="true" />
          ) : (
            <Volume2 className="h-3 w-3 text-rose-accent" aria-hidden="true" />
          )}
          <span>{isMuted ? 'Muted' : 'Audio'}</span>
        </button>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-14 items-center justify-center rounded-2xl border border-gold/55 bg-blush-soft font-mono text-xl font-bold text-burgundy-deep shadow-inner">
            {activeDigit !== null ? `0${activeDigit}` : '--'}
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-rose-accent">
              {previewEntry ? previewEntry.department : 'HOTLINE SWITCHBOARD'}
            </p>
            <p className="truncate font-display text-xl font-bold text-burgundy-deep">
              {previewEntry
                ? previewEntry.label
                : dialStatus === 'invalid'
                  ? 'Try Extension 1–9'
                  : 'Awaiting Selection'}
            </p>
          </div>
        </div>

        <Radio
          className={cn(
            'h-4 w-4 shrink-0 text-gold-dark',
            dialStatus === 'connecting' && 'animate-pulse text-rose-accent',
          )}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
