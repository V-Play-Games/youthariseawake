import { motion } from 'framer-motion';
import { OTHER_EVENTS_DATA } from '../../data/homeData';
import {
  staggerGridVariants,
  staggerItemVariants,
  YUVA_EASE,
  YUVA_VIEWPORT,
} from '../../lib/motion';
import type { OtherEventItem } from '../../types';
import { SectionTitle } from '../common/SectionTitle';

const ACCENT_TOP: Record<OtherEventItem['accent'], string> = {
  navy: 'border-t-navy',
  saffron: 'border-t-saffron',
  gold: 'border-t-gold',
};

export function OtherEventsSection() {
  return (
    <section className="py-20">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <SectionTitle
          title="Other Competitions & Activities"
          subtitle="Providing platforms for school students, cultural, and community activities"
        />

        <motion.div
          variants={staggerGridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={YUVA_VIEWPORT}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8"
        >
          {OTHER_EVENTS_DATA.map((item) => (
            <motion.div
              key={item.title}
              variants={staggerItemVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: YUVA_EASE }}
              className={`bg-white rounded-[12px] p-8 shadow-yuva-sm hover:shadow-yuva-md border-t-4 transition-shadow duration-200 ${
                ACCENT_TOP[item.accent]
              }`}
            >
              <h3 className="text-[1.35rem] mb-4">{item.title}</h3>
              <p className="text-[0.95rem] text-gray-dark m-0">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
