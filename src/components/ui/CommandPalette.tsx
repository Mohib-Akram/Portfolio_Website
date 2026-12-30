import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  ExternalLink,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { NAV_ITEMS, PORTFOLIO } from '../../data/portfolio';
import type { Theme } from '../../hooks/useTheme';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  onNotify: (msg: string) => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onNotify,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const navActions: PaletteAction[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Sections',
      label: `Jump to ${item.label}`,
      icon: <ArrowRight className="w-4 h-4 text-accent-secondary" />,
      run: () => {
        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    }));

    return [
      ...navActions,
      {
        id: 'action-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
        icon:
          theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-accent-primary" />
          ),
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'action-cv',
        group: 'Actions',
        label: 'Download CV (PDF)',
        hint: 'Muhammad_Mohib_Akram_CV.pdf',
        icon: <Download className="w-4 h-4 text-accent-secondary" />,
        run: () => {
          const link = document.createElement('a');
          link.href = PORTFOLIO.meta.cvPath;
          link.download = 'Muhammad_Mohib_Akram_CV.pdf';
          link.click();
          onNotify('Starting CV download...');
          onClose();
        },
      },
      {
        id: 'link-hisaab',
        group: 'Links',
        label: 'Open Hisaab.Bot Live Site',
        hint: 'hisaabbot.netlify.app',
        icon: <ExternalLink className="w-4 h-4 text-emerald-400" />,
        run: () => {
          window.open('https://hisaabbot.netlify.app/', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'link-github',
        group: 'Links',
        label: 'Open GitHub Profile',
        icon: <FaGithub className="w-4 h-4" />,
        run: () => {
          window.open(PORTFOLIO.meta.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'link-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        icon: <FaLinkedin className="w-4 h-4 text-[#0A66C2]" />,
        run: () => {
          window.open(PORTFOLIO.meta.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [theme, onToggleTheme, onClose, onNotify]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-xl rounded-2xl border border-glass-border bg-bg-secondary/95 backdrop-blur-xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-glass-border">
              <Search className="w-4 h-4 text-text-muted shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to a section, toggle theme, open links..."
                className="w-full bg-transparent text-sm text-text placeholder:text-text-subtle focus:outline-none"
              />
              <kbd className="hidden sm:inline-block font-mono text-[10px] px-2 py-0.5 rounded border border-glass-border text-text-muted">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="text-center text-sm text-text-muted py-8">No matching commands.</p>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.run}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-colors ${
                      idx === activeIndex
                        ? 'bg-accent-primary/20 text-text border border-accent-secondary/35'
                        : 'text-text-muted border border-transparent hover:bg-glass-bg'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-glass-bg border border-glass-border flex items-center justify-center shrink-0">
                        {item.icon}
                      </span>
                      <span>
                        <span className="block font-medium text-text">{item.label}</span>
                        {item.hint && (
                          <span className="block font-mono text-[11px] text-text-subtle">
                            {item.hint}
                          </span>
                        )}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-text-subtle">
                      {item.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
