import { useRef, useState, type FormEvent } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';

export function ContactFooter() {
  const { profile } = PORTFOLIO_DATA;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.95', 'center 0.65'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 22,
    mass: 0.45,
  });

  const cardY = useTransform(smooth, [0, 1], [40, 0]);
  const cardRotate = useTransform(smooth, [0, 1], [1.6, 0]);
  const stampRotate = useTransform(smooth, [0, 1], [-14, 6]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <footer ref={ref} id="contact" className="overflow-hidden pt-12 pb-14 sm:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          style={{ y: cardY, rotate: cardRotate }}
          className="paper-sheet relative overflow-hidden rounded-2xl p-6 sm:p-10"
        >
          {/* Airmail top border stripe */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-2"
            style={{
              backgroundImage:
                'repeating-linear-gradient(135deg, #C4452B 0px, #C4452B 14px, #FCF9F2 14px, #FCF9F2 24px, #1E3F5A 24px, #1E3F5A 38px, #FCF9F2 38px, #FCF9F2 48px)',
            }}
          />

          {/* Postage Stamp Badge */}
          <motion.div
            style={{ rotate: stampRotate }}
            className="pointer-events-none absolute top-5 right-6 hidden border-2 border-dashed border-[#1E3F5A]/50 bg-[#F5EFE4] px-3 py-2 text-center font-mono text-[10px] font-bold text-[#1E3F5A] sm:block"
          >
            AIRMAIL
            <span className="block text-[9px] text-[#C4452B]">IN · 2026</span>
          </motion.div>

          <div className="mt-2 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-[#C4452B] uppercase">
                <Mail className="h-3.5 w-3.5" />
                Folio 06 · Postcard Dispatch
              </span>
              <h2 className="font-display mt-3 text-3xl font-bold text-[#1C1917] sm:text-4xl">
                Send a note or <span className="italic text-[#1E3F5A]">collaborate.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4E4740] sm:text-base">
                Open to web development builds, student tech projects, and Instagram creator
                collaborations.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#1C1917]/25 bg-[#F5EFE4] px-3.5 py-2 font-mono text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#EBE0CF]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#C4452B]" />
                  {profile.handle}
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#1C1917]/25 bg-[#F5EFE4] px-3.5 py-2 font-mono text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#EBE0CF]"
                >
                  <GithubIcon className="h-4 w-4 text-[#1C1917]" />
                  GitHub
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#1C1917]/25 bg-[#F5EFE4] px-3.5 py-2 font-mono text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#EBE0CF]"
                >
                  <LinkedinIcon className="h-4 w-4 text-[#1E3F5A]" />
                  LinkedIn
                </motion.a>
              </div>
            </div>

            <div className="border-t border-dashed border-[#D6C9B6] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center rounded-xl border border-[#D8CBB8] bg-[#F7F1E7] p-8 text-center"
                >
                  <CheckCircle2 className="h-9 w-9 text-[#2F5444]" />
                  <h3 className="font-display mt-3 text-xl font-bold text-[#1C1917]">
                    Postcard Ready!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#4E4740]">
                    The frontend form works cleanly. Hook up Formspree or Web3Forms in{' '}
                    <code className="font-mono text-xs text-[#C4452B]">ContactFooter.tsx</code>{' '}
                    when deploying live.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 rounded-md border border-[#1C1917] bg-[#FCF9F2] px-4 py-2 font-mono text-xs font-semibold text-[#1C1917]"
                  >
                    Write Another Note
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1 block font-mono text-[11px] font-semibold text-[#5E564E] uppercase"
                      >
                        From (Name)
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-md border border-[#D4C6B2] bg-[#F8F3EA] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder-[#94887C] outline-none focus:border-[#C4452B]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1 block font-mono text-[11px] font-semibold text-[#5E564E] uppercase"
                      >
                        Return Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-md border border-[#D4C6B2] bg-[#F8F3EA] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder-[#94887C] outline-none focus:border-[#C4452B]"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1 block font-mono text-[11px] font-semibold text-[#5E564E] uppercase"
                    >
                      Postcard Message
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your project or collaboration idea..."
                      className="w-full resize-none rounded-md border border-[#D4C6B2] bg-[#F8F3EA] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder-[#94887C] outline-none focus:border-[#C4452B]"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-[#7A6F64]">
                      Or DM {profile.handle} on Instagram
                    </span>
                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-md border border-[#1C1917] bg-[#C4452B] px-5 py-2.5 font-mono text-xs font-semibold text-[#FCF9F2] shadow-[3px_3px_0px_#1C1917] transition-shadow hover:shadow-[4px_4px_0px_#1C1917]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Dispatch Note
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 font-mono text-[11px] text-[#6D645B] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name} ({profile.handle}) · Papergraf Portfolio
          </p>
          <p>Customize anytime in src/data/portfolio.ts</p>
        </div>
      </div>
    </footer>
  );
}
