import React from 'react';

/**
 * Fixed ambient backdrop with faint grid, subtle noise texture,
 * and soft glowing gradient orbs matching the CV palette.
 */
export const BackgroundMesh: React.FC = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)]" />

      {/* Ambient gradient orbs */}
      <div
        className="absolute -top-40 -left-32 w-[480px] h-[480px] rounded-full blur-[120px] opacity-25 dark:opacity-25 animate-pulseSoft"
        style={{ background: 'radial-gradient(circle, #3B4EF0 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[28%] -right-40 w-[520px] h-[520px] rounded-full blur-[130px] opacity-20 dark:opacity-20"
        style={{ background: 'radial-gradient(circle, #22D3EE 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[-120px] left-[22%] w-[460px] h-[460px] rounded-full blur-[130px] opacity-15 dark:opacity-18"
        style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }}
      />

      {/* Film grain noise layer */}
      <div className="absolute inset-0 noise-overlay opacity-60" />
    </div>
  );
};
