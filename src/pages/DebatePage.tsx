import {
  DEBATE_ACCOMMODATION,
  DEBATE_AWARDS,
  DEBATE_CONTACT,
  DEBATE_GUIDELINES,
  DEBATE_HERO,
  DEBATE_META,
  DEBATE_MOTION,
} from '../data/debateData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHero } from '../components/common/PageHero';
import { GuidelinesBox } from '../components/common/GuidelinesBox';
import { CoordinatorCard } from '../components/common/CoordinatorCard';
import { RichText } from '../components/common/RichText';
import { DebateMotionCard } from '../components/debate/DebateMotionCard';
import { PrizeGrid } from '../components/debate/PrizeGrid';

export function DebatePage() {
  useDocumentTitle(DEBATE_META.title, DEBATE_META.description);

  return (
    <>
      <PageHero
        title={DEBATE_HERO.title}
        subtitle={
          <>
            {DEBATE_HERO.editionNumber}
            <sup>{DEBATE_HERO.editionSuffix}</sup> {DEBATE_HERO.subtitleTail}
          </>
        }
      />

      <section className="py-20">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          <DebateMotionCard
            label={DEBATE_MOTION.label}
            english={DEBATE_MOTION.english}
            hindi={DEBATE_MOTION.hindi}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start mb-16">
            <div className="bg-white p-6 rounded-[12px] shadow-yuva-md">
              <img
                src={DEBATE_AWARDS.poster.src}
                alt={DEBATE_AWARDS.poster.alt}
                className="w-full rounded-[12px] block"
              />
            </div>

            <div>
              <h2 className="text-left text-[1.85rem] md:text-[2.25rem] mb-6">
                {DEBATE_AWARDS.heading}
              </h2>
              <p className="mb-4 text-gray-dark text-[1.05rem]">
                {DEBATE_AWARDS.intro}
              </p>

              <PrizeGrid prizes={DEBATE_AWARDS.prizes} />

              <p className="mb-4 text-gray-dark text-[1.05rem]">
                {DEBATE_AWARDS.extrasIntro}
              </p>
              <ul className="pl-6 mb-6 list-disc space-y-3">
                {DEBATE_AWARDS.extras.map((item, idx) => (
                  <li key={idx} className="text-[1.05rem] text-gray-dark">
                    <RichText segments={item} />
                  </li>
                ))}
              </ul>

              <p className="text-[0.9rem] text-gray-dark italic m-0">
                {DEBATE_AWARDS.note}
              </p>
            </div>
          </div>

          <GuidelinesBox
            title={DEBATE_GUIDELINES.title}
            items={DEBATE_GUIDELINES.items}
            cta={DEBATE_GUIDELINES.cta}
          />

          <GuidelinesBox
            id={DEBATE_ACCOMMODATION.id}
            title={DEBATE_ACCOMMODATION.title}
            ordered={DEBATE_ACCOMMODATION.ordered}
            items={DEBATE_ACCOMMODATION.items}
            className="mt-12"
          />

          <CoordinatorCard
            title={DEBATE_CONTACT.title}
            roleHeading={DEBATE_CONTACT.roleHeading}
            coordinators={DEBATE_CONTACT.coordinators}
            email={DEBATE_CONTACT.email}
          />
        </div>
      </section>
    </>
  );
}
