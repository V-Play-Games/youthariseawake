import {
  CONFERENCE_ABOUT,
  CONFERENCE_ACCOMMODATION,
  CONFERENCE_CONTACT,
  CONFERENCE_HERO,
  CONFERENCE_META,
  CONFERENCE_SUBTHEMES,
  MANTHAN_COMPETITIONS,
  PAPER_GUIDELINES,
} from '../data/conferenceData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHero } from '../components/common/PageHero';
import { ThemeBox } from '../components/common/ThemeBox';
import { SectionTitle } from '../components/common/SectionTitle';
import { GuidelinesBox } from '../components/common/GuidelinesBox';
import { CoordinatorCard } from '../components/common/CoordinatorCard';
import { SubthemeCard } from '../components/conference/SubthemeCard';
import { CompetitionNavPills } from '../components/conference/CompetitionNavPills';
import { CompetitionCard } from '../components/conference/CompetitionCard';

export function ConferencePage() {
  useDocumentTitle(CONFERENCE_META.title, CONFERENCE_META.description);

  return (
    <>
      <PageHero
        title={CONFERENCE_HERO.title}
        subtitle={
          <>
            {CONFERENCE_HERO.editionNumber}
            <sup>{CONFERENCE_HERO.editionSuffix}</sup>{' '}
            {CONFERENCE_HERO.subtitleTail}
          </>
        }
      />

      <section className="py-20">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          {/* About & Poster */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start mb-16">
            <div>
              <h2 className="text-left text-[1.85rem] md:text-[2.25rem] mb-4">
                {CONFERENCE_ABOUT.heading}
              </h2>
              {CONFERENCE_ABOUT.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="mb-4 text-gray-dark text-[1.05rem]">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="bg-white p-8 rounded-[12px] shadow-yuva-md">
              <img
                src={CONFERENCE_ABOUT.poster.src}
                alt={CONFERENCE_ABOUT.poster.alt}
                className="w-full rounded-[12px] block"
              />
            </div>
          </div>

          <ThemeBox
            label={CONFERENCE_ABOUT.centralTheme.label}
            quote={CONFERENCE_ABOUT.centralTheme.quote}
            large
          />

          {/* Subthemes */}
          <SectionTitle
            title="Conference Subthemes"
            subtitle="Explore the four primary intellectual pillars of the conference"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 mb-20">
            {CONFERENCE_SUBTHEMES.map((subtheme) => (
              <SubthemeCard key={subtheme.number} subtheme={subtheme} />
            ))}
          </div>

          {/* Manthan Competitions (deduplicated) */}
          <div id="competitions" className="my-20 scroll-mt-24">
            <SectionTitle
              title="Competitions Under Manthan"
              subtitle="Explore flagship innovation challenges, ideathons, research visuals, and newsroom media contests hosted under the 22nd National Youth Conference"
            />

            <CompetitionNavPills competitions={MANTHAN_COMPETITIONS} />

            {MANTHAN_COMPETITIONS.map((competition) => (
              <CompetitionCard
                key={competition.id}
                competition={competition}
              />
            ))}
          </div>

          {/* Paper Submission Guidelines */}
          <GuidelinesBox
            title={PAPER_GUIDELINES.title}
            items={PAPER_GUIDELINES.items}
            cta={PAPER_GUIDELINES.cta}
          />

          {/* Accommodation */}
          <GuidelinesBox
            id={CONFERENCE_ACCOMMODATION.id}
            title={CONFERENCE_ACCOMMODATION.title}
            ordered={CONFERENCE_ACCOMMODATION.ordered}
            items={CONFERENCE_ACCOMMODATION.items}
            className="mt-12"
          />

          {/* Coordinators */}
          <CoordinatorCard
            title={CONFERENCE_CONTACT.title}
            roleHeading={CONFERENCE_CONTACT.roleHeading}
            coordinators={CONFERENCE_CONTACT.coordinators}
            email={CONFERENCE_CONTACT.email}
          />
        </div>
      </section>
    </>
  );
}
