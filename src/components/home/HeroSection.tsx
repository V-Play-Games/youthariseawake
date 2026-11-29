import { HERO_DATA } from '../../data/homeData';
import { ActionButton } from '../common/ActionButton';

export function HeroSection() {
  return (
    <section
      className="relative min-h-[600px] md:h-[90vh] py-32 md:py-0 flex items-center text-text-light bg-cover bg-center bg-no-repeat after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[120px] after:bg-gradient-to-t after:from-cream after:to-transparent after:pointer-events-none"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(16, 28, 54, 0.85) 40%, rgba(10, 18, 38, 0.4)), url('${HERO_DATA.backgroundImage}')`,
      }}
    >
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <div className="max-w-[700px] z-[2] relative">
          <span
            className="inline-block bg-saffron text-white px-4 py-1.5 font-bold text-[0.85rem] rounded-[30px] uppercase tracking-[2px] mb-6"
            style={{
              animation: 'fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) both',
            }}
          >
            {HERO_DATA.tag}
          </span>

          <h1
            className="text-white text-[2.75rem] md:text-[4rem] font-black mb-4 leading-[1.25]"
            style={{
              animation: 'fadeInUp 1s cubic-bezier(0.4, 0, 0.2, 1) 0.1s both',
            }}
          >
            {HERO_DATA.titlePrefix}{' '}
            <span className="text-saffron">{HERO_DATA.titleHighlight}</span>
          </h1>

          <div
            className="text-[1.25rem] md:text-[1.6rem] font-display font-semibold text-gold mb-6"
            style={{
              animation: 'fadeInUp 1s cubic-bezier(0.4, 0, 0.2, 1) 0.2s both',
            }}
          >
            {HERO_DATA.editionNumber}
            <sup>{HERO_DATA.editionSuffix}</sup> {HERO_DATA.subtitleTail}
          </div>

          <p
            className="text-[#e2e8f0] text-[1.15rem] mb-10"
            style={{
              animation: 'fadeInUp 1s cubic-bezier(0.4, 0, 0.2, 1) 0.3s both',
            }}
          >
            {HERO_DATA.description}
          </p>

          <div
            className="flex flex-wrap gap-5"
            style={{
              animation: 'fadeInUp 1s cubic-bezier(0.4, 0, 0.2, 1) 0.4s both',
            }}
          >
            <ActionButton label="Explore Events" to="/#events" variant="primary" />
            <ActionButton
              label="Connect With Us"
              to="/contact"
              variant="secondary"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
