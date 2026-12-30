import React from 'react';
import { motion } from 'framer-motion';

const BARS = [42, 68, 54, 82, 64, 90, 74];

/**
 * Compact dashboard mockup representing the Investor & Inventory Management app.
 * Clearly labelled "Sample data".
 */
export const MiniDashboardMockup: React.FC = () => {
  return (
    <div className="rounded-xl border border-glass-border bg-bg/50 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-text">Investor Portal Preview</span>
        <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-glass-bg border border-glass-border text-text-muted">
          Sample data
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Active Funds', val: 'Tracked' },
          { label: 'Profit Split', val: 'Auto' },
          { label: 'Access', val: 'Read-only' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg bg-glass-bg border border-glass-border p-2 text-center"
          >
            <p className="font-mono text-[10px] text-accent-secondary">{item.val}</p>
            <p className="text-[10px] text-text-muted mt-0.5">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="flex items-end gap-2 h-20 pt-2 px-1">
        {BARS.map((height, idx) => (
          <motion.div
            key={idx}
            initial={{ height: 0 }}
            whileInView={{ height: `${height}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 rounded-t-md bg-gradient-to-t from-accent-primary to-accent-secondary opacity-85"
          />
        ))}
      </div>
    </div>
  );
};
