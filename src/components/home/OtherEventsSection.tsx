import { OTHER_EVENTS_DATA } from '../../data/homeData';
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {OTHER_EVENTS_DATA.map((item) => (
            <div
              key={item.title}
              className={`bg-white rounded-[12px] p-8 shadow-yuva-sm border-t-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-yuva-md ${
                ACCENT_TOP[item.accent]
              }`}
            >
              <h3 className="text-[1.35rem] mb-4">{item.title}</h3>
              <p className="text-[0.95rem] text-gray-dark m-0">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
