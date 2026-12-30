import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { NAV_ITEMS, PORTFOLIO } from '../../data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 mt-16">
      {/* Gradient divider */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-accent-secondary/60 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div className="space-y-3">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-primary via-accent-secondary to-accent-violet p-[1.5px]">
                <span className="w-full h-full rounded-[10px] bg-bg-secondary flex items-center justify-center font-display font-bold text-xs text-text">
                  {PORTFOLIO.meta.initials}
                </span>
              </span>
              <span className="font-display font-bold text-text">{PORTFOLIO.meta.name}</span>
            </a>
            <p className="text-sm text-text-muted max-w-xs leading-relaxed">
              {PORTFOLIO.meta.tagline}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-text-subtle mb-3">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-text-muted hover:text-accent-secondary transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Back to top */}
          <div className="flex flex-col md:items-end gap-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-text-subtle">
              Connect
            </h3>
            <div className="flex items-center gap-3">
              <a
                href={PORTFOLIO.meta.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl border border-glass-border bg-glass-bg flex items-center justify-center text-text-muted hover:text-text hover:border-accent-secondary/50 transition-colors"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href={PORTFOLIO.meta.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl border border-glass-border bg-glass-bg flex items-center justify-center text-text-muted hover:text-text hover:border-accent-secondary/50 transition-colors"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PORTFOLIO.meta.email}`}
                aria-label="Email"
                className="w-10 h-10 rounded-xl border border-glass-border bg-glass-bg flex items-center justify-center text-text-muted hover:text-text hover:border-accent-secondary/50 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 text-xs font-mono text-text-muted hover:text-accent-secondary transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Back to top
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-glass-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-subtle">
          <p>© 2026 {PORTFOLIO.meta.name}. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Tip: try typing <span className="text-accent-secondary">hire me</span> anywhere
          </p>
        </div>
      </div>
    </footer>
  );
};
