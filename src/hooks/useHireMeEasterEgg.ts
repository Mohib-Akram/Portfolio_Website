import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

/**
 * Listens globally for the user typing "hire me" (outside form inputs).
 * Triggers a celebratory confetti burst and smoothly scrolls to #contact.
 */
export function useHireMeEasterEgg(onTrigger?: () => void) {
  const bufferRef = useRef('');

  useEffect(() => {
    const target = 'hire me';
    const handleKeyDown = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const tag = el?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || el?.isContentEditable) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key.length === 1) {
        bufferRef.current = (bufferRef.current + e.key.toLowerCase()).slice(-target.length);
        if (bufferRef.current === target) {
          bufferRef.current = '';
          confetti({
            particleCount: 95,
            spread: 75,
            origin: { y: 0.6 },
            colors: ['#3B4EF0', '#22D3EE', '#8B5CF6', '#E6ECFF'],
          });
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          onTrigger?.();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onTrigger]);
}
