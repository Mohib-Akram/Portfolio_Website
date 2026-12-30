import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

export const Certification: React.FC = () => {
  return (
    <section id="certification" className="relative z-10 py-20 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certification"
          title="Verified continuous learning"
        />

        {PORTFOLIO.certifications.map((cert) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
            className="holo-sheen glass-card border border-accent-secondary/35 p-6 sm:p-10 rounded-2xl relative overflow-hidden group hover:shadow-glow-cyan transition-shadow"
          >
            {/* Subtle corner accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-25 bg-gradient-to-br from-accent-secondary to-accent-violet"
            />

            <div className="relative z-10 flex flex-col sm:flex-row gap-6 items-start">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center shadow-glow shrink-0">
                <Award className="w-8 h-8 text-white" />
              </div>

              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/35">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Verified learning
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-text-subtle">
                    <Calendar className="w-3.5 h-3.5" />
                    {cert.date}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-text">
                  {cert.title}
                </h3>
                <p className="text-sm font-medium text-accent-secondary">{cert.issuer}</p>
                <p className="text-sm text-text-muted leading-relaxed">{cert.description}</p>

                <div className="pt-2 flex flex-wrap gap-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-lg border border-glass-border bg-glass-bg text-text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
