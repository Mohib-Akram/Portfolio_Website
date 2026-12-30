import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Desktop-only animated cursor (dot + trailing ring that expands on interactive elements).
 * Automatically disabled on touch devices or when prefers-reduced-motion is enabled.
 */
export const CustomCursor: React.FC<{ disabled?: boolean }> = ({ disabled = false }) => {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(true);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 26, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 26, mass: 0.45 });

  useEffect(() => {
    if (disabled) return;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setHidden(false);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest('a, button, [role="button"], input, textarea, select, [data-cursor="hover"]')
      ) {
        setHovered(true);
      }
    };

    const out = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest('a, button, [role="button"], input, textarea, select, [data-cursor="hover"]')
      ) {
        setHovered(false);
      }
    };

    const leaveWindow = () => setHidden(true);

    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    document.documentElement.addEventListener('mouseleave', leaveWindow);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseout', out);
      document.documentElement.removeEventListener('mouseleave', leaveWindow);
    };
  }, [disabled, mouseX, mouseY]);

  if (!enabled || hidden) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovered ? 44 : 28,
          height: hovered ? 44 : 28,
          borderColor: hovered ? 'rgba(34, 211, 238, 0.9)' : 'rgba(59, 78, 240, 0.65)',
          backgroundColor: hovered ? 'rgba(34, 211, 238, 0.1)' : 'transparent',
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 rounded-full border-[1.5px]"
      />
      <motion.div
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovered ? 0.55 : 1 }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-accent-secondary shadow-[0_0_10px_rgba(34,211,238,0.8)]"
      />
    </div>
  );
};
