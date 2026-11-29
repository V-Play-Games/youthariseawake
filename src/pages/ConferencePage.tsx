import {
  CONFERENCE_CONTACT,
  CONFERENCE_SUBTHEMES,
  CONFERENCE_THEME,
  MANTHAN_COMPETITIONS,
} from '../data/conferenceData';
import {
  CONFERENCE_EDITION,
  DEADLINES,
  EVENT_DATES,
  FESTIVAL_YEAR,
  FORM_LINKS,
  OFFICIAL_EMAILS,
} from '../data/siteConfig';
import { getOrdinalSuffix } from '../lib/format';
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
  const editionSuffix = getOrdinalSuffix(CONFERENCE_EDITION);

  useDocumentTitle(
    `Manthan ${FESTIVAL_YEAR} | National Youth Conference`,
    `Manthan: ${CONFERENCE_EDITION}${editionSuffix} National Youth Conference under YUVA ${FESTIVAL_YEAR}. Theme: ${CONFERENCE_THEME}.`,
  );

  return (
    <>
      <PageHero
        title={`Manthan ${FESTIVAL_YEAR}`}
        subtitle={
          <>
            {CONFERENCE_EDITION}
            <sup>{editionSuffix}</sup> National Youth Conference ·{' '}
            {EVENT_DATES.manthan}
          </>
        }
      />

      <section className="py-20">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start mb-16">
            <div>
              <h2 className="text-left text-[1.85rem] md:text-[2.25rem] mb-4">
                About The Conference
              </h2>
              <p className="mb-4 text-gray-dark text-[1.05rem]">
                India stands at the crossroads of its ancient cultural heritage
                and a dynamic digital future. Our heritage is a living force
                that provides national identity and unity, while our digitally
                native youth possess the fluency to drive innovation and growth.
                The central challenge is bridging these two worlds.
              </p>
              <p className="mb-4 text-gray-dark text-[1.05rem]">
                Our youth are the essential solution—a natural bridge between
                the past and the future. With their energy, ideas, and
                technological savvy, they are uniquely positioned to reimagine
                our cultural legacy in a contemporary context.
              </p>
              <p className="mb-4 text-gray-dark text-[1.05rem]">
                By harnessing digital platforms, they can preserve traditional
                arts, share ancient wisdom with a global audience, and create
                new expressions that blend the old with the new. This process
                strengthens our cultural fabric, creates economic opportunities,
                and enhances India&apos;s soft power on the global stage.
                Empowering our youth with both cultural values and digital
                skills is a fundamental necessity for nation-building.
              </p>
            </div>
            <div className="bg-white p-8 rounded-[12px] shadow-yuva-md">
              <img
                src="/img/posters/manthan-poster.png"
                alt="Manthan poster artwork"
                className="w-full rounded-[12px] block"
              />
            </div>
          </div>

          <ThemeBox
            label="Conference Central Theme"
            quote={`"${CONFERENCE_THEME}"`}
            large
          />

          <SectionTitle
            title="Conference Subthemes"
            subtitle="Explore the four primary intellectual pillars of the conference"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 mb-20">
            {CONFERENCE_SUBTHEMES.map((subtheme) => (
              <SubthemeCard key={subtheme.number} subtheme={subtheme} />
            ))}
          </div>

          <div id="competitions" className="my-20 scroll-mt-24">
            <SectionTitle
              title="Competitions Under Manthan"
              subtitle={`Explore flagship innovation challenges, ideathons, research visuals, and newsroom media contests hosted under the ${CONFERENCE_EDITION}${editionSuffix} National Youth Conference`}
            />

            <CompetitionNavPills competitions={MANTHAN_COMPETITIONS} />

            {MANTHAN_COMPETITIONS.map((competition) => (
              <CompetitionCard
                key={competition.id}
                competition={competition}
              />
            ))}
          </div>

          <GuidelinesBox
            title="Guidelines For Paper Submission"
            cta={{
              heading: 'Conference Template & Forms',
              subheading:
                'Download the template and complete your submission via Google Forms.',
              actions: [
                {
                  label: 'Register for Manthan',
                  href: FORM_LINKS.conference,
                  variant: 'primary',
                },
                {
                  label: 'Submit Research Paper',
                  href: FORM_LINKS.paperSubmission,
                  variant: 'primary',
                },
                {
                  label: 'Download Paper Template',
                  href: '/docs/nyc-template.docx',
                  variant: 'secondary',
                  download: true,
                },
              ],
            }}
          >
            <li>
              <strong className="font-bold text-navy">
                Language &amp; Submission Format:
              </strong>{' '}
              All papers must be written exclusively in English. Submissions
              must be in Microsoft Word format (
              <strong className="font-bold text-navy">.doc</strong> or{' '}
              <strong className="font-bold text-navy">.docx</strong>).
              Incomplete submissions will not be considered.
            </li>
            <li>
              <strong className="font-bold text-navy">
                Author Collaboration:
              </strong>{' '}
              Teams of up to three authors may submit a paper on any designated
              subtheme. Papers must include the title, authors&apos; full names,
              and affiliated institutions.
            </li>
            <li>
              <strong className="font-bold text-navy">
                Paper Content &amp; Word Count:
              </strong>{' '}
              Submissions should be between 2000 to 3000 words, excluding
              references. Standard abbreviations may be used. All figures,
              graphs, and tables must be of high quality.
            </li>
            <li>
              <strong className="font-bold text-navy">
                Formatting Requirements:
              </strong>{' '}
              Papers should be formatted using Times New Roman 12-point font,
              single spacing, with one-inch margins on all sides and standard
              8.5x11 inch page dimensions.
            </li>
            <li>
              <strong className="font-bold text-navy">
                Academic Integrity:
              </strong>{' '}
              Papers must be original work and properly cited. Plagiarism will
              not be tolerated.
            </li>
            <li>
              <strong className="font-bold text-navy">Important Date:</strong>{' '}
              The last date of paper submission is{' '}
              <strong className="font-bold text-navy">
                {DEADLINES.paperSubmission}
              </strong>
              .
            </li>
          </GuidelinesBox>

          <GuidelinesBox
            id="accommodation"
            title="Accommodation"
            ordered
            className="mt-12"
          >
            <li>
              Accommodation will be provided from the evening of 11 Jan,{' '}
              {FESTIVAL_YEAR} to 13 Jan, {FESTIVAL_YEAR}.
            </li>
            <li>
              Meals will be provided from 12 Jan, {FESTIVAL_YEAR} to 13 Jan,{' '}
              {FESTIVAL_YEAR}.
            </li>
            <li>
              Participants are requested to make their own arrangements for
              accommodation and meals beyond the aforementioned period.
            </li>
          </GuidelinesBox>

          <CoordinatorCard
            title="Contact Info for Manthan"
            roleHeading="Conference Coordinators"
            coordinators={CONFERENCE_CONTACT}
            email={OFFICIAL_EMAILS.conference}
          />
        </div>
      </section>
    </>
  );
}
