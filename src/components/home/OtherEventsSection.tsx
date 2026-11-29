import { motion } from 'framer-motion';
import {
  staggerGridVariants,
  staggerItemVariants,
  YUVA_EASE,
  YUVA_VIEWPORT,
} from '../../lib/motion';
import { SectionTitle } from '../common/SectionTitle';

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
          <motion.div
            variants={staggerItemVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25, ease: YUVA_EASE }}
            className="bg-white rounded-[12px] p-8 shadow-yuva-sm hover:shadow-yuva-md border-t-4 border-t-navy transition-shadow duration-200"
          >
            <h3 className="text-[1.35rem] mb-4">Orator of the Zone</h3>
            <p className="text-[0.95rem] text-gray-dark m-0">
              Specifically organized for class 6th to 12th school students
              around Pantnagar to highlight and nurture young public speaking
              capabilities.
            </p>
          </motion.div>

          <motion.div
            variants={staggerItemVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25, ease: YUVA_EASE }}
            className="bg-white rounded-[12px] p-8 shadow-yuva-sm hover:shadow-yuva-md border-t-4 border-t-saffron transition-shadow duration-200"
          >
            <h3 className="text-[1.35rem] mb-4">Bharat Ko Jaano</h3>
            <p className="text-[0.95rem] text-gray-dark m-0">
              An annual quiz competition attracting over 3000 students from
              schools of Haldwani, Pantnagar, Rudrapur &amp; Kashipur to learn
              about India&apos;s culture and heritage.
            </p>
          </motion.div>

          <motion.div
            variants={staggerItemVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25, ease: YUVA_EASE }}
            className="bg-white rounded-[12px] p-8 shadow-yuva-sm hover:shadow-yuva-md border-t-4 border-t-gold transition-shadow duration-200"
          >
            <h3 className="text-[1.35rem] mb-4">Youth March</h3>
            <p className="text-[0.95rem] text-gray-dark m-0">
              A spectacular youth walk covering all 21 university hostels at
              GBPUA&amp;T with participation of over 700 students and faculty
              members.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
