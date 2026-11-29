import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { QUOTES_DATA } from '../../data/homeData';
import { YUVA_EASE } from '../../lib/motion';

export function QuoteSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timerKey, setTimerKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % QUOTES_DATA.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [timerKey]);

  const handleSelectQuote = (index: number) => {
    setActiveIndex(index);
    setTimerKey((prev) => prev + 1);
  };

  const currentQuote = QUOTES_DATA[activeIndex];

  return (
    <section className="bg-navy py-16 text-center relative overflow-hidden before:content-['“'] before:absolute before:-top-2.5 before:left-1/2 before:-translate-x-1/2 before:font-display before:text-[12rem] before:text-[rgba(249,115,22,0.08)] before:leading-none before:pointer-events-none">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <div className="max-w-[900px] mx-auto relative min-h-[150px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: YUVA_EASE }}
            >
              <p className="font-display text-[1.35rem] md:text-[1.65rem] text-white leading-[1.45] mb-6 font-semibold">
                {currentQuote.text}
              </p>
              <div className="text-[1.1rem] text-saffron font-bold tracking-[2px] uppercase">
                {currentQuote.author}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {QUOTES_DATA.map((_, index) => {
            const isActive = index === activeIndex;
            return (
              <motion.button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => handleSelectQuote(index)}
                animate={{ width: isActive ? 24 : 8 }}
                transition={{ duration: 0.25, ease: YUVA_EASE }}
                className={`h-2 border-0 cursor-pointer transition-colors duration-200 ${
                  isActive
                    ? 'bg-saffron rounded-[4px]'
                    : 'bg-white/30 rounded-full hover:bg-white/50'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
