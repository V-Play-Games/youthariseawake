import { DEBATE_CONTACT, DEBATE_MOTION } from '../data/debateData';
import {
  DEADLINES,
  DEBATE_EDITION,
  EVENT_DATES,
  FESTIVAL_YEAR,
  FORM_LINKS,
  OFFICIAL_EMAILS,
  VENUE,
} from '../data/siteConfig';
import { getOrdinalSuffix } from '../lib/format';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHero } from '../components/common/PageHero';
import { GuidelinesBox } from '../components/common/GuidelinesBox';
import { CoordinatorCard } from '../components/common/CoordinatorCard';
import { DebateMotionCard } from '../components/debate/DebateMotionCard';
import { PrizeGrid } from '../components/debate/PrizeGrid';

export function DebatePage() {
  const editionSuffix = getOrdinalSuffix(DEBATE_EDITION);

  useDocumentTitle(
    `Udbhav ${FESTIVAL_YEAR} | National Inter-University Debate Competition`,
    `Udbhav: ${DEBATE_EDITION}${editionSuffix} National Inter-University Debate Competition under YUVA ${FESTIVAL_YEAR}. Bilingual debate platform for university students across India.`,
  );

  return (
    <>
      <PageHero
        title={`Udbhav ${FESTIVAL_YEAR}`}
        subtitle={
          <>
            {DEBATE_EDITION}
            <sup>{editionSuffix}</sup> National Inter-University Debate
            Competition · {EVENT_DATES.udbhav}
          </>
        }
      />

      <section className="py-20">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          <DebateMotionCard
            label="Debate Motion / वाद-विवाद का विषय"
            english={DEBATE_MOTION.english}
            hindi={DEBATE_MOTION.hindi}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start mb-16">
            <div className="bg-white p-6 rounded-[12px] shadow-yuva-md">
              <img
                src="/img/posters/udbhav-poster.png"
                alt={`Udbhav ${FESTIVAL_YEAR} poster`}
                className="w-full rounded-[12px] block"
              />
            </div>

            <div>
              <h2 className="text-left text-[1.85rem] md:text-[2.25rem] mb-6">
                Awards &amp; Recognition
              </h2>
              <p className="mb-4 text-gray-dark text-[1.05rem]">
                Udbhav provides a nationwide competitive stage to celebrate
                debate eloquence. Outstanding speakers are honored with
                prestigious awards, trophies, and cash prizes to recognize their
                debating talent.
              </p>

              <PrizeGrid
                prizes={[
                  { title: 'Winner Prize', amount: 'Rs. 5,000', featured: true },
                  { title: 'Runner Up', amount: 'Rs. 3,000', featured: false },
                ]}
              />

              <p className="mb-4 text-gray-dark text-[1.05rem]">
                Additionally, each category (Hindi &amp; English) will feature:
              </p>
              <ul className="pl-6 mb-6 list-disc space-y-3 text-[1.05rem] text-gray-dark">
                <li>
                  A prestigious{' '}
                  <strong className="font-bold text-navy">
                    Winner&apos;s Shield
                  </strong>{' '}
                  awarded to the top university team
                </li>
                <li>
                  <strong className="font-bold text-navy">
                    Two Consolation Prizes
                  </strong>{' '}
                  for outstanding speakers
                </li>
                <li>
                  <strong className="font-bold text-navy">
                    Four Special Recognition Prizes
                  </strong>{' '}
                  in each language category
                </li>
                <li>
                  Official{' '}
                  <strong className="font-bold text-navy">
                    Participation Certificates
                  </strong>{' '}
                  awarded to all contest delegates
                </li>
              </ul>

              <p className="text-[0.9rem] text-gray-dark italic m-0">
                Note: The Pantnagar University host team competes for individual
                speaker prizes only.
              </p>
            </div>
          </div>

          <GuidelinesBox
            title="Debate Rules & Guidelines"
            cta={{
              heading: 'Join the National Debate Arena',
              centered: true,
              actions: [
                {
                  label: 'Register for National Debate',
                  href: FORM_LINKS.debate,
                  variant: 'primary',
                },
              ],
            }}
          >
            <li>
              <strong className="font-bold text-navy">
                Bilingual Contest Structure:
              </strong>{' '}
              The debate is conducted in Hindi and English separately on the
              campus of {VENUE.full}.
            </li>
            <li>
              <strong className="font-bold text-navy">
                Team Representation:
              </strong>{' '}
              Each participating university is entitled to enter two teams of
              two delegates each (one Hindi, one English team). In each team,
              one member speaks{' '}
              <strong className="font-bold text-navy">for</strong> and one
              member speaks{' '}
              <strong className="font-bold text-navy">against</strong> the
              topic.
            </li>
            <li>
              <strong className="font-bold text-navy">
                Fostering New Talents:
              </strong>{' '}
              To constantly promote and encourage new speakers, any previous
              participants who have secured first position in this contest in
              past years are not eligible to compete.
            </li>
            <li>
              <strong className="font-bold text-navy">Time Allotment:</strong>{' '}
              Each speaker is allotted{' '}
              <strong className="font-bold text-navy">5 + 1 minutes</strong>.
              Immediately following each speech, there will be a Q&amp;A
              session.
            </li>
            <li>
              <strong className="font-bold text-navy">
                Question &amp; Answer Round:
              </strong>{' '}
              The questions from judges/house will be restricted to 1 minute,
              and the speaker&apos;s response must be completed in the next 2
              minutes.
            </li>
            <li>
              <strong className="font-bold text-navy">
                No Written Speeches:
              </strong>{' '}
              Speakers reading from pre-written text will not be eligible for
              prizes. A single slip of paper bearing only brief key bullet points
              is permitted.
            </li>
            <li>
              <strong className="font-bold text-navy">
                Final Adjudication:
              </strong>{' '}
              The decisions of the judging panel shall be final and binding on
              all participating universities.
            </li>
            <li>
              <strong className="font-bold text-navy">
                Registration Deadline:
              </strong>{' '}
              The final date for debate team registration is{' '}
              <strong className="font-bold text-navy">
                {DEADLINES.debateRegistration}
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
              Accommodation will be provided from the evening of 13 Jan,{' '}
              {FESTIVAL_YEAR} to 15 Jan, {FESTIVAL_YEAR}.
            </li>
            <li>
              Meals will be provided from 14 Jan, {FESTIVAL_YEAR} to 15 Jan,{' '}
              {FESTIVAL_YEAR}.
            </li>
            <li>
              Participants are requested to make their own arrangements for
              accommodation and meals beyond the aforementioned period.
            </li>
          </GuidelinesBox>

          <CoordinatorCard
            title="Contact Info for Udbhav"
            roleHeading="Debate Coordinators"
            coordinators={DEBATE_CONTACT}
            email={OFFICIAL_EMAILS.debate}
          />
        </div>
      </section>
    </>
  );
}
