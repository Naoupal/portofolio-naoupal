import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import { useGitHubData } from './hooks/useGitHubData';
import { CustomCursor, Navbar, Preloader, ScrollProgress } from './site/chrome';
import { About, Hero } from './site/HeroAbout';
import { Experience, Journey } from './site/ExperienceJourney';
import { Archive, Projects } from './site/Projects';
import { Contact, Contributions } from './site/ContribContact';
import { LenisContext } from './site/ui';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const github = useGitHubData();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const instance = new Lenis({ duration: 1.2, smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => {
      instance.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    setLenis(instance);
    return () => {
      cancelAnimationFrame(raf);
      instance.destroy();
    };
  }, []);

  // kunci scroll saat preloader tampil
  useEffect(() => {
    if (loading) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = loading ? 'hidden' : '';
  }, [loading, lenis]);

  const done = useCallback(() => setLoading(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <LenisContext.Provider value={lenis}>
        <AnimatePresence>{loading && <Preloader onDone={done} />}</AnimatePresence>
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <main className="overflow-x-clip">
          <Hero ready={!loading} />
          <About />
          <Experience />
          <Journey />
          <Projects />
          <Archive
            repos={github.repos}
            loading={github.loading}
            isLive={github.isLive}
            onRefresh={github.refresh}
          />
          <Contributions />
          <Contact />
        </main>
      </LenisContext.Provider>
    </MotionConfig>
  );
}
