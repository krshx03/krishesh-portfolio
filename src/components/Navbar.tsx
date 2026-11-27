import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { InstagramIcon } from './SocialIcons';

const NAV_LINKS = [
  { label: '01 Cover', href: '#top' },
  { label: '02 Story', href: '#about' },
  { label: '03 Press', href: '#achievements' },
  { label: '04 Works', href: '#projects' },
  { label: '05 Polaroids', href: '#gallery' },
  { label: '06 Dispatch', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 24);
  });

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-[#D1C2AC] bg-[#FAF5EC]/95 shadow-[0_8px_24px_rgba(45,33,20,0.08)] backdrop-blur-md'
          : 'border-[#DFD3C0]/80 bg-[#FAF5EC]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-base font-bold tracking-tight text-[#1C1917]"
        >
          <motion.span
            whileHover={{ rotate: -8, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[#C4452B]/40 bg-[#C4452B] font-display text-sm font-bold text-[#FCF9F2] shadow-sm"
          >
            KP
          </motion.span>
          <div className="leading-none">
            <span className="font-display text-lg font-bold tracking-tight">
              Krishesh<span className="text-[#C4452B]">.</span>
            </span>
            <span className="block font-mono text-[10px] tracking-widest text-[#6D645B] uppercase">
              Papergraf Edition
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-1.5 font-mono text-xs font-medium text-[#575049] transition-all hover:-translate-y-0.5 hover:bg-[#EAE0D0] hover:text-[#1C1917]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href={PORTFOLIO_DATA.profile.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[#1C1917]/20 bg-[#FCF9F2] px-3.5 py-1.5 font-mono text-xs font-medium text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition-shadow hover:shadow-[3px_3px_0px_#C4452B]"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#C4452B]" />
            <span>{PORTFOLIO_DATA.profile.handle}</span>
          </motion.a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-[#D4C6B2] bg-[#FCF9F2] text-[#1C1917] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Scroll-linked paper bookmark ink bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[3px] origin-left bg-gradient-to-r from-[#C4452B] via-[#B88A36] to-[#1E3F5A]"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#D8CBB8] bg-[#FAF5EC] lg:hidden"
          >
            <div className="px-4 py-4">
              <div className="grid grid-cols-2 gap-1.5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md border border-[#E5DAC8] bg-[#FCF9F2] px-3 py-2 font-mono text-xs font-medium text-[#3F3A35] hover:border-[#C4452B]/40"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <a
                href={PORTFOLIO_DATA.profile.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#1C1917] bg-[#C4452B] px-4 py-2.5 font-mono text-xs font-semibold text-[#FCF9F2]"
              >
                <InstagramIcon className="h-4 w-4" />
                Visit {PORTFOLIO_DATA.profile.handle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
