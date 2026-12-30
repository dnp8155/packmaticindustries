import { useEffect, useRef } from 'react';

/**
 * Subtle scroll parallax for a photographic plate.
 *
 * The transform is written straight to the node inside a requestAnimationFrame,
 * so scrolling never re-renders React — the page stays smooth on a phone. The
 * effect is skipped entirely for visitors who ask for reduced motion.
 */
export default function useParallax({ max = 22, scale = 1.1 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof window === 'undefined' || !window.matchMedia) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const centre = rect.top + rect.height / 2;
      const progress = (window.innerHeight / 2 - centre) / window.innerHeight;
      const shift = Math.max(-max, Math.min(max, progress * max * 1.6));
      node.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0) scale(${scale})`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [max, scale]);

  return ref;
}