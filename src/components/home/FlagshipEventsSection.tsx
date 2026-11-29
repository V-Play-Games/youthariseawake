import { CONFERENCE_THEME } from '../../data/conferenceData';
import { DEBATE_MOTION } from '../../data/debateData';
import { EVENT_DATES, FESTIVAL_YEAR, FORM_LINKS } from '../../data/siteConfig';
import { SectionTitle } from '../common/SectionTitle';
import { FlagshipEventCard } from './FlagshipEventCard';

export function FlagshipEventsSection() {
  return (
    <section className="py-20 bg-gray-light scroll-mt-20" id="events">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <SectionTitle
          title="Flagship Events"
          subtitle={`Discover our two major national scale events for YUVA ${FESTIVAL_YEAR}`}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 mt-8">
          <FlagshipEventCard
            variant="manthan"
            tag="National Youth Conference"
            title="Manthan"
            date={EVENT_DATES.manthan}
            themeLabel="Conference Theme"
            themeQuote={`"${CONFERENCE_THEME}"`}
            themeAccent="navy"
            actions={[
              { label: 'Learn More', to: '/conference', variant: 'outline' },
              {
                label: 'Competitions',
                to: '/conference#competitions',
                variant: 'secondary',
              },
              {
                label: 'Register',
                href: FORM_LINKS.conference,
                external: true,
                variant: 'primary',
              },
            ]}
          >
            Manthan is a premium forum designed to encourage constructive social
            dialogues around subjects of prime importance. Participants can
            present research papers or compete in 4 flagship innovation
            challenges: <strong className="font-bold text-navy">SAMADHAN</strong>{' '}
            (Idea Pitching),{' '}
            <strong className="font-bold text-navy">VICHAAR-DHARA</strong>{' '}
            (Innovation Relay),{' '}
            <strong className="font-bold text-navy">Infographic Contest</strong>
            , and <strong className="font-bold text-navy">SANCHAAR</strong>{' '}
            (Newsroom Contest).
          </FlagshipEventCard>

          <FlagshipEventCard
            variant="udbhav"
            tag="Inter-University Debate"
            title="Udbhav"
            date={EVENT_DATES.udbhav}
            themeLabel="Debate Topic"
            themeQuote={DEBATE_MOTION.english}
            themeAccent="saffron"
            actions={[
              { label: 'Learn More', to: '/debate', variant: 'outline' },
              {
                label: 'Register',
                href: FORM_LINKS.debate,
                external: true,
                variant: 'primary',
              },
            ]}
          >
            Gathering representing speakers from over 50 universities across
            India. Udbhav represents a major platform to debate, deliberate and
            dialogue on complex sociocultural topics, testing public speaking,
            logic, and reasoning capabilities of the youth.
          </FlagshipEventCard>
        </div>
      </div>
    </section>
  );
}
