import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, FolderGit2, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio';

const CATEGORIES = ['All', 'Web Dev', 'AI & Tech', 'Creator Tools'] as const;

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.92', 'center 0.52'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 135,
    damping: 22,
    mass: 0.45,
  });

  // Cards start clustered/fanned like a stack of paper files and fan into neat alignment on scroll
  const leftX = useTransform(smooth, [0, 1], [56, 0]);
  const leftRotate = useTransform(smooth, [0, 1], [-6, 0]);
  const centerY = useTransform(smooth, [0, 1], [36, 0]);
  const centerScale = useTransform(smooth, [0, 1], [0.94, 1]);
  const rightX = useTransform(smooth, [0, 1], [-56, 0]);
  const rightRotate = useTransform(smooth, [0, 1], [6, 0]);

  const cardMotion = [
    { x: leftX, rotate: leftRotate },
    { y: centerY, scale: centerScale },
    { x: rightX, rotate: rightRotate },
  ];

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((project) => project.category === selectedCategory);

  return (
    <section ref={sectionRef} id="projects" className="overflow-hidden py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-widest text-[#7A6F64] uppercase">
              Folio 04 · Project Dossiers
            </span>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#1C1917] sm:text-4xl">
              Selected Builds &amp; Concepts
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className="relative rounded-md border border-[#D5C5AD] bg-[#FCF9F2] px-3.5 py-1.5 font-mono text-xs font-medium text-[#4E4740] transition-colors hover:bg-[#EFE6D5]"
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectTab"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-md border border-[#1C1917] bg-[#1C1917] shadow-[2px_2px_0px_#C4452B]"
                    />
                  )}
                  <span className={`relative z-10 ${active ? 'text-[#FCF9F2]' : ''}`}>
                    {category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                style={selectedCategory === 'All' ? cardMotion[index % 3] : undefined}
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                whileHover={{ y: -6, rotate: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="paper-sheet relative flex flex-col justify-between rounded-xl p-6 transition-shadow hover:shadow-2xl"
              >
                {/* Folded paper corner */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-8 w-8 bg-gradient-to-bl from-[#E2D5C1] via-[#EDE3D3] to-transparent"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                />

                <div>
                  <div className="flex items-center justify-between gap-2 pr-5">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[#C4452B] uppercase">
                      {project.folio} · {project.category}
                    </span>
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[10px] font-medium ${
                        project.isPlaceholder
                          ? 'border-[#B88A36]/40 bg-[#B88A36]/15 text-[#7A5612]'
                          : 'border-[#2F5444]/40 bg-[#2F5444]/10 text-[#254537]'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="font-display mt-3.5 text-xl font-bold text-[#1C1917]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E4740]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#DFD3C0] bg-[#F5EFE4] px-2 py-0.5 font-mono text-[11px] text-[#4E4740]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-dashed border-[#D8CBB8] pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="font-mono text-xs font-semibold text-[#C4452B] transition-colors hover:text-[#8E2D1A]"
                    >
                      Open Dossier →
                    </button>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#5E564E] hover:text-[#1C1917]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/60 p-4 backdrop-blur-xs"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="paper-sheet relative w-full max-w-lg rounded-2xl p-6 sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close project dossier"
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-md border border-[#D4C6B2] bg-[#F5EFE4] text-[#1C1917]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs font-semibold tracking-wider text-[#C4452B] uppercase">
                {activeProject.folio} · {activeProject.category} · {activeProject.status}
              </span>
              <h3 className="font-display mt-3 text-2xl font-bold text-[#1C1917]">
                {activeProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#463F39]">
                {activeProject.longDescription}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#D8CBB8] bg-[#F5EFE4] px-2.5 py-1 font-mono text-xs text-[#3E3832]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 border-t border-dashed border-[#D8CBB8] pt-4">
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D4C6B2] bg-[#F5EFE4] px-4 py-2 font-mono text-xs font-semibold text-[#1C1917]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Repository
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-md border border-[#1C1917] bg-[#1C1917] px-4 py-2 font-mono text-xs font-semibold text-[#FCF9F2]"
                >
                  Close Sheet
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
