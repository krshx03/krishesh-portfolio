import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Award, Sparkles, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { InstagramIcon } from './SocialIcons';

interface HeroProps {
  onOpenHire: () => void;
}

export function Hero({ onOpenHire }: HeroProps) {
  const { profile, notepadRoles, abilityCard } = PORTFOLIO_DATA;
  const [roleIndex, setRoleIndex] = useState(0);
  const [showAbilityCard, setShowAbilityCard] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % notepadRoles.length);
    }, 2400);
    return () => clearInterval(id);
  }, [notepadRoles.length]);

  const currentRole = notepadRoles[roleIndex];

  return (
    <section id="top" className="relative pt-24 pb-4 sm:pt-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)]"
        >
          <span className="h-2 w-2 rounded-full bg-[#8D857C]" />
          <span>{profile.statusBadge}</span>
        </motion.div>

        {/* Bold greeting */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-4 text-4xl leading-[1.06] font-extrabold tracking-tight text-[var(--text-main)] sm:text-6xl"
        >
          Hi, I&apos;m {profile.firstName}.
          <span className="mt-1 block text-[#8F8980]">I am a</span>
        </motion.h1>

        {/* 3D Spiral-Bound Flip-Notepad */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16 }}
          className="relative mt-6 max-w-[390px]"
          style={{ perspective: '1000px' }}
        >
          {/* Spiral metallic wire rings */}
          <div className="relative z-20 -mb-2.5 flex justify-between px-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="h-5 w-2 rounded-full border-2 border-[#B3ABA0] bg-gradient-to-b from-[#EAE6DF] to-[#7F7970] shadow-xs" />
                <div className="-mt-1 h-1.5 w-1.5 rounded-full bg-[#47423C]" />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setRoleIndex((prev) => (prev + 1) % notepadRoles.length)}
            title="Tap to flip page"
            className="notepad-stack relative w-full cursor-pointer overflow-hidden rounded-2xl border border-black/10 bg-[#FCFBF8] px-6 py-5 text-left text-[#171615] transition-transform active:scale-[0.99]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentRole.title}
                initial={{ rotateX: -72, opacity: 0, y: -6 }}
                animate={{ rotateX: 0, opacity: 1, y: 0 }}
                exit={{ rotateX: 65, opacity: 0, y: 6 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'top center' }}
                className="flex items-end justify-between gap-2"
              >
                <span className="text-2xl font-bold tracking-tight sm:text-4xl">
                  {currentRole.title}
                </span>
                <span className="font-mono text-[10px] font-medium text-[#8D857C]">
                  {currentRole.page}
                </span>
              </motion.div>
            </AnimatePresence>
          </button>
        </motion.div>

        {/* CTA Pill Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-8 flex flex-wrap items-center gap-3.5"
        >
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenHire}
            className="inline-flex items-center gap-3 rounded-full bg-[var(--text-main)] py-2 pr-2 pl-5 text-sm font-semibold text-[var(--bg-page)] shadow-md"
          >
            <span>Hire me</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-page)] text-[var(--text-main)]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </motion.button>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="#doors"
            className="inline-flex items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg-pill)] px-6 py-3 text-sm font-semibold text-[var(--text-main)] backdrop-blur-sm"
          >
            See my work
          </motion.a>
        </motion.div>

        {/* Portrait Showcase with "My ability card" trigger */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="relative mt-8 overflow-hidden rounded-t-3xl"
        >
          <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl">
            <img
              src={profile.portraitUrl}
              alt={`${profile.name} studio portrait`}
              className="w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
            />

            {/* Soft fade into page background at bottom */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--bg-page)]/90 to-transparent" />

            {/* Floating "My ability card" button matching screenshot */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowAbilityCard(true)}
              className="absolute bottom-14 left-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1B1A18]/85 px-4 py-2 text-xs font-medium text-white shadow-lg backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D8B979]" />
              My ability card
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Status Strip matching screenshot 12 */}
      <div className="mx-auto mt-2 max-w-4xl px-4">
        <div className="flex items-center justify-between rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-pill)] px-5 py-3.5 font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase shadow-sm backdrop-blur-md">
          <span>Available for work</span>
          <a href="#doors" className="font-semibold text-[var(--text-main)] hover:underline">
            Scroll to explore ↓
          </a>
        </div>
      </div>

      {/* Interactive Ability Card Modal */}
      <AnimatePresence>
        {showAbilityCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAbilityCard(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateX: 12, y: 20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-white/15 bg-[#181715] p-6 text-[#F4F1EB] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close ability card"
                onClick={() => setShowAbilityCard(false)}
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3.5">
                <img
                  src={profile.instagramAvatarUrl}
                  alt={profile.handle}
                  className="h-14 w-14 scale-105 rounded-full border-2 border-[#D8B979] object-cover"
                />
                <div>
                  <div className="font-mono text-[10px] tracking-widest text-[#D8B979] uppercase">
                    {profile.handle}
                  </div>
                  <h2 className="text-xl font-bold">{abilityCard.title}</h2>
                  <p className="text-xs text-zinc-400">{abilityCard.subtitle}</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {abilityCard.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center"
                  >
                    <div className="text-lg font-bold text-white">{s.value}</div>
                    <div className="font-mono text-[10px] text-zinc-400">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {abilityCard.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <p className="mt-4 flex items-start gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-xs leading-relaxed text-zinc-300">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B979]" />
                <span>{abilityCard.note}</span>
              </p>

              <div className="mt-5 flex items-center justify-between">
                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D8B979] hover:underline"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  Follow {profile.handle}
                </a>
                <button
                  type="button"
                  onClick={() => setShowAbilityCard(false)}
                  className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#181715]"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
