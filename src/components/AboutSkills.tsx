import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { BookOpen, Layers } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function AboutSkills() {
  const { profile, skillGroups } = PORTFOLIO_DATA;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.94', 'center 0.52'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 22,
    mass: 0.45,
  });

  // Notebook glides from tilted scattered position into straight alignment as you scroll
  const notebookX = useTransform(smooth, [0, 1], [-36, 0]);
  const notebookY = useTransform(smooth, [0, 1], [34, 0]);
  const notebookRotate = useTransform(smooth, [0, 1], [-3.5, 0]);
  const notebookOpacity = useTransform(smooth, [0, 0.35], [0.25, 1]);

  // Kraft folder + 3 skill index cards fan & snap cleanly into stacked alignment
  const kraftX = useTransform(smooth, [0, 1], [36, 0]);
  const kraftRotate = useTransform(smooth, [0, 1], [3.5, 0]);

  const card0Rotate = useTransform(smooth, [0, 1], [-5, 0]);
  const card0X = useTransform(smooth, [0, 1], [-22, 0]);

  const card1Rotate = useTransform(smooth, [0, 1], [4.5, 0.3]);
  const card1X = useTransform(smooth, [0, 1], [24, 0]);

  const card2Rotate = useTransform(smooth, [0, 1], [-4, -0.3]);
  const card2X = useTransform(smooth, [0, 1], [-18, 0]);

  const cardTransforms = [
    { rotate: card0Rotate, x: card0X },
    { rotate: card1Rotate, x: card1X },
    { rotate: card2Rotate, x: card2X },
  ];

  return (
    <section ref={sectionRef} id="about" className="overflow-hidden py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <span className="font-mono text-xs font-semibold tracking-widest text-[#7A6F64] uppercase">
            Folio 02 · Story &amp; Craft
          </span>
          <span className="font-mono text-xs text-[#8C8074]">Scroll-Arranged Desk</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left sheet: Ruled Notebook Paper that snaps into order on scroll */}
          <motion.div
            style={{
              x: notebookX,
              y: notebookY,
              rotate: notebookRotate,
              opacity: notebookOpacity,
            }}
            className="paper-sheet paper-ruled relative overflow-hidden rounded-2xl p-6 pl-10 sm:p-8 sm:pl-14 lg:col-span-6"
          >
            {/* Masking tape corner */}
            <div
              aria-hidden="true"
              className="washi-tape absolute top-2 right-6 h-4 w-20 rotate-12"
            />

            {/* Red notebook margin line */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-6 w-[2px] bg-[#C4452B]/35 sm:left-9"
            />

            <div className="inline-flex items-center gap-2 rounded border border-[#1E3F5A]/30 bg-[#1E3F5A]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#1E3F5A] uppercase">
              <BookOpen className="h-3.5 w-3.5" />
              Personal Note
            </div>

            <h2 className="font-display mt-4 text-3xl font-bold text-[#1C1917] sm:text-4xl">
              Blending visual storytelling with{' '}
              <span className="italic text-[#C4452B]">technical curiosity.</span>
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-8 text-[#3E3832] sm:text-base">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 border-t border-dashed border-[#D6C9B6] pt-4 font-mono text-xs text-[#6B6258]">
              School: {profile.school}
            </div>
          </motion.div>

          {/* Right side: Self-arranging Index Cards */}
          <motion.div
            style={{ x: kraftX, rotate: kraftRotate }}
            className="flex flex-col gap-4 lg:col-span-6"
          >
            <div className="paper-kraft rounded-2xl p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#3E3832] uppercase">
                  <Layers className="h-4 w-4 text-[#C4452B]" />
                  Skill Index Cards
                </div>
                <span className="rounded bg-[#FCF9F2] px-2 py-0.5 font-mono text-[10px] text-[#6B6258]">
                  3 STACKS
                </span>
              </div>

              <div className="space-y-4">
                {skillGroups.map((group, idx) => (
                  <motion.div
                    key={group.title}
                    style={cardTransforms[idx]}
                    whileHover={{ y: -3, rotate: 0 }}
                    className="paper-sheet relative rounded-xl p-4 transition-shadow hover:shadow-xl sm:p-5"
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[#1C1917]">
                        {group.title}
                      </h3>
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold ${group.badgeStyle}`}
                      >
                        {group.folio}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-[#DFD3C0] bg-[#F7F1E7] px-2.5 py-1 font-mono text-xs text-[#3A342E]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
