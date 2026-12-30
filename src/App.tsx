import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_ITEMS } from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useReducedMotionSafe } from './hooks/useReducedMotionSafe';
import { useHireMeEasterEgg } from './hooks/useHireMeEasterEgg';
import { BackgroundMesh } from './components/layout/BackgroundMesh';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Preloader } from './components/ui/Preloader';
import { CustomCursor } from './components/ui/CustomCursor';
import { BackToTop } from './components/ui/BackToTop';
import { CommandPalette } from './components/ui/CommandPalette';
import { Toast, type ToastMessage } from './components/ui/Toast';
import { Hero } from './components/sections/Hero';

// Lazy-load below-the-fold sections for faster initial load (Lighthouse 90+)
const About = lazy(() =>
  import('./components/sections/About').then((m) => ({ default: m.About }))
);
const Skills = lazy(() =>
  import('./components/sections/Skills').then((m) => ({ default: m.Skills }))
);
const Experience = lazy(() =>
  import('./components/sections/Experience').then((m) => ({ default: m.Experience }))
);
const Projects = lazy(() =>
  import('./components/sections/Projects').then((m) => ({ default: m.Projects }))
);
const Achievements = lazy(() =>
  import('./components/sections/Achievements').then((m) => ({ default: m.Achievements }))
);
const Education = lazy(() =>
  import('./components/sections/Education').then((m) => ({ default: m.Education }))
);
const Certification = lazy(() =>
  import('./components/sections/Certification').then((m) => ({ default: m.Certification }))
);
const Contact = lazy(() =>
  import('./components/sections/Contact').then((m) => ({ default: m.Contact }))
);

const SectionFallback: React.FC = () => (
  <div className="py-20 flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-glass-border border-t-accent-secondary animate-spin" />
  </div>
);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotionSafe();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useScrollSpy(sectionIds);

  const notify = useCallback((text: string, tone: 'success' | 'info' = 'success') => {
    setToast({ id: Date.now(), text, tone });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3000);
  }, []);

  // Easter egg: typing "hire me" anywhere on the page triggers confetti & scrolls to Contact
  useHireMeEasterEgg(() => {
    notify('Confetti unlocked — let’s connect below!', 'info');
  });

  // Global Cmd/Ctrl + K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-text selection:bg-accent-primary/35">
        {/* Intro SVG Stroke Preloader */}
        <Preloader reducedMotion={reducedMotion} />

        {/* Ambient Background */}
        <BackgroundMesh />

        {/* Global Scroll Progress Bar */}
        <ScrollProgress />

        {/* Desktop-only Custom Cursor */}
        <CustomCursor disabled={reducedMotion} />

        {/* Sticky Glass Navbar */}
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        {/* Main Content */}
        <main className="relative z-10">
          <Hero />

          <Suspense fallback={<SectionFallback />}>
            <About />
            <Skills />
            <Experience />
            <Projects onNotify={notify} />
            <Achievements />
            <Education />
            <Certification />
            <Contact onNotify={notify} />
          </Suspense>
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Circular Back-to-Top Progress Button */}
        <BackToTop />

        {/* Command Palette (Ctrl/Cmd + K) */}
        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNotify={notify}
        />

        {/* Toast Notification */}
        <Toast toast={toast} />
      </div>
    </MotionConfig>
  );
}

export default App;
