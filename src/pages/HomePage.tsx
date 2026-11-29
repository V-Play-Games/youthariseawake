import { FESTIVAL_YEAR, YUVA_EDITION } from '../data/siteConfig';
import { formatOrdinal } from '../lib/format';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { HeroSection } from '../components/home/HeroSection';
import { QuoteSlider } from '../components/home/QuoteSlider';
import { AboutSection } from '../components/home/AboutSection';
import { StatsSection } from '../components/home/StatsSection';
import { FlagshipEventsSection } from '../components/home/FlagshipEventsSection';
import { OtherEventsSection } from '../components/home/OtherEventsSection';
import { VideoGlimpsesSection } from '../components/home/VideoGlimpsesSection';

export function HomePage() {
  useDocumentTitle(
    `YUVA ${FESTIVAL_YEAR} | National Youth Awakening Festival`,
    `YUVA ${FESTIVAL_YEAR} - ${formatOrdinal(YUVA_EDITION)} National Youth Awakening Festival organized by Vivekanand Swadhyay Mandal, GBPUA&T Pantnagar. Commemorating Swami Vivekanand and Netaji Subhas Chandra Bose.`,
  );

  return (
    <>
      <HeroSection />
      <QuoteSlider />
      <AboutSection />
      <StatsSection />
      <FlagshipEventsSection />
      <OtherEventsSection />
      <VideoGlimpsesSection />
    </>
  );
}
