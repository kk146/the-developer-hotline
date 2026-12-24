import { AnimatePresence } from 'framer-motion';
import { useRotaryDial } from '@/hooks/useRotaryDial';
import { RotaryDial } from './RotaryDial';
import { NumberDisplay } from './NumberDisplay';
import { ConnectingOverlay } from './ConnectingOverlay';
import { InvalidNumberToast } from './InvalidNumberToast';
import { DirectoryCard } from './DirectoryCard';

export function RotaryTelephone() {
  const {
    rotation,
    isDragging,
    dialStatus,
    activeDigit,
    connectingEntry,
    invalidMessage,
    dialDigit,
    clearInvalid,
    startDrag,
    moveDrag,
    endDrag,
    jumpNow,
  } = useRotaryDial();

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left/Center Column: Studio Glossy Pink & Champagne-Gold Rotary Telephone */}
      <div className="lg:col-span-7">
        <div className="mx-auto max-w-[540px]">
          {/* Floating Minimal Switchboard Status Pill */}
          <div className="mb-4">
            <NumberDisplay
              activeDigit={activeDigit}
              dialStatus={dialStatus}
              connectingEntry={connectingEntry}
            />
          </div>

          {/* Photorealistic Glossy Pink Phone Frame + Precision Interactive Dial Overlay */}
          <div className="relative aspect-square w-full overflow-hidden rounded-[2.4rem] border border-pink-gloss/55 bg-[#fff7f9] shadow-[var(--shadow-dial)]">
            <img
              src="/images/pink-rotary-phone.jpg"
              alt="Glossy pastel-pink vintage rotary telephone with champagne-gold accents"
              className="pointer-events-none h-full w-full select-none object-cover"
            />

            {/* Subtle editorial script engraving above dial (inspired by reference image) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[25.5%] -translate-x-1/2 text-center"
            >
              <p className="font-display text-base font-semibold italic tracking-wide text-[#9f3f67]/85 sm:text-xl">
                developer hotline
              </p>
            </div>

            {/* Interactive Brushed Champagne-Gold Rotary Wheel aligned directly inside the gold bezel */}
            <div
              style={{
                left: '50.1%',
                top: '59.1%',
                width: '51.4%',
                height: '51.4%',
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <RotaryDial
                rotation={rotation}
                isDragging={isDragging}
                activeDigit={activeDigit}
                disabled={dialStatus === 'connecting'}
                onDialDigit={dialDigit}
                onStartDrag={startDrag}
                onMoveDrag={moveDrag}
                onEndDrag={endDrag}
              />
            </div>

            {/* Soft bottom interaction hint strip */}
            <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/80 bg-white/75 px-3.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-burgundy-deep/80 backdrop-blur-md sm:text-[10px]">
              <span>Drag Clockwise</span>
              <span aria-hidden="true">•</span>
              <span>Tap Digit</span>
              <span aria-hidden="true">•</span>
              <span>Keys 1–9</span>
            </div>
          </div>

          {/* Live Feedback Panels */}
          <AnimatePresence mode="wait">
            {connectingEntry && (
              <ConnectingOverlay
                key="connecting"
                entry={connectingEntry}
                onJumpNow={jumpNow}
              />
            )}
            {invalidMessage && !connectingEntry && (
              <InvalidNumberToast
                key="invalid"
                message={invalidMessage}
                onDismiss={clearInvalid}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right Column: Clean Editorial Directory */}
      <div className="lg:col-span-5">
        <DirectoryCard activeDigit={activeDigit} onDialDigit={dialDigit} />
      </div>
    </div>
  );
}
