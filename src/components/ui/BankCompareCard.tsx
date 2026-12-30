import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightLeft, Sparkles } from 'lucide-react';

/**
 * Interactive hover/toggle compare card illustrating how raw bank alert text
 * becomes clean, human-friendly meaning in Hisaab.Bot.
 */
export const BankCompareCard: React.FC = () => {
  const [transformed, setTransformed] = useState(false);

  return (
    <div
      onMouseEnter={() => setTransformed(true)}
      onMouseLeave={() => setTransformed(false)}
      onClick={() => setTransformed((t) => !t)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setTransformed((t) => !t);
        }
      }}
      className="rounded-2xl border border-glass-border bg-bg/60 p-4 cursor-pointer transition-colors hover:border-accent-secondary/45"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent-secondary">
          <ArrowRightLeft className="w-3.5 h-3.5" />
          Bank App vs Hisaab.Bot
        </span>
        <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-glass-bg border border-glass-border text-text-muted">
          Hover / Tap • Sample data
        </span>
      </div>

      <div className="relative min-h-[92px] flex flex-col justify-center">
        <motion.div
          animate={{ opacity: transformed ? 0.35 : 1, scale: transformed ? 0.96 : 1 }}
          transition={{ duration: 0.25 }}
          className="rounded-xl bg-bg-elevated/80 border border-glass-border p-3 font-mono text-[11px] text-text-muted"
        >
          <span className="block text-[9px] uppercase tracking-wider text-text-subtle mb-1">
            Raw Bank Alert
          </span>
          IBFT CR 0300-xxxx567 RAZA M
        </motion.div>

        <motion.div
          initial={false}
          animate={{
            opacity: transformed ? 1 : 0,
            y: transformed ? 0 : 12,
            scale: transformed ? 1 : 0.95,
          }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent-primary/25 to-accent-secondary/20 border border-accent-secondary/50 p-3 flex flex-col justify-center backdrop-blur-md"
        >
          <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-accent-secondary mb-1">
            <Sparkles className="w-3 h-3" />
            Hisaab.Bot Understanding
          </span>
          <p className="text-sm font-semibold text-text">Rider (Raza), delivery refund</p>
          <p className="text-[11px] text-text-muted">Remembered payee • Credited automatically</p>
        </motion.div>
      </div>
    </div>
  );
};
