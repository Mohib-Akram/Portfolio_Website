import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Sparkles, Ticket, Trophy, Users } from 'lucide-react';
import { FaInstagram, FaLinkedin } from 'react-icons/fa6';
import confetti from 'canvas-confetti';
import { PORTFOLIO } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

export const Achievements: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const firedRef = useRef(false);

  useEffect(() => {
    if (!inView || firedRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    firedRef.current = true;
    confetti({
      particleCount: 60,
      spread: 65,
      origin: { y: 0.65 },
      colors: ['#3B4EF0', '#22D3EE', '#8B5CF6', '#E6ECFF'],
      disableForReducedMotion: true,
    });
  }, [inView]);

  return (
    <section id="achievements" className="relative z-10 py-20 md:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Hackathons & Community"
          title="Building under pressure & learning with peers"
        />

        <div ref={ref} className="space-y-6">
          {PORTFOLIO.hackathons.map((item, idx) => {
            const isWinnerCard = item.id === 'bahria-agentic-ai';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="featured-border"
              >
                <div className="holo-sheen rounded-[18px] bg-bg-secondary/95 backdrop-blur-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center gap-6 relative">
                  {/* Ticket punch notches */}
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-bg-primary border border-glass-border"
                  />
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-bg-primary border border-glass-border"
                  />

                  {/* Left stub */}
                  <div className="flex md:flex-col items-center md:items-center gap-3 md:w-32 md:pr-6 md:border-r md:border-dashed border-glass-border shrink-0">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-glow ${
                        isWinnerCard
                          ? 'bg-gradient-to-br from-amber-400 via-cyan-400 to-indigo-500'
                          : 'bg-gradient-to-br from-accent-primary via-accent-secondary to-accent-violet'
                      }`}
                    >
                      {isWinnerCard ? (
                        <Trophy className="w-7 h-7 text-[#060D1F]" />
                      ) : (
                        <Ticket className="w-7 h-7 text-white" />
                      )}
                    </div>
                    <div className="md:text-center">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-accent-secondary">
                        {item.badge}
                      </p>
                      <p className="font-display font-bold text-sm text-text">
                        {isWinnerCard ? '31 Teams' : 'Hackathon Pass'}
                      </p>
                    </div>
                  </div>

                  {/* Right details */}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent-secondary/15 text-accent-secondary border border-accent-secondary/35">
                        <Sparkles className="w-3 h-3" />
                        {item.event}
                      </span>
                      {item.result && item.result.trim().length > 0 ? (
                        <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/35">
                          {item.result}
                        </span>
                      ) : item.resultPlaceholder ? (
                        <span
                          title="Placeholder: update hackathonResult in src/data/portfolio.ts"
                          className="font-mono text-[10px] px-2.5 py-1 rounded-full border border-dashed border-glass-border text-text-subtle"
                        >
                          Result: Update in portfolio.ts
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-text">
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                      {item.summary}
                    </p>

                    {item.links && item.links.length > 0 && (
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {item.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-glass-border bg-glass-bg hover:border-accent-secondary/50 text-xs font-medium text-text transition-colors"
                          >
                            {link.kind === 'linkedin' ? (
                              <FaLinkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                            ) : (
                              <FaInstagram className="w-3.5 h-3.5 text-[#E1306C]" />
                            )}
                            {link.label}
                            <ExternalLink className="w-3 h-3 text-text-subtle" />
                          </a>
                        ))}
                      </div>
                    )}

                    {item.communityNote && (
                      <p className="flex items-center gap-2 text-xs sm:text-sm text-text-muted pt-2 border-t border-glass-border">
                        <Users className="w-4 h-4 text-accent-violet shrink-0" />
                        {item.communityNote}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
