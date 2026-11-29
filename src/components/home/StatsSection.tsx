import { motion } from 'framer-motion';
import { VSM_YEARS } from '../../data/siteConfig';
import { useIntersectionCounter } from '../../hooks/useIntersectionCounter';
import {
  staggerGridVariants,
  staggerItemVariants,
  YUVA_VIEWPORT,
} from '../../lib/motion';

const STATS = [
  { target: VSM_YEARS, suffix: ' Yrs', label: 'Inspiring Leadership' },
  { target: 50, suffix: '+', label: 'Universities Represented' },
  { target: 3000, suffix: '+', label: 'Enthusiastic Participants' },
] as const;

export function StatsSection() {
  const { sectionRef, counts } = useIntersectionCounter(STATS);

  return (
    <section ref={sectionRef} className="bg-saffron py-16 text-white">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <motion.div
          variants={staggerGridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={YUVA_VIEWPORT}
          className="flex flex-col md:flex-row justify-around text-center items-center gap-10 md:gap-4"
        >
          {STATS.map((item, index) => (
            <motion.div key={item.label} variants={staggerItemVariants}>
              <h3 className="text-[3.5rem] font-extrabold text-white mb-1">
                {counts[index]}
                {item.suffix}
              </h3>
              <p className="text-white/90 text-[1.1rem] font-semibold uppercase tracking-[1px] m-0">
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
