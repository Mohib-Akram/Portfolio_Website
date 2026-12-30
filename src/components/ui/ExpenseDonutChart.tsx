import React from 'react';
import { motion } from 'framer-motion';

const SEGMENTS = [
  { label: 'Food', pct: 34, color: '#3B4EF0' },
  { label: 'Bills', pct: 26, color: '#22D3EE' },
  { label: 'Transport', pct: 22, color: '#8B5CF6' },
  { label: 'Other', pct: 18, color: '#34D399' },
];

/**
 * Animated SVG donut chart illustrating sample category-wise expenses.
 * Clearly labelled "Sample data".
 */
export const ExpenseDonutChart: React.FC = () => {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  return (
    <div className="rounded-xl border border-glass-border bg-bg/50 p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-text">Category Summary</span>
        <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-glass-bg border border-glass-border text-text-muted">
          Sample data
        </span>
      </div>
      <div className="flex items-center gap-5">
        <svg viewBox="0 0 100 100" className="w-24 h-24 shrink-0 -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(154,167,199,0.12)" strokeWidth="13" />
          {SEGMENTS.map((seg, idx) => {
            const segLen = (seg.pct / 100) * circumference;
            const offset = -(cumulative / 100) * circumference;
            cumulative += seg.pct;
            return (
              <motion.circle
                key={seg.label}
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="13"
                strokeDashoffset={offset}
                initial={{ opacity: 0, strokeDasharray: `0 ${circumference}` }}
                whileInView={{ opacity: 1, strokeDasharray: `${segLen} ${circumference}` }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              />
            );
          })}
        </svg>
        <ul className="space-y-1.5 text-xs flex-1">
          {SEGMENTS.map((seg) => (
            <li key={seg.label} className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-text-muted">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: seg.color }} />
                {seg.label}
              </span>
              <span className="font-mono text-text">{seg.pct}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
