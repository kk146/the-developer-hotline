import { cn } from '@/utils/cn';

interface PinkMotionVisualProps {
  /** Optional MP4/WebM video path if you wish to swap in a recorded clip later */
  videoSrc?: string;
  isPlaying?: boolean;
  className?: string;
}

const SHIMMER_PEARLS = [
  { left: '10%', top: '24%', size: 8, delay: '0s', duration: '5.5s' },
  { left: '24%', top: '68%', size: 6, delay: '1.1s', duration: '6.8s' },
  { left: '38%', top: '20%', size: 10, delay: '0.6s', duration: '7.2s' },
  { left: '58%', top: '76%', size: 7, delay: '1.8s', duration: '5.9s' },
  { left: '72%', top: '26%', size: 9, delay: '0.3s', duration: '6.4s' },
  { left: '86%', top: '62%', size: 8, delay: '2.2s', duration: '7.5s' },
  { left: '92%', top: '22%', size: 6, delay: '1.4s', duration: '5.4s' },
  { left: '16%', top: '82%', size: 5, delay: '2.6s', duration: '6.1s' },
] as const;

/**
 * GPU-accelerated pinkish liquid-silk & champagne-pearl motion backdrop.
 * Uses pure CSS transform3d + SVG ribbons so it runs smoothly at 60fps with
 * near-zero CPU overhead, and also supports dropping in a native <video>.
 */
export function PinkMotionVisual({
  videoSrc,
  isPlaying = true,
  className,
}: PinkMotionVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative h-full w-full overflow-hidden bg-gradient-to-br from-[#fff5f9] via-[#fde0ec] to-[#f8c3d8]',
        !isPlaying && 'pink-motion-paused',
        className,
      )}
    >
      {videoSrc ? (
        <video
          src={videoSrc}
          autoPlay={isPlaying}
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
      ) : (
        <>
          {/* Flowing Pastel-Pink & Rose-Quartz Aurora Orbs */}
          <div
            className="animate-silk-a absolute -left-[12%] -top-[28%] h-[135%] w-[62%] rounded-full opacity-80 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(248, 152, 190, 0.85) 0%, rgba(252, 206, 224, 0.35) 55%, transparent 78%)',
            }}
          />
          <div
            className="animate-silk-b absolute -right-[10%] -bottom-[32%] h-[140%] w-[64%] rounded-full opacity-80 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(235, 198, 149, 0.62) 0%, rgba(246, 158, 193, 0.45) 48%, transparent 78%)',
            }}
          />
          <div
            className="animate-silk-a absolute left-[28%] top-[10%] h-[95%] w-[48%] rounded-full opacity-70 blur-3xl"
            style={{
              animationDuration: '16s',
              background:
                'radial-gradient(circle, rgba(255, 255, 255, 0.85) 0%, rgba(250, 190, 214, 0.42) 55%, transparent 75%)',
            }}
          />

          {/* Flowing Translucent Liquid-Silk Ribbon Waves */}
          <svg
            viewBox="0 0 1200 400"
            preserveAspectRatio="none"
            className="animate-silk-wave absolute inset-0 h-full w-[112%] -left-[6%]"
          >
            <defs>
              <linearGradient id="pinkSilkGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.52)" />
                <stop offset="50%" stopColor="rgba(251,197,219,0.36)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.55)" />
              </linearGradient>
              <linearGradient id="pinkSilkGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(244,148,187,0.22)" />
                <stop offset="50%" stopColor="rgba(232,202,158,0.34)" />
                <stop offset="100%" stopColor="rgba(255,226,238,0.38)" />
              </linearGradient>
            </defs>
            <path
              d="M0,170 C240,95 460,255 720,175 C940,110 1070,210 1200,155 L1200,400 L0,400 Z"
              fill="url(#pinkSilkGrad1)"
            />
            <path
              d="M0,170 C240,95 460,255 720,175 C940,110 1070,210 1200,155"
              fill="none"
              stroke="rgba(255,255,255,0.78)"
              strokeWidth="2"
            />
            <path
              d="M0,250 C280,190 520,320 820,230 C1010,175 1110,255 1200,220 L1200,400 L0,400 Z"
              fill="url(#pinkSilkGrad2)"
            />
            <path
              d="M0,250 C280,190 520,320 820,230 C1010,175 1110,255 1200,220"
              fill="none"
              stroke="rgba(220,190,145,0.55)"
              strokeWidth="1.6"
            />
          </svg>

          {/* Floating Pearlescent Shimmer Bokeh Dots */}
          {SHIMMER_PEARLS.map((pearl, idx) => (
            <span
              key={idx}
              style={{
                left: pearl.left,
                top: pearl.top,
                width: pearl.size,
                height: pearl.size,
                animationDelay: pearl.delay,
                animationDuration: pearl.duration,
              }}
              className="animate-shimmer-dot absolute rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.95)]"
            />
          ))}

          {/* Glossy editorial light veil */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-white/35" />
        </>
      )}
    </div>
  );
}
