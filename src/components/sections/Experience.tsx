import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, ChevronDown, MapPin } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string>(PORTFOLIO.experience[0].id);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" className="relative z-10 py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Industry internships & production engineering"
          subtitle="Click any role to expand or collapse details as the timeline draws on scroll."
        />

        <div ref={containerRef} className="relative">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-glass-border"
          />
          {/* Scroll-drawn gradient line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute top-0 bottom-0 left-5 md:left-1/2 md:-translate-x-1/2 w-[2px] origin-top bg-gradient-to-b from-accent-primary via-accent-secondary to-accent-violet"
          />

          <div className="space-y-10">
            {PORTFOLIO.experience.map((exp, idx) => {
              const isLeft = idx % 2 === 0;
              const isExpanded = openId === exp.id;

              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Node marker */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center">
                    {exp.isCurrent && (
                      <span className="absolute w-7 h-7 rounded-full bg-emerald-400/35 animate-ping" />
                    )}
                    <span
                      className={`w-4 h-4 rounded-full border-2 border-bg-primary ${
                        exp.isCurrent
                          ? 'bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.8)]'
                          : 'bg-accent-secondary shadow-glow-cyan'
                      }`}
                    />
                  </div>

                  {/* Card wrapper alternating left / right on desktop */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -36 : 36 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-full pl-12 md:pl-0 md:w-[46%] ${
                      isLeft ? 'md:pr-6' : 'md:pl-6'
                    }`}
                  >
                    <GlassCard
                      hoverable
                      className={`p-5 sm:p-6 transition-all ${
                        exp.isCurrent ? 'border-emerald-400/35' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenId(isExpanded ? '' : exp.id)}
                        aria-expanded={isExpanded}
                        className="w-full text-left flex items-start justify-between gap-3"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            {exp.isCurrent && (
                              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/35">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                Currently working here
                              </span>
                            )}
                            <span className="font-mono text-[11px] text-text-subtle">
                              {exp.period}
                            </span>
                          </div>

                          <h3 className="font-display text-lg sm:text-xl font-bold text-text">
                            {exp.role}
                          </h3>
                          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-accent-secondary font-medium">
                            <span className="inline-flex items-center gap-1.5">
                              <Briefcase className="w-3.5 h-3.5" />
                              {exp.company}
                            </span>
                            {exp.location && (
                              <span className="inline-flex items-center gap-1 text-xs text-text-muted">
                                <MapPin className="w-3 h-3" />
                                {exp.location}
                              </span>
                            )}
                          </p>
                        </div>

                        <ChevronDown
                          className={`w-5 h-5 text-text-muted shrink-0 mt-1 transition-transform duration-300 ${
                            isExpanded ? 'rotate-180 text-accent-secondary' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-4 pt-4 border-t border-glass-border space-y-2 text-sm text-text-muted">
                              {exp.bullets.map((bullet, bIdx) => (
                                <li key={bIdx} className="flex gap-2.5">
                                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-secondary shrink-0" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-4 flex flex-wrap gap-2">
                              {exp.tech.map((tag) => (
                                <span
                                  key={tag}
                                  className="font-mono text-[11px] px-2.5 py-1 rounded-lg border border-glass-border bg-glass-bg text-text-muted"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </GlassCard>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
