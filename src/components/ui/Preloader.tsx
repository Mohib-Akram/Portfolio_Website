import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PreloaderProps {
  reducedMotion?: boolean;
  onComplete?: () => void;
}

/**
 * Brief intro animation that draws the "MMA" monogram via SVG stroke animation
 * and fades away cleanly to reveal the site.
 */
export const Preloader: React.FC<PreloaderProps> = ({ reducedMotion = false, onComplete }) => {
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onComplete?.();
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1450);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060D1F]"
          aria-hidden="true"
        >
          <div className="relative flex items-center justify-center">
            <svg viewBox="0 0 260 100" className="w-56 sm:w-72 h-auto">
              <defs>
                <linearGradient id="preloaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B4EF0" />
                  <stop offset="50%" stopColor="#22D3EE" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>

              {/* First M */}
              <motion.path
                d="M 18 82 L 18 20 L 48 56 L 78 20 L 78 82"
                fill="none"
                stroke="url(#preloaderGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="240"
                initial={{ strokeDashoffset: 240, opacity: 0.3 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Second M */}
              <motion.path
                d="M 98 82 L 98 20 L 128 56 L 158 20 L 158 82"
                fill="none"
                stroke="url(#preloaderGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="240"
                initial={{ strokeDashoffset: 240, opacity: 0.3 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* A */}
              <motion.path
                d="M 178 82 L 208 20 L 238 82 M 188 60 L 228 60"
                fill="none"
                stroke="url(#preloaderGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="220"
                initial={{ strokeDashoffset: 220, opacity: 0.3 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.4 }}
            className="mt-4 font-mono text-xs tracking-[0.26em] uppercase text-[#9AA7C7]"
          >
            Muhammad Mohib Akram
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
