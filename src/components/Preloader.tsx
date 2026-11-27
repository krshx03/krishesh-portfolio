import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1550;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(onDone, 260);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      exit={{ y: '-100%', opacity: 0.9 }}
      transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
      onClick={onDone}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col justify-between overflow-hidden bg-[#12100E] px-6 py-7 text-[#EDE8DF] select-none sm:px-10"
    >
      {/* Warm bottom-left ambient studio glow matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#7A431D]/35 blur-[110px]"
      />

      <div className="relative z-10 text-sm font-medium tracking-tight">
        <span className="font-semibold text-white">Krishesh Pandey</span>{' '}
        <span className="text-[#8D857C]">· Portfolio</span>
      </div>

      {/* Stacked rounded pill layers */}
      <div className="relative z-10 mx-auto flex w-full max-w-[330px] flex-col items-center justify-center py-6">
        {PORTFOLIO_DATA.preloaderLayers.map((layer, idx) => {
          const threshold = idx * 14;
          const visible = progress >= threshold;
          return (
            <motion.div
              key={layer.label}
              initial={{ opacity: 0, y: 26, scale: 0.92 }}
              animate={
                visible
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0.2, y: 18, scale: 0.94 }
              }
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ marginTop: idx === 0 ? 0 : -22, zIndex: idx + 1 }}
              className={`w-full rounded-[34px] border border-white/15 bg-gradient-to-b ${layer.gradient} px-7 pt-4 pb-8 shadow-[0_-4px_20px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.22)] ${layer.textColor}`}
            >
              <span className="block text-[15px] font-medium tracking-tight">{layer.label}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom progress counter */}
      <div className="relative z-10 flex items-end justify-between gap-6">
        <div>
          <div className="font-mono text-[11px] tracking-[0.22em] text-[#A2998E] uppercase">
            OPENING UP THE WORK
          </div>
          <div className="mt-1 text-5xl leading-none font-bold tracking-tight tabular-nums sm:text-6xl">
            {String(progress).padStart(3, '0')}
          </div>
        </div>

        <div className="mb-2 flex-1 max-w-[160px]">
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full bg-gradient-to-r from-[#D5BE95] to-[#F3EDE2] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
