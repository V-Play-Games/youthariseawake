import { useEffect, useRef, useState, type RefObject } from 'react';
import { animate, useInView } from 'framer-motion';
import type { StatItem } from '../types';

interface UseIntersectionCounterResult {
  sectionRef: RefObject<HTMLElement | null>;
  counts: number[];
}

export function useIntersectionCounter(
  stats: readonly StatItem[],
): UseIntersectionCounterResult {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [counts, setCounts] = useState<number[]>(() =>
    stats.map((item) => item.target),
  );

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, 1, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (progress) => {
        setCounts(
          stats.map((item) =>
            progress >= 1 ? item.target : Math.floor(item.target * progress),
          ),
        );
      },
    });

    return () => {
      controls.stop();
    };
  }, [isInView, stats]);

  return { sectionRef, counts };
}
