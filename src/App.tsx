import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { TopBarAndMenu } from './components/TopBarAndMenu';
import { Hero } from './components/Hero';
import { AboutSkills } from './components/AboutSkills';
import { Achievements } from './components/Achievements';
import { Projects } from './components/Projects';
import { Gallery } from './components/Gallery';
import { Scene3D } from './components/Scene3D';
import { DoorsSection } from './components/DoorsSection';
import { TimelineSection } from './components/TimelineSection';
import { FooterSection } from './components/FooterSection';

export function App() {
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [activeDoorId, setActiveDoorId] = useState<string | null>(null);
  const [hireOpen, setHireOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] transition-colors duration-400">
        <AnimatePresence>{loading && <Preloader onDone={() => setLoading(false)} />}</AnimatePresence>

        <TopBarAndMenu
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onNavigateDoor={(doorId) => setActiveDoorId(doorId)}
          onOpenHire={() => setHireOpen(true)}
        />

        <main>
          <Hero onOpenHire={() => setHireOpen(true)} />
          <AboutSkills />
          <Achievements />
          <Projects />
          <Gallery />
          <Scene3D />
          <DoorsSection
            activeDoorId={activeDoorId}
            onOpenDoor={(doorId) => setActiveDoorId(doorId)}
            onCloseDoor={() => setActiveDoorId(null)}
          />
          <TimelineSection />
        </main>

        <FooterSection
          hireOpen={hireOpen}
          onOpenHire={() => setHireOpen(true)}
          onCloseHire={() => setHireOpen(false)}
          onSelectDoor={(doorId) => setActiveDoorId(doorId)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
