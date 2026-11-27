import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { History } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function TimelineSection() {
  const { timeline } = PORTFOLIO_DATA;
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) {
              setActiveIdx(idx);
            }
          }
        });
      },
      { threshold: 0.45, rootMargin: '-20% 0px -30% 0px' }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const current = timeline[activeIdx] ?? timeline[0];
  const progressPercent = ((activeIdx + 1) / timeline.length) * 100;

  return (
    <section
      id="story"
      className="timeline-dots relative bg-[#161514] text-[#F4F1EB]"
    >
      {/* Sticky Year & Step Header */}
      <div className="sticky top-0 z-20 border-b border-white/10 bg-[#161514]/95 px-5 pt-16 pb-5 backdrop-blur-md sm:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Let&apos;s go back in time.
          </h2>
          <div className="mt-1 text-6xl leading-none font-extrabold tracking-tight text-[#F4F1EB] tabular-nums sm:text-7xl">
            {current.year}
          </div>
          <div className="mt-3 font-mono text-xs tracking-[0.2em] text-[#9E978E] uppercase">
            {current.range}
          </div>
          <div className="mt-3 flex items-center gap-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-white">
              <History className="h-3.5 w-3.5 text-[#9E978E]" />
              {current.step}
            </span>
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/15">
              <motion.div
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-[#F4F1EB]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable Milestone Rail */}
      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
        <div className="relative space-y-16 border-l border-white/15 pl-8 sm:pl-10">
          {timeline.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.div
                key={item.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-index={idx}
                initial={{ opacity: 0.35, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.35 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                {/* Glowing node dot */}
                <span
                  style={{
                    backgroundColor: isActive ? item.accentColor : '#3E3A36',
                    boxShadow: isActive ? `0 0 0 6px ${item.accentColor}33` : 'none',
                  }}
                  className="absolute top-1.5 -left-[39px] h-3.5 w-3.5 rounded-full transition-all duration-300 sm:-left-[47px]"
                />

                <div className="font-mono text-xs tracking-[0.18em] text-[#9E978E] uppercase">
                  {item.range}
                </div>
                <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{item.role}</h3>
                <div className="mt-1 text-base font-medium text-[#A8A096]">{item.place}</div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#CFC9C0] sm:text-base">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2.5">
                      <span className="text-[#8D857C]">–</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
