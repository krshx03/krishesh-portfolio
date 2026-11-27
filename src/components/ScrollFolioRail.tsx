import { useEffect, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';

const FOLIOS = [
  { id: 'top', num: '01', label: 'Cover' },
  { id: 'about', num: '02', label: 'Story' },
  { id: 'achievements', num: '03', label: 'Press' },
  { id: 'projects', num: '04', label: 'Works' },
  { id: 'gallery', num: '05', label: 'Polaroids' },
  { id: 'contact', num: '06', label: 'Dispatch' },
];

export function ScrollFolioRail() {
  const { scrollYProgress } = useScroll();
  const [percent, setPercent] = useState(0);
  const [activeId, setActiveId] = useState('top');

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setPercent(Math.round(latest * 100));
  });

  useEffect(() => {
    const elements = FOLIOS.map((f) => document.getElementById(f.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7], rootMargin: '-15% 0px -35% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Folio scroll index"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
    >
      <div className="paper-sheet rounded-xl px-2.5 py-3">
        <div className="mb-2 border-b border-dashed border-[#D8CBB8] pb-1.5 text-center font-mono text-[10px] font-bold text-[#C4452B]">
          {String(percent).padStart(2, '0')}%
        </div>

        <div className="flex flex-col gap-1.5">
          {FOLIOS.map((folio) => {
            const isActive = activeId === folio.id;
            return (
              <a
                key={folio.id}
                href={`#${folio.id}`}
                className="group flex items-center justify-end gap-2 rounded px-1.5 py-1 transition-colors hover:bg-[#EFE6D5]"
              >
                <span
                  className={`font-mono text-[10px] transition-colors ${
                    isActive
                      ? 'font-bold text-[#1C1917]'
                      : 'text-[#8C8074] group-hover:text-[#3E3832]'
                  }`}
                >
                  {folio.label}
                </span>
                <span className="relative flex h-5 w-5 items-center justify-center font-mono text-[10px] font-semibold">
                  {isActive && (
                    <motion.span
                      layoutId="activeFolioDot"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded bg-[#C4452B]"
                    />
                  )}
                  <span className={`relative z-10 ${isActive ? 'text-[#FCF9F2]' : 'text-[#6D645B]'}`}>
                    {folio.num}
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
