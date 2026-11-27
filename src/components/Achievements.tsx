import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Award, ExternalLink, Newspaper } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Achievements() {
  const { achievement } = PORTFOLIO_DATA;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.92', 'center 0.5'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 22,
    mass: 0.45,
  });

  // Entire press folder straightens & lifts into place
  const folderRotate = useTransform(smooth, [0, 1], [-2.5, 0]);
  const folderScale = useTransform(smooth, [0, 1], [0.95, 1]);
  const folderY = useTransform(smooth, [0, 1], [36, 0]);

  // Photo clipping slides into left frame; red stamp drops onto top right
  const photoRotate = useTransform(smooth, [0, 1], [-6, -1]);
  const photoX = useTransform(smooth, [0, 1], [-24, 0]);

  const stampScale = useTransform(smooth, [0.35, 0.95], [1.9, 1]);
  const stampRotate = useTransform(smooth, [0.35, 0.95], [-18, 12]);
  const stampOpacity = useTransform(smooth, [0.35, 0.85], [0, 1]);

  return (
    <section ref={ref} id="achievements" className="overflow-hidden py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-mono text-xs font-semibold tracking-widest text-[#7A6F64] uppercase">
              Folio 03 · Press Clipping
            </span>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#1C1917] sm:text-4xl">
              State Honor &amp; Recognition
            </h2>
          </div>
          <span className="font-mono text-xs text-[#6B6258]">Verified News Archive</span>
        </div>

        <motion.div
          style={{ rotate: folderRotate, scale: folderScale, y: folderY }}
          className="paper-kraft relative rounded-2xl p-5 sm:p-8"
        >
          {/* Animated Ink Stamp dropping onto corner on scroll */}
          <motion.div
            style={{ scale: stampScale, rotate: stampRotate, opacity: stampOpacity }}
            className="pointer-events-none absolute top-4 right-5 z-20 hidden rounded-md border-2 border-[#C4452B]/80 bg-[#FCF9F2]/90 px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-[#C4452B] uppercase shadow-sm sm:block"
          >
            STATE 2ND · BHU
          </motion.div>

          <div className="paper-sheet rounded-xl p-5 sm:p-7">
            <div className="grid items-center gap-7 lg:grid-cols-12">
              <motion.div
                style={{ rotate: photoRotate, x: photoX }}
                className="relative lg:col-span-5"
              >
                <div
                  aria-hidden="true"
                  className="washi-tape absolute -top-3 left-8 z-10 h-5 w-24 -rotate-3"
                />
                <div className="paper-polaroid rounded-md p-2.5 pb-4">
                  <img
                    src={achievement.imageUrl}
                    alt={achievement.title}
                    className="aspect-[4/3] w-full rounded-sm object-cover"
                  />
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[#6B6258]">
                    <span className="inline-flex items-center gap-1">
                      <Newspaper className="h-3 w-3 text-[#C4452B]" />
                      {achievement.sourceName}
                    </span>
                    <span>VARANASI · BHU</span>
                  </div>
                </div>
              </motion.div>

              <div className="lg:col-span-7">
                <span className="inline-block rounded border border-[#B88A36]/40 bg-[#B88A36]/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#855E17]">
                  {achievement.badge}
                </span>

                <h3 className="font-display mt-3 text-2xl font-bold text-[#1C1917] sm:text-3xl">
                  {achievement.title}
                </h3>

                <p className="mt-1.5 font-mono text-xs font-medium text-[#1E3F5A]">
                  {achievement.school} · {achievement.organization}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#463F39] sm:text-base">
                  {achievement.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {achievement.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded border border-[#D8CBB8] bg-[#F5EFE4] px-2.5 py-1 font-mono text-xs text-[#3F3A35]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#D8CBB8] pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6B6258]">
                    <Award className="h-4 w-4 text-[#C4452B]" />
                    {achievement.subtitle}
                  </span>
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    href={achievement.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#1C1917] bg-[#FCF9F2] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#1C1917] shadow-[2px_2px_0px_#C4452B]"
                  >
                    Read Press Article
                    <ExternalLink className="h-3.5 w-3.5" />
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
