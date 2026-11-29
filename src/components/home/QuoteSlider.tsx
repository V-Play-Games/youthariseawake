import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { QUOTES_DATA } from '../../data/homeData';
import { YUVA_EASE } from '../../lib/motion';

const AUTO_ADVANCE_MS = 6000;

function getSlides(track: HTMLDivElement): HTMLElement[] {
  return Array.from(track.children) as HTMLElement[];
}

function getSlidesInVisualOrder(track: HTMLDivElement): HTMLElement[] {
  return getSlides(track).sort((a, b) => a.offsetLeft - b.offsetLeft);
}

function getSlideScrollLeft(track: HTMLDivElement, slide: HTMLElement): number {
  return slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
}

function getNearestSlideIndex(track: HTMLDivElement): number {
  const slides = getSlides(track);
  if (slides.length === 0) return 0;

  const trackCenter = track.scrollLeft + track.clientWidth / 2;
  let closestIndex = 0;
  let closestDist = Infinity;

  for (let i = 0; i < slides.length; i++) {
    const el = slides[i];
    const elCenter = el.offsetLeft + el.offsetWidth / 2;
    const dist = Math.abs(elCenter - trackCenter);
    if (dist < closestDist) {
      closestDist = dist;
      closestIndex = i;
    }
  }

  return closestIndex;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function QuoteSlider() {
  const totalQuotes = QUOTES_DATA.length;
  const isLooping = totalQuotes >= 3;

  const trackRef = useRef<HTMLDivElement>(null);
  const prevButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const [timerKey, setTimerKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeIndexRef = useRef(0);
  const settledIndexRef = useRef(0);
  const pendingTargetRef = useRef<number | null>(null);
  const isMarkerTripRef = useRef(false);
  const queuedStepRef = useRef<-1 | 1 | null>(null);
  const shouldAnnounceRef = useRef(false);

  const rafScrollRef = useRef<number | null>(null);
  const rafUnlockRef = useRef<number | null>(null);
  const debounceSettleRef = useRef<number | null>(null);
  const autoSettleFallbackRef = useRef<number | null>(null);
  const stepSlideRef = useRef<(delta: -1 | 1, announce: boolean) => void>(
    () => {},
  );

  const cancelUnlockRaf = useCallback(() => {
    if (rafUnlockRef.current !== null) {
      cancelAnimationFrame(rafUnlockRef.current);
      rafUnlockRef.current = null;
    }
  }, []);

  const updateParking = useCallback(
    (
      track: HTMLDivElement,
      nextCurrent: number | null,
      anchorIndex: number,
      options: { lockOverflow: boolean },
    ) => {
      if (!isLooping) return;

      const slides = getSlides(track);
      const anchorEl = slides[anchorIndex];
      if (!anchorEl) return;

      const beforeLeft = anchorEl.offsetLeft;
      const relativeOffset = track.scrollLeft - beforeLeft;

      if (nextCurrent === null) {
        track.style.removeProperty('--current');
      } else {
        track.style.setProperty('--current', String(nextCurrent));
      }

      const afterLeft = anchorEl.offsetLeft;
      const delta = afterLeft - beforeLeft;

      if (delta !== 0) {
        const prevSnap = track.style.scrollSnapType;
        const prevBehavior = track.style.scrollBehavior;

        track.style.scrollSnapType = 'none';
        track.style.scrollBehavior = 'auto';

        if (options.lockOverflow) {
          cancelUnlockRaf();
          track.style.overflowX = 'hidden';
        }

        track.scrollLeft = afterLeft + relativeOffset;

        track.style.scrollSnapType = prevSnap;
        track.style.scrollBehavior = prevBehavior;

        if (options.lockOverflow) {
          rafUnlockRef.current = requestAnimationFrame(() => {
            rafUnlockRef.current = requestAnimationFrame(() => {
              track.style.overflowX = '';
              rafUnlockRef.current = null;
            });
          });
        }
      }
    },
    [cancelUnlockRaf, isLooping],
  );

  const scrollToSlideElement = useCallback(
    (track: HTMLDivElement, slide: HTMLElement, onAutoSettled: () => void) => {
      if (autoSettleFallbackRef.current !== null) {
        window.clearTimeout(autoSettleFallbackRef.current);
        autoSettleFallbackRef.current = null;
      }

      cancelUnlockRaf();
      track.style.overflowX = '';

      const targetLeft = getSlideScrollLeft(track, slide);
      const reduceMotion = prefersReducedMotion();
      const behavior: ScrollBehavior = reduceMotion ? 'auto' : 'smooth';

      track.scrollTo({
        left: targetLeft,
        behavior,
      });

      if (reduceMotion || Math.abs(targetLeft - track.scrollLeft) < 1) {
        autoSettleFallbackRef.current = window.setTimeout(() => {
          autoSettleFallbackRef.current = null;
          onAutoSettled();
        }, 40);
      }
    },
    [cancelUnlockRaf],
  );

  const handleScrollSettled = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    if (autoSettleFallbackRef.current !== null) {
      window.clearTimeout(autoSettleFallbackRef.current);
      autoSettleFallbackRef.current = null;
    }

    const nearestIndex = getNearestSlideIndex(track);

    if (
      pendingTargetRef.current !== null &&
      nearestIndex !== pendingTargetRef.current
    ) {
      return;
    }

    const prevSettled = settledIndexRef.current;
    settledIndexRef.current = nearestIndex;
    pendingTargetRef.current = null;

    if (activeIndexRef.current !== nearestIndex) {
      activeIndexRef.current = nearestIndex;
      setActiveIndex(nearestIndex);
    }

    if (shouldAnnounceRef.current && nearestIndex !== prevSettled) {
      setAnnouncement(`Quote ${nearestIndex + 1} of ${totalQuotes}`);
    }
    shouldAnnounceRef.current = false;

    const queuedDelta = queuedStepRef.current;
    queuedStepRef.current = null;
    isMarkerTripRef.current = false;

    if (isLooping) {
      updateParking(track, nearestIndex, nearestIndex, {
        lockOverflow: queuedDelta === null,
      });
    } else {
      if (nearestIndex === 0 && document.activeElement === prevButtonRef.current) {
        nextButtonRef.current?.focus();
      } else if (
        nearestIndex === totalQuotes - 1 &&
        document.activeElement === nextButtonRef.current
      ) {
        prevButtonRef.current?.focus();
      }
    }

    if (queuedDelta !== null) {
      stepSlideRef.current(queuedDelta, true);
    }
  }, [isLooping, totalQuotes, updateParking]);

  const stepSlide = useCallback(
    (delta: -1 | 1, announce: boolean) => {
      const track = trackRef.current;
      if (!track || totalQuotes <= 1) return;

      if (announce) {
        setTimerKey((prev) => prev + 1);
      }

      if (isMarkerTripRef.current) {
        queuedStepRef.current = delta;
        shouldAnnounceRef.current = announce;
        return;
      }

      const slides = getSlides(track);
      const baseIndex =
        pendingTargetRef.current !== null
          ? pendingTargetRef.current
          : settledIndexRef.current;

      if (!isLooping) {
        const nextIndex = Math.max(0, Math.min(totalQuotes - 1, baseIndex + delta));
        if (nextIndex === baseIndex) return;

        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
        pendingTargetRef.current = nextIndex;
        shouldAnnounceRef.current = announce;

        const targetEl = slides[nextIndex];
        if (targetEl) {
          scrollToSlideElement(track, targetEl, handleScrollSettled);
        }
        return;
      }

      const visualSlides = getSlidesInVisualOrder(track);
      const baseEl = slides[baseIndex];
      const visualPos = visualSlides.indexOf(baseEl);
      const nextVisualPos = visualPos + delta;

      if (nextVisualPos < 0 || nextVisualPos >= visualSlides.length) {
        queuedStepRef.current = delta;
        shouldAnnounceRef.current = announce;
        return;
      }

      const targetEl = visualSlides[nextVisualPos];
      const targetIndex = slides.indexOf(targetEl);
      if (targetIndex === -1) return;

      activeIndexRef.current = targetIndex;
      setActiveIndex(targetIndex);
      pendingTargetRef.current = targetIndex;
      shouldAnnounceRef.current = announce;

      scrollToSlideElement(track, targetEl, handleScrollSettled);
    },
    [
      handleScrollSettled,
      isLooping,
      scrollToSlideElement,
      totalQuotes,
    ],
  );

  useEffect(() => {
    stepSlideRef.current = stepSlide;
  }, [stepSlide]);

  const handleSelectQuote = useCallback(
    (targetIndex: number) => {
      const track = trackRef.current;
      if (!track) return;

      setTimerKey((prev) => prev + 1);

      if (
        targetIndex === settledIndexRef.current &&
        pendingTargetRef.current === null
      ) {
        return;
      }

      const currentVisualAnchor = getNearestSlideIndex(track);

      activeIndexRef.current = targetIndex;
      setActiveIndex(targetIndex);
      pendingTargetRef.current = targetIndex;
      shouldAnnounceRef.current = true;
      queuedStepRef.current = null;

      if (isLooping) {
        updateParking(track, null, currentVisualAnchor, {
          lockOverflow: false,
        });
        isMarkerTripRef.current = true;
      }

      const targetEl = getSlides(track)[targetIndex];
      if (targetEl) {
        scrollToSlideElement(track, targetEl, handleScrollSettled);
      }
    },
    [handleScrollSettled, isLooping, scrollToSlideElement, updateParking],
  );

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      !CSS.supports('order: sibling-count()')
    ) {
      track.style.setProperty('--children-count', String(totalQuotes));
    }

    if (isLooping) {
      updateParking(track, 0, 0, { lockOverflow: false });
    }
  }, [isLooping, totalQuotes, updateParking]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const supportsScrollEnd = 'onscrollend' in window;

    const onScroll = () => {
      if (pendingTargetRef.current === null) {
        shouldAnnounceRef.current = true;

        if (rafScrollRef.current === null) {
          rafScrollRef.current = requestAnimationFrame(() => {
            rafScrollRef.current = null;
            const nearest = getNearestSlideIndex(track);
            if (nearest !== activeIndexRef.current) {
              activeIndexRef.current = nearest;
              setActiveIndex(nearest);
            }
          });
        }
      }

      if (!supportsScrollEnd) {
        if (debounceSettleRef.current !== null) {
          window.clearTimeout(debounceSettleRef.current);
        }
        debounceSettleRef.current = window.setTimeout(() => {
          debounceSettleRef.current = null;
          handleScrollSettled();
        }, 120);
      }
    };

    const onUserScrollIntent = () => {
      pendingTargetRef.current = null;
      isMarkerTripRef.current = false;
      queuedStepRef.current = null;
      shouldAnnounceRef.current = true;
      setTimerKey((prev) => prev + 1);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('touchstart', onUserScrollIntent, { passive: true });
    track.addEventListener('pointerdown', onUserScrollIntent, { passive: true });
    track.addEventListener('wheel', onUserScrollIntent, { passive: true });
    track.addEventListener('keydown', onUserScrollIntent);

    if (supportsScrollEnd) {
      track.addEventListener('scrollend', handleScrollSettled);
    }

    let prevWidth = track.clientWidth;
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            const nextWidth = track.clientWidth;
            if (nextWidth === prevWidth) return;
            prevWidth = nextWidth;

            if (pendingTargetRef.current === null) {
              const slide = getSlides(track)[settledIndexRef.current];
              if (!slide) return;
              const prevSnap = track.style.scrollSnapType;
              const prevBehavior = track.style.scrollBehavior;
              track.style.scrollSnapType = 'none';
              track.style.scrollBehavior = 'auto';
              track.scrollLeft = getSlideScrollLeft(track, slide);
              track.style.scrollSnapType = prevSnap;
              track.style.scrollBehavior = prevBehavior;
            }
          })
        : null;

    resizeObserver?.observe(track);

    return () => {
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('touchstart', onUserScrollIntent);
      track.removeEventListener('pointerdown', onUserScrollIntent);
      track.removeEventListener('wheel', onUserScrollIntent);
      track.removeEventListener('keydown', onUserScrollIntent);

      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', handleScrollSettled);
      }

      resizeObserver?.disconnect();

      if (rafScrollRef.current !== null) {
        cancelAnimationFrame(rafScrollRef.current);
      }
      cancelUnlockRaf();
      if (debounceSettleRef.current !== null) {
        window.clearTimeout(debounceSettleRef.current);
      }
      if (autoSettleFallbackRef.current !== null) {
        window.clearTimeout(autoSettleFallbackRef.current);
      }
    };
  }, [cancelUnlockRaf, handleScrollSettled]);

  useEffect(() => {
    if (isPaused || totalQuotes <= 1) return;

    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        stepSlide(1, false);
      }
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(interval);
  }, [isPaused, stepSlide, timerKey, totalQuotes]);

  const prevDisabled = !isLooping && activeIndex === 0;
  const nextDisabled = !isLooping && activeIndex === totalQuotes - 1;

  const navButtonClass =
    'w-11 h-11 rounded-full bg-white/10 border border-white/35 text-white flex items-center justify-center cursor-pointer touch-manipulation transition-all duration-200 hover:bg-saffron hover:border-saffron hover:text-white active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white/10 disabled:hover:border-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron';

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Inspiring Quotes"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      className="bg-navy py-16 text-center relative overflow-hidden before:content-['“'] before:absolute before:-top-2.5 before:left-1/2 before:-translate-x-1/2 before:font-display before:text-[12rem] before:text-[rgba(249,115,22,0.08)] before:leading-none before:pointer-events-none"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <div className="max-w-[1040px] mx-auto grid grid-cols-[auto_1fr_auto] items-center gap-x-3 sm:gap-x-6">
          <button
            ref={prevButtonRef}
            type="button"
            aria-label="Previous quote"
            disabled={prevDisabled}
            onClick={() => stepSlide(-1, true)}
            className={`${navButtonClass} col-start-1 row-start-2 mt-6 sm:mt-0 sm:row-start-1 justify-self-start`}
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
          </button>

          <button
            ref={nextButtonRef}
            type="button"
            aria-label="Next quote"
            disabled={nextDisabled}
            onClick={() => stepSlide(1, true)}
            className={`${navButtonClass} col-start-3 row-start-2 mt-6 sm:mt-0 sm:row-start-1 justify-self-end`}
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
          </button>

          <div
            ref={trackRef}
            data-looping={isLooping ? 'true' : 'false'}
            tabIndex={0}
            role="group"
            aria-label="Quotes"
            className="quote-carousel-track col-span-full row-start-1 sm:col-span-1 sm:col-start-2 items-center min-h-[150px] rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
          >
            {QUOTES_DATA.map((quote, index) => (
              <div
                key={index}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${totalQuotes}`}
                className="w-full shrink-0 snap-center px-2 sm:px-4"
              >
                <div className="max-w-[820px] mx-auto">
                  <p className="font-display text-[1.35rem] md:text-[1.65rem] text-white leading-[1.45] mb-6 font-semibold">
                    {quote.text}
                  </p>
                  <div className="text-[1.1rem] text-saffron font-bold tracking-[2px] uppercase">
                    {quote.author}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {announcement}
          </p>

          <nav
            aria-label="Choose a quote"
            className="col-start-2 row-start-2 mt-6 sm:col-span-full flex justify-center items-center"
          >
            {QUOTES_DATA.map((_, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to quote ${index + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => handleSelectQuote(index)}
                  className="min-w-[24px] min-h-[28px] px-1 py-2 flex items-center justify-center bg-transparent border-0 cursor-pointer touch-manipulation rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-saffron group"
                >
                  <motion.span
                    aria-hidden="true"
                    animate={{ width: isActive ? 24 : 8 }}
                    transition={{ duration: 0.25, ease: YUVA_EASE }}
                    className={`block h-2 transition-colors duration-200 ${
                      isActive
                        ? 'bg-saffron rounded-[4px]'
                        : 'bg-white/35 rounded-full group-hover:bg-white/60'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}
