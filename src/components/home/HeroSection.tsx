import { motion } from 'framer-motion';
import {
  EVENT_DATES,
  FESTIVAL_YEAR,
  YUVA_EDITION,
} from '../../data/siteConfig';
import { getOrdinalSuffix } from '../../lib/format';
import { heroContainerVariants, heroItemVariants } from '../../lib/motion';
import { ActionButton } from '../common/ActionButton';

export function HeroSection() {
  return (
    <section
      className="relative min-h-[600px] md:h-[90vh] py-32 md:py-0 flex items-center text-text-light bg-cover bg-center bg-no-repeat after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[120px] after:bg-gradient-to-t after:from-cream after:to-transparent after:pointer-events-none"
      style={{
        backgroundImage:
          "linear-gradient(135deg, rgba(16, 28, 54, 0.85) 40%, rgba(10, 18, 38, 0.4)), url('/img/backgrounds/yuva_2025.jpg')",
      }}
    >
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[700px] z-[2] relative"
        >
          <motion.span
            variants={heroItemVariants}
            className="inline-block bg-saffron text-white px-4 py-1.5 font-bold text-[0.85rem] rounded-[30px] uppercase tracking-[2px] mb-6"
          >
            Vivekanand Swadhyay Mandal
          </motion.span>

          <motion.h1
            variants={heroItemVariants}
            className="text-white text-[2.75rem] md:text-[4rem] font-black mb-4 leading-[1.25]"
          >
            YUVA <span className="text-saffron">{FESTIVAL_YEAR}</span>
          </motion.h1>

          <motion.div
            variants={heroItemVariants}
            className="text-[1.25rem] md:text-[1.6rem] font-display font-semibold text-gold mb-6"
          >
            {YUVA_EDITION}
            <sup>{getOrdinalSuffix(YUVA_EDITION)}</sup> National Youth Awakening
            Festival
          </motion.div>

          <motion.p
            variants={heroItemVariants}
            className="text-[#e2e8f0] text-[1.15rem] mb-10"
          >
            A 5-day national festival celebrating youth awakening, intellectual
            discourse, leadership development, and nation-building from{' '}
            {EVENT_DATES.festival}.
          </motion.p>

          <motion.div
            variants={heroItemVariants}
            className="flex flex-wrap gap-5"
          >
            <ActionButton label="Explore Events" to="/#events" variant="primary" />
            <ActionButton
              label="Connect With Us"
              to="/contact"
              variant="secondary"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
