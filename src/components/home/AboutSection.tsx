import { motion } from 'framer-motion';
import {
  FESTIVAL_YEAR,
  VSM_YEARS,
  YUVA_EDITION,
} from '../../data/siteConfig';
import { YUVA_EASE } from '../../lib/motion';
import { Reveal } from '../common/Reveal';

export function AboutSection() {
  return (
    <section className="py-20" id="about">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <Reveal className="bg-white rounded-[12px] p-8 md:p-12 shadow-yuva-md grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
          <div>
            <span className="font-bold text-saffron uppercase tracking-[1px] text-[0.9rem]">
              Welcome to YUVA {FESTIVAL_YEAR}
            </span>
            <h2 className="mt-2 mb-6 text-left text-[1.85rem] md:text-[2.25rem]">
              Man-Making &amp; Nation-Building
            </h2>
            <p className="mb-4 text-gray-dark text-[1.05rem]">
              Greetings from{' '}
              <strong className="font-bold text-navy">
                Vivekanand Swadhyay Mandal, Pantnagar
              </strong>
              , a registered professional body of Pantnagar Students, working
              incessantly for youth empowerment for the last {VSM_YEARS} years.
              It is a group of committed and awakened students and successful
              professionals of G.B. Pant University of Agriculture and
              Technology, Pantnagar who strive for excellence among individuals
              and society, having espoused Swami Vivekanand as their role model.
            </p>
            <p className="mb-0 text-gray-dark text-[1.05rem]">
              The National Youth Awakening Festival, YUVA is the most
              spectacular activity of Vivekanand Swadhyay Mandal, being
              organized for the last {YUVA_EDITION - 1} years continuously on
              National Youth Day{' '}
              <strong className="font-bold text-navy">
                (Swami Vivekanand Jayanti)
              </strong>
              , on a mass scale, where young minds from different parts of India
              come together for the involvement, development and discussion
              about the situations that youth face for the advancement of the
              nation.
            </p>
          </div>

          <div className="rounded-[12px] overflow-hidden shadow-yuva-lg border-[6px] border-white h-[300px] md:h-[380px]">
            <motion.img
              src="/img/dignitaries/swami_vivekananda.jpg"
              alt="Swami Vivekanand Portrait"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.45, ease: YUVA_EASE }}
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
