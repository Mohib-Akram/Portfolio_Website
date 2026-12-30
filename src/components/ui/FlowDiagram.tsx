import React from 'react';
import { motion } from 'framer-motion';

interface FlowPath {
  label: string;
  color: string;
  steps: string[];
}

interface FlowDiagramProps {
  paths: FlowPath[];
  compact?: boolean;
}

/**
 * Reusable SVG-backed "How it works" animated flow diagram.
 * Renders glowing dots traveling along each pipeline path.
 */
export const FlowDiagram: React.FC<FlowDiagramProps> = ({ paths, compact = false }) => {
  return (
    <div className="space-y-4">
      {paths.map((path, pIdx) => (
        <div
          key={path.label}
          className={`rounded-xl border border-glass-border bg-bg/50 ${
            compact ? 'p-3' : 'p-4'
          }`}
        >
          <div className="flex items-center gap-2 mb-3">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: path.color, boxShadow: `0 0 10px ${path.color}` }}
            />
            <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
              {path.label}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 overflow-x-auto pb-1">
            {path.steps.map((step, idx) => (
              <React.Fragment key={step}>
                <div className="shrink-0 rounded-lg border border-glass-border bg-glass-bg px-3 py-2 text-xs font-medium text-text shadow-sm">
                  {step}
                </div>
                {idx < path.steps.length - 1 && (
                  <div className="relative flex items-center justify-center sm:w-9 w-5 h-5 sm:h-4 shrink-0 self-center">
                    {/* Horizontal animated connector on sm+, vertical on mobile */}
                    <svg
                      viewBox="0 0 36 12"
                      className="hidden sm:block w-9 h-3 overflow-visible"
                      aria-hidden="true"
                    >
                      <line
                        x1="0"
                        y1="6"
                        x2="32"
                        y2="6"
                        stroke={path.color}
                        strokeOpacity="0.35"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />
                      <polygon points="30,2 36,6 30,10" fill={path.color} />
                      <motion.circle
                        r="3"
                        cy="6"
                        fill={path.color}
                        initial={{ cx: 2, opacity: 0.2 }}
                        animate={{ cx: 30, opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          delay: idx * 0.24 + pIdx * 0.35,
                          ease: 'easeInOut',
                        }}
                      />
                    </svg>
                    <svg
                      viewBox="0 0 12 20"
                      className="sm:hidden w-3 h-5"
                      aria-hidden="true"
                    >
                      <line
                        x1="6"
                        y1="0"
                        x2="6"
                        y2="16"
                        stroke={path.color}
                        strokeOpacity="0.45"
                        strokeWidth="2"
                      />
                      <polygon points="2,14 6,20 10,14" fill={path.color} />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
