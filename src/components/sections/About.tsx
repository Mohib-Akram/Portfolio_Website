import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { PORTFOLIO } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { Reveal } from '../ui/Reveal';

interface CounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
}

const StatCounter: React.FC<CounterProps> = ({ value, decimals = 0, suffix = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
};

export const About: React.FC = () => {
  const codeRef = useRef<HTMLDivElement>(null);
  const codeInView = useInView(codeRef, { once: true, amount: 0.35 });
  const fullCode = `const mohib = ${PORTFOLIO.about.editorObject};`;
  const [typedLen, setTypedLen] = useState(0);

  useEffect(() => {
    if (!codeInView) return;
    if (typedLen >= fullCode.length) return;
    const timer = window.setTimeout(() => {
      setTypedLen((prev) => Math.min(fullCode.length, prev + 3));
    }, 22);
    return () => window.clearTimeout(timer);
  }, [codeInView, typedLen, fullCode.length]);

  return (
    <section id="about" className="relative z-10 py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Curious builder focused on clean, practical software"
          subtitle="Combining solid Computer Science fundamentals with hands-on industry internships and hackathon teamwork."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative text */}
          <Reveal className="lg:col-span-7 space-y-5">
            {PORTFOLIO.about.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base leading-relaxed text-text-muted"
              >
                {para}
              </p>
            ))}

            {/* Animated stat counters */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-4">
              {PORTFOLIO.about.stats.map((stat) => (
                <GlassCard
                  key={stat.label}
                  hoverable
                  className="p-4 text-center flex flex-col justify-center"
                >
                  <span className="font-display text-2xl sm:text-3xl font-bold gradient-text">
                    <StatCounter
                      value={stat.value}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                    />
                  </span>
                  <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    {stat.label}
                  </span>
                </GlassCard>
              ))}
            </div>
          </Reveal>

          {/* Code editor card */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div
              ref={codeRef}
              className="rounded-2xl border border-glass-border overflow-hidden shadow-2xl"
              style={{ backgroundColor: 'var(--code-bg)' }}
            >
              {/* macOS window bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.03]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <span className="font-mono text-[11px] text-[#9AA7C7]">mohib.profile.ts</span>
                <span className="w-10" />
              </div>

              {/* Typed TypeScript object */}
              <pre className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-[#E6ECFF] overflow-x-auto min-h-[250px]">
                <code>
                  {fullCode.slice(0, typedLen)}
                  <span className="inline-block w-2 h-4 ml-0.5 align-middle bg-accent-secondary animate-pulse" />
                </code>
              </pre>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
