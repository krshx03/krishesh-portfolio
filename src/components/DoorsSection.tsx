import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, Sparkles, X } from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type ClotheslinePrint,
  type DoorConfig,
  type RoomCard,
} from '../data/portfolio';

interface DoorsSectionProps {
  activeDoorId: string | null;
  onOpenDoor: (doorId: string) => void;
  onCloseDoor: () => void;
}

function CardPreview({ card }: { card: RoomCard }) {
  if (card.previewType === 'instagram' && card.imageUrl) {
    return (
      <div className="mx-auto flex w-full max-w-[230px] flex-col items-center rounded-[28px] border-4 border-[#1C1B19] bg-[#161413] p-5 text-center text-white shadow-xl">
        <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-[#E5B96F]">
          <img src={card.imageUrl} alt={card.title} className="h-full w-full scale-115 object-cover" />
        </div>
        <div className="mt-3 text-sm font-bold">{card.title}</div>
        <div className="font-mono text-[10px] text-[#E5B96F]">@krisheshpandey</div>
        <div className="mt-3 grid w-full grid-cols-3 gap-1.5 rounded-xl bg-white/5 p-2 font-mono text-[10px]">
          <div>
            <div className="font-bold text-white">13K+</div>
            <div className="text-zinc-400">Followers</div>
          </div>
          <div>
            <div className="font-bold text-white">65</div>
            <div className="text-zinc-400">Following</div>
          </div>
          <div>
            <div className="font-bold text-white">18</div>
            <div className="text-zinc-400">Posts</div>
          </div>
        </div>
      </div>
    );
  }

  if (card.imageUrl) {
    return (
      <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[26px] border-[5px] border-[#1D1C1A] bg-[#141312] shadow-xl">
        <div className="flex items-center justify-between px-4 py-2 font-mono text-[9px] text-zinc-400">
          <span>9:41</span>
          <span className="h-2.5 w-12 rounded-full bg-black" />
          <span>5G</span>
        </div>
        <img
          src={card.imageUrl}
          alt={card.title}
          className="aspect-[4/3] w-full object-cover object-top"
        />
        <div className="bg-[#1C1B19] p-3 text-left">
          <div className="font-mono text-[9px] text-[#D8B979]">{card.tag}</div>
          <div className="mt-0.5 text-xs font-semibold text-white">{card.title}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex aspect-[4/3] w-full max-w-[250px] flex-col justify-between rounded-[24px] border-4 border-[#1D1C1A] bg-gradient-to-br from-[#23211E] to-[#131210] p-4 text-white shadow-xl">
      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
        <span>SYSTEM · AI</span>
        <Sparkles className="h-3.5 w-3.5 text-[#D8B979]" />
      </div>
      <div>
        <div className="text-lg font-bold">{card.title}</div>
        <div className="mt-1 text-xs text-zinc-400">{card.subtitle}</div>
      </div>
    </div>
  );
}

function RoomView({
  door,
  onBack,
}: {
  door: DoorConfig;
  onBack: () => void;
}) {
  const [zoomPrint, setZoomPrint] = useState<ClotheslinePrint | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 16 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg-page)] p-3 sm:p-6"
    >
      <div className="mx-auto max-w-3xl overflow-hidden rounded-[34px] border border-[var(--border-soft)] bg-[var(--bg-elevated)] shadow-2xl">
        {/* Room top bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--border-soft)] bg-[var(--bg-elevated)]/90 px-5 py-4 backdrop-blur-md">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--bg-pill)] px-4 py-2 text-xs font-semibold text-[var(--text-main)] hover:opacity-80"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to the doors
          </button>

          <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            {door.plaque}
          </span>
        </div>

        {/* Room header */}
        <div className="px-6 pt-8 pb-6 sm:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-5xl">
            {door.label}
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--text-muted)]">
            {door.intro}
          </p>
        </div>

        {door.type === 'cards' && door.cards && (
          <div className="space-y-6 px-5 pb-12 sm:px-8">
            {door.cards.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.12 }}
                className="sticky top-20 rounded-[28px] border border-[var(--border-soft)] bg-[var(--bg-page)] p-5 shadow-[0_14px_36px_rgba(0,0,0,0.12)] sm:p-7"
              >
                <CardPreview card={card} />

                <div className="mt-6 flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.iconBg} font-mono text-xs font-bold text-white shadow-sm`}
                  >
                    {card.iconLabel}
                  </div>
                  <span className="font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                    {card.tag}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-[var(--text-main)]">
                  {card.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">{card.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {card.description}
                </p>

                <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-soft)] pt-3 text-xs text-[var(--text-muted)]">
                  <span className="h-2 w-2 rounded-full bg-[#688062]" />
                  <span>{card.footnote}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {door.type === 'clothesline' && door.prints && (
          <div className="pb-10">
            <div className="px-6 pb-4 font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase sm:px-8">
              — Scroll &amp; tap any print to inspect
            </div>

            <div className="relative bg-[#1B1A18] px-5 pt-10 pb-12 text-white sm:px-8">
              <div className="mb-8">
                <div className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
                  01 — CURATED ARCHIVE · @KRISHESHPANDEY
                </div>
                <h3 className="mt-2 text-2xl font-bold">
                  Krishesh <span className="font-normal text-zinc-400">Visual Line</span>
                </h3>
              </div>

              {/* Horizontal hanging clothesline wire */}
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-0 left-0 h-[1.5px] bg-white/30"
                />

                <div className="flex snap-x gap-6 overflow-x-auto pt-3 pb-4">
                  {door.prints.map((print) => (
                    <motion.button
                      key={print.id}
                      type="button"
                      whileHover={{ rotate: 0, y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setZoomPrint(print)}
                      style={{ rotate: `${print.tilt}deg` }}
                      className="group relative w-[230px] shrink-0 snap-center text-left focus:outline-none sm:w-[250px]"
                    >
                      {/* Wooden clothespin */}
                      <div
                        aria-hidden="true"
                        className="mx-auto -mb-2.5 h-6 w-3.5 rounded-sm bg-gradient-to-b from-[#D2B082] to-[#9E7B4F] shadow-md"
                      >
                        <div className="mx-auto mt-2 h-1 w-1.5 rounded-full bg-[#4F3B20]" />
                      </div>

                      <div className="rounded-sm border-[6px] border-[#F8F6F0] bg-[#F8F6F0] shadow-2xl">
                        {print.imageUrl ? (
                          <img
                            src={print.imageUrl}
                            alt={print.title}
                            className="aspect-[4/5] w-full object-cover object-top"
                          />
                        ) : (
                          <div className="flex aspect-[4/5] w-full flex-col justify-between bg-[#151412] p-5 text-[#F4F1EB]">
                            <span className="font-mono text-[10px] tracking-widest text-[#D8B979]">
                              {print.subtitle}
                            </span>
                            <div className="font-serif text-2xl leading-snug italic">
                              &ldquo;Good design is felt before it is noticed.&rdquo;
                            </div>
                            <span className="font-mono text-[10px] text-zinc-400">
                              KRISHESH PANDEY
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="mt-3 px-1">
                        <div className="text-xs font-semibold text-white">{print.title}</div>
                        <div className="font-mono text-[10px] text-zinc-400">{print.subtitle}</div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-zinc-400">
                <span>Public Instagram &amp; Press Prints</span>
                <a
                  href={PORTFOLIO_DATA.profile.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#D8B979] hover:underline"
                >
                  Open Instagram <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox for Clothesline Print */}
      <AnimatePresence>
        {zoomPrint && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomPrint(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md rounded-2xl bg-[#FAF8F4] p-4 text-[#181715] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close print"
                onClick={() => setZoomPrint(null)}
                className="absolute top-5 right-5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white"
              >
                <X className="h-4 w-4" />
              </button>
              {zoomPrint.imageUrl && (
                <img
                  src={zoomPrint.imageUrl}
                  alt={zoomPrint.title}
                  className="max-h-[65vh] w-full rounded-lg bg-[#151412] object-contain"
                />
              )}
              <div className="pt-3">
                <div className="font-mono text-[10px] font-semibold text-[#8C4626]">
                  {zoomPrint.subtitle}
                </div>
                <div className="mt-1 text-lg font-bold">{zoomPrint.title}</div>
                <p className="mt-1 text-xs text-[#57524C]">{zoomPrint.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function DoorsSection({
  activeDoorId,
  onOpenDoor,
  onCloseDoor,
}: DoorsSectionProps) {
  const { doors } = PORTFOLIO_DATA;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [openingDoorId, setOpeningDoorId] = useState<string | null>(null);

  const currentDoor = doors[selectedIndex];
  const nextDoor = doors[(selectedIndex + 1) % doors.length];
  const activeRoomDoor = doors.find((d) => d.id === activeDoorId) ?? null;

  const handleEnterDoor = (door: DoorConfig) => {
    setOpeningDoorId(door.id);
    setTimeout(() => {
      onOpenDoor(door.id);
      setOpeningDoorId(null);
    }, 520);
  };

  return (
    <section
      id="doors"
      className="relative overflow-hidden bg-[var(--bg-door-wall)] pt-14 pb-16 transition-colors duration-400 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-4xl leading-[1.05] font-extrabold tracking-tight text-[var(--text-main)] sm:text-5xl"
        >
          Magic happens
          <br />
          behind the doors
        </motion.h2>

        <div className="my-6 h-px w-full bg-[var(--border-soft)]" />

        {/* Active door title & controls */}
        <div className="flex items-start justify-between gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentDoor.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="text-2xl font-bold text-[var(--text-main)] sm:text-3xl">
                {currentDoor.label}
              </h3>
              <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                {currentDoor.tagline}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous door"
              onClick={() =>
                setSelectedIndex((prev) => (prev - 1 + doors.length) % doors.length)
              }
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg-pill)] text-[var(--text-main)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next door"
              onClick={() => setSelectedIndex((prev) => (prev + 1) % doors.length)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg-pill)] text-[var(--text-main)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Carousel dots */}
        <div className="mt-4 flex items-center gap-2">
          {doors.map((door, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={door.id}
                type="button"
                aria-label={`Select ${door.label} door`}
                onClick={() => setSelectedIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  active ? 'w-6 bg-[var(--text-main)]' : 'w-2 bg-[var(--text-muted)]/40'
                }`}
              />
            );
          })}
        </div>

        {/* 3D Arched Doors Stage */}
        <div className="relative mt-10 flex items-end gap-8">
          {/* Primary centered arched door */}
          <div className="relative mx-auto w-full max-w-[270px]" style={{ perspective: '1300px' }}>
            {/* White / cream molded arch frame */}
            <div className="relative rounded-t-[150px] border-[10px] border-b-0 border-[#F6F4EF] bg-white px-2.5 pt-2.5 shadow-[0_24px_48px_rgba(0,0,0,0.18)]">
              {/* Glowing white portal behind the door */}
              <div className="relative h-[340px] w-full overflow-hidden rounded-t-[135px] bg-white sm:h-[370px]">
                {/* Swinging 3D Door Leaf */}
                <motion.button
                  type="button"
                  onClick={() => handleEnterDoor(currentDoor)}
                  animate={
                    openingDoorId === currentDoor.id
                      ? { rotateY: -82, scale: 1.04 }
                      : { rotateY: 0, scale: 1 }
                  }
                  whileHover={{ rotateY: -14 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    transformOrigin: 'left center',
                    backgroundColor: currentDoor.color,
                  }}
                  className="door-fluted relative flex h-full w-full cursor-pointer flex-col items-center justify-between rounded-t-[135px] pt-24 pb-8 text-center shadow-inner focus:outline-none"
                >
                  {/* Brushed Brass Plaque */}
                  <div className="brass-plaque relative rounded-sm px-5 py-2.5 text-[#221D12]">
                    <span className="absolute top-1/2 left-1.5 h-1 w-1 -translate-y-1/2 rounded-full bg-[#7A612B]" />
                    <span className="absolute top-1/2 right-1.5 h-1 w-1 -translate-y-1/2 rounded-full bg-[#7A612B]" />
                    <span className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase">
                      {currentDoor.plaque}
                    </span>
                  </div>

                  {/* Brass Handle + Keyhole on right side */}
                  <div className="mr-5 self-end">
                    <div className="relative flex flex-col items-end">
                      <div className="h-3.5 w-14 rounded-full bg-gradient-to-b from-[#EFE0A8] via-[#C6A24C] to-[#8C6D24] shadow-md" />
                      <div className="mt-3 mr-1 flex h-6 w-3 items-center justify-center rounded-full bg-gradient-to-b from-[#E5CF8B] to-[#98762B] shadow">
                        <div className="h-3 w-1 rounded-full bg-[#241D0E]" />
                      </div>
                    </div>
                  </div>

                  <span className="rounded-full bg-black/25 px-3 py-1 font-mono text-[10px] tracking-widest text-white/85 uppercase backdrop-blur-xs">
                    Tap to open door
                  </span>
                </motion.button>
              </div>
            </div>

            {/* Baseboard molding */}
            <div className="h-3 w-full rounded-b-sm bg-[#EBE7DF] shadow" />
          </div>

          {/* Neighboring door peeking from right edge */}
          <button
            type="button"
            onClick={() => setSelectedIndex((prev) => (prev + 1) % doors.length)}
            aria-label={`Switch to ${nextDoor.label}`}
            className="hidden w-[110px] shrink-0 translate-x-4 cursor-pointer opacity-75 transition-opacity hover:opacity-100 sm:block"
          >
            <div className="rounded-t-[100px] border-[8px] border-b-0 border-[#F6F4EF] bg-white px-2 pt-2">
              <div
                style={{ backgroundColor: nextDoor.color }}
                className="door-fluted flex h-[290px] w-full items-start justify-center rounded-t-[90px] pt-20"
              >
                <div className="brass-plaque rounded-sm px-2 py-1 text-[8px] font-bold text-[#221D12]">
                  {nextDoor.plaque}
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Opened Door Room Modal */}
      <AnimatePresence>
        {activeRoomDoor && <RoomView door={activeRoomDoor} onBack={onCloseDoor} />}
      </AnimatePresence>
    </section>
  );
}
