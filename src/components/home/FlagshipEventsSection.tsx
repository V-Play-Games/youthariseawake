import { FLAGSHIP_EVENTS_DATA } from '../../data/homeData';
import { SectionTitle } from '../common/SectionTitle';
import { FlagshipEventCard } from './FlagshipEventCard';

export function FlagshipEventsSection() {
  return (
    <section className="py-20 bg-gray-light scroll-mt-20" id="events">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <SectionTitle
          title="Flagship Events"
          subtitle="Discover our two major national scale events for YUVA 2027"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 mt-8">
          {FLAGSHIP_EVENTS_DATA.map((event) => (
            <FlagshipEventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
