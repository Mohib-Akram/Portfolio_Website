import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO } from '../../data/portfolio';
import type { Theme } from '../../hooks/useTheme';
import { ThemeToggle } from '../ui/ThemeToggle';

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  theme,
  onToggleTheme,
  onOpenPalette,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-xl border-b border-glass-border shadow-sm'
            : 'bg-transparent border-b border-transparent'
        }`}
        style={{ backgroundColor: scrolled ? 'var(--nav-bg)' : undefined }}
      >
        <nav
          aria-label="Primary navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              jumpTo('home');
            }}
            className="flex items-center gap-2.5 group"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-primary via-accent-secondary to-accent-violet p-[1.5px] shrink-0">
              <span className="w-full h-full rounded-[10px] bg-bg-secondary flex items-center justify-center font-display font-bold text-xs tracking-tight text-text group-hover:text-accent-secondary transition-colors">
                {PORTFOLIO.meta.initials}
              </span>
            </span>
            <span className="hidden sm:inline font-display font-semibold text-sm text-text tracking-tight">
              Mohib<span className="text-accent-secondary">.dev</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1 rounded-2xl border border-glass-border bg-glass-bg/70 backdrop-blur-md px-1.5 py-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="relative">
                  <button
                    type="button"
                    onClick={() => jumpTo(item.id)}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-xl transition-colors ${
                      isActive ? 'text-text' : 'text-text-muted hover:text-text'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-accent-primary/20 border border-accent-secondary/30 -z-10"
                      />
                    )}
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute left-3 right-3 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="hidden sm:inline-flex items-center gap-2 h-9 px-3 rounded-xl border border-glass-border bg-glass-bg hover:bg-glass-hover hover:border-accent-secondary/40 text-xs text-text-muted hover:text-text transition-colors"
            >
              <Command className="w-3.5 h-3.5" />
              <span className="font-mono text-[10px]">Ctrl K</span>
            </button>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-glass-border bg-glass-bg text-text hover:border-accent-secondary/40 transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile slide-in drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="absolute top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-bg-secondary/95 backdrop-blur-xl border-l border-glass-border p-6 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-display font-bold text-text">
                    Mohib<span className="text-accent-secondary">.dev</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="w-8 h-8 rounded-lg border border-glass-border bg-glass-bg flex items-center justify-center text-text"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <ul className="space-y-1.5">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => jumpTo(item.id)}
                          className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-accent-primary/20 text-text border border-accent-secondary/35'
                              : 'text-text-muted hover:text-text hover:bg-glass-bg'
                          }`}
                        >
                          {item.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-6 border-t border-glass-border space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPalette();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-glass-border bg-glass-bg text-xs text-text-muted hover:text-text"
                >
                  <Command className="w-3.5 h-3.5" />
                  Open Command Palette
                </button>
                <p className="text-[11px] text-center text-text-subtle">
                  {PORTFOLIO.meta.location}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
