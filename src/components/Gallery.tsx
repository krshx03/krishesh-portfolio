import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Camera, ExternalLink, ImagePlus, X } from 'lucide-react';
import { PORTFOLIO_DATA, type GalleryItem } from '../data/portfolio';
import { InstagramIcon } from './SocialIcons';

export function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.94', 'center 0.52'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 125,
    damping: 22,
    mass: 0.45,
  });

  const boardScale = useTransform(smooth, [0, 1], [0.96, 1]);
  const boardY = useTransform(smooth, [0, 1], [32, 0]);

  // Polaroids start scattered & rotated, then converge cleanly into their pinned grid spots as you scroll
  const p0Rotate = useTransform(smooth, [0, 1], [-11, -2]);
  const p0Y = useTransform(smooth, [0, 1], [44, 0]);

  const p1Rotate = useTransform(smooth, [0, 1], [9, 1]);
  const p1Y = useTransform(smooth, [0, 1], [68, 0]);

  const p2Rotate = useTransform(smooth, [0, 1], [-8, -1]);
  const p2Y = useTransform(smooth, [0, 1], [52, 0]);

  const p3Rotate = useTransform(smooth, [0, 1], [12, 2]);
  const p3Y = useTransform(smooth, [0, 1], [76, 0]);

  const polaroidMotions = [
    { rotate: p0Rotate, y: p0Y },
    { rotate: p1Rotate, y: p1Y },
    { rotate: p2Rotate, y: p2Y },
    { rotate: p3Rotate, y: p3Y },
  ];

  return (
    <section ref={ref} id="gallery" className="overflow-hidden py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-widest text-[#7A6F64] uppercase">
              Folio 05 · Polaroid Contact Sheet
            </span>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#1C1917] sm:text-4xl">
              Instagram &amp; Press Visuals
            </h2>
          </div>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href={PORTFOLIO_DATA.profile.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-md border border-[#1C1917]/25 bg-[#FCF9F2] px-4 py-2 font-mono text-xs font-semibold text-[#1C1917] shadow-[2px_2px_0px_#C4452B]"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#C4452B]" />
            See 18 Posts on {PORTFOLIO_DATA.profile.handle}
            <ExternalLink className="h-3 w-3 text-[#6B6258]" />
          </motion.a>
        </div>

        <motion.div
          style={{ scale: boardScale, y: boardY }}
          className="paper-kraft rounded-2xl p-5 sm:p-8"
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PORTFOLIO_DATA.gallery.map((item, idx) => (
              <motion.div
                key={item.id}
                style={polaroidMotions[idx % 4]}
                whileHover={{ rotate: 0, y: -8, scale: 1.03, zIndex: 20 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="paper-polaroid relative flex flex-col rounded-md p-3 pb-5 transition-shadow hover:shadow-2xl"
              >
                {/* Washi tape on top of each Polaroid */}
                <div
                  aria-hidden="true"
                  className="washi-tape absolute -top-2.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2"
                />

                {item.imageUrl ? (
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="group relative aspect-square w-full overflow-hidden rounded-sm border border-[#E2D6C3] bg-[#1B1917] text-left"
                  >
                    {item.id === 'ig-avatar' ? (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#26201D] to-[#12100E] p-4">
                        <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-[#FCF9F2] shadow-lg transition-transform duration-500 group-hover:scale-105">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="h-full w-full scale-115 object-cover"
                          />
                        </div>
                        <span className="mt-2 font-mono text-[10px] tracking-widest text-[#E5B96F]">
                          @KRISHESHPANDEY
                        </span>
                      </div>
                    ) : (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute right-2 bottom-2 rounded bg-black/70 px-2 py-0.5 font-mono text-[9px] text-white">
                      CLICK TO ZOOM
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-square w-full flex-col items-center justify-center rounded-sm border border-dashed border-[#CBBBA3] bg-[#F4ECE0] p-4 text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4C6B2] bg-[#FCF9F2] text-[#C4452B]">
                      <ImagePlus className="h-5 w-5" />
                    </div>
                    <span className="mt-2.5 font-mono text-[10px] font-semibold tracking-wider text-[#6D645B] uppercase">
                      {item.sourceLabel}
                    </span>
                  </div>
                )}

                <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#7A6F64]">
                  <span className="inline-flex items-center gap-1">
                    <Camera className="h-3 w-3 text-[#C4452B]" />
                    {item.sourceLabel}
                  </span>
                  <span>{item.dateStamp}</span>
                </div>

                <h3 className="font-display mt-1.5 text-base font-bold text-[#1C1917]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#575049]">
                  {item.caption}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedItem && selectedItem.imageUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/75 p-4 backdrop-blur-xs"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, rotate: -3, y: 24 }}
              animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 16 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="paper-polaroid relative max-w-xl rounded-lg p-4 pb-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close Polaroid preview"
                onClick={() => setSelectedItem(null)}
                className="absolute top-5 right-5 z-10 flex h-8 w-8 items-center justify-center rounded-md border border-[#D4C6B2] bg-[#FCF9F2] text-[#1C1917]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                className="max-h-[68vh] w-full rounded-sm bg-[#181513] object-contain"
              />
              <div className="pt-3">
                <div className="font-mono text-[11px] font-semibold text-[#C4452B]">
                  {selectedItem.sourceLabel} · {selectedItem.dateStamp}
                </div>
                <h3 className="font-display mt-1 text-xl font-bold text-[#1C1917]">
                  {selectedItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#4E4740]">{selectedItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
