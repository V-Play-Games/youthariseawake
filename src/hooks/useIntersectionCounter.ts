import { useEffect, useRef, useState, type RefObject } from 'react';
import type { StatItem } from '../types';

interface UseIntersectionCounterResult {
  sectionRef: RefObject<HTMLElement | null>;
  counts: number[];
}

export function useIntersectionCounter(
  stats: readonly StatItem[],
): UseIntersectionCounterResult {
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasTriggeredRef = useRef(false);
  const [counts, setCounts] = useState<number[]>(() =>
    stats.map((item) => item.target),
  );

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || hasTriggeredRef.current) return;

    let timerId: ReturnType<typeof setInterval> | null = null;

    const startAnimation = () => {
      const duration = 2000;
      const stepTime = 30;
      const steps = duration / stepTime;
      let currentStep = 0;

      setCounts(stats.map(() => 0));

      timerId = setInterval(() => {
        currentStep += 1;
        const progress = Math.min(currentStep / steps, 1);

        setCounts(
          stats.map((item) =>
            progress >= 1 ? item.target : Math.floor(item.target * progress),
          ),
        );

        if (progress >= 1 && timerId) {
          clearInterval(timerId);
          timerId = null;
        }
      }, stepTime);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggeredRef.current) {
            hasTriggeredRef.current = true;
            observer.unobserve(entry.target);
            startAnimation();
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (timerId) clearInterval(timerId);
    };
  }, [stats]);

  return { sectionRef, counts };
}
