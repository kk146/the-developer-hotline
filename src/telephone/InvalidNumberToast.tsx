import { AlertCircle, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface InvalidNumberToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function InvalidNumberToast({
  message,
  onDismiss,
}: InvalidNumberToastProps) {
  if (!message) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: [0, -5, 5, -3, 3, 0] }}
      transition={{ duration: 0.35 }}
      role="alert"
      className="mt-4 flex items-start justify-between gap-3 rounded-2xl border border-rose-accent/50 bg-blush/90 px-4 py-3 text-sm text-burgundy-deep shadow-xs"
    >
      <div className="flex items-start gap-2.5">
        <AlertCircle
          className="mt-0.5 h-4 w-4 shrink-0 text-rose-accent"
          aria-hidden="true"
        />
        <p className="leading-snug">{message}</p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss operator message"
        className="rounded-full p-1 text-burgundy/75 hover:bg-white/75 hover:text-burgundy-deep cursor-pointer"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </motion.div>
  );
}
