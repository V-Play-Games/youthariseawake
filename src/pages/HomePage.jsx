import { HOME_META } from '../data/homeData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { HeroSection } from '../components/home/HeroSection';
import { QuoteSlider } from '../components/home/QuoteSlider';
import { AboutSection } from '../components/home/AboutSection';
import { StatsSection } from '../components/home/StatsSection';
import { FlagshipEventsSection } from '../components/home/FlagshipEventsSection';
import { OtherEventsSection } from '../components/home/OtherEventsSection';
import { VideoGlimpsesSection } from '../components/home/VideoGlimpsesSection';

export function HomePage() {
  useDocumentTitle(HOME_META.title, HOME_META.description);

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
