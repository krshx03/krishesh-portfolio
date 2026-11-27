import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUp, CheckCircle2, Send, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';

interface FooterSectionProps {
  hireOpen: boolean;
  onOpenHire: () => void;
  onCloseHire: () => void;
  onSelectDoor: (doorId: string) => void;
}

export function FooterSection({
  hireOpen,
  onOpenHire,
  onCloseHire,
  onSelectDoor,
}: FooterSectionProps) {
  const { profile, doors } = PORTFOLIO_DATA;
  const { scrollYProgress } = useScroll();
  const ringOffset = useTransform(scrollYProgress, [0, 1], [113, 0]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !note.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setNote('');
  };

  return (
    <>
      <footer id="contact" className="bg-[#161514] pt-4 text-[#F4F1EB]">
        {/* Rounded CTA card */}
        <div className="mx-auto max-w-3xl px-4">
          <div className="rounded-[30px] border border-white/10 bg-[#1B1A18] p-7 shadow-2xl sm:p-10">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#9E978E] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#7FA076]" />
              Available for new work
            </div>

            <h2 className="mt-4 text-4xl leading-[1.06] font-extrabold tracking-tight text-white sm:text-5xl">
              Need something built?{' '}
              <span className="block text-[#8D857C]">Let&apos;s make it happen.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#B7B0A6] sm:text-base">
              I&apos;m open for web development, interactive portfolios, UI design, and creative
              Instagram collaborations via {profile.handle}.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenHire}
                className="inline-flex items-center gap-3 rounded-full bg-[#F4F1EB] py-2 pr-2 pl-5 text-sm font-semibold text-[#161514]"
              >
                <span>Start a conversation</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#161514] text-[#F4F1EB]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </motion.button>

              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
              >
                <InstagramIcon className="h-4 w-4 text-[#D8B979]" />
                {profile.handle}
              </a>
            </div>
          </div>
        </div>

        {/* Footer links grid */}
        <div className="mx-auto max-w-3xl px-6 pt-12 pb-10">
          <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
            <div>
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#8D857C] uppercase">
                Work
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#DED8CE]">
                {doors.map((door) => (
                  <li key={door.id}>
                    <button
                      type="button"
                      onClick={() => onSelectDoor(door.id)}
                      className="hover:text-white hover:underline"
                    >
                      {door.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#8D857C] uppercase">
                Navigate
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#DED8CE]">
                <li>
                  <a href="#top" className="hover:text-white hover:underline">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#doors" className="hover:text-white hover:underline">
                    The doors
                  </a>
                </li>
                <li>
                  <a href="#story" className="hover:text-white hover:underline">
                    My story
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenHire}
                    className="hover:text-white hover:underline"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#8D857C] uppercase">
                Status
              </div>
              <div className="mt-4 space-y-2 text-sm text-[#DED8CE]">
                <p>Available for work</p>
                <p className="text-[#9E978E]">{profile.location}</p>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={profile.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="text-zinc-400 hover:text-white"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="text-zinc-400 hover:text-white"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="text-zinc-400 hover:text-white"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#8D857C]">
            <p>
              © {new Date().getFullYear()} {profile.name} ({profile.handle}).
            </p>
            <a href="#top" className="font-medium text-[#DED8CE] hover:text-white">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>

      {/* Floating circular scroll-progress back-to-top button */}
      <a
        href="#top"
        aria-label="Scroll back to top"
        className="fixed right-4 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#181715] text-white shadow-xl transition-transform hover:scale-105"
      >
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 44 44">
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2.5"
          />
          <motion.circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="#F4F1EB"
            strokeWidth="2.5"
            strokeDasharray="113"
            style={{ strokeDashoffset: ringOffset }}
          />
        </svg>
        <ArrowUp className="relative z-10 h-4 w-4" />
      </a>

      {/* Hire / Contact Modal */}
      <AnimatePresence>
        {hireOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseHire}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-white/15 bg-[#1B1A18] p-6 text-[#F4F1EB] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close contact dialog"
                onClick={onCloseHire}
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="font-mono text-[10px] tracking-widest text-[#D8B979] uppercase">
                Contact · {profile.handle}
              </div>
              <h3 className="mt-1 text-2xl font-bold">Hire or Collaborate</h3>

              {sent ? (
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#7FA076]" />
                  <p className="mt-3 text-sm text-zinc-200">
                    Message drafted! You can also DM directly on Instagram{' '}
                    <span className="font-semibold text-[#D8B979]">{profile.handle}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      onCloseHire();
                    }}
                    className="mt-4 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#161514]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/12 bg-black/35 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#D8B979]"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full rounded-xl border border-white/12 bg-black/35 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#D8B979]"
                  />
                  <textarea
                    rows={3}
                    required
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Project or collaboration details..."
                    className="w-full resize-none rounded-xl border border-white/12 bg-black/35 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#D8B979]"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F4F1EB] py-3 text-sm font-semibold text-[#161514]"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
