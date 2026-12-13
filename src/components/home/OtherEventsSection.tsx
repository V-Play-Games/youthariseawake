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
      <div className="w-full max-w-300 mx-auto px-6">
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
            className="bg-white rounded-xl p-8 shadow-yuva-sm hover:shadow-yuva-md border-t-4 border-t-navy transition-shadow duration-200"
          >
            <h3 className="text-[1.35rem] mb-4">Orator of the Zone</h3>
            <p className="text-[0.95rem] text-gray-dark m-0">
              Orator of the Zone is a zonal-level oratory competition which provides a platform for school students to showcase
              their oratory and public speaking skills, express their thoughts and ideas, and develop confidence,
              creativity, and effective communication. It involves schools from Pantnagar, Gadarpur,
              Haldwani, Rudrapur and Lalkuan. The competition is divided into two categories: the Junior Section
              (Classes VI–VIII) and the Senior Section (Classes IX–XII). Orator of the Zone aims to empower students
              with the confidence to speak up, the ability to think independently, and the courage to make their voices
              heard, inspiring them to become articulate, informed, and responsible future leaders.
            </p>
          </motion.div>

          <motion.div
            variants={staggerItemVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25, ease: YUVA_EASE }}
            className="bg-white rounded-xl p-8 shadow-yuva-sm hover:shadow-yuva-md border-t-4 border-t-saffron transition-shadow duration-200"
          >
            <h3 className="text-[1.35rem] mb-4">Bharat Ko Jaano</h3>
            <p className="text-[0.95rem] text-gray-dark m-0">
              Bharat Ko Jaano (Know India) is a quiz competition exclusively organised for the students of Pantnagar. It
              aims to increase students' knowledge and awareness about India. It covers various topics such as Indian
              history, geography, literature, politics, culture, heritage and current affairs. The competition
              encourages students to learn more about India's rich heritage, achievements and diversity in an engaging
              and competitive way.
            </p>
          </motion.div>

          <motion.div
            variants={staggerItemVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25, ease: YUVA_EASE }}
            className="bg-white rounded-xl p-8 shadow-yuva-sm hover:shadow-yuva-md border-t-4 border-t-gold transition-shadow duration-200"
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
