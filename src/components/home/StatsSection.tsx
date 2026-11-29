import { STATS_DATA } from '../../data/homeData';
import { useIntersectionCounter } from '../../hooks/useIntersectionCounter';

export function StatsSection() {
  const { sectionRef, counts } = useIntersectionCounter(STATS_DATA);

  return (
    <section ref={sectionRef} className="bg-saffron py-16 text-white">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-around text-center items-center gap-10 md:gap-4">
          {STATS_DATA.map((item, index) => (
            <div key={item.label}>
              <h3 className="text-[3.5rem] font-extrabold text-white mb-1">
                {counts[index]}
                {item.suffix}
              </h3>
              <p className="text-white/90 text-[1.1rem] font-semibold uppercase tracking-[1px] m-0">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
