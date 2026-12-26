import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react';
import { TELEPHONE_DIRECTORY } from '@/data/directory';
import { useHotlineAudio } from '@/hooks/useHotlineAudio';
import { cn } from '@/utils/cn';

export function SwitchboardNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isMuted, toggleMute, playClick } = useHotlineAudio();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-30 border-b border-pink-gloss/40 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand emblem */}
        <Link
          to="/"
          onClick={() => {
            playClick();
            setMobileMenuOpen(false);
          }}
          className="group flex items-center gap-3 focus-visible:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/75 bg-gradient-to-br from-pink-petal via-pink-gloss to-rose-accent text-white shadow-sm transition-transform duration-300 group-hover:rotate-12">
            <Phone className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-xl font-bold italic tracking-tight text-burgundy-deep">
              The Developer Hotline
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-ink-subtle">
              Kokila Mishra • Portfolio
            </span>
          </div>
        </Link>

        {/* Conventional Desktop Navigation */}
        <nav
          aria-label="Primary switchboard navigation"
          className="hidden xl:flex items-center gap-1 rounded-full border border-pink-gloss/40 bg-white/70 p-1 shadow-2xs"
        >
          <NavLink
            to="/"
            end
            onClick={playClick}
            className={({ isActive }) =>
              cn(
                'rounded-full px-3 py-1.5 text-xs font-medium transition-all',
                isActive
                  ? 'bg-gradient-to-r from-rose-accent to-burgundy text-white shadow-xs'
                  : 'text-ink-muted hover:bg-blush/55 hover:text-burgundy-deep',
              )
            }
          >
            Dialer
          </NavLink>
          {TELEPHONE_DIRECTORY.map((item) => (
            <NavLink
              key={item.digit}
              to={item.route}
              onClick={playClick}
              className={({ isActive }) =>
                cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all',
                  isActive
                    ? 'bg-gradient-to-r from-rose-accent to-burgundy text-white shadow-xs'
                    : 'text-ink-muted hover:bg-blush/55 hover:text-burgundy-deep',
                )
              }
            >
              <span className="font-mono text-[10px] opacity-75">
                {item.digit}
              </span>
              <span>{item.shortLabel}</span>
            </NavLink>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {!isHome && (
            <Link
              to="/"
              onClick={playClick}
              className="hidden sm:inline-flex xl:hidden items-center gap-1.5 rounded-full border border-pink-gloss/60 bg-blush-soft px-3.5 py-1.5 text-xs font-medium text-burgundy-deep transition-colors hover:bg-blush/70"
            >
              <Phone className="h-3.5 w-3.5 text-rose-accent" aria-hidden="true" />
              Return to Dial
            </Link>
          )}

          {(import.meta.env.DEV || import.meta.env.VITE_DASHBOARD_APP === 'true') && (
            <Link
              to="/dashboard"
              onClick={playClick}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/65 bg-cream px-3 py-1.5 text-xs font-medium text-burgundy-deep transition-colors hover:bg-blush-soft"
              title="Private Studio Dashboard (Kokila & Antigravity only)"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-burgundy" aria-hidden="true" />
              <span className="hidden sm:inline">Private Studio</span>
            </Link>
          )}

          <button
            type="button"
            onClick={toggleMute}
            aria-pressed={isMuted}
            aria-label={isMuted ? 'Unmute hotline sound effects' : 'Mute hotline sound effects'}
            title={isMuted ? 'Sound muted (click to enable)' : 'Sound enabled (click to mute)'}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-white/80 px-3 py-1.5 text-xs font-medium text-burgundy-deep transition-colors hover:bg-blush-soft cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-rose-accent" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isMuted ? 'Muted' : 'Sound On'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={mobileMenuOpen}
            aria-controls="switchboard-mobile-drawer"
            aria-label="Toggle directory navigation menu"
            className="inline-flex xl:hidden items-center gap-1.5 rounded-full border border-pink-gloss/60 bg-white/85 px-3 py-1.5 text-xs font-medium text-burgundy-deep hover:bg-blush-soft cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Directory</span>
          </button>
        </div>
      </div>

      {/* Expandable Switchboard Drawer */}
      {mobileMenuOpen && (
        <nav
          id="switchboard-mobile-drawer"
          aria-label="Mobile directory navigation"
          className="border-t border-pink-gloss/35 bg-white/95 px-4 py-4 shadow-lg backdrop-blur-xl xl:hidden"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-subtle">
                Switchboard Extensions
              </p>
              <Link
                to="/"
                onClick={() => {
                  playClick();
                  setMobileMenuOpen(false);
                }}
                className="text-xs font-semibold text-rose-accent underline underline-offset-4"
              >
                Rotary Telephone Home
              </Link>
            </div>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
              {TELEPHONE_DIRECTORY.map((item) => (
                <li key={item.digit}>
                  <NavLink
                    to={item.route}
                    onClick={() => {
                      playClick();
                      setMobileMenuOpen(false);
                    }}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm transition-colors',
                        isActive
                          ? 'border-rose-accent bg-gradient-to-r from-rose-accent to-burgundy text-white'
                          : 'border-pink-gloss/40 bg-blush-soft/65 text-ink hover:border-rose-accent/50 hover:bg-blush/55',
                      )
                    }
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/65 bg-white font-mono text-xs font-semibold text-burgundy-deep">
                      {item.digit}
                    </span>
                    <span className="truncate font-medium">{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
