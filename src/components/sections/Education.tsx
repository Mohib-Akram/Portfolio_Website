import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';

export const Education: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 55%'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const capLeft = useTransform(smoothProgress, [0, 1], ['0%', '96%']);

  return (
    <section id="education" ref={sectionRef} className="relative z-10 py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic journey stepper"
          subtitle="Scroll to watch the graduation cap progress from Intermediate through Graduation 2027."
        />

        {/* Horizontal progress track (desktop) */}
        <div className="hidden md:block relative max-w-5xl mx-auto mb-12 px-4">
          <div className="h-1.5 rounded-full bg-glass-border overflow-hidden">
            <motion.div
              style={{ scaleX: smoothProgress }}
              className="h-full origin-left bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-violet"
            />
          </div>

          {/* Moving graduation cap icon */}
          <motion.div
            style={{ left: capLeft }}
            aria-hidden="true"
            className="absolute -top-4 -translate-x-1/2 w-10 h-10 rounded-full bg-bg-secondary border-2 border-accent-secondary flex items-center justify-center shadow-glow-cyan text-accent-secondary"
          >
            <GraduationCap className="w-5 h-5" />
          </motion.div>

          {/* Stepper dots */}
          <div className="mt-4 flex justify-between font-mono text-[11px] uppercase tracking-wider text-text-subtle">
            <span>2021 • Intermediate</span>
            <span>2023 • BS CS (SSUET)</span>
            <span>2027 • Graduation</span>
          </div>
        </div>

        {/* Stepper cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PORTFOLIO.education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="h-full"
            >
              <GlassCard
                hoverable
                className={`p-6 h-full flex flex-col justify-between gap-4 ${
                  edu.id === 'bscs' ? 'border-accent-secondary/45 shadow-glow-cyan' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-glass-bg border border-glass-border text-accent-secondary">
                      Step 0{idx + 1} • {edu.stage}
                    </span>
                    <span className="font-mono text-[11px] text-text-subtle">{edu.period}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-text">{edu.degree}</h3>
                  <p className="text-sm font-medium text-accent-secondary">{edu.institution}</p>

                  {edu.highlight && (
                    <span className="inline-block font-mono text-xs px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
                      {edu.highlight}
                    </span>
                  )}

                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                    {edu.details}
                  </p>
                </div>

                <div className="pt-3 border-t border-glass-border flex items-center gap-1.5 text-xs text-text-subtle">
                  <MapPin className="w-3.5 h-3.5 text-accent-secondary" />
                  <span>{edu.location}</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
