import { motion } from 'framer-motion';
import { ArrowRight, PhoneCall } from 'lucide-react';
import type { DirectoryEntry } from '@/types/telephone';
import { Button } from '@/components/ui/Button';

interface ConnectingOverlayProps {
  entry: DirectoryEntry | null;
  onJumpNow: () => void;
}

export function ConnectingOverlay({ entry, onJumpNow }: ConnectingOverlayProps) {
  if (!entry) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      role="status"
      aria-live="assertive"
      className="mt-4 flex flex-col items-center justify-between gap-3 rounded-3xl border border-rose-accent/40 bg-gradient-to-r from-rose-accent to-burgundy px-5 py-4 text-white shadow-[var(--shadow-editorial)] sm:flex-row"
    >
      <div className="flex items-center gap-3.5">
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/45 bg-white/15">
          <span
            className="absolute inset-0 animate-ping rounded-full bg-white/30"
            aria-hidden="true"
          />
          <PhoneCall className="relative h-4 w-4 text-white" aria-hidden="true" />
        </span>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-blush">
            Connecting Extension 0{entry.digit}...
          </p>
          <p className="font-display text-xl font-bold text-white">
            Transferring to {entry.label}
          </p>
        </div>
      </div>

      <Button
        variant="secondary"
        size="sm"
        onClick={onJumpNow}
        className="border-white bg-white text-burgundy-deep hover:bg-blush-soft"
      >
        <span>Open Now</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Button>
    </motion.div>
  );
}
