import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Sparkles, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface TopBarAndMenuProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigateDoor: (doorId: string) => void;
  onOpenHire: () => void;
}

function formatLocalTime() {
  return new Date()
    .toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .toLowerCase()
    .replace(' ', '');
}

export function TopBarAndMenu({
  isDark,
  onToggleTheme,
  onNavigateDoor,
  onOpenHire,
}: TopBarAndMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [timeStr, setTimeStr] = useState(formatLocalTime);
  const [cordPulling, setCordPulling] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setTimeStr(formatLocalTime()), 15000);
    return () => clearInterval(id);
  }, []);

  const handlePullCord = () => {
    setCordPulling(true);
    onToggleTheme();
    setTimeout(() => setCordPulling(false), 380);
  };

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 180);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-5xl items-start justify-between px-4 pt-4 sm:px-6">
          {/* Top-left hamburger pill */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen(true)}
            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-pill)] text-[var(--text-main)] shadow-sm backdrop-blur-md transition-colors"
          >
            <Menu className="h-5 w-5" />
          </motion.button>

          {/* Top-right Local Time pill + Hanging Wooden Pull-Cord Lamp Switch */}
          <div className="pointer-events-auto relative flex items-center gap-2 pr-5 sm:pr-7">
            <div className="rounded-full border border-[var(--border-soft)] bg-[var(--bg-pill)] px-4 py-2.5 text-xs font-medium text-[var(--text-muted)] shadow-sm backdrop-blur-md">
              Local time <span className="ml-1 font-semibold text-[var(--text-main)]">{timeStr}</span>
            </div>

            {/* Interactive Hanging Pull-Cord Light Toggle */}
            <motion.button
              type="button"
              onClick={handlePullCord}
              title={isDark ? 'Pull cord for Light Paper Mode' : 'Pull cord for Dark Studio Mode'}
              aria-label="Toggle light and dark theme via pull cord"
              animate={{ y: cordPulling ? 26 : 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 14 }}
              whileHover={{ y: 6 }}
              className="group absolute -top-4 right-0 flex cursor-pointer flex-col items-center focus:outline-none"
            >
              {/* Braided cord */}
              <div
                className="h-20 w-[3px] rounded-full shadow-sm"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, #D5C8B4 0px, #D5C8B4 3px, #9B8D78 3px, #9B8D78 6px)',
                }}
              />
              {/* Brass collar */}
              <div className="h-1.5 w-2.5 rounded-t-sm bg-gradient-to-r from-[#A58442] via-[#E1C98B] to-[#9E7C3A]" />
              {/* Sculpted wooden teardrop knob */}
              <div
                className="h-7 w-4 rounded-b-full rounded-t-md shadow-[0_6px_12px_rgba(0,0,0,0.28)] transition-transform group-hover:scale-105"
                style={{
                  background:
                    'radial-gradient(circle at 35% 30%, #9E5E34 0%, #6D3B1B 65%, #46230D 100%)',
                }}
              />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Menu Overlay (matches screenshot 66) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#171615] px-6 py-7 text-[#F4F1EB] sm:px-10"
          >
            <div className="mx-auto flex w-full max-w-4xl items-center justify-between">
              <div className="flex items-center gap-2.5 text-lg font-semibold">
                <Sparkles className="h-4 w-4 text-[#B5986D]" />
                <span>{PORTFOLIO_DATA.profile.firstName}</span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs tracking-wider text-white uppercase hover:bg-white/10"
              >
                <X className="h-3.5 w-3.5" />
                Close
              </button>
            </div>

            <nav className="mx-auto my-8 flex w-full max-w-4xl flex-col gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('top')}
                className="group flex items-baseline gap-4 text-left"
              >
                <span className="font-mono text-xs text-[#8D857C]">01</span>
                <span className="text-3xl font-bold tracking-tight transition-transform group-hover:translate-x-2 sm:text-4xl">
                  Home
                </span>
              </button>

              {PORTFOLIO_DATA.doors.map((door) => (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigateDoor(door.id);
                  }}
                  className="group flex items-baseline gap-4 text-left"
                >
                  <span className="font-mono text-xs text-[#8D857C]">{door.navNum}</span>
                  <span className="text-3xl font-bold tracking-tight transition-transform group-hover:translate-x-2 sm:text-4xl">
                    {door.label}
                  </span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => scrollToSection('story')}
                className="group flex items-baseline gap-4 text-left"
              >
                <span className="font-mono text-xs text-[#8D857C]">06</span>
                <span className="text-3xl font-bold tracking-tight transition-transform group-hover:translate-x-2 sm:text-4xl">
                  My story
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="group flex items-baseline gap-4 text-left"
              >
                <span className="font-mono text-xs text-[#8D857C]">07</span>
                <span className="text-3xl font-bold tracking-tight transition-transform group-hover:translate-x-2 sm:text-4xl">
                  Contact
                </span>
              </button>
            </nav>

            <div className="mx-auto flex w-full max-w-4xl items-center justify-between border-t border-white/10 pt-5 font-mono text-xs text-[#9E978E]">
              <span>LOCAL TIME — {timeStr.toUpperCase()}</span>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenHire();
                }}
                className="font-semibold text-white hover:underline"
              >
                HIRE ME →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
