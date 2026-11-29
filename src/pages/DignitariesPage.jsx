import {
  CURRENT_DIGNITARIES,
  DIGNITARIES_HERO,
  DIGNITARIES_META,
  PAST_DIGNITARIES,
} from '../data/dignitariesData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHero } from '../components/common/PageHero';
import { SectionTitle } from '../components/common/SectionTitle';
import { DignitaryCard } from '../components/dignitaries/DignitaryCard';
import { PastDignitariesAccordion } from '../components/dignitaries/PastDignitariesAccordion';

export function DignitariesPage() {
  useDocumentTitle(DIGNITARIES_META.title, DIGNITARIES_META.description);

  return (
    <>
      <PageHero
        title={DIGNITARIES_HERO.title}
        subtitle={DIGNITARIES_HERO.subtitle}
      />

      <section className="py-20">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          <SectionTitle
            title="Guests of Honour"
            subtitle="Distinguished minds guiding the 2027 festival sessions"
          />

          {CURRENT_DIGNITARIES.length === 0 ? (
            <div className="text-center text-[1.5rem] font-semibold text-gray-dark py-16 px-6 font-sans bg-white rounded-[12px] shadow-yuva-sm border border-dashed border-gray-medium mb-8">
              To be revealed soon...
            </div>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8 mt-8 mb-8">
              {CURRENT_DIGNITARIES.map((person) => (
                <DignitaryCard key={person.name} dignitary={person} />
              ))}
            </div>
          )}

          <PastDignitariesAccordion dignitaries={PAST_DIGNITARIES} />
        </div>
      </section>
    </>
  );
}
